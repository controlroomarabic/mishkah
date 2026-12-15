'use strict';

/* Service worker: app shell + offline audio store for the Quran site.
   التحديث: النسخة الجديدة بتشتغل على طول (skipWaiting + clients.claim)،
   والكاش القديم بيتمسح، والـHTML والبيانات بيجيبوا من الشبكة الأول. */

const BUILD = '351';
const SHELL = 'quran-shell-v' + BUILD;
const AUDIO = 'quran-audio-v1';
const V = '?v=' + BUILD;

/* في التثبيت بنخزّن القشرة الصغيرة بس — الباقي بيتخزّن بعد ما الصفحة تبقى جاهزة
   وفاضية (رسالة warm)، عشان أول فتحة ما تتعبّاش بحمل تنزيل كبير. */
const SHELL_FILES = [
  './',
  './assets/style.css' + V,
  './assets/app.js' + V,
  './assets/content.js' + V,
  './assets/extra.js' + V,
  './assets/seerah.js' + V,
  './assets/prayer.js' + V,
  './assets/library.js' + V,
  './manifest.json',
  './assets/icon.svg',
  './assets/vendor/adhan.min.js',
  './data/meta.json',
];

const WARM_FILES = [
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon-maskable-192.png',
  './assets/icons/icon-maskable-512.png',
  './assets/fonts/amiri-quran.woff2',
  './assets/fonts/kufi-400.woff2',
  './assets/fonts/kufi-600.woff2',
  './assets/fonts/scheherazade.woff2',
  './assets/fonts/naskh.woff2',
  './data/adhkar/all.json',
  './data/tafsir/index.json',
  './data/hadith/index.json',
  './data/hadith/audio.json',
];

/* ملفات ZIP اللي بتتبني في الصفحة وبتتبعت هنا للتنزيل المباشر */
const ZIP_STREAMS = new Map();
const ZIP_WAIT = new Map();

/* بنستنى الـstream لو الطلب وصل قبل الرسالة بـجزء من الثانية */
function takeZipStream(id, timeoutMs) {
  const ready = ZIP_STREAMS.get(id);
  if (ready) { ZIP_STREAMS.delete(id); return Promise.resolve(ready); }
  return new Promise((resolve) => {
    const timer = setTimeout(() => { ZIP_WAIT.delete(id); resolve(null); }, timeoutMs);
    ZIP_WAIT.set(id, (entry) => { clearTimeout(timer); resolve(entry); });
  });
}

const AUDIO_HOSTS = [
  'cdn.mp3quran.net',
  'archive.org',
  'hisnmuslim.com',
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL);
    await Promise.all(SHELL_FILES.map((f) => cache.add(f).catch(() => null)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== SHELL && k !== AUDIO).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

function isAudio(request, url) {
  return AUDIO_HOSTS.some((h) => url.hostname === h || url.hostname.endsWith('.' + h)) ||
    /\.(mp3|wav|ogg|m4a)$/i.test(url.pathname);
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  let url;
  try { url = new URL(request.url); } catch (e) { return; }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return;

  /* تنزيل ملف مضغوط بيتبني في الصفحة: بناخد الـstream من الذاكرة ونبعته للتنزيل */


  if (isAudio(request, url)) {
    event.respondWith((async () => {
      const cache = await caches.open(AUDIO);
      const stored = await cache.match(request.url, { ignoreSearch: true });
      if (stored) return stored;
      try {
        return await fetch(request);
      } catch (e) {
        return new Response('', { status: 504, statusText: 'offline' });
      }
    })());
    return;
  }

  if (url.origin !== self.location.origin) return;

  // فحص تحديث النسخة لازم يروح للشبكة على طول، مش من الكاش
  if (url.searchParams.has('_u')) return;

  // ملفات PDF ما تتخزّنش في كاش الواجهة (حجمها كبير) — تروح للشبكة على طول
  if (/\.pdf$/i.test(url.pathname)) return;

  const isNav = request.mode === 'navigate';
  const isData = /\/data\/.+\.json$/i.test(url.pathname);

  // HTML والبيانات: الشبكة الأول دايمًا، والكاش بس لو النت قطع
  if (isNav || isData) {
    event.respondWith((async () => {
      const cache = await caches.open(SHELL);
      try {
        const res = await fetch(request, { cache: 'no-cache' });
        if (res && res.ok && res.type === 'basic') cache.put(request, res.clone()).catch(() => {});
        return res;
      } catch (e) {
        const cached = await cache.match(request, { ignoreSearch: true });
        return cached || new Response('', { status: 504, statusText: 'offline' });
      }
    })());
    return;
  }

  // باقي الملفات: مطابقة بالظبط بالرابط (كل ملف متسجّل برقم النسخة)
  event.respondWith((async () => {
    const cache = await caches.open(SHELL);
    const cached = await cache.match(request);
    if (cached) return cached;
    try {
      const res = await fetch(request);
      if (res && res.ok && res.type === 'basic') cache.put(request, res.clone()).catch(() => {});
      return res;
    } catch (e) {
      const loose = await cache.match(request, { ignoreSearch: true });
      return loose || new Response('', { status: 504, statusText: 'offline' });
    }
  })());
});

