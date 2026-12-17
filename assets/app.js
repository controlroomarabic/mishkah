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
/* أرقام عربية هندية في العربي، وأرقام إنجليزي (1 2 3) في الوضع الإنجليزي */
const toAr = (n) => {
  const s = String(n);
  if (typeof window !== 'undefined' && window.LANG && window.LANG.isEn && window.LANG.isEn()) return s;
  return s.replace(/[0-9]/g, (d) => AR_DIGITS[+d]);
};
const pad3 = (n) => String(n).padStart(3, '0');
const $ = (sel, root = document) => root.querySelector(sel);
const el = (tag, cls, text) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text != null) node.textContent = text;
  return node;
};

function clock(seconds) {
  if (!isFinite(seconds) || seconds < 0) return (window.LANG && window.LANG.isEn && window.LANG.isEn()) ? '0:00' : '٠:٠٠';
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
  list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6.5h11M9 12h11M9 17.5h11"/><circle cx="4.6" cy="6.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="4.6" cy="12" r="1.2" fill="currentColor" stroke="none"/><circle cx="4.6" cy="17.5" r="1.2" fill="currentColor" stroke="none"/></svg>',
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

/* الثيم بيمشي مع الساعة: فاتح من ٦ الصبح لـ ٦ المغرب، وغامق بعد كده.
   ولو المستخدم داس الزرار بنفسه، اختياره بيمشي لحد أقرب ٦ الصبح أو ٦ المغرب، وبعدها التلقائي يرجع. */
const THEME_MANUAL_UNTIL = 'quran.theme.manual.until';

function themeByClock(now) {
  const h = (now || new Date()).getHours();
  return (h >= 6 && h < 18) ? 'light' : 'dark';
}

function nextSwitchAt(now) {
  const d = now || new Date();
  const t = new Date(d.getTime());
  t.setMinutes(0, 0, 0);
  if (d.getHours() < 6) t.setHours(6);
  else if (d.getHours() < 18) t.setHours(18);
  else { t.setHours(6); t.setDate(t.getDate() + 1); }
  return t.getTime();
}

function wantedTheme() {
  const until = store.get(THEME_MANUAL_UNTIL, 0) || 0;
  const manual = store.get('quran.theme.manual', null);
  if (manual && until && Date.now() < until) return manual;
  return themeByClock();
}

function setTheme(name, opts) {
  const o = opts || {};
  document.documentElement.setAttribute('data-theme', name);
  store.set('quran.theme', name);
  if (o.manual) {
    store.set('quran.theme.manual', name);
    store.set(THEME_MANUAL_UNTIL, nextSwitchAt(new Date()));
  }
  const btn = $('#theme-toggle');
  if (btn) {
    /* الزرار عيّنة لون بس: دايرة بلون الثيم الشغال، بتلف على الثيمات */
    btn.innerHTML = '';
    btn.setAttribute('aria-label', 'تغيير الألوان');
  }
  const tc = $('meta[name="theme-color"]');
  if (tc) tc.setAttribute('content', name === 'dark' ? '#0b1220' : '#d9c7a2');
  if (typeof window.paintThemeArt === 'function') window.paintThemeArt();
}

function themeTick() {
  const want = wantedTheme();
  if (want !== document.documentElement.getAttribute('data-theme')) setTheme(want);
}

function initTheme() {
  setTheme(wantedTheme());
  setInterval(themeTick, 60000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) themeTick(); });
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
try { window.__audio = audio; } catch (e) {}
audio.preload = 'metadata';

const player = { on: false, n: 0, loading: false, failed: false, saved: false, recName: null, generic: null, btn: null, follow: null };
let savedObjectUrl = null;

/* تعيين القارئ الحالي من أي صفحة (بتُستخدم من صفحة الاستماع) */
function setReciter(id) {
  if (!meta || !meta.reciters.some((r) => r.id === id)) return false;
  reciterId = id;
  store.set('quran.reciter', id);
  return true;
}
window.setReciter = setReciter;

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
/* السورة اللي بعد/قبل الحالية عند نفس القارئ (بتراعي القرّاء اللي عندهم سور ناقصة) */
function surahStep(r, n, dir) {
  for (let i = n + dir; i >= 1 && i <= 114; i += dir) {
    if (reciterHas(r, i)) return i;
  }
  return 0;
}
function nextSurahOf(r, n) { return surahStep(r, n, 1); }

function reciterUrl(r, n) {
  if (r && r.files && r.files[n]) return r.base + r.files[n];
  return r.base + pad3(n) + '.mp3';
}
function reciterLabel(r) {
  const c = reciterCount(r);
  const sync = r.ayahBase ? ' · آية بآية' : '';
  return (c < 114 ? `${r.name} — ${toAr(c)} سورة` : r.name) + sync;
}

function surahAudioSrc(n) {
  return reciterUrl(reciter(), n);
}

/* تلاوة آية-آية: بندها لما القارئ عنده ملفات لكل آية، فالقراءة تمشي مع الصوت */
function ayahSrc(r, n, a) {
  return r.ayahBase + pad3(n) + pad3(a) + '.mp3';
}

/* ---------- علامة الكلمات: توقيتات quran.com ---------- */
const wordCache = Object.create(null);

async function wordTimingsFor(r, n) {
  if (!r || !r.qdcId) return null;
  const key = r.qdcId + ':' + n;
  if (wordCache[key] !== undefined) return wordCache[key];
  wordCache[key] = null;
  try {
    const url = 'https://api.qurancdn.com/api/qdc/audio/reciters/' + r.qdcId + '/audio_files?chapter=' + n + '&segments=true';
    const res = await fetch(url);
    const j = await res.json();
    const f = (j.audio_files || [])[0];
    if (f && f.audio_url && f.verse_timings && f.verse_timings.length) {
      wordCache[key] = { url: f.audio_url, timings: f.verse_timings };
    }
  } catch (e) { wordCache[key] = null; }
  return wordCache[key];
}

