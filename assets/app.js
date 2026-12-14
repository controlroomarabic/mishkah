'use strict';

/* =========================================================================
   القرآن الكريم — Uthmani mushaf reader
   Text: KFGQPC Uthmani Hafs (api.quran.com v4), cross-checked verse by verse
   against the Tanzil Uthmani edition (api.alquran.cloud).
   Recitation: هيثم الدخين · هزاع البلوشي · أحمد النفيس (cdn.mp3quran.net)
   No trackers, no cookies, no external scripts.
   ========================================================================= */

/* ---------- small helpers ---------- */

const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
const toAr = (n) => String(n).replace(/[0-9]/g, (d) => AR_DIGITS[+d]);
const pad3 = (n) => String(n).padStart(3, '0');
const $ = (sel, root = document) => root.querySelector(sel);
const el = (tag, cls, text) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text != null) node.textContent = text;
  return node;
};

function clock(seconds) {
  if (!isFinite(seconds) || seconds < 0) return '٠:٠٠';
  const s = Math.floor(seconds % 60);
  const m = Math.floor((seconds / 60) % 60);
  const h = Math.floor(seconds / 3600);
  const pad = (v) => String(v).padStart(2, '0');
  return toAr(h ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`);
}

function verseLabel(n) {
  if (n === 1) return 'آية واحدة';
  if (n === 2) return 'آيتان';
  if (n >= 3 && n <= 10) return `${toAr(n)} آيات`;
  return `${toAr(n)} آية`;
}

const store = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) { /* private mode: reading still works */ }
  },
};

const ICON = {
  play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.53.85l10-6.5a1 1 0 0 0 0-1.7l-10-6.5A1 1 0 0 0 8 5.5Z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5h3.2v15H7zM13.8 4.5H17v15h-3.2z"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>',
  bookmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 4.5h11a1 1 0 0 1 1 1v14l-6.5-4-6.5 4v-14a1 1 0 0 1 1-1Z"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M12 6.5C10.5 5 8.6 4.4 6 4.4c-.6 0-1.1 0-1.5.1v14c.4-.1.9-.1 1.5-.1 2.6 0 4.5.6 6 2.1 1.5-1.5 3.4-2.1 6-2.1.6 0 1.1 0 1.5.1v-14c-.4-.1-.9-.1-1.5-.1-2.6 0-4.5.6-6 2.1Zm0 0v14"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8.2 8.2 0 1 0 10.5 10.5Z"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5v11m0 0 4-4m-4 4-4-4M4.5 17.5v1a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-1"/></svg>',
};

/* ---------- state ---------- */

const FONT_STEPS = [20, 22, 25, 28, 31, 35, 39, 44];
const surahCache = new Map();
const app = $('#app');

let meta = null;
let view = { type: 'index' };
let fontIndex = store.get('quran.font', window.innerWidth < 520 ? 2 : 3);
let reciterId = store.get('quran.reciter', null);
let searchIndex = null;
let searchLoad = null;

/* ---------- theme & type size ---------- */

function setTheme(name) {
  document.documentElement.setAttribute('data-theme', name);
  store.set('quran.theme', name);
  const btn = $('#theme-toggle');
  if (btn) {
    btn.innerHTML = name === 'dark' ? ICON.sun : ICON.moon;
    btn.setAttribute('aria-label', name === 'dark' ? 'الوضع النهاري' : 'الوضع الليلي');
  }
  const tc = $('meta[name="theme-color"]');
  if (tc) tc.setAttribute('content', name === 'dark' ? '#0b1220' : '#d9c7a2');
}

function initTheme() {
  const saved = store.get('quran.theme', null);
  setTheme(saved || 'dark');
}

function applyFont() {
  fontIndex = Math.max(0, Math.min(FONT_STEPS.length - 1, fontIndex));
  document.documentElement.style.setProperty('--ayah-size', FONT_STEPS[fontIndex] + 'px');
  store.set('quran.font', fontIndex);
  const minus = $('#fs-minus');
  const plus = $('#fs-plus');
  if (minus) minus.disabled = fontIndex === 0;
  if (plus) plus.disabled = fontIndex === FONT_STEPS.length - 1;
}

/* ---------- audio ---------- */

const audio = new Audio();
audio.preload = 'metadata';

const player = { on: false, n: 0, loading: false, failed: false, saved: false, recName: null, generic: null, btn: null, follow: null };
let savedObjectUrl = null;

function reciter() {
  if (!meta || !meta.reciters) return null;
  return meta.reciters.find((r) => r.id === reciterId) || meta.reciters[0];
}

/* بعض القرّاء عندهم سور محددة بس — الدوال دي بتعرف المتاح وتِبني الرابط الصح */
function reciterSurahs(r) {
  return (r && Array.isArray(r.surahs) && r.surahs.length) ? r.surahs : null;
}
function reciterCount(r) {
  const l = reciterSurahs(r);
  return l ? l.length : 114;
}
function reciterHas(r, n) {
  const l = reciterSurahs(r);
  return !l || l.indexOf(n) >= 0;
}
function reciterUrl(r, n) {
  if (r && r.files && r.files[n]) return r.base + r.files[n];
  return r.base + pad3(n) + '.mp3';
}
function reciterLabel(r) {
  const c = reciterCount(r);
  return c < 114 ? `${r.name} — ${toAr(c)} سورة` : r.name;
}

function surahAudioSrc(n) {
  return reciterUrl(reciter(), n);
}

/* تلاوة آية-آية: بندها لما القارئ عنده ملفات لكل آية، فالقراءة تمشي مع الصوت */
function ayahSrc(r, n, a) {
  return r.ayahBase + pad3(n) + pad3(a) + '.mp3';
}

function markAyah(a) {
  const old = document.querySelector('.v.is-playing');
  if (old) old.classList.remove('is-playing');
  if (!a) return;
  const span = document.getElementById('a' + a);
  if (!span) return;
  span.classList.add('is-playing');
  if (view.type === 'read') {
    try { span.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { span.scrollIntoView(); }
  }
}

function paintPlayer() {
  const bar = $('#player');
  if (!bar) return;
  if (!player.on) {
    bar.hidden = true;
    document.body.classList.remove('has-player');
    return;
  }
  bar.hidden = false;
  document.body.classList.add('has-player');
  if (player.btn) player.btn.innerHTML = audio.paused ? ICON.play : ICON.pause;
  if (player.generic) {
    $('#p-where').textContent = player.generic.title;
    $('#p-rec').textContent = player.generic.sub || '';
    const t0 = $('#p-toggle');
    t0.innerHTML = audio.paused ? ICON.play : ICON.pause;
    t0.setAttribute('aria-label', audio.paused ? 'تشغيل' : 'إيقاف مؤقت');
    return;
  }
  $('#p-where').textContent = player.follow
    ? `سورة ${meta.surahs[player.n - 1].name} · آية ${toAr(player.follow.a)}`
    : `سورة ${meta.surahs[player.n - 1].name}`;
  const who = player.recName || reciter().name;
  $('#p-rec').textContent = player.failed
    ? 'تعذّر تشغيل التلاوة، جرّب قارئًا آخر'
    : player.loading
      ? 'جارٍ التحميل…'
      : player.saved
        ? `من المحفوظ · ${who}`
        : who;
  const toggle = $('#p-toggle');
  toggle.innerHTML = audio.paused ? ICON.play : ICON.pause;
  toggle.setAttribute('aria-label', audio.paused ? 'تشغيل' : 'إيقاف مؤقت');
}

function paintTimes() {
  const seek = $('#p-seek');
  const cur = $('#p-cur');
  const dur = $('#p-dur');
  if (!seek) return;
  const d = isFinite(audio.duration) ? audio.duration : 0;
  const t = audio.currentTime || 0;
  dur.textContent = clock(d);
  cur.textContent = clock(t);
  seek.value = d ? String(Math.round((t / d) * 1000)) : '0';
}

function playSurah(n, fromAyah) {
  if (!meta) return;
  player.generic = null;
  player.btn = null;
  player.on = true;
  player.n = n;
  player.loading = true;
  player.failed = false;
  player.saved = false;
  player.recName = null;
  if (savedObjectUrl) { URL.revokeObjectURL(savedObjectUrl); savedObjectUrl = null; }
  const r = reciter();
  if (r && r.ayahBase && reciterHas(r, n)) {
    const a = Math.max(1, Math.min(fromAyah || 1, meta.surahs[n - 1].verses));
    player.follow = { n, a };
    audio.src = ayahSrc(r, n, a);
    markAyah(a);
  } else {
    player.follow = null;
    markAyah(0);
    audio.src = surahAudioSrc(n);
  }
  const p = audio.play();
  if (p && p.catch) p.catch(() => { player.loading = false; paintPlayer(); });
  paintPlayer();
}

/* تشغيل أي صوت تاني (أذان، حديث، ذكر، دعاء، قصة) في نفس المشغّل السفلي */
function playGeneric(title, sub, url, btn) {
  const same = player.generic && player.generic.url === url;
  if (same) {
    if (audio.paused) audio.play().catch(() => {}); else audio.pause();
    return;
  }
  if (player.btn && player.btn !== btn) player.btn.innerHTML = ICON.play;
  player.on = true;
  player.generic = { title: title || '', sub: sub || '', url };
  player.btn = btn || null;
  player.loading = true;
  player.failed = false;
  player.saved = false;
  player.recName = null;
  if (savedObjectUrl) { URL.revokeObjectURL(savedObjectUrl); savedObjectUrl = null; }
  audio.src = url;
  const pr = audio.play();
  if (pr && pr.catch) pr.catch(() => { player.loading = false; paintPlayer(); });
  if (btn) btn.innerHTML = ICON.pause;
  paintPlayer();
  paintTimes();
}
window.playGeneric = playGeneric;

/** Play one surah from a specific reciter, used by the reciter cards. */
function playSurahByReciter(n, r) {
  if (!meta) return;
  player.generic = null;
  player.btn = null;
  player.on = true;
  player.n = n;
  player.loading = true;
  player.failed = false;
  player.saved = false;
  player.recName = r.name;
  if (savedObjectUrl) { URL.revokeObjectURL(savedObjectUrl); savedObjectUrl = null; }
  audio.src = reciterUrl(r, n);
  const p = audio.play();
  if (p && p.catch) p.catch(() => { player.loading = false; paintPlayer(); });
  paintPlayer();
  paintTimes();
}

function stopAudio() {
  if (player.btn) { player.btn.innerHTML = ICON.play; player.btn = null; }
  player.generic = null;
  if (savedObjectUrl) { URL.revokeObjectURL(savedObjectUrl); savedObjectUrl = null; }
  player.saved = false;
  player.recName = null;
  audio.pause();
  audio.removeAttribute('src');
  audio.load();
  player.on = false;
  player.loading = false;
  player.failed = false;
  paintPlayer();
}

/**
 * Play a surah from the copy saved on this device (Cache Storage).
 * Never falls back to streaming: returns false when nothing is saved so the
 * caller can show the one-time online save step instead.
 */
async function playSaved(n, r) {
  if (!audioStore.ok()) return false;
  const url = r.base + pad3(n) + '.mp3';
  const cache = await audioStore.open();
  const hit = await cache.match(url, { ignoreSearch: true });
  if (!hit) return false;
  const blob = await hit.blob();
  if (savedObjectUrl) URL.revokeObjectURL(savedObjectUrl);
  savedObjectUrl = URL.createObjectURL(blob);
  player.on = true;
  player.n = n;
  player.loading = false;
  player.failed = false;
  player.saved = true;
  player.recName = r.name;
  audio.src = savedObjectUrl;
  const p = audio.play();
  if (p && p.catch) p.catch(() => { player.loading = false; paintPlayer(); });
  paintPlayer();
  paintTimes();
  return true;
}

audio.addEventListener('loadstart', () => { if (player.on) { player.loading = true; paintPlayer(); } });
audio.addEventListener('canplay', () => { player.loading = false; paintPlayer(); paintTimes(); });
audio.addEventListener('play', paintPlayer);
audio.addEventListener('pause', paintPlayer);
audio.addEventListener('timeupdate', paintTimes);
audio.addEventListener('loadedmetadata', paintTimes);
audio.addEventListener('ended', () => {
  player.loading = false;
  if (player.follow && player.generic === null) {
    const f = player.follow;
    const total = meta.surahs[f.n - 1].verses;
    if (f.a < total) {
      const r = reciter();
      if (r && r.ayahBase) {
        player.follow = { n: f.n, a: f.a + 1 };
        audio.src = ayahSrc(r, f.n, player.follow.a);
        markAyah(player.follow.a);
        const pr = audio.play();
        if (pr && pr.catch) pr.catch(() => {});
        paintPlayer();
        return;
      }
    }
    player.follow = null;
    markAyah(0);
  }
  paintPlayer();
});
audio.addEventListener('error', () => {
  if (!player.on) return;
  player.loading = false;
  player.failed = true;
  paintPlayer();
});

/* ---------- downloads ---------- */

let sizeTable = null;

function megabytes(bytes) {
  const mb = bytes / 1048576;
  if (mb >= 1000) return `${toAr((mb / 1024).toFixed(2).replace('.', '\u066b'))} جيجا`;
  return `${toAr(mb.toFixed(1).replace('.', '\u066b'))} م.ب`;
}

async function getSizes() {
  if (sizeTable) return sizeTable;
  sizeTable = await getJSON('data/audio-sizes.json');
  return sizeTable;
}

function saveBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 120000);
}

/** Fetch the file (the CDN allows CORS) and hand it to the browser as a download. */
async function fetchToFile(url, filename, onProgress) {
  const res = await fetch(url, { mode: 'cors' });
  if (!res.ok) throw new Error('http ' + res.status);
  const total = Number(res.headers.get('content-length') || 0);
  if (!res.body || !total) {
    saveBlob(await res.blob(), filename);
    return;
  }
  const reader = res.body.getReader();
  const chunks = [];
  let received = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    received += value.length;
    if (onProgress) onProgress(received / total);
  }
  saveBlob(new Blob(chunks, { type: 'audio/mpeg' }), filename);
}

/* كارت «الملف جاهز» بعد أي تنزيل: الاسم والحجم، ومشاركة، وفتح الملف */
function dlDoneCard(filename, blob) {
  const isAudio = /\.mp3$/i.test(filename) || (blob && blob.type === 'audio/mpeg');
  if (isAudio && typeof window.surahSavedCard === 'function') { window.surahSavedCard(filename); return; }
  if (typeof window.showDoneCard !== 'function') return;
  let box = document.getElementById('dl-done-box');
  if (!box) {
    box = el('div', 'dl-done-box');
    box.id = 'dl-done-box';
    const host = document.querySelector('.page') || app;
    host.appendChild(box);
  }
  const isPdf = /\.pdf$/i.test(filename) || (blob && blob.type === 'application/pdf');
  let openUrl = null;
  if (isPdf && blob) {
    try { openUrl = URL.createObjectURL(blob); } catch (e) { openUrl = null; }
  }
  box.replaceChildren();
  box.appendChild(window.showDoneCard(filename, blob ? blob.size : 0, blob || null, {
    openUrl: openUrl,
    openLabel: 'افتح الملف',
  }));
  try { box.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { /* ignore */ }
}

/* ---------- تنزيل قابل للإيقاف والاستكمال من نفس الزرار ---------- */

const dlJobs = new Map();

function dlKey(url, filename) { return url + '|' + filename; }

function dlRender(job) {
  const btn = job.btn;
  if (!btn) return;
  const pct = job.total ? Math.round((job.received / job.total) * 100) : 0;
  if (job.state === 'downloading') {
    btn.textContent = toAr(pct) + '٪';
    btn.setAttribute('aria-label', 'إيقاف مؤقت ' + toAr(pct) + '٪');
  } else if (job.state === 'paused') {
    btn.textContent = 'متابعة';
    btn.setAttribute('aria-label', 'استكمال التنزيل من ' + toAr(pct) + '٪');
  } else if (job.state === 'done') {
    btn.textContent = 'تم';
    btn.setAttribute('aria-label', 'تم التنزيل');
  } else if (job.state === 'error') {
    btn.textContent = 'فشل';
    btn.setAttribute('aria-label', 'فشل التنزيل');
  }
}

async function dlRun(job, url, filename) {
  const headers = {};
  if (job.received) headers.Range = 'bytes=' + job.received + '-';
  job.ctrl = new AbortController();
  const res = await fetch(url, { mode: 'cors', headers, signal: job.ctrl.signal });
  if (job.received && res.status === 200) { job.chunks = []; job.received = 0; }
  if (!res.ok && res.status !== 206) throw new Error('http ' + res.status);
  const len = Number(res.headers.get('content-length') || 0);
  job.total = job.received + len;
  if (!res.body) {
    const b = await res.blob();
    job.chunks = [b];
    job.received = b.size;
  } else {
    const reader = res.body.getReader();
    for (;;) {
      const step = await reader.read();
      if (step.done) break;
      job.chunks.push(step.value);
      job.received += step.value.length;
      dlRender(job);
    }
  }
  const blob = new Blob(job.chunks, { type: job.mime || 'audio/mpeg' });
  saveBlob(blob, filename);
  job.blob = blob;
  job.state = 'done';
  dlRender(job);
  dlDoneCard(filename, blob);
  dlJobs.delete(dlKey(url, filename));
  setTimeout(() => { if (job.btn && job.state === 'done') { job.btn.textContent = ''; job.btn.innerHTML = ICON.download; } }, 2200);
}

async function dlToggle(url, filename, btn, mime) {
  const key = dlKey(url, filename);
  let job = dlJobs.get(key);
  if (!job) {
    job = { chunks: [], received: 0, total: 0, state: 'idle', ctrl: null, btn: btn, mime: mime };
    dlJobs.set(key, job);
  }
  job.btn = btn;
  if (job.state === 'downloading') {
    job.state = 'paused';
    if (job.ctrl) job.ctrl.abort();
    dlRender(job);
    return;
  }
  if (job.state === 'done') return;
  job.state = 'downloading';
  dlRender(job);
  try {
    await dlRun(job, url, filename);
  } catch (e) {
    if (job.state === 'paused') return;
    job.state = 'error';
    dlRender(job);
    setTimeout(() => { dlJobs.delete(key); if (btn) btn.innerHTML = ICON.download; }, 2200);
  }
}

function isIOS() {
  const ua = navigator.userAgent || '';
  return /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

/* على الآيفون الملفات بتروح لتطبيق «الملفات»، وعلى أندرويد لمجلد Download */
function whereFilesGo() {
  return isIOS() ? 'الملف في تطبيق «الملفات» ← التنزيلات.' : 'بينزل في مجلد Download.';
}

/* الجزء اللي فيه السورة من ملفات الـPDF الستة */
const PDF_PARTS = [[1, 7], [8, 17], [18, 26], [27, 40], [41, 63], [64, 114]];
function pdfPartFor(n) {
  for (let i = 0; i < PDF_PARTS.length; i++) {
    if (n >= PDF_PARTS[i][0] && n <= PDF_PARTS[i][1]) return i + 1;
  }
  return 1;
}

function fileNameFor(n, r) {
  return `سورة ${meta.surahs[n - 1].name} - ${r.name}.mp3`;
}

async function downloadSurah(n, button, r) {
  const who = r || reciter();
  const url = reciterUrl(who, n);
  const name = fileNameFor(n, who);
  if (isIOS()) {
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();
    if (typeof window.surahSavedCard === 'function') window.surahSavedCard(name);
    return;
  }
  dlToggle(url, name, button);
}

/* ---------- reading position ---------- */

function savePos(n, a) {
  store.set('quran.pos', { n, a, t: Date.now() });
}

let scrollTimer = null;
function onScroll() {
  const bar = $('#topbar');
  if (bar) bar.classList.toggle('is-scrolled', window.scrollY > 4);
  if (view.type !== 'read') return;
  if (view.freezeUntil && Date.now() < view.freezeUntil) return;
  if (scrollTimer) return;
  scrollTimer = setTimeout(() => {
    scrollTimer = null;
    const nodes = document.querySelectorAll('.v');
    if (!nodes.length) return;
    let current = 1;
    for (const node of nodes) {
      if (node.getBoundingClientRect().bottom > 96) {
        current = +node.dataset.a;
        break;
      }
    }
    if (current !== view.lastPos) {
      view.lastPos = current;
      savePos(view.n, current);
    }
  }, 400);
}

/* ---------- data ---------- */

async function getJSON(path) {
  const res = await fetch(path, { cache: 'force-cache' });
  if (!res.ok) throw new Error(path + ' ' + res.status);
  return res.json();
}

async function getSurah(n) {
  if (surahCache.has(n)) return surahCache.get(n);
  const data = await getJSON(`data/s/${pad3(n)}.json`);
  surahCache.set(n, data);
  return data;
}

function loadSearchIndex() {
  if (searchIndex) return Promise.resolve(searchIndex);
  if (!searchLoad) {
    searchLoad = getJSON('data/search.json').then((data) => {
      searchIndex = data;
      return data;
    });
  }
  return searchLoad;
}

/* ---------- search text handling ---------- */

const MARKS = /[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u08d3-\u08ff\u0640]/;
const INVIS = /[\u200b-\u200f\u2060]/;

function foldChar(ch) {
  switch (ch) {
    case '\u0671': case '\u0622': case '\u0623': case '\u0625': return '\u0627';
    case '\u0649': return '\u064a';
    case '\u0629': return '\u0647';
    case '\u0624': return '\u0648';
    case '\u0626': return '\u064a';
    case '\u0621': return '';
    default: return ch;
  }
}

/** Normalize Arabic for matching, keeping a map back to the original indexes. */
function normalize(text) {
  let out = '';
  const map = [];
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (MARKS.test(ch) || INVIS.test(ch)) continue;
    if (/\s/.test(ch)) {
      if (out && !out.endsWith(' ')) { out += ' '; map.push(i); }
      continue;
    }
    const folded = foldChar(ch);
    if (!folded) continue;
    out += folded;
    map.push(i);
  }
  while (out.endsWith(' ')) { out = out.slice(0, -1); map.pop(); }
  return { text: out, map };
}

/* ---------- router ---------- */

function parseHash() {
  const raw = location.hash.replace(/^#/, '') || '/';
  const qIndex = raw.indexOf('?');
  const path = qIndex === -1 ? raw : raw.slice(0, qIndex);
  const params = new URLSearchParams(qIndex === -1 ? '' : raw.slice(qIndex + 1));
  return { path: path || '/', params };
}

function route() {
  const { path, params } = parseHash();
  const match = path.match(/^\/s\/(\d{1,3})\/?$/);
  const reader = !!match;
  document.body.classList.toggle('is-reader', reader);
  const fs = $('#font-controls');
  if (fs) fs.hidden = !reader;

  if (match) {
    const n = +match[1];
    if (n >= 1 && n <= 114) {
      renderSurah(n, +(params.get('a') || 0));
      return;
    }
  }
  if (path === '/search') {
    renderSearch(params.get('q') || '');
    return;
  }
  if (path === '/downloads') {
    renderDownloads(params.get('r') || reciter().id);
    return;
  }
  if (typeof routeExtra === 'function' && routeExtra(path, params)) return;
  renderIndex();
}

/* ---------- index view ---------- */

function renderIndex() {
  view = { type: 'index' };
  document.title = 'مشكاة — القرآن الكريم';
  const pos = store.get('quran.pos', null);
  const page = el('div', 'page');

  const intro = el('section', 'intro');
  const rule = el('div', 'rule');
  rule.appendChild(el('span'));
  intro.appendChild(rule);
  const bis = el('p', 'bismillah');
  bis.textContent = meta.bismillah;
  intro.appendChild(bis);
  page.appendChild(intro);

  if (pos && pos.n >= 1 && pos.n <= 114) {
    const info = meta.surahs[pos.n - 1];
    const card = el('a', 'continue-card');
    card.href = `#/s/${pos.n}?a=${pos.a || 1}`;
    const icon = el('span', 'cc-icon');
    icon.innerHTML = ICON.bookmark;
    const txt = el('span');
    txt.appendChild(el('span', 'cc-label', 'أكمل القراءة'));
    txt.appendChild(el('span', 'cc-where', `سورة ${info.name} · الآية ${toAr(pos.a || 1)}`));
    card.append(icon, txt);
    page.appendChild(card);
  }

  const cta = el('a', 'dl-cta');
  cta.href = '#/downloads';
  cta.innerHTML = ICON.download;
  cta.appendChild(el('span', 'cta-text', 'تحميل الصوتيات — استماع وتحميل لكل قارئ'));
  page.appendChild(cta);

  const head = el('div', 'section-head');
  head.appendChild(el('h2', null, 'السور'));
  head.appendChild(el('span', 'count', `١١٤ سورة · ${verseLabel(6236)}`));
  page.appendChild(head);

  const list = el('ul', 'surah-grid');
  meta.surahs.forEach((s) => {
    const li = el('li');
    const a = el('a', 'surah-row' + (pos && pos.n === s.n ? ' is-current' : ''));
    a.href = `#/s/${s.n}`;
    a.appendChild(el('span', 's-num', toAr(s.n)));
    const name = el('span', 's-name');
    name.appendChild(document.createTextNode(s.name));
    name.appendChild(el('span', 's-sub', `${s.type} · ${verseLabel(s.verses)}`));
    a.appendChild(name);
    li.appendChild(a);
    list.appendChild(li);
  });
  page.appendChild(list);

  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}