/* messages from the page: store or drop one audio file */
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of all) {
      if (c.url.indexOf(self.registration.scope) === 0) {
        await c.focus();
        if (c.navigate) { try { await c.navigate(c.url.split('#')[0] + '#/prayer'); } catch (e) { /* ignore */ } }
        return;
      }
    }
    await self.clients.openWindow('./#/prayer');
  })());
});

self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (data.type === 'notify') {
    event.waitUntil(self.registration.showNotification(data.title || 'مشكاة', {
      body: data.body || '',
      tag: data.tag || 'mishkah',
      renotify: true,
      vibrate: data.vibe || [200],
      icon: './assets/icons/icon-192.png',
      badge: './assets/icons/icon-192.png',
      dir: 'rtl',
      lang: 'ar',
    }).catch(() => {}));
    return;
  }
  if (data.type === 'warm') {
    event.waitUntil((async () => {
      const cache = await caches.open(SHELL);
      for (const f of WARM_FILES) {
        if (await cache.match(f)) continue;
        try { await cache.add(f); } catch (e) { /* الشبكة قطعت — بنكمل بعدين */ }
      }
    })());
    return;
  }
  if (data.type === 'zip-stream' && data.id && data.stream) {
    const entry = { stream: data.stream, name: data.name || 'mishkah.zip', size: Number(data.size) || 0 };
    const waiter = ZIP_WAIT.get(data.id);
    if (waiter) { ZIP_WAIT.delete(data.id); waiter(entry); return; }
    ZIP_STREAMS.set(data.id, entry);
    while (ZIP_STREAMS.size > 4) {
      const oldest = ZIP_STREAMS.keys().next().value;
      if (oldest === data.id) break;
      ZIP_STREAMS.delete(oldest);
    }
    return;
  }
  if (data.type === 'cache-audio' && data.url) {
    event.waitUntil((async () => {
      const cache = await caches.open(AUDIO);
      try {
        const res = await fetch(data.url, { mode: 'cors' });
        if (!res.ok) throw new Error('http ' + res.status);
        await cache.put(data.url, res.clone());
        const size = Number(res.headers.get('content-length') || 0);
        event.source && event.source.postMessage({ type: 'audio-cached', url: data.url, size, ok: true });
      } catch (e) {
        event.source && event.source.postMessage({ type: 'audio-cached', url: data.url, ok: false, error: String(e) });
      }
    })());
  }
  if (data.type === 'drop-audio' && data.url) {
    event.waitUntil((async () => {
      const cache = await caches.open(AUDIO);
      await cache.delete(data.url, { ignoreSearch: true });
      event.source && event.source.postMessage({ type: 'audio-dropped', url: data.url });
    })());
  }
});