let wordVi = 0, wordAyah = 0, wordIdx = -1;

function paintWord(a, wi) {
  const olds = document.querySelectorAll('.w.is-word');
  for (let i = 0; i < olds.length; i++) olds[i].classList.remove('is-word');
  if (!wi) return;
  const ay = document.getElementById('a' + a);
  if (!ay) return;
  const w = ay.querySelector('.w[data-w="' + wi + '"]');
  if (w) w.classList.add('is-word');
}

function paintWordFromTime() {
  const wd = player.word;
  if (!wd) return;
  const t = audio.currentTime * 1000;
  const vs = wd.timings;
  while (wordVi < vs.length - 1 && t >= vs[wordVi].timestamp_to) wordVi++;
  while (wordVi > 0 && t < vs[wordVi].timestamp_from) wordVi--;
  const v = vs[wordVi];
  if (!v) return;
  const a = +(String(v.verse_key).split(':')[1] || 1);
  if (a !== wordAyah) { wordAyah = a; markAyah(a); }
  let wi = -1;
  const segs = v.segments || [];
  for (let i = 0; i < segs.length; i++) {
    const g = segs[i];
    if (g.length >= 3 && t >= g[1] && t < g[2]) { wi = g[0]; break; }
  }
  if (wi !== wordIdx) { wordIdx = wi; paintWord(a, wi); }
}

audio.addEventListener('timeupdate', paintWordFromTime);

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

/* تقسيم آيات السورة لصفحات على مقاس الشاشة الحالي:
   الصفحة = اللي بيبان منها في شاشة واحدة */
function ayatPages(all) {
  if (!all || !all.length) return [];
  const vh = Math.max(320, window.innerHeight - 170);
  const pages = [];
  let start = 0;
  let top = all[0].offsetTop;
  for (let i = 1; i < all.length; i++) {
    const t = all[i].offsetTop;
    if (t - top >= vh) { pages.push([start, i - 1]); start = i; top = t; }
  }
  pages.push([start, all.length - 1]);
  return pages;
}

/* من العارض: نوجّه التلاوة لأول آية في الصفحة (محتاج قارئ عنده ملف لكل آية) */
window.playAyahAt = function (n, a, autoplay) {
  if (!meta) return false;
  const r = reciter();
  if (!r || !r.ayahBase || !reciterHas(r, n)) return false;
  const v = Math.max(1, Math.min(a || 1, meta.surahs[n - 1].verses));
  player.generic = null;
  player.on = true;
  player.n = n;
  player.loading = true;
  player.failed = false;
  player.saved = false;
  player.recName = null;
  if (savedObjectUrl) { URL.revokeObjectURL(savedObjectUrl); savedObjectUrl = null; }
  player.follow = { n, a: v };
  audio.src = ayahSrc(r, n, v);
  if (autoplay) {
    const pr = audio.play();
    if (pr && pr.catch) pr.catch(() => { player.loading = false; paintPlayer(); });
  }
  paintPlayer();
  paintTimes();
  return true;
};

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
  /* اسم السورة اللي هتشتغل بعد كده + تعطيل الأزرار في الآخر */
  const nx = nextSurahOf(reciter(), player.n);
  const lbl = $('#p-next-lbl');
  if (lbl) lbl.textContent = nx ? 'التالية: ' + meta.surahs[nx - 1].name : 'آخر المصحف';
  const nxBtn = $('#p-next');
  if (nxBtn) { nxBtn.disabled = !nx; nxBtn.style.opacity = nx ? '' : '.4'; }
  const pv = surahStep(reciter(), player.n, -1);
  const pvBtn = $('#p-prev');
  if (pvBtn) { pvBtn.disabled = !pv; pvBtn.style.opacity = pv ? '' : '.4'; }
}

/* السحب على شريط التقدّم: القراءة بتمشي مع الإصبع */
const scrub = { on: false, a: 0, t: 0 };

function scrollAyahTo(node) {
  if (!node) return;
  const y = node.getBoundingClientRect().top + window.scrollY - 96;
  window.scrollTo(0, Math.max(0, y));
}

function highlightOnly(a) {
  document.querySelectorAll('.v.is-playing').forEach((v) => v.classList.remove('is-playing'));
  const span = document.getElementById('a' + a);
  if (span) span.classList.add('is-playing');
  return span;
}

/* معاينة وقت السحب من غير ما نلمس الصوت */
function previewAyah(a) {
  if (view.type === 'pdfview') {
    if (typeof window.pdfGotoAyah === 'function' && player.follow) window.pdfGotoAyah(player.follow.n, a, false);
    return;
  }
  scrollAyahTo(highlightOnly(a));
}

function jumpToAyah(a) {
  if (!player.follow) return;
  const r = reciter();
  const n = player.follow.n;
  const total = meta.surahs[n - 1].verses;
  const v = Math.max(1, Math.min(a, total));
  if (!r || !r.ayahBase || !reciterHas(r, n)) return;
  player.follow = { n, a: v };
  audio.src = ayahSrc(r, n, v);
  markAyah(v);
  const pr = audio.play();
  if (pr && pr.catch) pr.catch(() => {});
  paintPlayer();
  paintTimes();
  if (view.type === 'pdfview' && typeof window.pdfGotoAyah === 'function') window.pdfGotoAyah(n, v, false);
}