/* ---------- reader view ---------- */

async function renderSurah(n, targetAyah) {
  const info = meta.surahs[n - 1];
  view = { type: 'read', n, lastPos: targetAyah || 1, freezeUntil: Date.now() + 900 };
  document.title = `سورة ${info.name} — مشكاة`;
  app.replaceChildren(el('div', 'loading', 'جارٍ فتح السورة…'));

  let data;
  try {
    data = await getSurah(n);
  } catch (e) {
    app.replaceChildren(el('div', 'notice', 'تعذّر تحميل السورة. تحقّق من الاتصال ثم أعد المحاولة.'));
    return;
  }
  if (view.type !== 'read' || view.n !== n) return;

  const reader = el('div', 'reader');

  /* header */
  const head = el('header', 'surah-head');
  head.appendChild(el('span', 'surah-no', toAr(info.n)));
  head.appendChild(el('h1', null, `سورة ${info.name}`));
  head.appendChild(el('p', 'surah-meta', `${info.type} · ${verseLabel(info.verses)}`));
  if (info.bis) {
    const b = el('p', 'bismillah');
    b.textContent = meta.bismillah;
    head.appendChild(b);
  }

  let syncAvail = null;
  const tools = el('div', 'surah-tools');
  const pick = el('label', 'rec-pick');
  pick.appendChild(el('span', 'rec-label', 'القارئ'));
  const select = document.createElement('select');
  select.id = 'reciter';
  select.setAttribute('aria-label', 'اختيار القارئ');
  meta.reciters.forEach((r) => {
    const opt = document.createElement('option');
    opt.value = r.id;
    opt.textContent = reciterLabel(r);
    if (r.id === reciter().id) opt.selected = true;
    select.appendChild(opt);
  });
  select.addEventListener('change', () => {
    reciterId = select.value;
    store.set('quran.reciter', reciterId);
    if (player.on && player.n === n && !reciterHas(reciter(), n)) stopAudio();
    else if (player.on && !audio.paused && reciterHas(reciter(), player.n)) playSurah(player.n);
    if (syncAvail) syncAvail();
  });
  pick.appendChild(select);
  tools.appendChild(pick);

  if (typeof QURAN_FONTS !== 'undefined') {
    const facePick = el('label', 'rec-pick');
    facePick.appendChild(el('span', 'rec-label', 'الخط'));
    const fsel = document.createElement('select');
    fsel.id = 'face';
    fsel.setAttribute('aria-label', 'اختيار خط المصحف');
    const currentFace = document.documentElement.getAttribute('data-quran-font') || 'amiri';
    QURAN_FONTS.forEach((f) => {
      const opt = document.createElement('option');
      opt.value = f.id;
      opt.textContent = f.name;
      if (f.id === currentFace) opt.selected = true;
      fsel.appendChild(opt);
    });
    fsel.addEventListener('change', () => applyQuranFont(fsel.value));
    facePick.appendChild(fsel);
    tools.appendChild(facePick);
  }

  const acts = el('div', 'surah-acts');
  const readBtn = el('a', 'btn');
  readBtn.href = '#/pdf/view/quran-' + pdfPartFor(n);
  readBtn.innerHTML = ICON.book + '<span>قراءة</span>';
  acts.appendChild(readBtn);

  const playAll = el('button', 'btn', null);
  playAll.type = 'button';
  playAll.addEventListener('click', () => {
    if (!reciterHas(reciter(), n)) return;
    if (player.on && player.n === n) {
      if (audio.paused) audio.play(); else audio.pause();
      return;
    }
    playSurah(n);
  });
  acts.appendChild(playAll);

  const dlBtn = el('button', 'btn', null);
  dlBtn.type = 'button';
  dlBtn.innerHTML = ICON.download + '<span>تحميل</span>';
  dlBtn.addEventListener('click', () => openDownloadSheet());
  acts.appendChild(dlBtn);
  tools.appendChild(acts);

  /* تحميل واحد بس، وجواه اختيار: صوت أو PDF */
  function openDownloadSheet() {
    const sheet = el('div', 'sheet');
    const panel = el('div', 'sheet-panel');
    const head2 = el('div', 'sheet-head');
    head2.appendChild(el('span', 'sheet-where', 'تحميل سورة ' + info.name));
    const close = el('button', 'sheet-close', '✕');
    close.type = 'button';
    close.setAttribute('aria-label', 'إغلاق');
    close.addEventListener('click', () => sheet.remove());
    head2.appendChild(close);
    panel.appendChild(head2);

    const list = el('div', 'dl-choice');
    const audioOpt = el('button', 'btn gold dl-choice-btn');
    audioOpt.type = 'button';
    audioOpt.innerHTML = ICON.download + '<span>السورة صوت (MP3)</span>';
    audioOpt.addEventListener('click', () => {
      sheet.remove();
      if (reciterHas(reciter(), n)) downloadSurah(n, dlBtn);
    });
    const pdfOpt = el('a', 'btn dl-choice-btn');
    pdfOpt.href = 'data/pdf/quran-' + pdfPartFor(n) + '.pdf';
    if (!isIOS()) pdfOpt.setAttribute('download', '');
    pdfOpt.innerHTML = ICON.book + '<span>السورة PDF</span>';
    pdfOpt.addEventListener('click', () => setTimeout(() => sheet.remove(), 400));
    list.append(audioOpt, pdfOpt);
    panel.appendChild(list);

    sheet.appendChild(panel);
    sheet.addEventListener('click', (e) => { if (e.target === sheet) sheet.remove(); });
    document.body.appendChild(sheet);
  }

  syncAvail = () => {
    const ok = reciterHas(reciter(), n);
    playAll.disabled = !ok;
    playAll.innerHTML = ok ? ICON.play + '<span>استماع</span>' : '<span>مش متاحة للقارئ ده</span>';
  };
  syncAvail();

  head.appendChild(tools);
  reader.appendChild(head);

  /* verses */
  const body = el('div', 'mushaf');
  const frag = document.createDocumentFragment();
  data.v.forEach((text, i) => {
    const a = i + 1;
    const span = el('span', 'v');
    span.id = 'a' + a;
    span.dataset.a = a;
    span.appendChild(document.createTextNode(text));
    const num = el('button', 'vnum', toAr(a));
    num.type = 'button';
    num.setAttribute('aria-label', `تفسير الآية ${toAr(a)}`);
    num.addEventListener('click', () => {
      if (typeof openTafsirSheet === 'function') openTafsirSheet(n, a);
    });
    span.appendChild(num);
    frag.appendChild(span);
    frag.appendChild(document.createTextNode(' '));
  });
  body.appendChild(frag);
  reader.appendChild(body);

  /* previous / next */
  const nav = el('nav', 'surah-nav');
  if (n > 1) {
    const prev = el('a', 'nav-btn');
    prev.href = `#/s/${n - 1}`;
    prev.appendChild(el('span', 'nb-dir', 'السورة السابقة'));
    prev.appendChild(el('span', 'nb-name', meta.surahs[n - 2].name));
    nav.appendChild(prev);
  }
  if (n < 114) {
    const next = el('a', 'nav-btn next');
    next.href = `#/s/${n + 1}`;
    next.appendChild(el('span', 'nb-dir', 'السورة التالية'));
    next.appendChild(el('span', 'nb-name', meta.surahs[n].name));
    nav.appendChild(next);
  }

  app.replaceChildren(reader, nav);

  if (targetAyah) {
    /* the Quran face loads late and reflows the page, so anchor after it is ready */
    const ready = (document.fonts && document.fonts.ready) || Promise.resolve();
    Promise.race([ready, new Promise((done) => setTimeout(done, 1500))]).then(() => {
      requestAnimationFrame(() => {
        const node = document.getElementById('a' + targetAyah);
        if (!node) return;
        const root = document.documentElement;
        const previous = root.style.scrollBehavior;
        root.style.scrollBehavior = 'auto';
        node.scrollIntoView({ block: 'start', behavior: 'auto' });
        root.style.scrollBehavior = previous;
        view.lastPos = targetAyah;
        view.freezeUntil = Date.now() + 700;
        savePos(n, targetAyah);
        node.classList.add('flash');
        setTimeout(() => node.classList.remove('flash'), 2000);
      });
    });
  } else {
    window.scrollTo({ top: 0 });
  }
  savePos(n, targetAyah || 1);
}

