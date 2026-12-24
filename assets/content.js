/* محتوى الموقع القابل للتعديل من لوحة التحكم.
   المصدر: Worker «مشكاة» — قراءة عامة، والحفظ بكلمة سر من اللوحة. */

const CONTENT_API = 'https://mishkah-content.mahmoud-raghy.workers.dev';
const SITE_CONTENT = {
  doc: null,
  name: '',
  colors: {},
  subjects: {},
  hiddenReciters: [],
  reciterNames: {},
  loaded: false,
};

function applySiteName(name) {
  if (!name) return;
  document.querySelectorAll('.brand-text').forEach((n) => { n.textContent = name; });
  const t = document.title || '';
  const i = t.indexOf('—');
  if (i > -1) document.title = t.slice(0, i).trim() + ' — ' + name;
  else if (t) document.title = t + ' — ' + name;
}

function applySiteColors(c) {
  if (!c) return;
  const root = document.documentElement;
  const map = { bg: '--bg', surface: '--surface', primary: '--primary', accent: '--accent', text: '--ink' };
  Object.keys(map).forEach((k) => {
    if (c[k]) root.style.setProperty(map[k], c[k]);
  });
}

function applySiteTexts(d) {
  if (d.tagline) {
    document.querySelectorAll('.brand-tag, .site-tag').forEach((n) => { n.textContent = d.tagline; });
  }
  if (d.ticker) {
    document.querySelectorAll('.salat-line, .ticker-text').forEach((n) => { n.textContent = d.ticker; });
  }
}

function applySiteContent() {
  const d = SITE_CONTENT.doc || {};
  applySiteName(SITE_CONTENT.name || d.name);
  applySiteColors(SITE_CONTENT.colors);
  applySiteTexts(d);
}

const CONTENT_CACHE_KEY = 'mishkah.content.v1';

function saveContentCache(raw) {
  try { localStorage.setItem(CONTENT_CACHE_KEY, JSON.stringify(raw)); } catch (e) { /* ignore */ }
}

function restoreContentCache() {
  if (SITE_CONTENT.loaded) return false;
  try {
    const t = localStorage.getItem(CONTENT_CACHE_KEY);
    if (!t) return false;
    const raw = JSON.parse(t);
    if (!raw || typeof raw !== 'object') return false;
    mergeContent(raw, true);
    return true;
  } catch (e) { return false; }
}

function mergeContent(raw, fromCache) {
  if (!raw || typeof raw !== 'object') return;
  if (!fromCache) saveContentCache(raw);
  SITE_CONTENT.doc = raw;
  SITE_CONTENT.name = typeof raw.name === 'string' ? raw.name : '';
  SITE_CONTENT.colors = raw.colors && typeof raw.colors === 'object' ? raw.colors : {};
  SITE_CONTENT.subjects = raw.subjects && typeof raw.subjects === 'object' ? raw.subjects : {};
  SITE_CONTENT.hiddenReciters = Array.isArray(raw.hiddenReciters) ? raw.hiddenReciters : [];
  SITE_CONTENT.reciterNames = raw.reciterNames && typeof raw.reciterNames === 'object' ? raw.reciterNames : {};
  SITE_CONTENT.loaded = true;
}

function loadSiteContent() {
  const url = CONTENT_API + '/content?_=' + Date.now();
  return fetch(url, { cache: 'no-store' })
    .then((r) => r.json())
    .then((j) => {
      let doc = null;
      if (j && j.content && typeof j.content === 'object') doc = j.content;
      else if (j && j.document === 'mishkah') doc = j;
      if (doc) mergeContent(doc);
      /* لو الوركر رجّع مستند فاضي: استخدم آخر نسخة سليمة محفوظة عندنا */
      else restoreContentCache();
      applySiteContent();
      if (typeof applyRecitersOverride === 'function') applyRecitersOverride();
      return SITE_CONTENT;
    })
    .catch(() => {
      restoreContentCache();
      applySiteContent();
      if (typeof applyRecitersOverride === 'function') applyRecitersOverride();
      return SITE_CONTENT;
    });
}
window.SITE_CONTENT = SITE_CONTENT;
window.loadSiteContent = loadSiteContent;
window.applySiteContent = applySiteContent;

/* تسمية القارئ بعد تعديل الاسم من اللوحة */
function reciterDisplayName(r) {
  const custom = r && SITE_CONTENT.reciterNames && SITE_CONTENT.reciterNames[r.id];
  return custom || (r && r.name) || '';
}
window.reciterDisplayName = reciterDisplayName;

/* ---------- طبقة التعديلات فوق بيانات الموقع ---------- */

function docNow() { return (window.SITE_CONTENT && SITE_CONTENT.doc) || {}; }

function itemKey(it) { return (it && (it.y || it.u || it.t)) || ''; }

function applyItems(list, ov) {
  let out = (list || []).slice();
  if (!ov) return out;
  const hidden = new Set(ov.hidden || []);
  if (hidden.size) out = out.filter((it) => !hidden.has(itemKey(it)));
  (ov.extra || []).forEach((x) => {
    if (!x || !itemKey(x)) return;
    out.push(Object.assign({ k: x.k || (x.y ? 'video' : 'audio') }, x));
  });
  const order = ov.order || [];
  if (order.length) {
    const idx = new Map(order.map((k, i) => [k, i]));
    out.sort((a, b) => {
      const ia = idx.has(itemKey(a)) ? idx.get(itemKey(a)) : 1e6;
      const ib = idx.has(itemKey(b)) ? idx.get(itemKey(b)) : 1e6;
      return ia - ib;
    });
  }
  return out;
}