/* قارئ بملف واحد للسورة: السحب بيحرّك الصوت بالثانية، والقراءة بتتحرك بالنسبة */
function previewByTime(frac) {
  const n = (player.follow && player.follow.n) || player.n;
  if (!n) return;
  const total = meta.surahs[n - 1].verses;
  if (!total) return;
  const a = Math.max(1, Math.min(total, Math.round(frac * (total - 1)) + 1));
  if (view.type === 'pdfview') {
    if (typeof window.pdfGotoAyah === 'function') window.pdfGotoAyah(n, a, false);
    return;
  }
  const span = document.getElementById('a' + a);
  if (!span) return;
  document.querySelectorAll('.v.is-playing').forEach((v) => v.classList.remove('is-playing'));
  scrollAyahTo(span);
}

function paintTimes() {
  const seek = $('#p-seek');
  const cur = $('#p-cur');
  const dur = $('#p-dur');
  if (!seek) return;
  /* قارئ عنده ملف لكل آية: الشريط بيقيس السورة كلها بالآيات */
  if (player.on && !player.generic && player.follow) {
    const total = meta.surahs[player.follow.n - 1].verses;
    if (!scrub.on) {
      const f = total > 1 ? (player.follow.a - 1) / (total - 1) : 0;
      seek.value = String(Math.round(f * 1000));
    }
    cur.textContent = 'آية ' + toAr(scrub.on ? scrub.a : player.follow.a);
    dur.textContent = 'من ' + toAr(total);
    return;
  }
  const d = isFinite(audio.duration) ? audio.duration : 0;
  const t = audio.currentTime || 0;
  dur.textContent = clock(d);
  cur.textContent = clock(scrub.on ? scrub.t : t);
  if (!scrub.on) seek.value = d ? String(Math.round((t / d) * 1000)) : '0';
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
  player.recId = null;
  if (savedObjectUrl) { URL.revokeObjectURL(savedObjectUrl); savedObjectUrl = null; }
  const r = reciter();
  if (r && r.qdcId && reciterHas(r, n)) {
    /* علامة الكلمات: صوت quran.com + توقيت كل كلمة */
    const a0 = Math.max(1, Math.min(fromAyah || 1, meta.surahs[n - 1].verses));
    player.follow = { n, a: a0 };
    player.word = null;
    markAyah(a0);
    wordTimingsFor(r, n).then((wd) => {
      if (!wd || player.n !== n) {
        if (player.n === n) { audio.src = ayahSrc(r, n, a0); const p2 = audio.play(); if (p2 && p2.catch) p2.catch(() => {}); }
        return;
      }
      player.word = wd;
      wordVi = Math.max(0, a0 - 1);
      wordAyah = a0;
      wordIdx = -1;
      audio.src = wd.url;
      const seekMs = (wd.timings[a0 - 1] || {}).timestamp_from || 0;
      const doSeek = () => { if (seekMs > 0) { try { audio.currentTime = seekMs / 1000; } catch (e) {} } audio.removeEventListener('loadedmetadata', doSeek); };
      audio.addEventListener('loadedmetadata', doSeek);
      const p = audio.play();
      if (p && p.catch) p.catch(() => { player.loading = false; paintPlayer(); });
      paintPlayer();
      paintTimes();
    });
  } else if (r && r.ayahBase && reciterHas(r, n)) {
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
  player.generic = { title: title || '', sub: sub || '', url, queue: [] };
  player.btn = btn || null;
  player.loading = true;
  player.failed = false;
  player.saved = false;
  player.recName = null;
  player.recId = null;
  if (savedObjectUrl) { URL.revokeObjectURL(savedObjectUrl); savedObjectUrl = null; }
  audio.src = url;
  const pr = audio.play();
  if (pr && pr.catch) pr.catch(() => { player.loading = false; paintPlayer(); });
  if (btn) btn.innerHTML = ICON.pause;
  paintPlayer();
  paintTimes();
}
window.playGeneric = playGeneric;

/* تشغيل أكتر من ملف ورا بعض (تفسير سورة مثلًا) في نفس المشغّل */
function playGenericList(title, sub, urls, btn) {
  if (!urls || !urls.length) return;
  playGeneric(title, sub, urls[0], btn);
  if (player.generic && player.generic.url === urls[0]) player.generic.queue = urls.slice(1);
}
window.playGenericList = playGenericList;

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
  player.recId = r.id;
  if (savedObjectUrl) { URL.revokeObjectURL(savedObjectUrl); savedObjectUrl = null; }
  audio.src = reciterUrl(r, n);
  const p = audio.play();
  if (p && p.catch) p.catch(() => { player.loading = false; paintPlayer(); });
  paintPlayer();
  paintTimes();
}

/* ---------- زرار قراءة/إيقاف لكل كارت بيتقرأ، مع حفظ مكان الوقوف ---------- */
const readPos = Object.create(null);
const readPaints = [];
let readCur = '';

function readIsOn(url) {
  return !!url && readCur === url && !audio.paused;
}

window.readToggle = function (url, text, title) {
  if (url) {
    if (readCur === url) {
      if (audio.paused) { const p = audio.play(); if (p && p.catch) p.catch(() => {}); }
      else audio.pause();
      return;
    }
    readPos[readCur] = audio.currentTime || readPos[readCur] || 0;
    player.generic = { title: title || '', sub: 'حمد الدريهم', url: url };
    player.btn = null;
    player.on = true;
    player.loading = true;
    player.failed = false;
    player.recId = null;
    if (savedObjectUrl) { URL.revokeObjectURL(savedObjectUrl); savedObjectUrl = null; }
    audio.src = url;
    readCur = url;
    const resume = readPos[url] || 0;
    const onMeta = () => {
      if (resume > 0) { try { audio.currentTime = resume; } catch (e) {} }
      audio.removeEventListener('loadedmetadata', onMeta);
    };
    audio.addEventListener('loadedmetadata', onMeta);
    const p = audio.play();
    if (p && p.catch) p.catch(() => {});
    paintPlayer();
    return;
  }
  /* مفيش صوت بشري لهذا النص: مفيش زرار، ومش بنشغّل صوت آلي */
};