/* ---------- downloads view ---------- */

async function renderDownloads(rid) {
  view = { type: 'downloads' };
  const r = meta.reciters.find((x) => x.id === rid) || meta.reciters[0];
  store.set('quran.reciter', r.id);
  document.title = `${r.name} — تحميل الصوتيات — مشكاة`;

  document.body.classList.add('is-downloads');
  const page = el('div', 'page');

  /* الشكل الجديد لصفحة القارئ متاح على نسخة المعاينة بس لحد ما يتعتمد */
  const RC_V2 = true; // الشكل الجديد لصفحة القارئ بقى هو المعتمد على الموقع كله

  if (!RC_V2) {
    document.title = 'تحميل الصوتيات — مشكاة';
    const plainHead = el('header', 'dl-head');
    plainHead.appendChild(el('h1', null, 'تحميل الصوتيات'));
    page.appendChild(plainHead);
    const plainTabs = el('div', 'dl-tabs');
    plainTabs.setAttribute('role', 'tablist');
    meta.reciters.forEach((x) => {
      const a = el('a', 'dl-tab' + (x.id === r.id ? ' is-on' : ''), x.name);
      a.href = `#/downloads?r=${x.id}`;
      a.setAttribute('role', 'tab');
      a.setAttribute('aria-selected', x.id === r.id ? 'true' : 'false');
      plainTabs.appendChild(a);
    });
    page.appendChild(plainTabs);
    await renderSurahList(page, r, false);
    return;
  }

  const shortName = r.name.replace(/^الشيخ\s+/, '');
  const hue = meta.reciters.findIndex((x) => x.id === r.id) % 5;

  const head = el('header', 'rc-head');
  const top = el('div', 'rc-top');
  const photo = el('div', 'rc-photo rc-hue-' + hue);
  photo.setAttribute('aria-hidden', 'true');
  photo.appendChild(el('span', 'rc-photo-name', shortName));
  const idBox = el('div', 'rc-id');
  idBox.appendChild(el('h1', 'rc-name', r.name));
  idBox.appendChild(el('p', 'rc-sub', 'استماع وتحميل'));
  const savedLabel = el('p', 'rc-saved', '');
  idBox.appendChild(savedLabel);
  top.append(photo, idBox);
  head.appendChild(top);

  const avail = reciterSurahs(r) || meta.surahs.map((x) => x.n);
  const availCount = avail.length;
  const urlFor = (n) => reciterUrl(r, n);

  const picker = el('div', 'rc-change');
  const pickLabel = el('label', 'rc-change-label', 'تغيير القارئ');
  pickLabel.setAttribute('for', 'rc-change-select');
  const pickSel = el('select', 'rc-change-select');
  pickSel.id = 'rc-change-select';
  meta.reciters.forEach((x) => {
    const o = el('option', null, x.name);
    o.value = x.id;
    if (x.id === r.id) o.selected = true;
    pickSel.appendChild(o);
  });
  pickSel.addEventListener('change', () => { location.hash = '#/downloads?r=' + pickSel.value; });
  picker.append(pickLabel, pickSel);


  const ctl = el('div', 'rc-ctl');
  const pickWrap = el('label', 'rc-pick-wrap');
  pickWrap.appendChild(el('span', 'rc-pick-label', 'السورة'));
  const pick = el('select', 'rc-pick');
  pick.id = 'rc-pick';
  meta.surahs.filter((s) => avail.indexOf(s.n) >= 0).forEach((s) => {
    const o = el('option', null, `${toAr(s.n)}. ${s.name}`);
    o.value = String(s.n);
    pick.appendChild(o);
  });
  const pos = store.get('quran.pos', null);
  pick.value = String(pos && avail.indexOf(pos.n) >= 0 ? pos.n : avail[0]);
  pickWrap.appendChild(pick);
  const chip = el('span', 'rc-chip', '');
  pickWrap.appendChild(chip);
  ctl.appendChild(pickWrap);

  const btns = el('div', 'rc-btns');
  const listenBtn = el('button', 'btn gold rc-listen', 'استماع');
  listenBtn.type = 'button';
  const saveBtn = el('button', 'btn rc-save', 'تحميل');
  saveBtn.type = 'button';
  btns.append(listenBtn, saveBtn);
  ctl.appendChild(btns);


  const hint = el('p', 'rc-hint', '');
  hint.setAttribute('role', 'status');
  ctl.appendChild(hint);
  head.appendChild(ctl);
  page.appendChild(head);
  page.appendChild(picker);

  async function refreshRc() {
    const n = +pick.value;
    const saved = await audioStore.has(urlFor(n)).catch(() => false);
    saveBtn.textContent = 'تحميل';
    saveBtn.classList.toggle('is-on', saved);
    chip.textContent = saved ? 'محفوظ ✓' : 'مش محفوظ';
    chip.classList.toggle('is-on', saved);
    saveBtn.setAttribute('aria-pressed', saved ? 'true' : 'false');
    hint.classList.remove('is-warn');
    hint.textContent = saved
      ? 'محفوظة على جهازك.'
      : 'مش محفوظة.';
    const items = await audioStore.list().catch(() => []);
    const mine = items.filter((it) => it.url.indexOf(r.base) === 0).length;
    savedLabel.textContent = mine
      ? `محفوظ عندك ${toAr(mine)} سورة من القارئ ده`
      : 'لسه مفيش سور محفوظة من القارئ ده';
  }

  pick.addEventListener('change', () => { refreshRc(); });

  saveBtn.addEventListener('click', async () => {
    if (saveBtn.dataset.busy) return;
    const n = +pick.value;
    const url = urlFor(n);
    if (await audioStore.has(url).catch(() => false)) {
      await audioStore.drop(url).catch(() => {});
      await refreshRc();
      return;
    }
    saveBtn.dataset.busy = '1';
    saveBtn.disabled = true;
    saveBtn.textContent = 'تحميل ٠٪';
    try {
      await audioStore.save(url, (p) => { saveBtn.textContent = `تحميل ${toAr(Math.round(p * 100))}٪`; });
    } catch (e) {
      saveBtn.textContent = 'تحميل';
    }
    delete saveBtn.dataset.busy;
    saveBtn.disabled = false;
    await refreshRc();
  });

  listenBtn.addEventListener('click', async () => {
    const n = +pick.value;
    const ok = await playSaved(n, r).catch(() => false);
    if (!ok) {
      hint.textContent = 'مش محفوظة — اضغط تحميل.';
      hint.classList.add('is-warn');
    }
  });

  refreshRc();




  await renderSurahList(page, r, true);
}