function applyGroups(list, ov, itemsKey) {
  let out = (list || []).slice();
  if (!ov) return out;
  const hidden = new Set(ov.hidden || []);
  if (hidden.size) out = out.filter((g) => !hidden.has(g.id));
  (ov.extra || []).forEach((g) => { if (g && g.id) out.push(g); });
  const order = ov.order || [];
  if (order.length) {
    const idx = new Map(order.map((k, i) => [k, i]));
    out.sort((a, b) => {
      const ia = idx.has(a.id) ? idx.get(a.id) : 1e6;
      const ib = idx.has(b.id) ? idx.get(b.id) : 1e6;
      return ia - ib;
    });
  }
  const per = ov.items || {};
  out = out.map((g) => {
    const o = per[g.id];
    if (!o) return g;
    const copy = Object.assign({}, g);
    copy[itemsKey] = applyItems(g[itemsKey] || [], o);
    return copy;
  });
  return out;
}

function applyLessonsOverride(data) {
  if (!data) return data;
  const ov = docNow().lessons || {};
  return { sheikhs: applyGroups(data.sheikhs || [], ov, 'lessons') };
}
window.applyLessonsOverride = applyLessonsOverride;

function applyNasheedOverride(data) {
  if (!data) return data;
  const ov = docNow().nasheed || {};
  return { munshids: applyGroups(data.munshids || [], ov, 'tracks') };
}
window.applyNasheedOverride = applyNasheedOverride;

function applyRecitersOverride() {
  const meta = window.meta;
  if (!meta || !Array.isArray(meta.reciters)) return;
  if (!Array.isArray(window.__recitersRaw) || !window.__recitersRaw.length) {
    window.__recitersRaw = meta.reciters.slice();
  }
  const d = docNow();
  let list = window.__recitersRaw.slice();
  const hidden = new Set(d.hiddenReciters || []);
  if (hidden.size) list = list.filter((r) => !hidden.has(r.id));
  (d.extraReciters || []).forEach((r) => { if (r && r.id && r.base) list.push(r); });
  const order = d.recitersOrder || [];
  if (order.length) {
    const idx = new Map(order.map((k, i) => [k, i]));
    list.sort((a, b) => {
      const ia = idx.has(a.id) ? idx.get(a.id) : 1e6;
      const ib = idx.has(b.id) ? idx.get(b.id) : 1e6;
      return ia - ib;
    });
  }
  meta.reciters = list;
}
window.applyRecitersOverride = applyRecitersOverride;

function orderedKeys(defaults) {
  const ov = docNow().homeOrder;
  if (!Array.isArray(ov) || !ov.length) return defaults;
  const idx = new Map(ov.map((k, i) => [k, i]));
  return defaults.slice().sort((a, b) => {
    const ia = idx.has(a) ? idx.get(a) : 1e6;
    const ib = idx.has(b) ? idx.get(b) : 1e6;
    return ia - ib;
  });
}
window.orderedKeys = orderedKeys;

/* ترتيب أزرار «المزيد» من اللوحة */
function orderedMoreKeys(defaults) {
  const ov = docNow().moreOrder;
  if (!Array.isArray(ov) || !ov.length) return defaults;
  const idx = new Map(ov.map((k, i) => [k, i]));
  return defaults.slice().sort((a, b) => {
    const ia = idx.has(a) ? idx.get(a) : 1e6;
    const ib = idx.has(b) ? idx.get(b) : 1e6;
    return ia - ib;
  });
}
window.orderedMoreKeys = orderedMoreKeys;

/* ---------- الدخول للوحة: ثلاث ضغطات على «مشكاة» ---------- */

(function wireTripleTap() {
  /* الكلمة الكبيرة في الرئيسية (.mh-name) والكلمة الصغيرة في الشريط (.brand) والاتنين بيشتغلوا */
  const SEL = '.mh-name, .mh-mark, .mh-logo, .brand, .brand-text, [data-admin-word]';
  let hits = 0;
  let timer = null;

  function fire() {
    hits = 0;
    clearTimeout(timer);
    if (!window.__adminLoaded) {
      const s = document.createElement('script');
      s.src = 'assets/admin.js';
      s.onload = () => { window.__adminLoaded = true; location.hash = '#/admin'; };
      s.onerror = () => { location.hash = '#/admin'; };
      document.head.appendChild(s);
      return;
    }
    location.hash = '#/admin';
  }

  function mark() {
    document.querySelectorAll(SEL).forEach((n) => {
      n.style.cursor = 'pointer';
      n.style.webkitTapHighlightColor = 'transparent';
      n.style.touchAction = 'manipulation';
    });
  }

  document.addEventListener('click', (e) => {
    const word = e.target.closest && e.target.closest(SEL);
    if (!word) return;
    /* الضغطات دي مش بتودّي للرئيسية ولا بتعمل أي تنقّل */
    e.preventDefault();
    e.stopPropagation();
    hits += 1;
    clearTimeout(timer);
    if (hits >= 3) { fire(); return; }
    timer = setTimeout(() => { hits = 0; }, 1500);
  }, true);

  window.addEventListener('hashchange', () => { hits = 0; clearTimeout(timer); });
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mark);
  } else {
    mark();
  }
})();