audio.addEventListener('timeupdate', () => { if (readCur) readPos[readCur] = audio.currentTime; });

window.readButton = function (opts) {
  if (!opts || !opts.url) return null; /* زرار الصوت للتسجيلات البشرية بس */
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'btn small read-btn';
  const paint = () => {
    const on = readIsOn(opts.url);
    b.innerHTML = (typeof ICON !== 'undefined' ? (on ? ICON.pause : ICON.play) : '') +
      '<span>' + (on ? 'إيقاف' : 'استماع') + '</span>';
    b.classList.toggle('is-on', on);
  };
  b.addEventListener('click', () => {
    window.readToggle(opts.url, opts.text, opts.title);
    setTimeout(paint, 200);
  });
  if (window.onCardListenChange) window.onCardListenChange(paint);
  readPaints.push(paint);
  audio.addEventListener('play', paint);
  audio.addEventListener('pause', paint);
  paint();
  return b;
};

/* ---------- زرار الاستماع في كروت القراء: تشغيل/إيقاف ---------- */
const cardListeners = new Set();
function paintCardButtons() {
  cardListeners.forEach((fn) => { try { fn(); } catch (e) {} });
}
window.onCardListenChange = (fn) => { cardListeners.add(fn); return () => cardListeners.delete(fn); };
window.clearCardListeners = () => cardListeners.clear();
window.cardIsPlaying = (recId, n) => !!(
  !audio.paused && player.on && !player.failed && !player.generic
  && player.recId === recId && player.n === n
);
window.cardTogglePlay = () => {
  if (audio.paused) { const pr = audio.play(); if (pr && pr.catch) pr.catch(() => {}); }
  else audio.pause();
};
['play', 'pause', 'ended', 'playing', 'loadstart', 'emptied'].forEach((ev) => audio.addEventListener(ev, paintCardButtons));

function stopAudio() {
  if (player.btn) { player.btn.innerHTML = ICON.play; player.btn = null; }
  player.generic = null;
  if (savedObjectUrl) { URL.revokeObjectURL(savedObjectUrl); savedObjectUrl = null; }
  player.saved = false;
  player.recName = null;
  player.recId = null;
  audio.pause();
  audio.removeAttribute('src');
  audio.load();
  player.word = null;
  paintWord(0, 0);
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
  if (player.generic && player.generic.queue && player.generic.queue.length) {
    const next = player.generic.queue.shift();
    player.generic.url = next;
    audio.src = next;
    const pr = audio.play();
    if (pr && pr.catch) pr.catch(() => {});
    paintPlayer();
    return;
  }
  if (player.word) {
    player.word = null;
    paintWord(0, 0);
    markAyah(0);
    paintPlayer();
    return;
  }
  /* التشغيل المتواصل: أول ما السورة تخلص، اللي بعدها تشتغل لوحدها بنفس القارئ */
  if (!player.generic && !player.follow && player.cont !== false) {
    const rr = reciter();
    const nx = rr ? nextSurahOf(rr, player.n) : 0;
    if (nx) { playSurah(nx); return; }
  }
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
    /* خلصنا آخر آية في السورة: نكمّل للسورة اللي بعدها */
    if (player.cont !== false) {
      const rr2 = reciter();
      const nx2 = rr2 ? nextSurahOf(rr2, player.n) : 0;
      if (nx2) { playSurah(nx2); return; }
    }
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

/* جوه WebView التحميل بالـblob مش بيوصل؛ بنسلّم الملف للتطبيق كرابط مباشر */
function inWebView() {
  return /; wv\)/.test(navigator.userAgent || '');
}