async function renderSurahList(page, r, withListen) {
  const sum = el('p', 'dl-sum', '…');
  page.appendChild(sum);


  const list = el('ol', 'dl-list');
  page.appendChild(list);
  app.replaceChildren(page);

  let arr = null;
  try {
    const sizes = await getSizes();
    arr = sizes[r.id] || null;
  } catch (e) { arr = null; }
  if (view.type !== 'downloads') return;

  const avail = reciterSurahs(r) || meta.surahs.map((x) => x.n);
  const total = arr ? avail.reduce((t, n) => t + (arr[n - 1] || 0), 0) : 0;
  sum.textContent = arr
    ? `${toAr(avail.length)} سورة · ${megabytes(total)} إجمالًا`
    : `${toAr(avail.length)} سورة`;

  const frag = document.createDocumentFragment();
  meta.surahs.filter((s) => avail.indexOf(s.n) >= 0).forEach((s) => {
    const li = el('li', 'dl-row');
    li.appendChild(el('span', 'dl-n', toAr(s.n)));
    li.appendChild(el('span', 'dl-name', s.name));
    li.appendChild(el('span', 'dl-size', arr ? megabytes(arr[s.n - 1]) : ''));
    const acts = el('span', 'dl-row-acts');
    const read = el('a', 'dl-btn dl-read');
    read.innerHTML = ICON.book + '<span>قراءة</span>';
    read.href = '#/s/' + s.n;
    read.setAttribute('aria-label', `قراءة سورة ${s.name}`);
    acts.appendChild(read);
    if (withListen) {
      const play = el('button', 'dl-btn dl-play', null);
      play.type = 'button';
      play.innerHTML = ICON.play + '<span>استماع</span>';
      play.setAttribute('aria-label', `استماع لسورة ${s.name} بصوت ${r.name}`);
      play.addEventListener('click', async () => {
        const ok = await playSaved(s.n, r).catch(() => false);
        if (!ok) playSurahByReciter(s.n, r);
        play.classList.add('is-on');
        setTimeout(() => play.classList.remove('is-on'), 1200);
      });
      acts.appendChild(play);
    }
    const b = el('button', 'dl-btn', null);
    b.type = 'button';
    b.innerHTML = ICON.download + '<span>تحميل</span>';
    b.setAttribute('aria-label', `تحميل سورة ${s.name} بصوت ${r.name}`);
    b.addEventListener('click', () => downloadSurah(s.n, b, r));
    acts.appendChild(b);
    li.appendChild(acts);
    frag.appendChild(li);
  });
  list.replaceChildren(frag);
}

