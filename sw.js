'use strict';

/* Service worker: app shell + offline audio store for the Quran site.
   النسخة الجديدة بتشتغل على طول (skipWaiting + clients.claim)، والكاش القديم بيتمسح،
   والـHTML والبيانات بيجيبوا من الشبكة الأول. */

const BUILD = '944';
const SHELL = 'quran-shell-v944-r1';
const AUDIO = 'quran-audio-v1';
const V = '?v=' + BUILD;

const SHELL_FILES = [
  './',
  './assets/style.css' + V,
  './assets/app.js' + V,
  './assets/extra.js' + V,
  './assets/clips.js' + V,
  './assets/surahicons.js' + V,
  './assets/seerah.js' + V,
  './assets/qibla.js' + V,
  './assets/prayer.js' + V,
  './assets/mosque.js' + V,
  './assets/library.js' + V,
  './assets/vendor/adhan.min.js',
  './manifest.json',
  './assets/icon.svg',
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
];

const AUDIO_HOSTS = [
  'cdn.mp3quran.net',
  'archive.org',
  'hisnmuslim.com',
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL);
    await Promise.all(SHELL_FILES.map((f) => cache.add(new Request(f, { cache: 'reload' })).catch(() => null)));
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

function isAudio(url) {
  return AUDIO_HOSTS.some((h) => url.hostname === h || url.hostname.endsWith('.' + h)) ||
    /\.(mp3|wav|ogg|m4a)$/i.test(url.pathname);
}

/* بعد ما الصفحة تبقى جاهزة بنكمّل تحميل ملفات القشرة في الخلفية */
self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (data.type === 'warm') {
    event.waitUntil((async () => {
      const cache = await caches.open(SHELL);
      await Promise.all(WARM_FILES.map((f) => cache.add(f).catch(() => null)));
    })());
  }
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  let url;
  try { url = new URL(request.url); } catch (e) { return; }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return;

  if (isAudio(url)) {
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

  if (url.searchParams.has('_u')) return;

  if (/\.pdf$/i.test(url.pathname)) return;

  const isNav = request.mode === 'navigate';
  const isData = /\/data\/.+\.json$/i.test(url.pathname);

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

  event.respondWith((async () => {
    const cache = await caches.open(SHELL);
    const cached = await cache.match(request);
    if (cached) return cached;
    try {
      const res = await fetch(request);
      if (res && res.ok && res.type === 'basic') cache.put(request, res.clone()).catch(() => {});
      return res;
    } catch (e) {
      return new Response('', { status: 504, statusText: 'offline' });
    }
  })());
});