async function dlToggle(url, filename, btn, mime) {
  if (inWebView()) {
    const a = document.createElement('a');
    a.href = url;
    a.setAttribute('download', filename || '');
    document.body.appendChild(a);
    a.click();
    a.remove();
    return;
  }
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

/* ---------- تنقّل: الرجوع بيرجع للصفحة اللي جيت منها بالظبط ---------- */

/* كل دخول جديد جوه الموقع بياخد رقم في history.state؛ الرجوع بيرجّع رقم أصغر،
   فالرابط بيعرف هل فيه صفحة سابقة في نفس الموقع ولا لأ. */
(function initBackDepth() {
  window.__miDepth = -1;
  function stamp() {
    let i;
    const st = history.state;
    if (st && typeof st.__mi === 'number') {
      i = st.__mi;
    } else {
      i = (window.__miDepth >= 0 ? window.__miDepth : -1) + 1;
      try {
        const next = {};
        if (st) for (const k in st) next[k] = st[k];
        next.__mi = i;
        history.replaceState(next, '');
      } catch (e) { /* بعض المتصفحات بتمنع replaceState — بنكمل بالحساب الداخلي */ }
    }
    window.__miDepth = i;
  }
  window.__miStamp = stamp;
  window.addEventListener('hashchange', stamp);
  window.addEventListener('popstate', function () { setTimeout(stamp, 0); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', stamp);
  else stamp();
})();

/* رابط «رجوع»: بيرجع للصفحة السابقة في نفس الموقع، ولو مفيش سابقة بيروح على البديل */
function backTo(fallback, label) {
  const href = (fallback && String(fallback).charAt(0) === '#') ? fallback : '#/';
  const a = el('a', 'back-link', label || (href === '#/' ? '→ الرئيسية' : '→ رجوع'));
  a.href = href;
  a.addEventListener('click', function (e) {
    if (window.__miDepth > 0) { e.preventDefault(); history.back(); }
  });
  return a;
}
window.backTo = backTo;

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
  /* أزرار حجم الخط بقت جوه كارت السورة */
  const fs = $('#font-controls');
  if (fs) fs.hidden = true;

  if (match) {
    const n = +match[1];
    if (n >= 1 && n <= 114) {
      renderSurah(n, +(params.get('a') || 0));
      return;
    }
  }
  if (path === '/admin') {
    if (typeof window.renderAdmin === 'function') { window.renderAdmin(); return; }
    if (!window.__adminLoading) {
      window.__adminLoading = true;
      const sc = document.createElement('script');
      sc.src = 'assets/admin.js';
      sc.onload = () => { window.__adminLoaded = true; window.renderAdmin(); };
      document.head.appendChild(sc);
    }
    return;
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
  page.appendChild(backTo('#/quran', '→ رجوع'));

  const intro = el('section', 'intro');
  const rule = el('div', 'rule');
  rule.appendChild(el('span'));
  intro.appendChild(rule);
  const bis = el('p', 'bismillah');
  bis.textContent = meta.bismillah;
  intro.appendChild(bis);
  page.appendChild(intro);

  /* اتشال بلوك «أكمل القراءة» وبلوك «تحميل الصوتيات» من فوق */
  const head = el('div', 'section-head');
  head.appendChild(el('h2', null, 'السور'));
  const count = el('span', 'count');
  ['١١٤ سورة', '٣٠ جزءًا', '٦٠ حزبًا', verseLabel(6236)].forEach((t, i) => {
    if (i) count.appendChild(el('span', 'cnt-dot', '·'));
    count.appendChild(el('span', 'cnt-i', t));
  });
  head.appendChild(count);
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

/* نص آية من السورة المحمّلة — بستخدمه في شيت التفسير */
window.ayahTextOf = async function (n, a) {
  try {
    const d = await getSurah(n);
    return (d && d.v && d.v[a - 1]) || '';
  } catch (e) { return ''; }
};

/* قايمة الخطوط: شيت من تحت بشكل الموقع */
function openFontSheet(onPick) {
  const oldSheet = document.querySelector('.sheet');
  if (oldSheet) oldSheet.remove();
  const sheet = el('div', 'sheet');
  const panel = el('div', 'sheet-panel font-sheet');
  const head = el('div', 'sheet-head');
  head.appendChild(el('span', 'sheet-where', 'نوع الخط'));
  const close = el('button', 'sheet-close', '✕');
  close.type = 'button';
  close.setAttribute('aria-label', 'إغلاق');
  close.addEventListener('click', () => sheet.remove());
  head.appendChild(close);
  panel.appendChild(head);
  const cur = document.documentElement.getAttribute('data-quran-font') || 'amiri';
  QURAN_FONTS.forEach((f) => {
    const b = el('button', 'font-opt' + (f.id === cur ? ' is-on' : ''), f.name);
    b.type = 'button';
    b.setAttribute('data-f', f.id);
    b.addEventListener('click', () => {
      applyQuranFont(f.id);
      sheet.remove();
      if (onPick) onPick();
    });
    panel.appendChild(b);
  });
  const openedAt = Date.now();
  sheet.addEventListener('click', (e) => { if (e.target === sheet && Date.now() - openedAt > 300) sheet.remove(); });
  sheet.appendChild(panel);
  document.body.appendChild(sheet);
}
window.openFontSheet = openFontSheet;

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

  /* رجوع في صفحة القراءة: بيرجع للصفحة اللي جيت منها */
  const backRow = el('div', 'reader-back');
  backRow.appendChild(backTo('#/quran/read', '→ رجوع'));
  reader.appendChild(backRow);

  /* header */
  const head = el('header', 'surah-head');
  head.appendChild(el('span', 'surah-no', toAr(info.n)));
  head.appendChild(el('h1', null, `سورة ${info.name}`));
  head.appendChild(el('p', 'surah-meta', `${info.type} · ${verseLabel(info.verses)}`));
  /* البسملة بتتحط بعد زرار «استماع» (تحته) */
  let bisEl = null;
  if (info.bis) {
    bisEl = el('p', 'bismillah');
    bisEl.textContent = meta.bismillah;
  }

  /* صف علوي جوه الكارت: تنويه التفسير على جنب، ونوع الخط + تكبير/تصغير الخط على الجنب التاني */
  const topRow = el('div', 'surah-top');
  topRow.appendChild(el('span', 'surah-note', 'للتفسير اضغط على رقم الآية'));
  const stGroup = el('div', 'st-group');
  topRow.appendChild(stGroup);

  /* تكبير/تصغير الخط: نفس أزرار الشريط العلوي بالظبط */
  const fsCard = el('div', 'fs fs-card');
  fsCard.setAttribute('role', 'group');
  fsCard.setAttribute('aria-label', 'حجم الخط');
  const fsMinus = el('button', null, 'أ−');
  fsMinus.type = 'button';
  fsMinus.setAttribute('aria-label', 'تصغير الخط');
  const fsPlus = el('button', null, 'أ+');
  fsPlus.type = 'button';
  fsPlus.setAttribute('aria-label', 'تكبير الخط');
  const syncFs = () => {
    const m = document.getElementById('fs-minus');
    const pl = document.getElementById('fs-plus');
    if (m) fsMinus.disabled = m.disabled;
    if (pl) fsPlus.disabled = pl.disabled;
  };
  fsMinus.addEventListener('click', () => {
    const m = document.getElementById('fs-minus');
    if (m && !m.disabled) { m.click(); syncFs(); }
  });
  fsPlus.addEventListener('click', () => {
    const pl = document.getElementById('fs-plus');
    if (pl && !pl.disabled) { pl.click(); syncFs(); }
  });
  fsCard.append(fsMinus, fsPlus);
  stGroup.appendChild(fsCard);
  syncFs();

  let syncAvail = null;
  const tools = el('div', 'surah-tools');

  if (typeof QURAN_FONTS !== 'undefined') {
    /* اختيار الخط: زرار صغير، والقايمة بتنزل من تحت بخلفية الموقع (مش قائمة المتصفح البيضاء) */
    const facePick = el('button', 'rec-pick font-pick', null);
    facePick.type = 'button';
    facePick.setAttribute('aria-label', 'نوع الخط');
    /* شيب صغير على الجنب بيكتب اسم الخط المختار، والدوسة بتنزّل القايمة */
    const nm = el('span', 'fp-chip', '');
    const faceName = () => {
      const id = document.documentElement.getAttribute('data-quran-font') || 'amiri';
      const f = QURAN_FONTS.filter((x) => x.id === id)[0] || QURAN_FONTS[0];
      nm.textContent = f.name;
    };
    faceName();
    facePick.append(nm);
    facePick.addEventListener('click', () => openFontSheet(faceName));
    stGroup.insertBefore(facePick, fsCard);
  }
  head.prepend(topRow);

  const acts = el('div', 'surah-acts');
  const playAll = el('button', 'btn gold rc-listen', null);
  playAll.type = 'button';
  playAll.addEventListener('click', () => {
    if (player.on && player.n === n && !player.generic) {
      if (audio.paused) audio.play().catch(() => {}); else audio.pause();
      return;
    }
    const go = (rid) => {
      reciterId = rid;
      store.set('quran.reciter', rid);
      if (reciterHas(reciter(), n)) playSurah(n);
    };
    if (typeof window.openReciterPicker === 'function') window.openReciterPicker(reciter().id, (x) => go(x.id));
    else go(reciter().id);
  });
  acts.appendChild(playAll);
  tools.appendChild(acts);

  syncAvail = () => {
    const on = player.on && player.n === n && !player.generic && !audio.paused;
    playAll.innerHTML = (on ? ICON.pause : ICON.play) + '<span>' + (on ? 'إيقاف' : 'استماع') + '</span>';
    playAll.setAttribute('aria-label', (on ? 'إيقاف' : 'استماع') + ' سورة ' + info.name);
    playAll.setAttribute('aria-pressed', on ? 'true' : 'false');
  };
  syncAvail();
  if (window.onCardListenChange) window.onCardListenChange(syncAvail);

  head.appendChild(tools);
  if (bisEl) head.appendChild(bisEl);
  reader.appendChild(head);

  /* verses */
  const body = el('div', 'mushaf');
  const frag = document.createDocumentFragment();
  data.v.forEach((text, i) => {
    const a = i + 1;
    const span = el('span', 'v');
    span.id = 'a' + a;
    span.dataset.a = a;
    let wi = 0;
    String(text).split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) { span.appendChild(document.createTextNode(part)); return; }
      wi++;
      const w = el('span', 'w', part);
      w.dataset.w = String(wi);
      span.appendChild(w);
    });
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
  /* سطر معلومة: الجزء والحزب والصفحة */
  const place = (window.SURAH_PLACE || {})[n];
  if (place) {
    const info = el('div', 'read-info');
    info.appendChild(el('span', null, 'الجزء ' + toAr(place[1])));
    info.appendChild(el('span', 'ri-dot', '·'));
    info.appendChild(el('span', null, 'الحزب ' + toAr(place[2])));
    info.appendChild(el('span', 'ri-dot', '·'));
    info.appendChild(el('span', null, 'صفحة ' + toAr(place[0])));
    reader.insertBefore(info, body);
  }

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

  /* ١ اسم الشيخ في نص الكارت، وجنبه صورته */
  const topRow = el('div', 'rc-toprow');
  const avatar = el('span', 'rc-avatar rc-hue-' + hue);
  const avatarImg = document.createElement('img');
  avatarImg.className = 'rc-avatar-img';
  avatarImg.src = 'assets/portraits/rec-' + r.id + '.jpg';
  avatarImg.alt = '';
  avatarImg.addEventListener('error', () => avatarImg.remove());
  avatar.appendChild(avatarImg);
  topRow.append(el('h1', 'rc-name', r.name), avatar);
  head.appendChild(topRow);

  /* ٢ تغيير القارئ: بلوك ذهبي زي بلوك السورة */
  const picker = el('button', 'rc-pic-tile rc-change-tile');
  picker.type = 'button';
  picker.innerHTML = '<span class="rc-pic-lbl">تغيير القارئ</span><span class="rc-pic-nm">' + r.name.replace(/^الشيخ\s+/, '') + '</span>';
  picker.setAttribute('aria-label', 'تغيير القارئ — الحالي ' + r.name);
  picker.addEventListener('click', () => {
    if (typeof window.openReciterPicker !== 'function') return;
    window.openReciterPicker(r.id, (x) => { location.hash = '#/downloads?r=' + x.id; });
  });
  head.appendChild(picker);

  const avail = reciterSurahs(r) || meta.surahs.map((x) => x.n);
  const urlFor = (n) => reciterUrl(r, n);

  const ctl = el('div', 'rc-ctl');
  const pos = store.get('quran.pos', null);
  let curN = (pos && avail.indexOf(pos.n) >= 0) ? pos.n : avail[0];

  /* ٣ السورة: بلوك بندوس عليه يفتح «كل السور» ونختار */
  const picTile = el('button', 'rc-pic-tile');
  picTile.type = 'button';
  const paintTile = () => {
    const nm = meta.surahs[curN - 1].name;
    picTile.innerHTML = '<span class="rc-pic-lbl">السورة</span><span class="rc-pic-nm">سورة ' + nm + '</span>';
    picTile.setAttribute('aria-label', 'السورة — اختيار السورة، الحالية سورة ' + nm);
  };
  picTile.addEventListener('click', () => {
    if (typeof window.openSurahPicker !== 'function') return;
    window.openSurahPicker(curN, (s2) => { curN = s2.n; paintTile(); paintDl(); });
  });
  ctl.appendChild(picTile);

  /* ٤ تحميل بس */
  const btns = el('div', 'rc-btns');
  const dlBtn = el('button', 'btn gold rc-dl', null);
  dlBtn.type = 'button';
  btns.appendChild(dlBtn);

  /* تحت زرار التحميل: تحمّل صوت ولا PDF */
  let fmt = 'audio';
  const fmtRow = el('div', 'rc-fmt');
  const fmtAudio = el('button', 'rc-fmt-btn is-on', null);
  fmtAudio.type = 'button';
  fmtAudio.innerHTML = ICON.download + '<span>صوت</span>';
  const fmtPdf = el('button', 'rc-fmt-btn', null);
  fmtPdf.type = 'button';
  fmtPdf.innerHTML = ICON.book + '<span>PDF</span>';
  fmtRow.append(fmtAudio, fmtPdf);
  ctl.appendChild(btns);
  ctl.appendChild(fmtRow);

  const curName = () => meta.surahs[curN - 1].name;
  const paintDl = () => {
    const isPdf = fmt === 'pdf';
    dlBtn.innerHTML = (isPdf ? ICON.book : ICON.download) + '<span>' + (isPdf ? 'تحميل PDF' : 'تحميل صوت') + '</span>';
    dlBtn.setAttribute('aria-label', (isPdf ? 'تحميل سورة ' : 'تحميل صوت سورة ') + curName() + (isPdf ? ' PDF' : ' بصوت ' + r.name));
    fmtAudio.classList.toggle('is-on', !isPdf);
    fmtPdf.classList.toggle('is-on', isPdf);
    fmtAudio.setAttribute('aria-pressed', isPdf ? 'false' : 'true');
    fmtPdf.setAttribute('aria-pressed', isPdf ? 'true' : 'false');
  };
  fmtAudio.addEventListener('click', () => { fmt = 'audio'; paintDl(); });
  fmtPdf.addEventListener('click', () => { fmt = 'pdf'; paintDl(); });
  dlBtn.addEventListener('click', () => {
    const n = curN;
    if (fmt === 'pdf') {
      const part = pdfPartFor(n);
      const a = document.createElement('a');
      a.href = 'data/pdf/quran-' + part + '.pdf';
      a.setAttribute('download', 'المصحف — الجزء ' + toAr(part) + ' — مشكاة.pdf');
      document.body.appendChild(a);
      a.click();
      a.remove();
      return;
    }
    if (reciterHas(r, n)) downloadSurah(n, dlBtn, r);
  });
  paintTile();
  paintDl();
  head.appendChild(ctl);
  page.appendChild(head);




  /* الكارت بس في الصفحة — من غير قائمة السور */
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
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
    history.replaceState(history.state, '', q.trim() ? `#/search?q=${encodeURIComponent(q.trim())}` : '#/search');
    clearTimeout(timer);
    timer = setTimeout(() => run(q), 220);
  });

  run(query);
  if (!query) input.focus();
}