/* ---------- search view ---------- */

function renderSearch(query) {
  view = { type: 'search' };
  document.title = 'بحث — مشكاة';

  const page = el('div', 'page search-wrap');

  const field = el('div', 'search-field');
  field.innerHTML = ICON.search;
  const input = document.createElement('input');
  input.type = 'search';
  input.id = 'q';
  input.dir = 'rtl';
  input.placeholder = 'ابحث عن كلمة أو عبارة في القرآن';
  input.autocomplete = 'off';
  input.setAttribute('aria-label', 'ابحث في القرآن');
  input.value = query;
  field.appendChild(input);
  page.appendChild(field);

  const status = el('p', 'search-status');
  const results = el('ul', 'results');
  page.append(status, results);
  app.replaceChildren(page);

  let timer = null;

  async function run(q) {
    const term = normalize(q.trim()).text;
    if (term.length < 2) {
      status.textContent = q.trim() ? 'اكتب حرفين على الأقل.' : 'اكتب كلمة أو جزءًا من آية، وستظهر الآيات التي وردت فيها.';
      results.replaceChildren();
      return;
    }
    status.textContent = 'جارٍ البحث…';
    let index;
    try {
      index = await loadSearchIndex();
    } catch (e) {
      status.textContent = 'تعذّر تحميل فهرس البحث. تحقّق من الاتصال.';
      return;
    }
    if (view.type !== 'search' || input.value.trim() !== q.trim()) return;

    const hits = [];
    for (const [sn, an, text] of index) {
      const at = text.indexOf(term);
      if (at !== -1) hits.push([sn, an, at]);
    }
    status.textContent = hits.length
      ? `${toAr(hits.length)} آية${hits.length > 200 ? ' — تظهر أول ٢٠٠' : ''}`
      : 'لا توجد آية بهذا النص. جرّب كلمة أخرى.';

    const frag = document.createDocumentFragment();
    hits.slice(0, 200).forEach(([sn, an, at]) => {
      const info = meta.surahs[sn - 1];
      const li = el('li');
      const a = el('a', 'result');
      a.href = `#/s/${sn}?a=${an}`;
      const rh = el('div', 'result-head');
      rh.appendChild(el('span', 'r-name', `سورة ${info.name}`));
      rh.appendChild(el('span', 'r-dot', '·'));
      rh.appendChild(el('span', null, `الآية ${toAr(an)}`));
      const rt = el('div', 'result-text');
      rt.dataset.surah = String(sn);
      rt.dataset.ayah = String(an);
      rt.dataset.at = String(at);
      rt.dataset.len = String(term.length);
      a.append(rh, rt);
      li.appendChild(a);
      frag.appendChild(li);
    });
    results.replaceChildren(frag);

    /* paint the matched text with the original diacritics, highlighted */
    const bySurah = new Map();
    results.querySelectorAll('.result-text').forEach((node) => {
      const sn = +node.dataset.surah;
      if (!bySurah.has(sn)) bySurah.set(sn, getSurah(sn));
    });
    for (const [sn, promise] of bySurah) {
      const data = await promise.catch(() => null);
      if (!data) continue;
      results.querySelectorAll(`.result-text[data-surah="${sn}"]`).forEach((node) => {
        const text = data.v[+node.dataset.ayah - 1] || '';
        const { map } = normalize(text);
        const at = +node.dataset.at;
        const len = +node.dataset.len;
        const start = map[at];
        const end = at + len - 1 < map.length ? map[at + len - 1] + 1 : text.length;
        if (start == null) { node.textContent = text; return; }
        node.textContent = '';
        node.appendChild(document.createTextNode(text.slice(0, start)));
        const mark = document.createElement('mark');
        mark.textContent = text.slice(start, end);
        node.appendChild(mark);
        node.appendChild(document.createTextNode(text.slice(end)));
      });
    }
  }

  input.addEventListener('input', () => {
    const q = input.value;
    history.replaceState(null, '', q.trim() ? `#/search?q=${encodeURIComponent(q.trim())}` : '#/search');
    clearTimeout(timer);
    timer = setTimeout(() => run(q), 220);
  });

  run(query);
  if (!query) input.focus();
}