/* ---------- chrome ---------- */

/* ---------- باب لوحة التحكم: تلات ضغطات على كلمة «مشكاة» في النص ---------- */
function wireAdminWord() {
  /* الباب كله في content.js — بيغطي الكلمة الكبيرة والصغيرة */
}

function wireChrome() {
  wireAdminWord();
  $('#theme-toggle').addEventListener('click', () => {
    const now = document.documentElement.getAttribute('data-theme');
    setTheme(now === 'dark' ? 'light' : 'dark', { manual: true });
  });
  $('#fs-minus').addEventListener('click', () => { fontIndex--; applyFont(); });
  $('#fs-plus').addEventListener('click', () => { fontIndex++; applyFont(); });

  $('#p-toggle').addEventListener('click', () => {
    if (!player.on || player.failed) return;
    if (audio.paused) audio.play(); else audio.pause();
  });
  $('#p-close').addEventListener('click', stopAudio);
  /* السورة السابقة / التالية من المشغّل نفسه */
  const pNext = $('#p-next');
  if (pNext) pNext.addEventListener('click', () => {
    if (!player.on) return;
    const nx = nextSurahOf(reciter(), player.n);
    if (nx) playSurah(nx);
  });
  const pPrev = $('#p-prev');
  if (pPrev) pPrev.addEventListener('click', () => {
    if (!player.on) return;
    const pv = surahStep(reciter(), player.n, -1);
    if (pv) playSurah(pv);
  });
  /* السهم بينقل صفحة كاملة: أول آية في الصفحة الجديدة، وصوتها معاها */
  const topOffset = () => {
    const bar = document.querySelector('.topbar') || document.querySelector('header');
    const h = bar ? bar.getBoundingClientRect().height : 0;
    return Math.round((h || 72) + 10);
  };
  const scrollAyahTop = (node) => {
    if (!node) return;
    const y = node.getBoundingClientRect().top + window.scrollY - topOffset();
    try { window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' }); } catch (e) { window.scrollTo(0, Math.max(0, y)); }
  };
  const step = (dir) => {
    /* في عارض الـPDF الأسهم بتقلّب صفحات الملف */
    if (view && view.type === 'pdfview' && typeof window.__pdfStep === 'function') { window.__pdfStep(dir); return; }
    const all = [...document.querySelectorAll('.v')];
    if (!all.length) {
      /* أناشيد: السهم بينقل للنشيد اللي قبل/بعد في نفس الكارت */
      if (player.on && player.generic && player.queue && player.queue.list) {
        const q = player.queue;
        const j = q.i + dir;
        if (j >= 0 && j < q.list.length) {
          q.i = j;
          const tr = q.list[j];
          if (typeof playGeneric === 'function') playGeneric(tr.t, q.name, tr.u, null);
        }
        return;
      }
      /* مش في صفحة القراءة: السهم بينقل للسورة اللي قبل/بعد عند نفس القارئ */
      if (player.on && player.n && !player.generic && meta) {
        const r = (meta.reciters || []).find((x) => x.id === player.recId) || reciter();
        if (!r) return;
        const list = reciterSurahs(r) || meta.surahs.map((_, i) => i + 1);
        let pos = list.indexOf(player.n);
        if (pos < 0) pos = 0;
        const nextN = list[Math.min(list.length - 1, Math.max(0, pos + dir))];
        if (nextN && nextN !== player.n) playSurahByReciter(nextN, r);
      }
      return;
    }
    const pages = ayatPages(all);
    if (pages.length < 2) return;
    /* الآية اللي بنحسب منها الصفحة: اللي شغالة، أو اللي متلوّنة، أو أول آية باينة */
    let idx = -1;
    if (player.on && player.follow) idx = player.follow.a - 1;
    if (idx < 0 || idx >= all.length) {
      const marked = document.querySelector('.v.is-playing');
      if (marked) idx = all.indexOf(marked);
    }
    if (idx < 0 || idx >= all.length) {
      const cut = topOffset() + 8;
      idx = 0;
      for (let i = 0; i < all.length; i++) {
        if (all[i].getBoundingClientRect().bottom > cut) { idx = i; break; }
      }
    }
    let pi = 0;
    for (let i = 0; i < pages.length; i++) {
      if (idx >= pages[i][0] && idx <= pages[i][1]) { pi = i; break; }
    }
    const target = Math.min(pages.length - 1, Math.max(0, pi + dir));
    if (target === pi) return;
    const a = pages[target][0] + 1;
    const node = all[a - 1];
    const r = reciter();
    if (player.on && !player.generic && r && r.ayahBase && player.follow) {
      const total = meta.surahs[player.follow.n - 1].verses;
      if (a >= 1 && a <= total) {
        player.follow = { n: player.follow.n, a };
        audio.src = ayahSrc(r, player.follow.n, a);
        markAyah(a);
        const pr = audio.play();
        if (pr && pr.catch) pr.catch(() => {});
        paintPlayer();
        setTimeout(() => scrollAyahTop(node), 90);
        return;
      }
    }
    /* قارئ من غير تلاوة آية-آية: بنحرّك القراءة بس والصوت بيكمل زي ما هو */
    all.forEach((v) => v.classList.remove('is-playing'));
    if (node) node.classList.add('is-playing');
    scrollAyahTop(node);
  };

  const seek = $('#p-seek');
  seek.addEventListener('input', () => {
    const frac = Number(seek.value) / 1000;
    scrub.on = true;
    if (player.on && !player.generic && player.follow) {
      const total = meta.surahs[player.follow.n - 1].verses;
      scrub.a = Math.max(1, Math.min(total, Math.round(frac * (total - 1)) + 1));
      $('#p-cur').textContent = 'آية ' + toAr(scrub.a);
      previewAyah(scrub.a);
      return;
    }
    if (!isFinite(audio.duration) || !audio.duration) return;
    scrub.t = frac * audio.duration;
    $('#p-cur').textContent = clock(scrub.t);
    previewByTime(frac);
  });
  seek.addEventListener('change', () => {
    const frac = Number(seek.value) / 1000;
    const wasAyah = player.on && !player.generic && player.follow;
    scrub.on = false;
    if (wasAyah) {
      jumpToAyah(scrub.a || player.follow.a);
      return;
    }
    if (isFinite(audio.duration) && audio.duration) audio.currentTime = frac * audio.duration;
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
  /* محتوى اللوحة (اسم/ألوان/بطاقات) بيتجاب في الخلفية ومش بيمنع فتح الصفحة */
  if (typeof loadSiteContent === 'function') {
    loadSiteContent().then(() => {
      if (typeof applySiteContent === 'function') applySiteContent();
      /* التعديلات بتوصل بعد أول رسم: أعد رسم أي شاشة بتقرا من مستند المحتوى */
      const NEEDS_CONTENT = ['reciters', 'downloads', 'nasheed', 'munshid', 'lessons', 'sheikh', 'home', 'index', 'anbiya', 'seerah'];
      if (view && NEEDS_CONTENT.indexOf(view.type) > -1) route();
    });
  }

  try {
    meta = await getJSON('data/meta.json');
    window.meta = meta;
  } catch (e) {
    app.replaceChildren(el('div', 'notice', 'تعذّر تحميل بيانات الموقع. تحقّق من الاتصال ثم أعد تحميل الصفحة.'));
    return;
  }
  const hidden = (window.SITE_CONTENT && SITE_CONTENT.hiddenReciters) || [];
  if (hidden.length) {
    meta.reciters = meta.reciters.filter((r) => hidden.indexOf(r.id) === -1);
  }
  /* لو التعديلات وصلت قبل بيانات الموقع، طبّقها دلوقتي قبل أول رسم */
  if (typeof applyRecitersOverride === 'function') applyRecitersOverride();
  if (!meta.reciters.some((r) => r.id === reciterId)) reciterId = meta.reciters[0].id;

  route();
  a2hsHint();
}

/* تلميح «أضف إلى الشاشة الرئيسية» — آيفون سفاري بس، مرة واحدة، وقابل للإغلاق */
function a2hsHint() {
  if ((location.hash || '').indexOf('#/admin') === 0) return;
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