/* ---------- chrome ---------- */

function wireChrome() {
  $('#theme-toggle').addEventListener('click', () => {
    const now = document.documentElement.getAttribute('data-theme');
    setTheme(now === 'dark' ? 'light' : 'dark');
  });
  $('#fs-minus').addEventListener('click', () => { fontIndex--; applyFont(); });
  $('#fs-plus').addEventListener('click', () => { fontIndex++; applyFont(); });

  $('#p-toggle').addEventListener('click', () => {
    if (!player.on || player.failed) return;
    if (audio.paused) audio.play(); else audio.pause();
  });
  $('#p-close').addEventListener('click', stopAudio);
  const step = (dir) => {
    if (!player.on || player.generic) return;
    const r = reciter();
    if (r && r.ayahBase && player.follow) {
      const total = meta.surahs[player.follow.n - 1].verses;
      const a = player.follow.a + dir;
      if (a < 1 || a > total) return;
      player.follow = { n: player.follow.n, a };
      audio.src = ayahSrc(r, player.follow.n, a);
      markAyah(a);
      const pr = audio.play();
      if (pr && pr.catch) pr.catch(() => {});
      paintPlayer();
      return;
    }
    /* قارئ من غير تلاوة آية-آية: بنحرّك القراءة بس والصوت بيكمل زي ما هو */
    const cur = document.querySelector('.v.is-playing') || document.querySelector('.v');
    if (!cur) return;
    const all = [...document.querySelectorAll('.v')];
    const i = all.indexOf(cur) + dir;
    if (i < 0 || i >= all.length) return;
    all.forEach((v) => v.classList.remove('is-playing'));
    all[i].classList.add('is-playing');
    try { all[i].scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { all[i].scrollIntoView(); }
  };
  $('#p-next').addEventListener('click', () => step(1));
  $('#p-prev').addEventListener('click', () => step(-1));

  const seek = $('#p-seek');
  seek.addEventListener('input', () => {
    if (!isFinite(audio.duration) || !audio.duration) return;
    audio.currentTime = (Number(seek.value) / 1000) * audio.duration;
    paintTimes();
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('hashchange', route);

  document.addEventListener('keydown', (ev) => {
    if (ev.target.matches('input, textarea, select')) return;
    if (ev.key === '/') { ev.preventDefault(); location.hash = '#/search'; }
  });
}

/* ---------- boot ---------- */

async function boot() {
  initTheme();
  applyFont();
  wireChrome();

  try {
    meta = await getJSON('data/meta.json');
  } catch (e) {
    app.replaceChildren(el('div', 'notice', 'تعذّر تحميل بيانات الموقع. تحقّق من الاتصال ثم أعد تحميل الصفحة.'));
    return;
  }
  if (!meta.reciters.some((r) => r.id === reciterId)) reciterId = meta.reciters[0].id;

  route();
  a2hsHint();
}

/* تلميح «أضف إلى الشاشة الرئيسية» — آيفون سفاري بس، مرة واحدة، وقابل للإغلاق */
function a2hsHint() {
  if (!isIOS()) return;
  const standalone = window.navigator.standalone === true ||
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
  if (standalone) return;
  if (store.get('mishkah.a2hs', false)) return;
  const bar = el('div', 'a2hs');
  const txt = el('span', 'a2hs-txt', 'أضف مشكاة للشاشة الرئيسية');
  const sub = el('span', 'a2hs-sub', 'من زر المشاركة ← «أضف إلى الشاشة الرئيسية»');
  const wrap = el('span', 'a2hs-body');
  wrap.append(txt, sub);
  const close = el('button', 'a2hs-close', '✕');
  close.type = 'button';
  close.setAttribute('aria-label', 'إغلاق التلميح');
  close.addEventListener('click', () => {
    store.set('mishkah.a2hs', true);
    bar.remove();
  });
  bar.append(wrap, close);
  document.body.appendChild(bar);
  document.body.classList.add('has-a2hs');
}

document.addEventListener('DOMContentLoaded', boot);
