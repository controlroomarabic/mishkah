'use strict';

/* =========================================================================
   Sections: home, tafsir, hadith, adhkar, duas, tasbih
   Loaded after app.js and reuses its helpers (meta, el, store, app, ...).
   ========================================================================= */

const HOME_SECTIONS = [
  { href: '#/quran',   key: 'quran',   title: 'القرآن الكريم',         sub: '١١٤ سورة بالرسم العثماني' },
  { href: '#/hadith',  key: 'hadith',  title: 'الأحاديث',             sub: 'عشرة كتب · ٣٦ ألف حديث' },
  { href: '#/adhkar',  key: 'adhkar',  title: 'أذكار الصباح والمساء', sub: 'بالعدّ والتكرار' },
  { href: '#/duas',    key: 'duas',    title: 'أدعية',                sub: 'من حصن المسلم' },
  { href: '#/tasbih',  key: 'tasbih',  title: 'المسبحة',              sub: 'عدّاد تسبيح' },
];

const SEC_ICON = {
  quran: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M4 5.5A2 2 0 0 1 6 3.5h5v17H6a2 2 0 0 1-2-2v-13Z"/><path d="M20 5.5a2 2 0 0 0-2-2h-5v17h5a2 2 0 0 0 2-2v-13Z"/></svg>',
  tafsir: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5V6a2 2 0 0 1 2-2h11.5"/><path d="M6 17h14V4.5H8.5"/><path d="M6 17v2.5h13"/><path d="M10 8.5h6M10 11.5h4"/></svg>',
  hadith: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5h12v17l-6-3.5-6 3.5v-17Z"/><path d="M9.5 8h5M9.5 11.5h5"/></svg>',
  adhkar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a7 7 0 1 0 10.5 10.5Z"/><path d="M17 4.2l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6z"/></svg>',
  duas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 20c-2.5 0-4-1.8-4-4.2 0-2.8 2.2-4.3 3.4-6.3.9-1.5 1.2-3.4 1.2-4.5 0-1 .8-1.8 1.7-1.8.9 0 1.6.7 1.6 1.7 0 1.6-.7 3-.7 4.4 0 .8.4 1.2 1.1 1.2H16"/><path d="M16 20c2.5 0 4-1.8 4-4.2 0-1.6-.6-2.7-1.3-3.8"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5v11m0 0 4-4m-4 4-4-4M4.5 17.5v1a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-1"/></svg>',
  pdf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M7 3.5h7l4 4v13H7v-17Z"/><path d="M14 3.5v4h4"/><path d="M9.5 13h5M9.5 16h5"/></svg>',
  tasbih: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="13" r="7"/><circle cx="12" cy="6" r="1.6"/><circle cx="6" cy="9.5" r="1.4"/><circle cx="18" cy="9.5" r="1.4"/><circle cx="7" cy="16" r="1.4"/><circle cx="17" cy="16" r="1.4"/></svg>',
  anbiya: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 3.2l2.1 5.1 5.5.4-4.2 3.6 1.3 5.4L12 14.9l-4.7 2.8 1.3-5.4L4.4 8.7l5.5-.4L12 3.2Z"/><path d="M6 20.5h12"/></svg>',
  listen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4.6 15.2v-3.1a7.4 7.4 0 0 1 14.8 0v3.1"/><rect x="2.9" y="14" width="4.2" height="6.4" rx="2.1"/><rect x="16.9" y="14" width="4.2" height="6.4" rx="2.1"/></svg>',
  lessons: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2.8" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0"/><path d="M12 18v3M8.5 21h7"/></svg>',
};

/* ---------- shared bits ---------- */

function sectionHead(title, sub, back) {
  const head = el('div', 'sec-head');
  if (back) {
    head.appendChild(backTo(back, back === '#/' ? '→ الرئيسية' : '→ رجوع'));
  }
  head.appendChild(el('h1', null, title));
  if (sub) head.appendChild(el('p', 'sec-sub', sub));
  return head;
}

/* شبكة كروت زخرفية: بانر فيه الاسم + أيقونة تحته — تُستخدم في كل مجموعات اللينكات السريعة */
function ornGrid(items) {
  const grid = el('div', 'orn-grid');
  grid.classList.toggle('span-last', items.length % 3 === 1);
  items.forEach((it) => {
    if (it.img) {
      const a = el('a', 'orn-card orn-card-img' + (it.inBanner ? ' orn-in-banner' : ''));
      a.href = it.href;
      const banner = el('span', 'orn-card-banner');
      const im = document.createElement('img');
      im.className = 'orn-img';
      applyCardArt(im, (it.key || (it.img || '').replace('assets/banners/orn-', '').replace('.svg', '')) + '@sq', it.img);
      im.alt = '';
      im.loading = 'lazy';
      im.decoding = 'async';
      banner.appendChild(im);
      /* الاسم جوه البنر نفسه (يستخدمه تاب امساكية رمضان) */
      if (it.inBanner) banner.appendChild(el('span', 'orn-card-name is-in-banner', it.label));
      else a.appendChild(el('span', 'orn-card-name', it.label));
      a.appendChild(banner);
      grid.appendChild(a);
      return;
    }
    const a = el('a', 'orn-card');
    a.href = it.href;
    const banner = el('span', 'orn-card-banner');
    banner.appendChild(el('span', 'orn-card-name', it.label));
    const icon = el('span', 'orn-card-icon');
    if (it.iconImg) {
      /* مكان الأيقونة: صورة ٦١×٥٨ — الأيقونة المرسومة تفضل ظاهرة لحد ما الصورة تحمّل، ولو ناقصة تفضل هي */
      const im = document.createElement('img');
      im.className = 'orn-idx-img';
      im.alt = '';
      im.decoding = 'async';
      im.onload = () => { icon.replaceChildren(im); };
      im.onerror = () => { im.remove(); };
      im.src = it.iconImg + '?v=909';
      icon.innerHTML = SEC_ICON[it.icon] || SEC_ICON.quran;
    } else {
      icon.innerHTML = SEC_ICON[it.icon] || SEC_ICON.quran;
    }
    a.append(banner, icon);
    grid.appendChild(a);
  });
  requestAnimationFrame(() => fitOrnNames(grid));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => fitOrnNames(grid)).catch(() => {});
  window.addEventListener('resize', () => fitOrnNames(grid));
  return grid;
}

/* الاسم على مقاس التاب بالظبط: نصغّر الخط لحد ما يدخل كله من غير أي قص */
function fitOrnNames(grid) {
  const en = !!(window.LANG && window.LANG.isEn && window.LANG.isEn());
  grid.querySelectorAll('.orn-card-name:not(.orn-cal-name)').forEach((n) => {
    if (en) {
      /* الإنجليزي أطول: بنسمح بسطرين وبنوقف عند ٩px عشان يفضل مقروء */
      n.style.setProperty('white-space', 'normal', 'important');
      n.style.setProperty('line-height', '1.15', 'important');
      n.style.setProperty('font-size', '10px', 'important');
      let g = 0;
      while (g++ < 24 && (n.scrollWidth > n.clientWidth + 1 || n.scrollHeight > n.clientHeight + 1)) {
        const cur = parseFloat(n.style.fontSize) || 10;
        if (cur <= 9) break;
        n.style.setProperty('font-size', (cur - 0.3) + 'px', 'important');
      }
      return;
    }
    /* الاسم في سطر واحد وبس: بنقيس عرض النص نفسه على عرض شريط الاسم، ونصغّر لحد ما يدخل بفراغ ٣px من الجنبين */
    const bnr = n.parentElement;
    const textW = () => { const rg = document.createRange(); rg.selectNodeContents(n); return rg.getBoundingClientRect().width; };
    const availOf = () => {
      if (!bnr) return n.clientWidth;
      const c = getComputedStyle(bnr);
      return bnr.clientWidth - (parseFloat(c.paddingLeft) || 0) - (parseFloat(c.paddingRight) || 0);
    };
    const fitTo = (target, floor) => {
      let s = 11;
      n.style.setProperty('font-size', s + 'px', 'important');
      n.style.removeProperty('letter-spacing');
      let g = 0;
      while (g++ < 40 && textW() > target && s > floor) { s -= 0.2; n.style.setProperty('font-size', s + 'px', 'important'); }
      if (textW() > target) {
        n.style.setProperty('letter-spacing', '-1.1px', 'important');
        let g2 = 0;
        while (g2++ < 20 && textW() > target && s > 7.6) { s -= 0.2; n.style.setProperty('font-size', s + 'px', 'important'); }
      }
      return s;
    };
    const fitSize = fitTo(availOf() - 3, 8.4);
    /* لو الاسم اضطر يصغر أوي: شيل حشوة الشريط الجانبية وقرّب الحروف، ونكبره تاني لأكبر مقاس يدخل */
    if (bnr && fitSize < 8.6) {
      bnr.style.setProperty('padding-left', '0', 'important');
      bnr.style.setProperty('padding-right', '0', 'important');
      n.style.setProperty('letter-spacing', '-1.1px', 'important');
      let s2 = 9.4;
      n.style.setProperty('font-size', s2 + 'px', 'important');
      let g3 = 0;
      while (g3++ < 20 && textW() > availOf() - 2 && s2 > 7.6) { s2 -= 0.2; n.style.setProperty('font-size', s2 + 'px', 'important'); }
    }
  });
}

function crumbs(parts) {
  const nav = el('nav', 'crumbs');
  parts.forEach((p, i) => {
    if (i) nav.appendChild(el('span', 'crumb-sep', '/'));
    if (p.href) {
      const a = el('a', null, p.label);
      a.href = p.href;
      nav.appendChild(a);
    } else {
      nav.appendChild(el('span', 'crumb-here', p.label));
    }
  });
  return nav;
}

/* ---------- home ---------- */

/* كارت الأناشيد آخر الصفحة الرئيسية */
function nasheedHomeCard() {
  const a = el('a', 'big-card big-big ns-home');
  a.href = '#/nasheed';
  const band = el('div', 'sh-banner ns-home-band');
  band.appendChild(el('span', 'sh-wm', 'مشكاة'));
  const ic = el('span', 'ns-home-ic');
  ic.innerHTML = SEC_ICON.listen;
  band.appendChild(ic);
  a.appendChild(band);
  const txt = el('span', 'big-txt');
  txt.appendChild(el('span', 'big-name', 'أناشيد'));
  txt.appendChild(el('span', 'big-sub', 'أناشيد إسلامية · استماع وتحميل'));
  a.appendChild(txt);
  const wrap = el('div', 'big-cards');
  wrap.appendChild(a);
  return wrap;
}

/* رسمة باب المسجد: نسخة فاتحة للوضع النهاري ونسخة غامقة لليلي */
const ARCH_DARK = 'assets/banners/subj-prayer.png';
const ARCH_LIGHT = 'assets/banners/subj-prayer.png';
function archSrc() {
  return document.documentElement.getAttribute('data-theme') === 'light' ? ARCH_LIGHT : ARCH_DARK;
}
function paintThemeArt() {
  const want = archSrc();
  document.querySelectorAll('img.pray-arch').forEach((im) => {
    if (im.getAttribute('src') !== want) im.setAttribute('src', want);
  });
}
window.paintThemeArt = paintThemeArt;

/* كارت الصلاة في الرئيسية: المواقيت فوق جواه، ورسمة باب المسجد تحتها أصغر */

/* ---------- رسومات الكروت: نسخة 3D في الوضع الغامق ونسخة الخطوط في الفاتح ---------- */
/* ستايل الرسم: نفس الخطوط القديمة بس أتخن + 3D على الخط نفسه (bld/bldl) */
const ART_MODE = '';  /* '' = رسمة الخطوط الرفيعة الأصلية في الوضعين · 'bld' = النسخة التخينة · '3d' = المصمت القديم */
const BLD = new Set(["bld-orn-adhkar.svg", "bld-orn-anbiya.svg", "bld-orn-clip-khatma.svg", "bld-orn-clip-khawatir.svg", "bld-orn-clip-qasas.svg", "bld-orn-clip-shorts.svg", "bld-orn-clip-video.svg", "bld-orn-clips.svg", "bld-orn-lessons.svg", "bld-orn-listen.svg", "bld-orn-misbaha.svg", "bld-orn-qibla.svg", "bld-orn-quran.svg", "bld-orn-seerah.svg", "bld-orn-sr-lessons.svg", "bld-orn-sr-listen.svg", "bld-orn-sr-read.svg", "bld-orn-sr-stories.svg", "bld-orn-tafsir.svg", "bld-orn-tasbih.svg", "bld-prayer.svg", "bld-quran.svg", "bld-sq-orn-clips.svg", "bld-sq-orn-lessons.svg", "bld-sq-orn-listen.svg", "bld-sq-orn-quran.svg", "bld-sq-orn-tafsir.svg", "bld-st-ant.svg", "bld-st-bird.svg", "bld-st-boat.svg", "bld-st-camel.svg", "bld-st-cave.svg", "bld-st-coins.svg", "bld-st-cow.svg", "bld-st-dam.svg", "bld-st-dog.svg", "bld-st-dome.svg", "bld-st-elephant.svg", "bld-st-flames.svg", "bld-st-garden.svg", "bld-st-gate.svg", "bld-st-lantern.svg", "bld-st-moon.svg", "bld-st-mountain.svg", "bld-st-palm.svg", "bld-st-scales.svg", "bld-st-sea.svg", "bld-st-sword.svg", "bld-st-table.svg", "bld-st-treasure.svg", "bld-st-well.svg", "bld-subj-adhkar.svg", "bld-subj-anbiya.svg", "bld-subj-duas.svg", "bld-subj-hadith.svg", "bld-subj-prayer-light.svg", "bld-subj-prayer.svg", "bld-subj-quran.svg", "bld-subj-seerah.svg", "bld-subj-tasbih.svg", "bldl-orn-adhkar.svg", "bldl-orn-anbiya.svg", "bldl-orn-clip-khatma.svg", "bldl-orn-clip-khawatir.svg", "bldl-orn-clip-qasas.svg", "bldl-orn-clip-shorts.svg", "bldl-orn-clip-video.svg", "bldl-orn-clips.svg", "bldl-orn-lessons.svg", "bldl-orn-listen.svg", "bldl-orn-misbaha.svg", "bldl-orn-qibla.svg", "bldl-orn-quran.svg", "bldl-orn-seerah.svg", "bldl-orn-sr-lessons.svg", "bldl-orn-sr-listen.svg", "bldl-orn-sr-read.svg", "bldl-orn-sr-stories.svg", "bldl-orn-tafsir.svg", "bldl-orn-tasbih.svg", "bldl-sq-orn-clips.svg", "bldl-sq-orn-lessons.svg", "bldl-sq-orn-listen.svg", "bldl-sq-orn-quran.svg", "bldl-sq-orn-tafsir.svg", "bldl-st-ant.svg", "bldl-st-bird.svg", "bldl-st-boat.svg", "bldl-st-camel.svg", "bldl-st-cave.svg", "bldl-st-coins.svg", "bldl-st-cow.svg", "bldl-st-dam.svg", "bldl-st-dog.svg", "bldl-st-dome.svg", "bldl-st-elephant.svg", "bldl-st-flames.svg", "bldl-st-garden.svg", "bldl-st-gate.svg", "bldl-st-lantern.svg", "bldl-st-moon.svg", "bldl-st-mountain.svg", "bldl-st-palm.svg", "bldl-st-scales.svg", "bldl-st-sea.svg", "bldl-st-sword.svg", "bldl-st-table.svg", "bldl-st-treasure.svg", "bldl-st-well.svg", "bldl-subj-adhkar.svg", "bldl-subj-anbiya.svg", "bldl-subj-duas.svg", "bldl-subj-hadith.svg", "bldl-subj-prayer-light.svg", "bldl-subj-prayer.svg", "bldl-subj-quran.svg", "bldl-subj-seerah.svg", "bldl-subj-tasbih.svg"]);
function cardArtSrc(key, flat) {
  if (!flat) return flat;
  const base0 = flat.split('/').pop().replace(/\.(svg|jpg|png)$/i, '');
  if (!ART_MODE) return flat;
  const base = flat.split('/').pop().replace(/\.(svg|jpg|png)$/i, '').replace(/-light$/, '');
  const sq = String(key || '').indexOf('@sq') !== -1 ? 'sq-' : '';
  if (ART_MODE === '3d') {
    return document.documentElement.getAttribute('data-theme') === 'light' ? flat : ('assets/banners/3d-' + key + '.svg');
  }
  const dark = document.documentElement.getAttribute('data-theme') !== 'light';
  const cand = (dark ? 'bld-' : 'bldl-') + sq + base + '.svg';
  return BLD.has(cand) ? ('assets/banners/' + cand) : flat;
}
function applyCardArt(img, key, flat) {
  img.dataset.artKey = key;
  img.dataset.artFlat = flat;
  img.onerror = () => { if (img.dataset.artFlat && img.getAttribute('src') !== img.dataset.artFlat) img.src = img.dataset.artFlat; };
  img.src = cardArtSrc(key, flat);
  const bld = ART_MODE === 'bld' && img.getAttribute('src').indexOf('/bld') !== -1;
  img.classList.toggle('art3d', bld);
}
window.__applyCardArt = () => {
  if (window.__upgradeArtImgs) window.__upgradeArtImgs();
  document.querySelectorAll('img[data-art-key]').forEach((img) => {
    const next = cardArtSrc(img.dataset.artKey, img.dataset.artFlat);
    if (img.getAttribute('src') !== next) img.setAttribute('src', next);
    img.classList.toggle('art3d', ART_MODE === 'bld' && next.indexOf('/bld') !== -1);
  });
};
new MutationObserver(() => window.__applyCardArt())
  .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

/* ترقية كل صور الرسومات في الموقع (مش بس اللي بتمر على applyCardArt) */
const ART_RE = /assets\/banners\/([a-z0-9-]+)\.svg$/i;
function upgradeArtImgs() {
  document.querySelectorAll('img').forEach((img) => {
    let flat = img.dataset.artFlat;
    if (!flat) {
      const m = (img.getAttribute('src') || '').match(ART_RE);
      if (!m) return;
      if (/^(bld|bldl|3d)-/.test(m[1])) return;
      flat = img.dataset.artFlat = 'assets/banners/' + m[1] + '.svg';
      if (!img.dataset.artKey) img.dataset.artKey = m[1];
      img.onerror = () => { if (img.dataset.artFlat && img.getAttribute('src') !== img.dataset.artFlat) img.src = img.dataset.artFlat; };
    }
    const next = cardArtSrc(img.dataset.artKey, flat);
    if (img.getAttribute('src') !== next) img.setAttribute('src', next);
    img.classList.toggle('art3d', ART_MODE === 'bld' && next.indexOf('/bld') !== -1);
  });
}
window.__upgradeArtImgs = upgradeArtImgs;
let _artTick = null;
function scheduleArtScan() {
  if (_artTick) return;
  _artTick = requestAnimationFrame(() => { _artTick = null; upgradeArtImgs(); });
}
if (document.body) {
  new MutationObserver(scheduleArtScan).observe(document.body, { childList: true, subtree: true });
}
setTimeout(upgradeArtImgs, 60);
setTimeout(upgradeArtImgs, 600);

/* الكارت كله دوسة واحدة: الاسم والرسمة والمواقيت كلهم بيفتحوا الصفحة،
   ما عدا الأزرار واللينكات اللي جوه الكارت (زي زرار الموقع) عشان تفضل شغالة لوحدها */
function wireCardTap(card, href) {
  card.classList.add('card-tap');
  card.setAttribute('role', 'link');
  card.setAttribute('tabindex', '0');
  const go = () => { if (location.hash !== href) location.hash = href; };
  card.addEventListener('click', (e) => {
    const t = e.target;
    if (t && t.closest && t.closest('a[href], button, input, select, textarea, [role="button"], [data-no-card-tap]')) return;
    go();
  });
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') { e.preventDefault(); go(); }
  });
  return card;
}

function prayerBigCard() {
  const card = el('div', 'big-card big-big pray-card');
  /* اسم الكارت فوق المواقيت، والمواقيت في النص، والرسمة تحت */
  const topPlate = el('span', 'big-name-plate');
  topPlate.appendChild(el('span', 'big-name pray-top-name', 'الصلاة'));
  card.appendChild(topPlate);
  if (typeof prayerHomeCard === 'function') {
    try { card.appendChild(prayerHomeCard()); } catch (e) {}
  }
  const a = el('a', 'pray-foot');
  a.href = '#/prayer';
  const img = document.createElement('img');
  img.className = 'big-img pray-arch';
  applyCardArt(img, 'prayer', 'assets/banners/subj-prayer.png');
  img.alt = '';
  img.loading = 'lazy';
  img.decoding = 'async';
  a.appendChild(img);
  const txt = el('span', 'big-txt pray-foot-txt');
  txt.appendChild(el('span', 'big-name', 'الصلاة'));
  txt.appendChild(el('span', 'big-sub', 'الأذان · سنن الصلوات · أدعية قبل الصلاة وبعدها'));
  a.appendChild(txt);
  card.appendChild(a);
  /* الكارت كله يتفتح من أي حتة فيه، الاسم فوق والمواقيت والرسمة */
  wireCardTap(card, '#/prayer');
  const wrap = el('div', 'big-cards');
  wrap.appendChild(card);
  return wrap;
}

function renderHome() {
  view = { type: 'home' };
  document.title = 'مشكاة — القرآن الكريم';
  const page = el('div', 'page home');

  /* كارت التقويم بقى واحد من كروت الفهرس الصغيرة تحت — مش كارت كبير فوق */

  /* كارت الصلاة أول كارت في الصفحة، والمواقيت بقت جواه فوق والرسمة تحتها أصغر */
  page.appendChild(prayerBigCard());

  /* كارت القرآن الكريم الكبير تحت كارت الصلاة مباشرة */
  page.appendChild(bigSubjectCard('#/quran', 'quran', 'القرآن الكريم', 'قراءة · استماع · PDF'));

  /* كارت رمضان بعد القرآن الكريم */
  if (typeof window.ramadanCard === 'function') {
    const rm = window.ramadanCard();
    if (rm) page.appendChild(rm);
  }

  /* الأربعة اللي بعديه: تفسير والأحاديث والأدعية والأذكار */
  const subjects = [
    { href: '#/tafsir', key: 'tafsir', title: 'تفسير', sub: 'تفسير القرآن صوتًا' },
    { href: '#/hadith', key: 'hadith', title: 'الأحاديث', sub: 'قراءة · استماع · PDF' },
  ];
  /* السيرة وقصص الأنبياء بينزلوا آخر الصفحة تحت المسبحة والتابات */
  const tail = [
    { href: '#/tasbih', key: 'tasbih', title: 'المسبحة', sub: 'عدّاد تسبيح بالخرز' },
    { href: '#/clips', key: 'clips', title: 'مقتطفات إيمانية', sub: '' },
  ];

  const ov = (window.SITE_CONTENT && SITE_CONTENT.subjects) || {};
  const applyOv = (list) => list.forEach((it) => {
    const o = ov[it.key];
    if (o && typeof o === 'object') {
      if (o.title) it.title = o.title;
      if (typeof o.sub === 'string') it.sub = o.sub;
    }
  });
  applyOv(subjects);
  applyOv(tail);

  /* الترتيب ثابت زي ما اتطلب: قصص الأنبياء، الأدعية، الأذكار، السيرة، تفسير، الأحاديث */
/* الترتيب بقى ثابت: قصص الأنبياء، الأدعية، الأذكار، السيرة، تفسير، الأحاديث */

  /* بوصلة الواجهة: السهم بيلف مع حركة الموبايل، ولما تدوس عليها بتطلب الإذن وتفتح الصفحة */
  function qbTileBearing() {
    try {
      const l = JSON.parse(localStorage.getItem('quran.loc.v1') || 'null');
      if (!l || !isFinite(l.lat) || !isFinite(l.lon)) return null;
      const K = { lat: 21.422487, lon: 39.826206 };
      const toRad = (d) => d * Math.PI / 180;
      const dLon = toRad(K.lon - l.lon);
      const y = Math.sin(dLon) * Math.cos(toRad(K.lat));
      const x = Math.cos(toRad(l.lat)) * Math.sin(toRad(K.lat)) - Math.sin(toRad(l.lat)) * Math.cos(toRad(K.lat)) * Math.cos(dLon);
      return ((Math.atan2(y, x) * 180 / Math.PI) + 360) % 360;
    } catch (e) { return null; }
  }

  function wireQiblaTile(holder) {
    const svg = holder.firstChild;
    const bearing = qbTileBearing();
    if (!svg || !svg.__needle || bearing == null) return;
    let un = null;
    let wasIn = false;
    un = window.Qibla.sub((st) => {
      if (document.body.contains(holder)) wasIn = true;
      else if (wasIn) { if (un) un(); return; }
      const a = st.heading == null ? bearing : (bearing - st.heading + 360) % 360;
      svg.__needle.setAttribute('transform', 'rotate(' + a.toFixed(1) + ' 320 100)');
    });
    /* كارت الرئيسية ما بيطلبش إذن الحركة — الطلب بيحصل جوه صفحة القبلة بس */
  }

  const subjGrid = (list) => {
    const grid = el('div', 'subj-grid');
    list.forEach((it) => {
      if (it.key === 'tasbih' && typeof misbahaCard === 'function') {
        /* كارت المسبحة في الرئيسية بيفتح صفحة المسبحة زي باقي الكروت.
           العدّ نفسه جوه الصفحة؛ الخرز هنا للعرض بس عشان الدوسة تفتح. */
        /* الدوسة على الكارت من بره بتعدّ (زي جوه صفحة المسبحة)، والاسم فوق بيفتح الصفحة */
        const box = el('div', 'subj-card subj-tasbih-live');
        box.setAttribute('role', 'button');
        box.setAttribute('tabindex', '0');
        box.setAttribute('aria-label', it.title + ' — دوسة بتعدّ');
        const nameA = el('a', 'subj-name subj-name-strip', it.title);
        nameA.href = it.href || '#/tasbih';
        nameA.setAttribute('aria-label', 'افتح صفحة ' + it.title);
        box.appendChild(nameA);
        const dhikr = el('span', 'tasbih-live-dhikr', '');
        const widget = misbahaCard((txt) => { dhikr.textContent = txt; });
        const holder = el('span', 'misbaha-holder tsb-art-holder');
        /* رسمة الكارت الجديدة (٦٤٠×٢٨٠): حلقة الخرز والإمام والدلاية جوّه الإطار المزدوج.
           الحلقة نفسها بقت هي الرسمة، والعدّ لسه بيشتغل بالدوسة زي الأول. */
        const cardArt = document.createElement('img');
        cardArt.className = 'tsb-home-art';
        cardArt.src = 'assets/banners/tasbih-card-640x280.png';
        cardArt.alt = '';
        cardArt.loading = 'lazy';
        holder.appendChild(cardArt);
        holder.appendChild(widget);
        /* العدّ بأرقام عربية-هندية زي باقي الموقع */
        const cntEl = widget.querySelector('.misbaha-count');
        if (cntEl) {
          const toArabic = () => {
            const t = cntEl.textContent || '';
            const d = t.replace(/[0-9]/g, (x) => '٠١٢٣٤٥٦٧٨٩'[+x]);
            if (d !== t) cntEl.textContent = d;
          };
          toArabic();
          new MutationObserver(toArabic).observe(cntEl, { childList: true, characterData: true, subtree: true });
        }
        box.appendChild(holder);
        box.appendChild(dhikr);
        const countOnce = (e) => {
          if (e) { e.preventDefault(); e.stopPropagation(); }
          if (typeof widget.countOne === 'function') widget.countOne();
        };
        box.addEventListener('click', countOnce);
        box.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') countOnce(e);
        });
        nameA.addEventListener('click', (e) => { e.stopPropagation(); });
        grid.appendChild(box);
        return;
      }
      /* السيرة وقصص الأنبياء بقوا بنفس شكل التابات: رسم خطي والاسم في شريط فوقه */
      const isArt = it.key === 'seerah' || it.key === 'anbiya' || it.key === 'qibla' || it.key === 'tafsir' || it.key === 'tasbih' || it.key === 'planner' || it.key === 'clips';
      const a = el('a', 'subj-card subj-' + it.key + (isArt ? ' subj-photo subj-art' : ''));
      a.href = it.href;
      let img;
      const liveQibla = it.key === 'qibla' && window.Qibla && window.Qibla.buildTile;
      if (liveQibla) {
        /* كارت البوصلة بيتحرك مع الموبايل: بنر SVG مرسوم هنا بدل الصورة الثابتة */
        img = el('span', 'subj-img qb-tile-img');
        img.appendChild(window.Qibla.buildTile());
        wireQiblaTile(img);
      } else {
        img = document.createElement('img');
        img.className = 'subj-img';
        const art = it.key === 'tasbih' ? 'orn-misbaha' : (isArt ? 'orn-' + it.key : 'subj-' + it.key);
        /* البانرات الجديدة PNG؛ أي كارت لسه على الرسم القديم بيفضل SVG */
        const PNG_SUBJ = { tafsir: 'subj-tafsir', hadith: 'subj-hadith', tasbih: 'orn-misbaha', clips: 'home-quotes', seerah: 'orn-seerah', anbiya: 'orn-anbiya', qibla: 'orn-qibla', planner: 'orn-planner' };
        const pngArt = PNG_SUBJ[it.key];
        applyCardArt(img, it.key, pngArt ? ('assets/banners/' + pngArt + '.png') : ('assets/banners/' + art + '.svg'));
        img.alt = '';
        img.loading = 'lazy';
        img.decoding = 'async';
      }
      const name = el('span', 'subj-name', it.title);
      const body = el('span', 'subj-body');
      body.append(el('span', 'subj-sub', it.sub));
      a.append(img, name, body);
      grid.appendChild(a);
    });
    return grid;
  };

  page.appendChild(subjGrid(subjects));

  /* السيرة النبوية وقصص الأنبياء على طول تحت المسبحة */
  page.appendChild(subjGrid(tail));

  /* ترتيب الكروت الصغيرة العشرة زي ما اتحدد: أول واحد في آخر الصف الأول (يمين) */
  const smallGrid = ornGrid([
    { href: '#/quran/index', label: 'فهرس السور', icon: 'quran', iconImg: 'assets/banners/idx-quran.png' },
    { href: '#/search', label: 'بحث في القرآن', icon: 'tafsir', iconImg: 'assets/banners/idx-tafsir.png' },
    { href: '#/qibla', label: 'القبلة', icon: 'qibla', iconImg: 'assets/banners/idx-qibla.png' },
    { href: '#/adhkar', label: 'الأذكار', icon: 'adhkar', iconImg: 'assets/banners/idx-adhkar.png' },
    { href: '#/duas', label: 'الأدعية', icon: 'duas', iconImg: 'assets/banners/idx-duas.png' },
    { href: '#/planner', label: 'أجندتي', icon: 'planner', iconImg: 'assets/banners/idx-planner.png' },
    { href: '#/seerah', label: 'السيرة النبوية', icon: 'seerah', iconImg: 'assets/banners/idx-seerah.png' },
    { href: '#/anbiya', label: 'قصص الأنبياء', icon: 'anbiya', iconImg: 'assets/banners/idx-anbiya.png' },
    { href: '#/lessons', label: 'خطب ودروس', icon: 'lessons', iconImg: 'assets/banners/idx-lessons.png' },
    { href: '#/nasheed', label: 'أناشيد وابتهالات', icon: 'listen', iconImg: 'assets/banners/idx-nasheed.png' },
    { href: '#/radio', label: 'راديو', icon: 'listen', iconImg: 'assets/banners/idx-radio.png' },
    { href: '#/mosque', label: 'أقرب مسجد', icon: 'qibla', iconImg: 'assets/banners/idx-mosque.png' }
  ]);

  /* كارت التقويم: بنفس مقاس كروت الشبكة، والتاريخ هو سطر الاسم (ميلادي فوق وهجري تحت) */
  if (typeof window.todayChips === 'function') {
    try {
      const t = window.todayChips();
      const gParts = String(t.greg).split(' ');
      const hParts = String(t.hijri).split(' ');
      const cal = el('a', 'orn-card orn-card-img orn-card-cal');
      cal.href = '#/';
      cal.setAttribute('aria-label', 'التقويم — ' + t.greg + ' — ' + t.hijri);
      const nm = el('span', 'orn-card-name orn-cal-name');
      nm.appendChild(el('span', 'orn-cal-t', 'التقويم'));
      nm.appendChild(el('span', 'orn-cal-d', hParts.slice(0, 2).join(' ')));
      const bn = el('span', 'orn-card-banner');
      const ci = document.createElement('img');
      ci.className = 'orn-img';
      ci.src = 'assets/banners/idx-calendar.png?v=909';
      ci.alt = '';
      ci.loading = 'lazy';
      bn.appendChild(ci);
      cal.append(nm, bn);
      cal.addEventListener('click', (e) => {
        if (typeof window.openDateMenu === 'function') { e.preventDefault(); window.openDateMenu(); }
      });
      smallGrid.insertBefore(cal, smallGrid.firstChild);
    } catch (err) { /* ignore */ }
  }
  page.appendChild(smallGrid);

  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}


/* ---------- subject hubs ---------- */

function optionGrid(options) {
  const grid = el('div', 'tile-grid hub-grid' + (options.length === 4 ? ' hub-grid-2' : ''));
  options.forEach((o) => {
    const a = el('a', 'tile hub-tile');
    a.href = o.href;
    const banner = el('span', 'hub-banner');
    banner.appendChild(el('span', 'hub-name', o.title));
    const ic = el('span', 'tile-icon hub-icon');
    ic.innerHTML = SEC_ICON[o.key] || SEC_ICON.quran;
    a.append(banner, ic, el('span', 'tile-sub', o.sub));
    grid.appendChild(a);
  });
  /* الكروت تملأ ارتفاع الشاشة بدل ما تسيب فراغ تحتها */
  requestAnimationFrame(() => {
    try {
      const navClear = 104;
      const top = grid.getBoundingClientRect().top + window.scrollY;
      const avail = Math.round(window.innerHeight - top - navClear);
      if (avail > 220 && avail > grid.offsetHeight) grid.style.minHeight = avail + 'px';
    } catch (e) { /* ignore */ }
  });
  return grid;
}

/* ---------- تحميل المصحف كامل: PDF + الصوت كله بضغطة واحدة ---------- */

function fullReciter() {
  const id = store.get('quran.reciter', null);
  return (meta.reciters.find((x) => x.id === id)) || meta.reciters[0];
}

function completeCard() {
  const wrap = el('div', 'tile-grid hub-grid hub-single');
  const card = el('div', 'hub-tile hub-complete');
  const banner = el('span', 'hub-banner');
  banner.appendChild(el('span', 'hub-name', 'تحميل المصحف كامل'));
  card.appendChild(banner);
  card.appendChild(el('span', 'tile-sub', 'اختار: الصوت بصوت أي قارئ (ZIP)، ولا ملف PDF للقراءة'));

  const audioBtn = el('a', 'btn gold hub-choice', 'المصحف بالصوت — سورة سورة');
  audioBtn.href = '#/reciters';
  card.appendChild(audioBtn);

  const pdfBtn = el('a', 'btn hub-choice hub-choice-pdf', 'المصحف PDF للقراءة');
  pdfBtn.href = 'data/pdf/quran-full.pdf';
  pdfBtn.setAttribute('download', 'المصحف كاملًا — مشكاة.pdf');
  card.appendChild(pdfBtn);

  wrap.appendChild(card);

  return wrap;
}

/* كارت كبير ببانر «كل القراء» — بيودّي على قائمة الشيوخ */
function allRecitersCard(nRec) {
  /* كارت صغير متمركز فوق التلات كروت، بنفس الذهبي بتاعهم، وعليه «كل القراء» بس */
  const wrap = el('div', 'arc-wrap');
  const a = el('a', 'all-reciters-card');
  a.href = '#/reciters/all';
  a.setAttribute('aria-label', 'كل القراء — اختيار القارئ والسورة والاستماع');
  const wm = el('span', 'arc-wm');
  wm.setAttribute('aria-hidden', 'true');
  wm.innerHTML = '<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">'
    + '<circle cx="100" cy="100" r="80"/>'
    + '<path d="M70 126V97a30 30 0 0 1 60 0v29"/>'
    + '<path d="M60 126h80"/>'
    + '<path d="M100 74c7.4 5.9 11 10.4 11 15.6a11 11 0 0 1-22 0c0-5.2 3.6-9.7 11-15.6Z" fill="currentColor" stroke="none"/>'
    + '<text x="100" y="158" text-anchor="middle" font-family="Amiri, Amiri Quran, serif" font-size="24" fill="currentColor" stroke="none">مشكاة</text>'
    + '</svg>';
  a.appendChild(wm);
  a.appendChild(el('span', 'arc-name', 'كل القراء'));
  wrap.appendChild(a);
  return wrap;
}

function renderQuranHub() {
  view = { type: 'hub' };
  document.title = 'القرآن الكريم — مشكاة';
  const page = el('div', 'page');
  page.appendChild(sectionHead('القرآن الكريم', 'المصحف كاملًا — قراءة واستماع وتحميل', '#/'));
  const nRec = (meta && meta.reciters ? toAr(meta.reciters.length) : '');
  /* «كل القراء»: كارت كبير ببانر جوه قسم القرآن */
  page.appendChild(allRecitersCard(nRec));
  page.appendChild(optionGrid([
    { href: '#/quran/read', key: 'quran', title: 'قراءة', sub: '١١٤ سورة بالرسم العثماني' },
    { href: '#/reciters', key: 'listen', title: 'استماع', sub: nRec + ' قارئًا · استماع وتحميل' },
    { href: '#/downloads', key: 'download', title: 'تحميل', sub: 'سورة بسورة' },
  ]));
  app.replaceChildren(page);
}

/* قسم «للأطفال» في صفحة قصص الأنبياء: كروت حلقات كرتون بمصغّراتها */
function kidsBlock(kids, opts) {
  const o = opts || {};
  const box = el('section', 'anb-kids' + (o.bare ? ' is-bare' : ''));
  if (!o.bare) {
    const head = el('div', 'anb-kids-head');
    head.appendChild(el('span', 'anb-kids-t', 'قصص الأنبياء للأطفال'));
    head.appendChild(el('span', 'anb-kids-s', 'حلقات كرتون'));
    box.appendChild(head);
  }
  /* أكتر من سلسلة: كل سلسلة بصفّها واسمها ومصدرها */
  const list = (kids.series && kids.series.length) ? kids.series : [kids];
  list.forEach((serie, si) => {
    const sec = el('div', 'anb-kids-serie' + (si ? ' is-second' : ''));
    const sh = el('div', 'anb-serie-head');
    sh.appendChild(el('span', 'anb-serie-name', serie.name || ''));
    if (serie.channel) sh.appendChild(el('span', 'anb-serie-ch', serie.channel));
    sec.appendChild(sh);
    sec.appendChild(kidsGrid(serie.items || []));
    if (serie.source) {
      const src = el('p', 'anb-kids-src');
      src.appendChild(document.createTextNode('المصدر: ' + serie.source.name + ' · '));
      const a = el('a', null, 'القناة على يوتيوب');
      a.href = serie.source.url;
      a.target = '_blank';
      a.rel = 'noopener';
      src.appendChild(a);
      sec.appendChild(src);
    }
    box.appendChild(sec);
  });
  return box;
}

/* شبكة كروت الحلقات لسلسلة واحدة */
function kidsGrid(items) {
  const grid = el('div', 'anb-kids-grid');
  items.forEach((k) => {
    const b = el('button', 'anb-kid');
    b.type = 'button';
    const th = el('span', 'anb-kid-th');
    const im = document.createElement('img');
    im.src = 'https://i.ytimg.com/vi/' + k.id + '/mqdefault.jpg';
    im.alt = '';
    im.loading = 'lazy';
    im.decoding = 'async';
    th.appendChild(im);
    const pl = el('span', 'anb-kid-play');
    pl.innerHTML = ICON.play;
    th.appendChild(pl);
    b.append(th, el('span', 'anb-kid-name', k.name));
    b.setAttribute('aria-label', 'شاهد قصة ' + k.name);
    b.addEventListener('click', () => {
      if (typeof window.openClipPlayer === 'function') {
        window.openClipPlayer({ k: 'yt', id: k.id, t: k.t || k.name, u: 'https://youtu.be/' + k.id });
      }
    });
    grid.appendChild(b);
  });
  return grid;
}

/* صفحة «قصص الأنبياء للأطفال» لوحدها: نفس الحلقات الخمسة عشر بمشغّل الموقع */
async function renderAnbiyaKids() {
  view = { type: 'anbiya' };
  document.title = 'قصص الأنبياء للأطفال — مشكاة';
  const page = el('div', 'page');
  page.appendChild(sectionHead('قصص الأنبياء للأطفال', 'حلقات كرتون للأطفال', '#/anbiya'));
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });

  let kids = null;
  try { kids = await getJSON('data/anbiya/kids.json'); } catch (e) { kids = null; }
  if (view.type !== 'anbiya') return;
  const has = kids && ((kids.series && kids.series.length) || (kids.items && kids.items.length));
  if (!has) {
    page.appendChild(el('p', 'sr-note', 'مفيش حلقات متاحة دلوقتي.'));
    return;
  }
  page.appendChild(kidsBlock(kids, { bare: true }));
}

/* صفحة قصص الأنبياء: مدخلين فوق بعض — الصوتيات والأطفال */
async function renderAnbiya() {
  view = { type: 'anbiya' };
  document.title = 'قصص الأنبياء — مشكاة';
  const page = el('div', 'page');
  page.appendChild(sectionHead('قصص الأنبياء', '', '#/'));

  const entries = [
    { href: '#/anbiya/audio', t: 'قصص الأنبياء صوتيات', s: 'القصة كاملة صوتًا لكل نبي', art: 'assets/banners/orn-anbiya-audio.png' },
    { href: '#/anbiya/kids', t: 'قصص الأنبياء للأطفال', s: 'حلقات كرتون للأطفال', art: 'assets/banners/orn-anbiya-kids.png' },
  ];
  const stack = el('div', 'anb-entries');
  entries.forEach((e) => {
    const a = el('a', 'anb-entry');
    a.href = e.href;
    const im = document.createElement('img');
    im.className = 'anb-entry-art';
    im.src = e.art;
    im.alt = '';
    im.loading = 'lazy';
    im.decoding = 'async';
    const tx = el('span', 'anb-entry-tx');
    tx.appendChild(el('span', 'anb-entry-t', e.t));
    tx.appendChild(el('span', 'anb-entry-s', e.s));
    const go = el('span', 'anb-entry-go', '‹');
    a.append(im, tx, go);
    stack.appendChild(a);
  });
  page.appendChild(stack);
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}

/* رسم بانر كل نبي: نفس مفاتيح بانرات صفحة السيرة (story-<key>-357x62.png) */
const ANB_BAND = {
  adam: 'garden', idris_nuh: 'boat', hud: 'mountain', salih: 'camel', ibrahim: 'flames',
  lut: 'gate', yusuf: 'well', shuaib: 'scales', ayyub: 'coins', musa: 'sea',
  yusha: 'moon', khidr: 'boat', dawud: 'sword', sulayman: 'ant', yunus: 'sea',
  zakariya_yahya: 'dome', maryam: 'palm', isa: 'bird', muhammad: 'cave'
};

/* قايمة الأنبياء الصوتية (كانت صفحة قصص الأنبياء قبل كده) */
async function renderAnbiyaAudio() {
  view = { type: 'anbiya' };
  document.title = 'قصص الأنبياء صوتيات — مشكاة';
  const page = el('div', 'page');
  page.appendChild(sectionHead('قصص الأنبياء صوتيات', 'القصة كاملة صوتًا', '#/anbiya'));

  let data = null;
  try { data = await getJSON('data/anbiya/index.json'); } catch (e) { data = null; }
  if (view.type !== 'anbiya') return;
  if (!data || !data.items || !data.items.length) {
    page.appendChild(el('p', 'sr-note', 'مفيش تسجيلات متاحة دلوقتي.'));
    app.replaceChildren(page);
    return;
  }

  let pdfs = [];
  try { pdfs = await getJSON('data/anbiya/pdfs.json'); } catch (e) { pdfs = []; }
  if (!Array.isArray(pdfs)) pdfs = [];
  const hasPdf = (id) => !!(id && pdfs.indexOf(id) >= 0);

  data.items.forEach((it, i) => {
    const card = el('div', 'anb-card anb-t' + (i % 6));
    const banner = el('div', 'anb-banner');
    /* بانر القصة المرسوم: نفس بانرات صفحة السيرة ٣٥٧×٦٢، مفتاح بمفتاح */
    const band = el('img', 'anb-band');
    band.src = 'assets/banners/story-' + (ANB_BAND[it.id] || 'cave') + '-357x62.png';
    band.alt = '';
    band.loading = 'lazy';
    banner.appendChild(band);
    card.appendChild(banner);
    const head = el('div', 'anb-head');
    const num = el('span', 'anb-num', String(i + 1).padStart(2, '0'));
    const glyph = el('span', 'anb-glyph');
    glyph.innerHTML = SEC_ICON.anbiya || '';
    const txt = el('span', 'anb-txt');
    txt.appendChild(el('span', 'anb-name', it.name));
    txt.appendChild(el('span', 'anb-meta', `${seerahDur(it.sec)} · ${megabytes((it.mb || 0) * 1048576)}`));
    head.append(num, glyph, txt);
    card.appendChild(head);
    const list = el('div', 'lib-list anb-list');
    const row = el('div', 'lib-row');
    const main = el('div', 'lib-main');
    main.appendChild(el('span', 'lib-title', 'استماع القصة كاملة'));
    main.appendChild(el('span', 'lib-sub', `${seerahDur(it.sec)} · ملف واحد`));
    row.appendChild(main);

    const acts = el('div', 'lib-acts');
    const hasIt = hasPdf(it.id);

    const play = el('button', 'lib-btn', null);
    play.type = 'button';
    play.innerHTML = ICON.play;
    play.setAttribute('aria-label', 'استماع: ' + it.name);
    play.addEventListener('click', () => { if (window.libPlay) window.libPlay(it.url, play, 'قصة ' + it.name, seerahDur(it.sec) + ' · ملف واحد'); });
    acts.appendChild(play);

    if (hasIt) {
      const rd = el('a', 'lib-btn lib-btn-link', 'قراءة');
      rd.href = '#/anbiya/read/' + it.id;
      rd.setAttribute('aria-label', 'قراءة القصة المصوّرة: ' + it.name);
      acts.appendChild(rd);

      /* علامة تحميل واحدة جوّاها جزئين: القصة PDF والصوت */
      const split = el('span', 'lib-split');
      const pdfHalf = el('button', 'lib-half lib-half-pdf', null);
      pdfHalf.type = 'button';
      pdfHalf.innerHTML = ICON.book;
      pdfHalf.setAttribute('aria-label', 'تحميل القصة PDF: ' + it.name);
      pdfHalf.addEventListener('click', () => dlToggle('data/pdf/anbiya/' + it.id + '.pdf',
        `قصص الأنبياء - ${it.name}.pdf`, pdfHalf, 'application/pdf'));
      const audHalf = el('button', 'lib-half', null);
      audHalf.type = 'button';
      audHalf.innerHTML = ICON.download;
      audHalf.setAttribute('aria-label', 'تحميل صوت القصة: ' + it.name);
      audHalf.addEventListener('click', () => dlToggle(it.url,
        `قصص الأنبياء - ${it.name}.mp3`, audHalf));
      split.append(pdfHalf, audHalf);
      acts.appendChild(split);
    }

    row.appendChild(acts);
    list.appendChild(row);
    card.appendChild(list);
    page.appendChild(card);
  });

  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}

function renderHadithHub() {
  view = { type: 'hub' };
  document.title = 'الأحاديث — مشكاة';
  const page = el('div', 'page');
  page.appendChild(sectionHead('الأحاديث', 'عشرة كتب بالنص العربي', '#/'));
  page.appendChild(optionGrid([
    { href: '#/hadith/read', key: 'hadith', title: 'قراءة', sub: '٣٦ ألف حديث' },
    { href: '#/audio/hadith', key: 'listen', title: 'استماع وتحميل', sub: 'تسجيلات الكتب' },
  ]));
  app.replaceChildren(page);
}

function renderAdhkarHub() {
  view = { type: 'hub' };
  document.title = 'الأذكار — مشكاة';
  const page = el('div', 'page');
  page.appendChild(sectionHead('الأذكار', 'من حصن المسلم', '#/'));
  app.replaceChildren(page);

  const ADH_DAILY = [28, 1, 6, 7, 8, 9, 10, 11, 12, 13, 14, 69, 70, 77, 2, 95, 96, 98, 129, 130];

  getHisn().then((cats) => {
    const byId = {};
    cats.forEach((c) => { byId[c.id] = c; });

    /* كارت الصباح وكارت المساء جنب بعض */
    const duo = el('div', 'adh-duo');
    [['#/adhkar/morning', 'الأذكار الصباحية', 'adhkar'],
     ['#/adhkar/evening', 'أذكار المساء', 'moon']].forEach(([href, name, icon]) => {
      const a = el('a', 'adh-big');
      a.href = href;
      const ic = el('span', 'adh-big-ic');
      ic.innerHTML = SEC_ICON[icon] || SEC_ICON.adhkar || '';
      a.append(ic, el('span', 'adh-big-name', name),
        el('span', 'adh-big-sub', `${toAr((byId[27] || { items: [] }).items.length)} ذكرًا`));
      duo.appendChild(a);
    });
    page.appendChild(duo);

    /* الأذكار اليومية: كارت لكل ذكر */
    page.appendChild(el('h2', 'lib-sec-h adh-h', 'الأذكار اليومية'));
    const grid = el('div', 'adh-daily');
    ADH_DAILY.forEach((id) => {
      const c = byId[id];
      if (!c || !c.items.length) return;
      const a = el('a', 'adh-mini');
      a.href = '#/adhkar/set/' + id;
      a.appendChild(el('span', 'adh-mini-name', c.title));
      a.appendChild(el('span', 'adh-mini-n', c.items.length === 1 ? 'ذكر واحد' : `${toAr(c.items.length)} أذكار`));
      grid.appendChild(a);
    });
    page.appendChild(grid);

    /* الورد اليومي في الآخر */
    page.appendChild(el('h2', 'lib-sec-h adh-h', 'الورد اليومي'));
    const wrow = el('div', 'adh-duo adh-duo-wird');
    [['#/adhkar/wird/morning', 'ورد يومي يُقال صباحًا'],
     ['#/adhkar/wird/evening', 'ورد يومي يُقال ليلًا']].forEach(([href, name]) => {
      const a = el('a', 'adh-big adh-wird');
      a.href = href;
      const ic = el('span', 'adh-big-ic');
      ic.innerHTML = SEC_ICON.quran || '';
      a.append(ic, el('span', 'adh-big-name', name));
      wrow.appendChild(a);
    });
    page.appendChild(wrow);

    const more = el('div', 'adh-daily');
    [['#/audio/adhkar', 'استماع وتحميل الأذكار']].forEach(([href, name]) => {
      const a = el('a', 'adh-mini');
      a.href = href;
      a.appendChild(el('span', 'adh-mini-name', name));
      more.appendChild(a);
    });
    page.appendChild(more);
  }).catch(() => page.appendChild(el('div', 'notice', 'تعذّر تحميل الأذكار.')));
}

function renderDuasHub() {
  view = { type: 'hub' };
  document.title = 'الأدعية — مشكاة';
  const page = el('div', 'page');
  page.appendChild(sectionHead('الأدعية', 'من حصن المسلم — قراءة واستماع وتحميل', '#/'));
  page.appendChild(optionGrid([
    { href: '#/duas/read', key: 'duas', title: 'قراءة', sub: '١٣١ بابًا من الأدعية' },
    { href: '#/audio/duas', key: 'listen', title: 'استماع', sub: 'بالصوت' },
    { href: '#/audio/duas/download', key: 'download', title: 'تحميل', sub: 'صوت كل دعاء على جهازك' },
  ]));
  app.replaceChildren(page);
}


/* ---------- التفسير: مش متاح لحد ما نلاقي مصدر مسموح ---------- */

function renderTafsirUnavailable() {
  view = { type: 'tafsir' };
  document.title = 'التفسير — مشكاة';
  const page = el('div', 'page');
  page.appendChild(sectionHead('التفسير', 'القسم ده متوقف مؤقتًا', '#/'));
  const card = el('div', 'dl-note');
  card.textContent = 'التفاسير اللي كانت هنا كانت من مصدر شروطه ما بتسمحش بإعادة توزيعها، فشلناها. القسم هيرجع أول ما نلاقي مصدر تفسير شروطه تسمح بالنشر والتوزيع.';
  page.appendChild(card);
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}

/* ---------- هيكل تحميل (سكيلتون) للقوائم اللي بتستنى JSON كبير ---------- */

function skeletonGrid(n) {
  const frag = document.createDocumentFragment();
  for (let i = 0; i < n; i++) frag.appendChild(el('div', 'sh-card sh-skel'));
  return frag;
}

/* تحميل مسبق في وقت الفراغ: أول ضغطة على القسم تبقى فورية */
function prefetchBigLists() {
  if (location.search.indexOf('noprefetch') > -1) return;
  const c = navigator.connection || {};
  if (c.saveData || /^(slow-)?2g$/.test(c.effectiveType || '')) return;
  const run = () => { getLessons().catch(() => {}); getNasheed().catch(() => {}); };
  if (window.requestIdleCallback) window.requestIdleCallback(run, { timeout: 4000 });
  else setTimeout(run, 2500);
}
window.prefetchBigLists = prefetchBigLists;

/* ---------- خطب ودروس (كارت لكل شيخ) ---------- */

let lessonsCache = null; /* البيانات الخام زي ما هي — التعديلات بتتطبق عند كل رسم */

async function getLessons() {
  if (!lessonsCache) {
    try { lessonsCache = await getJSON('data/lessons.json'); } catch (e) { lessonsCache = null; }
  }
  if (!lessonsCache) return null;
  return window.applyLessonsOverride ? window.applyLessonsOverride(lessonsCache) : lessonsCache;
}

function sheikhCard(sh, i) {
  const card = el('button', 'sh-card sr-hue-' + (i % 4));
  card.type = 'button';
  const band = el('div', 'sh-banner');
  band.appendChild(el('span', 'sh-wm', 'مشكاة'));
  const img = document.createElement('img');
  img.className = 'sh-photo';
  img.src = 'assets/portraits/' + sh.id + '.jpg';
  img.alt = '';
  img.loading = 'lazy';
  img.decoding = 'async';
  band.appendChild(img);
  band.appendChild(el('span', 'sh-name', sh.name));
  const body = el('div', 'sh-card-body');
  const n = (sh.lessons || []).length;
  if (sh.id !== 'shaarawy') {
    body.appendChild(el('span', 'sh-card-sub', n ? toAr(n) + ' ' + (sh.unit || 'درس') : 'مفيش متاح'));
  }
  const acts = el('div', 'sh-card-actions');
  const go = el('span', 'btn gold sh-card-go', null);
  go.innerHTML = ICON.list + '<span>' + (sh.cta || 'الدروس') + '</span>';
  acts.appendChild(go);
  body.appendChild(acts);
  card.append(band, body);
  card.addEventListener('click', () => { location.hash = '#/lessons/' + sh.id; });
  return card;
}

async function renderLessons() {
  view = { type: 'lessons' };
  document.title = 'خطب ودروس — مشكاة';
  const page = el('div', 'page');
  page.appendChild(sectionHead('خطب ودروس', 'دروس ومقتطفات ومواعظ — تعلم', '#/'));
  /* الهيكل بيتعرض فورًا، والقايمة بتتكمّل بعد ما البيانات توصل */
  const grid = el('div', 'sh-grid is-loading');
  grid.appendChild(skeletonGrid(6));
  page.appendChild(grid);
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });

  const data = await getLessons();
  if (view.type !== 'lessons') return;
  const PRIORITY = ['shaarawy', 'othman', 'samir'];
  const list = ((data && data.sheikhs) || []).slice().sort((a, b) => {
    const ia = PRIORITY.indexOf(a.id), ib = PRIORITY.indexOf(b.id);
    return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib);
  });
  grid.classList.remove('is-loading');
  if (!list.length) {
    page.appendChild(el('p', 'sr-note', 'مفيش دروس متاحة دلوقتي.'));
    grid.remove();
    return;
  }
  grid.replaceChildren();
  list.forEach((sh, i) => grid.appendChild(sheikhCard(sh, i)));
}

async function renderSheikh(id) {
  view = { type: 'sheikh', id };
  const data = await getLessons();
  if (view.type !== 'sheikh' || view.id !== id) return;
  const sh = ((data && data.sheikhs) || []).filter((x) => x.id === id)[0];
  if (!sh) { location.hash = '#/lessons'; return; }
  document.title = sh.name + ' — خطب ودروس — مشكاة';
  const page = el('div', 'page');
  const n = (sh.lessons || []).length;
  const subLine = sh.id === 'shaarawy' ? '' : (n ? toAr(n) + ' ' + (sh.unit || 'درس') : 'مفيش متاح');
  page.appendChild(sectionHead(sh.name, subLine, '#/lessons'));
  if (sh.note) page.appendChild(el('p', 'sh-page-note', sh.note));

  if (sh.id === 'shaarawy') {
    await renderShaarawyPage(sh, page);
    app.replaceChildren(page);
    window.scrollTo({ top: 0 });
    return;
  }

  const rows = el('div', 'ls-list');
  (sh.lessons || []).forEach((ls) => {
    const row = el('button', 'ls-row');
    row.type = 'button';
    const ic = el('span', 'ls-play');
    ic.innerHTML = ICON.play;
    const txt = el('span', 'ls-txt');
    txt.appendChild(el('span', 'ls-t', ls.t));
    const sub = [];
    if (ls.k === 'video') sub.push('فيديو');
    if (ls.d) sub.push(ls.d);
    if (ls.s) sub.push(ls.s);
    if (sub.length) txt.appendChild(el('span', 'ls-d', sub.join(' · ')));
    row.append(ic, txt);
    rows.appendChild(row);

    let holder = null;
    row.addEventListener('click', () => {
      if (ls.k === 'video') {
        if (holder) { holder.remove(); holder = null; row.classList.remove('is-open'); return; }
        holder = el('div', 'yt-holder');
        const fr = document.createElement('iframe');
        fr.src = 'https://www.youtube-nocookie.com/embed/' + ls.y + '?autoplay=1&playsinline=1&rel=0';
        fr.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture');
        fr.setAttribute('allowfullscreen', '');
        fr.loading = 'lazy';
        fr.title = ls.t;
        holder.appendChild(fr);
        const fb = document.createElement('a');
        fb.className = 'yt-fallback';
        fb.href = 'https://www.youtube.com/watch?v=' + ls.y;
        fb.target = '_blank';
        fb.rel = 'noopener';
        fb.textContent = 'فتح على يوتيوب';
        holder.appendChild(fb);
        row.after(holder);
        row.classList.add('is-open');
        return;
      }
      if (typeof playGeneric === 'function') playGeneric(ls.t, sh.name, ls.u, ic);
    });
  });
  page.appendChild(rows);
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}

/* ---------- أناشيد ---------- */

let nasheedCache = null; /* البيانات الخام زي ما هي — التعديلات بتتطبق عند كل رسم */

async function getNasheed() {
  if (!nasheedCache) {
    try { nasheedCache = await getJSON('data/nasheed.json'); } catch (e) { nasheedCache = null; }
  }
  if (!nasheedCache) return null;
  return window.applyNasheedOverride ? window.applyNasheedOverride(nasheedCache) : nasheedCache;
}

function munshidCard(sh, i) {
  const card = el('button', 'sh-card');
  card.type = 'button';
  const band = el('div', 'sh-banner');
  band.appendChild(el('span', 'sh-wm', 'مشكاة'));
  if (sh.photo) {
    const img = document.createElement('img');
    img.className = 'sh-photo';
    img.src = sh.photo;
    img.alt = '';
    img.loading = 'lazy';
    img.decoding = 'async';
    band.appendChild(img);
  }
  band.appendChild(el('span', 'sh-name', sh.name));
  const body = el('div', 'sh-card-body');
  const n = (sh.tracks || []).length;
  const unit = sh.kind === 'tawasheeh' ? 'تسجيل' : 'نشيد';
  body.appendChild(el('span', 'sh-card-sub', n ? toAr(n) + ' ' + unit : 'مفيش متاح'));
  const acts = el('div', 'sh-card-actions');
  const go = el('span', 'btn gold sh-card-go', null);
  go.innerHTML = ICON.list + '<span>الأناشيد</span>';
  acts.appendChild(go);
  body.appendChild(acts);
  card.append(band, body);
  card.addEventListener('click', () => { location.hash = '#/nasheed/' + sh.id; });
  return card;
}

async function renderNasheed() {
  view = { type: 'nasheed' };
  document.title = 'أناشيد وابتهالات — مشكاة';
  const page = el('div', 'page');
  page.appendChild(sectionHead('أناشيد وابتهالات', '', '#/'));
  /* الهيكل بيتعرض فورًا، والقايمة بتتكمّل بعد ما البيانات توصل */
  const grid = el('div', 'sh-grid is-loading');
  grid.appendChild(skeletonGrid(6));
  page.appendChild(grid);
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });

  const data = await getNasheed();
  if (view.type !== 'nasheed') return;
  const list = ((data && data.munshids) || []).filter((m) => (m.tracks || []).length);
  grid.classList.remove('is-loading');
  if (!list.length) {
    page.appendChild(el('p', 'sr-note', 'مفيش أناشيد متاحة دلوقتي.'));
    grid.remove();
    return;
  }
  grid.replaceChildren();
  list.forEach((m, i) => grid.appendChild(munshidCard(m, i)));
}

async function renderMunshid(id) {
  view = { type: 'munshid', id };
  const data = await getNasheed();
  if (view.type !== 'munshid' || view.id !== id) return;
  const m = ((data && data.munshids) || []).filter((x) => x.id === id)[0];
  if (!m) { location.hash = '#/nasheed'; return; }
  document.title = m.name + ' — أناشيد وابتهالات — مشكاة';
  const page = el('div', 'page');
  const n = (m.tracks || []).length;
  const unit2 = m.kind === 'tawasheeh' ? 'تسجيل' : 'نشيد';
  page.appendChild(sectionHead(m.name, n ? toAr(n) + ' ' + unit2 : 'مفيش متاح', '#/nasheed'));

  const rows = el('div', 'ls-list');
  (m.tracks || []).forEach((t, ti) => {
    const row = el('div', 'ls-row ns-row');
    const play = el('button', 'ls-play');
    play.type = 'button';
    play.innerHTML = ICON.play;
    play.setAttribute('aria-label', 'استماع: ' + t.t);
    const txt = el('span', 'ls-txt');
    txt.appendChild(el('span', 'ls-t', t.t));
    if (t.d) txt.appendChild(el('span', 'ls-d', t.d));
    play.addEventListener('click', () => {
      player.queue = { list: m.tracks, i: ti, name: m.name };
      if (typeof playGeneric === 'function') playGeneric(t.t, m.name, t.u, play);
    });
    const acts = el('span', 'ns-acts');
    acts.append(play);
    row.append(acts, txt);
    rows.appendChild(row);
  });
  page.appendChild(rows);
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}

/* ---------- اختيار صورة القرآن: كل السور ---------- */

/* كل الصور: صفحات المصحف — نختار السورة اللي واقفين عليها، واستماع يشغّلها */
function openSurahPicker(selected, onPick) {
  const sheet = el('div', 'sheet');
  const panel = el('div', 'sheet-panel pics-panel');
  const head2 = el('div', 'sheet-head');
  head2.appendChild(el('span', 'sheet-where', 'كل السور'));
  const close = el('button', 'sheet-close', '✕');
  close.type = 'button';
  close.setAttribute('aria-label', 'إغلاق');
  close.addEventListener('click', () => sheet.remove());
  head2.appendChild(close);
  panel.appendChild(head2);
  const grid = el('div', 'pages-grid');
  meta.surahs.forEach((s2) => {
    const b = el('button', 'page-cell' + (selected === s2.n ? ' is-on' : ''));
    b.type = 'button';
    b.setAttribute('aria-label', 'سورة ' + s2.name);
    b.appendChild(el('span', 'page-frame', null));
    b.appendChild(el('span', 'page-num', toAr(s2.n)));
    b.appendChild(el('span', 'page-name', s2.name));
    b.addEventListener('click', () => { onPick(s2); sheet.remove(); });
    grid.appendChild(b);
  });
  panel.appendChild(grid);
  sheet.appendChild(panel);
  sheet.addEventListener('click', (e) => { if (e.target === sheet) sheet.remove(); });
  document.body.appendChild(sheet);
}
window.openSurahPicker = openSurahPicker;

/* اختيار القارئ من شبكة صور */
function openReciterPicker(currentId, onPick, opts) {
  const onlyAyah = !!(opts && opts.onlyAyah);
  const pool = onlyAyah ? meta.reciters.filter((x) => !!x.ayahBase) : meta.reciters;
  const sheet = el('div', 'sheet');
  const panel = el('div', 'sheet-panel pics-panel');
  const head2 = el('div', 'sheet-head');
  head2.appendChild(el('span', 'sheet-where', 'تغيير القارئ'));
  const close = el('button', 'sheet-close', '✕');
  close.type = 'button';
  close.setAttribute('aria-label', 'إغلاق');
  close.addEventListener('click', () => sheet.remove());
  head2.appendChild(close);
  panel.appendChild(head2);
  const grid = el('div', 'pics-grid');
  pool.forEach((x) => {
    const b = el('button', 'pic-cell' + (x.id === currentId ? ' is-on' : ''));
    b.type = 'button';
    b.setAttribute('aria-label', x.name);
    const im = document.createElement('img');
    im.className = 'pic-img';
    im.src = 'assets/portraits/rec-' + x.id + '.jpg';
    im.alt = '';
    im.loading = 'lazy';
    im.addEventListener('error', () => { im.remove(); b.classList.add('is-blank'); });
    b.appendChild(im);
    b.appendChild(el('span', 'pic-label', x.name.replace(/^الشيخ\s+/, '')));
    b.addEventListener('click', () => { onPick(x); sheet.remove(); });
    grid.appendChild(b);
  });
  panel.appendChild(grid);
  sheet.appendChild(panel);
  sheet.addEventListener('click', (e) => { if (e.target === sheet) sheet.remove(); });
  document.body.appendChild(sheet);
}
window.openReciterPicker = openReciterPicker;

/* ---------- reciters ---------- */

function copyText(txt) {
  try {
    const ta = document.createElement('textarea');
    ta.value = txt;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-100px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch (e) { return false; }
}

function flashNote(msg) {
  const t = el('div', 'flash-note', msg);
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2200);
}

/* صفحة القارئ للاستماع: اختيار السورة وتشغيلها (والتشغيل بيكمّل لوحده) */
function renderListen(rid) {
  const r = meta.reciters.filter((x) => x.id === rid)[0] || meta.reciters[0];
  view = { type: 'listen', id: r.id };
  document.title = r.name + ' — استماع — مشكاة';
  if (typeof window.setReciter === 'function') window.setReciter(r.id);

  const page = el('div', 'page');
  /* رجوع بس، وبعده صف صغير: صورة القارئ واسمه — من غير أي كارت كبير ولا تحميل */
  const back = backTo('#/reciters/all', '→ رجوع');
  page.appendChild(back);
  const head = el('div', 'listen-head');
  const avatarImg = document.createElement('img');
  avatarImg.className = 'listen-av';
  avatarImg.src = 'assets/portraits/rec-' + r.id + '.jpg';
  avatarImg.alt = '';
  avatarImg.addEventListener('error', () => avatarImg.remove());
  head.appendChild(avatarImg);
  const nm = el('h1', 'listen-name', r.name);
  head.appendChild(nm);
  page.appendChild(head);

  const avail = reciterSurahs(r) || meta.surahs.map((x) => x.n);
  const list = el('div', 'clip-list');
  meta.surahs.filter((s2) => avail.indexOf(s2.n) > -1).forEach((s2) => {
    const row = el('div', 'lib-row');
    const main = el('div', 'lib-main');
    main.appendChild(el('span', 'lib-title', 'سورة ' + s2.name));
    row.appendChild(main);
    const acts = el('div', 'lib-acts');
    const b = el('button', 'lib-btn', null);
    b.type = 'button';
    b.innerHTML = ICON.play;
    b.setAttribute('aria-label', 'استماع لسورة ' + s2.name);
    const start = () => {
      if (typeof window.setReciter === 'function') window.setReciter(r.id);
      if (typeof window.playSurah === 'function') window.playSurah(s2.n);
    };
    b.addEventListener('click', start);
    row.addEventListener('click', (e) => { if (!e.target.closest('.lib-btn')) start(); });
    acts.appendChild(b);
    row.appendChild(acts);
    list.appendChild(row);
  });
  page.appendChild(list);
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}

/* كل القرّاء: قائمة كاملة بالصور والأسماء، والدوسة تفتح قائمة سور القارئ */
function renderAllReciters() {
  view = { type: 'allReciters' };
  document.title = 'كل القراء — مشكاة';
  const page = el('div', 'page');
  page.appendChild(sectionHead('كل القراء', toAr(meta.reciters.length) + ' قارئ — قراءة متواصلة', '#/reciters'));
  const list = el('div', 'rec-all-list');
  meta.reciters.forEach((r) => {
    const a = el('a', 'rec-all-row');
    a.href = '#/listen?r=' + r.id;
    const img = document.createElement('img');
    img.className = 'rec-all-img';
    img.src = 'assets/portraits/rec-' + r.id + '.jpg';
    img.alt = '';
    img.loading = 'lazy';
    img.addEventListener('error', () => img.remove());
    const txt = el('span', 'rec-all-txt');
    txt.appendChild(el('span', 'rec-all-name', r.name));
    txt.appendChild(el('span', 'rec-all-sub', toAr(reciterCount(r)) + ' سورة'));
    const go = el('span', 'rec-all-go', null);
    go.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg>';
    a.append(img, txt, go);
    list.appendChild(a);
  });
  page.appendChild(list);
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}

function renderReciters() {
  view = { type: 'reciters' };
  document.title = 'القرآن بالصوت — مشكاة';
  const page = el('div', 'page');
  page.appendChild(sectionHead('القرآن الكريم بالصوت', 'اختار القارئ واستمع على طول', '#/'));

  /* زر يفتح قائمة كل القرّاء بأسمائهم وصورهم */
  const allBtn = el('a', 'btn gold all-reciters-btn');
  allBtn.href = '#/reciters/all';
  allBtn.innerHTML = ICON.list + '<span>كل القراء</span>';
  allBtn.setAttribute('aria-label', 'عرض كل القراء');
  page.appendChild(allBtn);

  const pos = store.get('quran.pos', null);
  let cur = meta.reciters.filter((x) => x.id === store.get('quran.reciter', null))[0] || meta.reciters[0];
  let curN = 0;

  const card = el('div', 'rc-head rc-listen-card');

  const topRow = el('div', 'rc-toprow');
  const nameEl = el('h1', 'rc-name', cur.name);
  const avatar = el('span', 'rc-avatar');
  const avatarImg = document.createElement('img');
  avatarImg.className = 'rc-avatar-img';
  avatarImg.alt = '';
  avatar.appendChild(avatarImg);
  topRow.append(nameEl, avatar);
  card.appendChild(topRow);

  const recTile = el('button', 'rc-pic-tile rc-change-tile');
  recTile.type = 'button';
  card.appendChild(recTile);

  const surTile = el('button', 'rc-pic-tile');
  surTile.type = 'button';
  card.appendChild(surTile);

  const ctl = el('div', 'rc-ctl');
  const btns = el('div', 'rc-btns');
  const listenBtn = el('button', 'btn gold rc-listen', null);
  listenBtn.type = 'button';
  btns.appendChild(listenBtn);
  ctl.appendChild(btns);
  card.appendChild(ctl);
  page.appendChild(card);

  const defaultN = () => {
    const own = reciterSurahs(cur);
    const startN = pos && pos.n >= 1 && pos.n <= 114 ? pos.n : 1;
    return own ? (own.indexOf(startN) >= 0 ? startN : own[0]) : startN;
  };

  const paint = () => {
    avatarImg.src = 'assets/portraits/rec-' + cur.id + '.jpg';
    nameEl.textContent = cur.name;
    recTile.innerHTML = '<span class="rc-pic-lbl">تغيير القارئ</span><span class="rc-pic-nm">' + cur.name.replace(/^الشيخ\s+/, '') + '</span>';
    recTile.setAttribute('aria-label', 'تغيير القارئ — الحالي ' + cur.name);
    surTile.innerHTML = '<span class="rc-pic-lbl">السورة</span><span class="rc-pic-nm">سورة ' + meta.surahs[curN - 1].name + '</span>';
    surTile.setAttribute('aria-label', 'السورة — اختيار السورة، الحالية سورة ' + meta.surahs[curN - 1].name);
    const on = !!(window.cardIsPlaying && window.cardIsPlaying(cur.id, curN));
    listenBtn.innerHTML = (on ? ICON.pause : ICON.play) + '<span>' + (on ? 'إيقاف' : 'استماع') + '</span>';
    listenBtn.setAttribute('aria-label', (on ? 'إيقاف' : 'استماع') + ' سورة ' + meta.surahs[curN - 1].name + ' بصوت ' + cur.name);
    listenBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
  };

  curN = defaultN();
  paint();

  recTile.addEventListener('click', () => {
    if (typeof window.openReciterPicker !== 'function') return;
    window.openReciterPicker(cur.id, (x) => {
      cur = x;
      store.set('quran.reciter', x.id);
      curN = defaultN();
      paint();
    });
  });
  surTile.addEventListener('click', () => {
    if (typeof window.openSurahPicker !== 'function') return;
    window.openSurahPicker(curN, (s2) => { curN = s2.n; paint(); });
  });
  listenBtn.addEventListener('click', () => {
    if (window.cardIsPlaying && window.cardIsPlaying(cur.id, curN)) window.cardTogglePlay();
    else playSurahByReciter(curN, cur);
    paint();
    setTimeout(paint, 400);
  });
  if (window.onCardListenChange) window.onCardListenChange(paint);

  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}

/* ---------- pdf ---------- */

const PDFS = [
  { file: 'quran-1.pdf', title: 'القرآن الكريم — الجزء ١', sub: 'سورة الفاتحة إلى الأعراف' },
  { file: 'quran-2.pdf', title: 'القرآن الكريم — الجزء ٢', sub: 'سورة الأنفال إلى الإسراء' },
  { file: 'quran-3.pdf', title: 'القرآن الكريم — الجزء ٣', sub: 'سورة الكهف إلى الشعراء' },
  { file: 'quran-4.pdf', title: 'القرآن الكريم — الجزء ٤', sub: 'سورة النمل إلى غافر' },
  { file: 'quran-5.pdf', title: 'القرآن الكريم — الجزء ٥', sub: 'سورة فصلت إلى المنافقون' },
  { file: 'quran-6.pdf', title: 'القرآن الكريم — الجزء ٦', sub: 'سورة التغابن إلى الناس' },
  { file: 'quran-full.pdf', title: 'القرآن الكريم — المصحف كاملًا', sub: 'من الفاتحة إلى الناس في ملف واحد' },
  { file: 'hadith-bukhari-1.pdf', title: 'صحيح البخاري — الجزء ١ (ص ١–٢٨٨)', sub: 'النص الكامل مع رقم كل حديث' },
  { file: 'hadith-bukhari-2.pdf', title: 'صحيح البخاري — الجزء ٢ (ص ٢٨٩–٥٧٧)', sub: 'النص الكامل مع رقم كل حديث' },
  { file: 'hadith-bukhari-3.pdf', title: 'صحيح البخاري — الجزء ٣ (ص ٥٧٨–٨٦٥)', sub: 'النص الكامل مع رقم كل حديث' },
  { file: 'hadith-bukhari-4.pdf', title: 'صحيح البخاري — الجزء ٤ (ص ٨٦٦–١١٥٣)', sub: 'النص الكامل مع رقم كل حديث' },
  { file: 'hadith-bukhari-5.pdf', title: 'صحيح البخاري — الجزء ٥ (ص ١١٥٤–١٤٤١)', sub: 'النص الكامل مع رقم كل حديث' },
  { file: 'hadith-bukhari-6.pdf', title: 'صحيح البخاري — الجزء ٦ (ص ١٤٤٢–١٧٢٩)', sub: 'النص الكامل مع رقم كل حديث' },
];

function pdfId(p) { return p.file.replace(/\.pdf$/, ''); }
function pdfById(id) { return PDFS.find((p) => pdfId(p) === id) || null; }

function renderPdf() {
  view = { type: 'pdf' };
  document.title = 'ملفات PDF — مشكاة';
  const page = el('div', 'page');
  page.appendChild(sectionHead('ملفات PDF', 'معاينة جوه الموقع وتحميل لكل ملف لوحده', '#/'));
  page.appendChild(el('p', 'dl-note',
    'النص القرآني من مشروع تنزيل (tanzil.net)، والأحاديث من صحيح البخاري وصحيح مسلم، والأذكار والأدعية من حصن المسلم.'));

  const grid = el('div', 'tile-grid pdf-grid');
  PDFS.forEach((p) => {
    const id = pdfId(p);
    const card = el('div', 'tile pdf-tile');
    const banner = el('span', 'hub-banner');
    banner.appendChild(el('span', 'hub-name', p.title));
    const ic = el('span', 'tile-icon hub-icon');
    ic.innerHTML = SEC_ICON.pdf;
    card.append(banner, ic, el('span', 'tile-sub', p.sub));

    const acts = el('div', 'pdf-acts');
    const preview = el('a', 'btn small gold', 'قراءة');
    preview.href = '#/pdf/view/' + id;
    acts.appendChild(preview);
    const qpart = p.file.match(/^quran-(\d)\.pdf$/);
    if (qpart) {
      const part = +qpart[1];
      const first = [[1, 7], [8, 17], [18, 26], [27, 40], [41, 63], [64, 114]][part - 1][0];
      const listen = el('button', 'btn small', 'استماع');
      listen.type = 'button';
      listen.setAttribute('aria-label', 'استماع لسورة ' + meta.surahs[first - 1].name);
      listen.addEventListener('click', () => { playSurah(first); });
      acts.appendChild(listen);
    }
    const dl = el('a', 'btn small', 'تحميل');
    dl.href = 'data/pdf/' + p.file;
    if (!isIOS()) dl.setAttribute('download', p.file);
    acts.appendChild(dl);
    card.appendChild(acts);
    grid.appendChild(card);
  });
  page.appendChild(grid);
  app.replaceChildren(page);
}

function renderPdfViewer(id) {
  const p = pdfById(id);
  if (!p) { renderPdf(); return; }
  renderPdfFile({
    cacheId: pdfId(p),
    title: p.title,
    sub: p.sub,
    fileUrl: 'data/pdf/' + p.file,
    dlName: p.file,
    backHref: '#/pdf',
    backLabel: '→ رجوع للملفات',
  });
}

/* عارض الملفات: نفس العارض بيخدم المصحف والكتب وقصص الأنبياء */
function renderPdfFile(o) {
  view = { type: 'pdfview' };
  document.title = o.title + ' — مشكاة';
  const page = el('div', 'page pdf-view-page');

  const back = backTo(o.backHref || '#/pdf', o.backLabel || '→ رجوع');
  page.appendChild(back);

  const head = el('div', 'pdf-view-head');
  const box = el('div', 'pdf-view-box');
  box.append(el('h1', 'pdf-view-title', o.title), el('p', 'pdf-view-sub', o.sub || ''));
  let dl;
  if (isIOS()) {
    dl = el('a', 'btn small gold', 'تحميل');
    dl.href = o.fileUrl;
  } else {
    dl = document.createElement('button');
    dl.type = 'button';
    dl.className = 'btn small gold';
    dl.textContent = 'تحميل';
    dl.addEventListener('click', () => {
      dlToggle(o.fileUrl, o.dlName || o.fileUrl.split('/').pop(), dl, 'application/pdf');
    });
  }
  dl.setAttribute('aria-label', 'تحميل ' + o.title);
  head.append(box, dl);
  page.appendChild(head);

  const fileUrl = o.fileUrl;
  const open = el('a', 'btn small', 'فتح الملف في نافذة مستقلة');
  open.href = fileUrl;
  open.target = '_blank';
  open.rel = 'noopener';

  /* عارض بتاعنا — إحنا اللي بنقلب الصفحات، مش عارض المتصفح */
  const stage = el('div', 'pdf-stage');
  const canvas = document.createElement('canvas');
  canvas.className = 'pdf-canvas';
  const note = el('div', 'pdf-note', 'جاري تحضير الملف…');
  stage.append(canvas, note);

  const nav = el('div', 'pdf-nav');
  const prevB = document.createElement('button');
  prevB.type = 'button';
  prevB.className = 'pdf-nav-btn';
  prevB.textContent = '› السابق';
  const nextB = document.createElement('button');
  nextB.type = 'button';
  nextB.className = 'pdf-nav-btn';
  nextB.textContent = 'التالي ‹';
  const count = el('span', 'pdf-nav-count', '');
  nav.append(prevB, count, nextB);

  const foot = el('div', 'pdf-fallback');
  foot.append(open);

  page.append(stage, nav, foot);
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });

  window.__pdfStep = startPdfViewer({ id: o.cacheId || fileUrl, fileUrl, stage, canvas, note, count, prevB, nextB });
}

/* قراءة القصة كاملة كصفحة جوه الموقع — من غير ملف يتفتح ولا يتحمّل */
async function renderAnbiyaRead(id) {
  view = { type: 'anbiya' };
  let data = null;
  try { data = await getJSON('data/anbiya/index.json'); } catch (e) { data = null; }
  const it = data && data.items ? data.items.find((x) => x.id === id) : null;
  if (!it) { location.hash = '#/anbiya'; return; }
  document.title = 'قصة ' + it.name + ' — مشكاة';
  const page = el('div', 'page');
  page.appendChild(sectionHead('قصة ' + it.name, 'قصة مصوّرة مكتوبة', '#/anbiya/audio'));
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });

  let html = '';
  try {
    const res = await fetch('data/anbiya/pages/' + id + '.html');
    html = await res.text();
  } catch (e) { html = ''; }
  if (view.type !== 'anbiya') return;
  if (!html) {
    page.appendChild(el('p', 'sr-note', 'تعذّر فتح القصة دلوقتي. جرّب تاني.'));
    return;
  }
  const story = el('div', 'anb-story');
  story.innerHTML = html;
  page.appendChild(story);
}

/* ---------- عارض PDF بتاعنا (pdf.js) ---------- */

let PDF_JS_P = null;
let PDF_MAP_P = null;
function loadPdfMap() {
  if (PDF_MAP_P) return PDF_MAP_P;
  PDF_MAP_P = getJSON('data/pdf/pagemap.json').catch(() => null);
  return PDF_MAP_P;
}
function loadPdfJs() {
  if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
  if (PDF_JS_P) return PDF_JS_P;
  PDF_JS_P = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'assets/vendor/pdf.min.js';
    s.onload = () => {
      const lib = window.pdfjsLib;
      if (!lib) { reject(new Error('no pdfjs')); return; }
      try { lib.GlobalWorkerOptions.workerSrc = 'assets/vendor/pdf.worker.min.js'; } catch (e) {}
      resolve(lib);
    };
    s.onerror = () => reject(new Error('pdfjs load failed'));
    document.head.appendChild(s);
  });
  return PDF_JS_P;
}

/* من شريط التقدّم: نجيب صفحة الآية في الملف المفتوح */
window.pdfGotoAyah = function (s, a, play) {
  const v = window.__pdfView;
  if (!v || !v.map) return false;
  if (!view || view.type !== 'pdfview') return false;
  const map = v.map;
  let page = 0;
  for (let i = 0; i < map.length; i++) {
    const e = map[i];
    if (!e) continue;
    if (e[0] === s) {
      if (e[1] <= a) page = i + 1;
      else break;
    } else if (e[0] > s) break;
  }
  if (!page) return false;
  v.jump(page);
  return true;
};

function startPdfViewer(opt) {
  const { id, fileUrl, stage, canvas, note, count, prevB, nextB } = opt;
  const KEY = 'pdf.page.' + id;
  const ctx = canvas.getContext('2d');
  let doc = null, num = 1, total = 0, busy = false, want = null, dead = false;
  let map = null;

  const save = () => { try { localStorage.setItem(KEY, String(num)); } catch (e) {} };

  function paintCount() {
    count.textContent = total ? 'صفحة ' + toAr(num) + ' من ' + toAr(total) : '';
    prevB.disabled = !total || num <= 1;
    nextB.disabled = !total || num >= total;
  }

  async function render() {
    if (dead || !doc) return;
    if (busy) { want = num; return; }
    busy = true;
    const target = num;
    try {
      const pg = await doc.getPage(target);
      const width = Math.max(240, Math.floor(stage.clientWidth));
      const base = pg.getViewport({ scale: 1 });
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const vp = pg.getViewport({ scale: (width / base.width) * dpr });
      canvas.width = Math.round(vp.width);
      canvas.height = Math.round(vp.height);
      canvas.style.width = width + 'px';
      canvas.style.height = Math.round(vp.height / dpr) + 'px';
      await pg.render({ canvasContext: ctx, viewport: vp }).promise;
      if (!dead) note.hidden = true;
    } catch (e) {
      note.hidden = false;
      note.textContent = 'تعذّر عرض الصفحة — استخدم زر التحميل.';
    }
    busy = false;
    if (!dead && want !== null) {
      const w = want;
      want = null;
      if (w !== target) { num = w; paintCount(); render(); }
    }
  }

  /* لما يكون في تلاوة شغالة، الصفحة الجديدة بتبدأ من أول آية فيها */
  function followAudio() {
    if (!map || typeof window.playAyahAt !== 'function') return;
    const e = map[num - 1];
    if (!e) return;
    if (typeof audio === 'undefined' || audio.paused) return;
    if (!player.on || player.generic) return;
    window.playAyahAt(e[0], e[1], true);
  }

  /* القفز لصفحة معيّنة من غير ما نلمس الصوت (بيستخدمه شريط التقدّم) */
  function jump(n) {
    if (!total) return;
    const v = Math.min(total, Math.max(1, n | 0));
    if (v === num) return;
    num = v;
    save();
    paintCount();
    render();
  }

  window.__pdfView = { get map() { return map; }, jump };

  function step(d) {
    if (!total) return;
    const n = Math.min(total, Math.max(1, num + d));
    if (n === num) return;
    num = n;
    save();
    paintCount();
    render();
    followAudio();
  }

  prevB.addEventListener('click', () => step(-1));
  nextB.addEventListener('click', () => step(1));

  /* سحب بالإصبع: شمال = اللي بعدها، يمين = اللي قبلها */
  let sx = 0, sy = 0, tracking = false;
  stage.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) { tracking = false; return; }
    tracking = true;
    sx = e.touches[0].clientX;
    sy = e.touches[0].clientY;
  }, { passive: true });
  stage.addEventListener('touchend', (e) => {
    if (!tracking) return;
    tracking = false;
    const t = e.changedTouches[0];
    const dx = t.clientX - sx, dy = t.clientY - sy;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) step(dx < 0 ? 1 : -1);
  }, { passive: true });

  if (!window.__pdfWired) {
    window.__pdfWired = true;
    let rt = null;
    window.addEventListener('resize', () => {
      clearTimeout(rt);
      rt = setTimeout(() => { if (typeof window.__pdfRedraw === 'function') window.__pdfRedraw(); }, 220);
    });
    document.addEventListener('keydown', (e) => {
      if (!window.__pdfStep || !view || view.type !== 'pdfview') return;
      const a = document.activeElement;
      if (a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA')) return;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') window.__pdfStep(1);
      else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') window.__pdfStep(-1);
    });
  }
  window.__pdfRedraw = () => { if (!dead) render(); };

  paintCount();
  loadPdfMap().then((m) => { if (m && m[id] && Array.isArray(m[id].map)) map = m[id].map; });
  loadPdfJs().then(async (lib) => {
    try {
      doc = await lib.getDocument({ url: fileUrl }).promise;
      if (dead) return;
      total = doc.numPages;
      let saved = 0;
      try { saved = parseInt(localStorage.getItem(KEY) || '0', 10) || 0; } catch (e) {}
      num = saved >= 1 && saved <= total ? saved : 1;
      paintCount();
      render();
    } catch (e) {
      note.hidden = false;
      note.textContent = 'مش قادر أعرض الملف هنا — استخدم زر التحميل.';
    }
  }).catch(() => {
    note.hidden = false;
    note.textContent = 'مش قادر أعرض الملف هنا — استخدم زر التحميل.';
  });

  return step;
}

/* ---------- text download helper ---------- */

const EXPORT_NOTICE = 'القرآن الكريم — الرسم العثماني، رواية حفص عن عاصم.\nالمصدر: مشروع تنزيل (Tanzil Project) — https://tanzil.net — والنص منقول كما هو دون تغيير.\nشروط النسخ: يُسمح بنسخ وتوزيع نسخ حرفية من النص، ولا يجوز تغييره، مع ذكر المصدر (Tanzil Project) ورابط tanzil.net.\nملاحظة تنسيق: ده ملف عرض آية-في-سطر من إعداد الموقع؛ البسملة في أول كل سورة معروضة هنا كسطر مستقل كما وردت في النص، والملف الرسمي الكامل متاح من tanzil.net.';

function downloadText(filename, text) {
  const body = text.indexOf('المصدر:') > -1 ? text : EXPORT_NOTICE + '\n\n' + text;
  const blob = new Blob(['\ufeff' + body], { type: 'text/plain;charset=utf-8' });
  saveBlob(blob, filename);
}

function textButton(label, makeText, filename) {
  const b = el('button', 'btn small', null);
  b.type = 'button';
  b.innerHTML = ICON.download + '<span>' + label + '</span>';
  b.addEventListener('click', () => {
    downloadText(filename(), makeText());
    const span = b.querySelector('span');
    const old = span.textContent;
    span.textContent = 'تم التحميل';
    setTimeout(() => { span.textContent = old; }, 2500);
  });
  return b;
}

/* ---------- fonts ---------- */

const QURAN_FONTS = [
  { id: 'amiri', name: 'أميري قرآن' },
  { id: 'scheherazade', name: 'شهرزاد' },
  { id: 'naskh', name: 'نسخ' },
  { id: 'amiri-reg', name: 'أميري' },
  { id: 'lateef', name: 'لطيف' },
];

function applyQuranFont(id) {
  const known = QURAN_FONTS.some((f) => f.id === id);
  const font = known ? id : 'amiri';
  document.documentElement.setAttribute('data-quran-font', font);
  store.set('quran.face', font);
  return font;
}

/* ---------- tafsir ---------- */

let tafsirIndex = null;
let tafsirId = null;

async function getTafsirIndex() {
  if (!tafsirIndex) tafsirIndex = await getJSON('data/tafsir/index.json');
  return tafsirIndex;
}

async function getTafsirChunk(id, ch, ayah) {
  const start = 1 + 50 * Math.floor((ayah - 1) / 50);
  const data = await getJSON(`data/tafsir/${id}/${pad3(ch)}/${String(start).padStart(3, '0')}.json`);
  return data;
}

function findTafsirEntry(chunk, ayah) {
  return chunk.find((e) => ayah >= e.a && ayah <= (e.b || e.a)) || null;
}

/* التفسير الميسر من quranenc.com: يُجلب مرة لكل سورة ويتخزن، وإعادة النشر مسموحة بشروطهم */
const TAFSIR_EDITION = 'arabic_moyassar';
const TAFSIR_CREDIT = 'التفسير الميسر — مجمع الملك فهد لطباعة المصحف الشريف · quranenc.com';
const TAFSIR_CACHE = 'mishkah-tafsir-v1';
const tafMem = {};

function tafsirUrl(n) {
  return 'https://quranenc.com/api/v1/translation/sura/' + TAFSIR_EDITION + '/' + n;
}

async function tafsirSurah(n) {
  if (tafMem[n]) return tafMem[n];
  const url = tafsirUrl(n);
  if (window.caches) {
    try {
      const cache = await caches.open(TAFSIR_CACHE);
      const hit = await cache.match(url);
      if (hit) {
        const d = await hit.json();
        tafMem[n] = d;
        return d;
      }
      const res = await fetch(url, { mode: 'cors' });
      if (!res.ok) throw new Error('http ' + res.status);
      const d = await res.json();
      cache.put(url, new Response(JSON.stringify(d), { headers: { 'Content-Type': 'application/json' } }));
      tafMem[n] = d;
      return d;
    } catch (e) { /* نجرب من غير كاش */ }
  }
  const res2 = await fetch(url, { mode: 'cors' });
  if (!res2.ok) throw new Error('http ' + res2.status);
  const d2 = await res2.json();
  tafMem[n] = d2;
  return d2;
}

function tafsirEntry(data, ayah) {
  const rows = (data && data.result) || [];
  const row = rows.find((r) => +r.aya === +ayah);
  if (!row) return '';
  const body = String(row.translation || '').trim();
  const notes = String(row.footnotes || '').trim();
  return notes ? body + '\n' + notes : body;
}

async function openTafsirSheet(n, a) {
  const prevSheet = document.querySelector('.sheet');
  if (prevSheet) prevSheet.remove();

  const sheet = el('div', 'sheet');
  const panel = el('div', 'sheet-panel');
  const close = el('button', 'sheet-close', '✕');
  close.type = 'button';
  close.setAttribute('aria-label', 'إغلاق');
  close.addEventListener('click', () => sheet.remove());
  /* لمسة عابرة بعد الفتح مباشرةً مِش تغلق الشيت */
  const openedAt = Date.now();
  sheet.addEventListener('click', (e) => {
    if (e.target === sheet && Date.now() - openedAt > 350) sheet.remove();
  });

  const head = el('div', 'sheet-head');
  head.appendChild(el('span', 'sheet-where', `سورة ${meta.surahs[n - 1].name} · الآية ${toAr(a)}`));
  head.appendChild(close);
  panel.appendChild(head);

  /* نص الآية نفسه فوق التفسير */
  const ayahEl = el('p', 'taf-ayah', '');
  ayahEl.hidden = true;
  panel.appendChild(ayahEl);
  if (typeof window.ayahTextOf === 'function') {
    window.ayahTextOf(n, a).then((t) => {
      if (!t) return;
      ayahEl.textContent = '﴿ ' + t + ' ﴾';
      ayahEl.hidden = false;
    }).catch(() => {});
  }

  const bodyEl = el('div', 'taf-body');
  panel.appendChild(bodyEl);
  panel.appendChild(el('p', 'taf-credit', TAFSIR_CREDIT));
  sheet.appendChild(panel);
  document.body.appendChild(sheet);

  try {
    const data = await tafsirSurah(n);
    const text = tafsirEntry(data, a);
    bodyEl.textContent = '';
    if (!text) { bodyEl.appendChild(el('p', 'taf-empty', 'مفيش تفسير للآية دي.')); return; }
    text.split('\n').map((x) => x.trim()).filter(Boolean)
      .forEach((para) => bodyEl.appendChild(el('p', null, para)));
  } catch (e) {
    bodyEl.textContent = '';
    bodyEl.appendChild(el('p', 'taf-empty', 'التفسير مش متاح دلوقتي.'));
  }
}
window.openTafsirSheet = openTafsirSheet;

async function renderTafsirList() {
  view = { type: 'tafsir' };
  document.title = 'التفسير — القرآن الكريم';
  const page = el('div', 'page');
  page.appendChild(sectionHead('التفسير', 'اختر التفسير ثم السورة. النص كامل للقرآن.', '#/'));

  const note = el('p', 'dl-note', 'التفاسير منشورة كاملة كما وردت في مصدرها، بلا اختصار ولا تعديل. لو التفسير بيتكلم عن مجموعة آيات، هيظهر لك نطاقها.');
  page.appendChild(note);

  let list = [];
  try { list = await getTafsirIndex(); } catch (e) { /* handled below */ }
  if (!list.length) {
    page.appendChild(el('div', 'notice', 'تعذّر تحميل قائمة التفاسير.'));
    app.replaceChildren(page);
    return;
  }
  const ul = el('ul', 'plain-list');
  list.forEach((t) => {
    const li = el('li');
    const a = el('a', 'row-link');
    a.href = `#/tafsir/${t.id}`;
    a.appendChild(el('span', 'rl-title', t.name));
    a.appendChild(el('span', 'rl-sub', `${t.author} · ${toAr(114)} سورة`));
    li.appendChild(a);
    ul.appendChild(li);
  });
  page.appendChild(ul);
  app.replaceChildren(page);
}

async function renderTafsirSurahs(id) {
  view = { type: 'tafsir' };
  const list = await getTafsirIndex().catch(() => []);
  const t = list.find((x) => x.id === id);
  if (!t) { location.hash = '#/tafsir'; return; }
  document.title = `${t.name} — التفسير`;
  const page = el('div', 'page');
  page.appendChild(crumbs([{ label: 'التفسير', href: '#/tafsir' }, { label: t.name }]));
  page.appendChild(sectionHead(t.name, t.author));

  const ul = el('ul', 'plain-list compact');
  meta.surahs.forEach((s) => {
    const li = el('li');
    const a = el('a', 'row-link');
    a.href = `#/tafsir/${t.id}/${s.n}`;
    a.appendChild(el('span', 'rl-num', toAr(s.n)));
    a.appendChild(el('span', 'rl-title', s.name));
    a.appendChild(el('span', 'rl-sub', `${toAr(s.verses)} آية`));
    li.appendChild(a);
    ul.appendChild(li);
  });
  page.appendChild(ul);
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}

async function renderTafsirChapter(id, ch) {
  view = { type: 'tafsir' };
  const list = await getTafsirIndex().catch(() => []);
  const t = list.find((x) => x.id === id);
  const info = meta.surahs[ch - 1];
  if (!t || !info) { location.hash = '#/tafsir'; return; }
  document.title = `${t.name} · سورة ${info.name}`;
  const page = el('div', 'page');
  page.appendChild(crumbs([{ label: 'التفسير', href: '#/tafsir' }, { label: t.name, href: `#/tafsir/${t.id}` }, { label: info.name }]));
  page.appendChild(sectionHead(`سورة ${info.name}`, `${t.name} · ${t.author}`));
  app.replaceChildren(page);

  const surah = await getSurah(ch).catch(() => null);
  if (!surah) { page.appendChild(el('div', 'notice', 'تعذّر تحميل السورة.')); return; }

  const parts = Math.ceil(info.verses / 50);
  const chunks = [];
  for (let i = 0; i < parts; i++) {
    const start = 1 + i * 50;
    try {
      chunks.push(await getJSON(`data/tafsir/${t.id}/${pad3(ch)}/${String(start).padStart(3, '0')}.json`));
    } catch (e) { /* skip missing chunk */ }
  }
  const all = [].concat(...chunks);
  const tafTools = el('div', 'surah-tools');
  tafTools.appendChild(textButton('تحميل التفسير',
    () => `تفسير سورة ${info.name} — ${t.name}\n\n` + all.map((e) => `﴿${e.a}${e.b && e.b !== e.a ? '-' + e.b : ''}﴾\n${e.t}`).join('\n\n'),
    () => `تفسير ${info.name} - ${t.name}.txt`));
  page.appendChild(tafTools);

  const box = el('div', 'taf-list');
  surah.v.forEach((text, i) => {
    const a = i + 1;
    const entry = findTafsirEntry(all, a);
    if (!entry) return;
    const item = el('article', 'taf-item');
    item.appendChild(el('div', 'taf-ayah', text));
    const meta2 = el('div', 'taf-meta');
    meta2.appendChild(el('span', null, entry.b && entry.b !== entry.a ? `الآيات ${toAr(entry.a)}–${toAr(entry.b)}` : `الآية ${toAr(a)}`));
    item.appendChild(meta2);
    const bodyEl = el('div', 'taf-text');
    entry.t.split('\n').filter(Boolean).forEach((p) => bodyEl.appendChild(el('p', null, p)));
    item.appendChild(bodyEl);
    box.appendChild(item);
    i = (entry.b || a) - 1;
  });
  page.appendChild(box);
  window.scrollTo({ top: 0 });
}

/* ---------- hadith ---------- */

let hadithIndex = null;

let hadithAudio = null;
async function getHadithAudio() {
  if (!hadithAudio) hadithAudio = await getJSON('data/hadith/audio.json').catch(() => ({}));
  return hadithAudio;
}

async function getHadithIndex() {
  if (!hadithIndex) hadithIndex = await getJSON('data/hadith/index.json');
  return hadithIndex;
}

async function renderHadithCollections() {
  view = { type: 'hadith' };
  document.title = 'الأحاديث — القرآن الكريم';
  const page = el('div', 'page');
  page.appendChild(sectionHead('الأحاديث', 'عشرة كتب من أشهر مجموعات الحديث، بالنص العربي كما وردت.', '#/'));

  let list = [];
  try { list = await getHadithIndex(); } catch (e) {}
  if (!list.length) { page.appendChild(el('div', 'notice', 'تعذّر تحميل قائمة الكتب.')); app.replaceChildren(page); return; }

  const ul = el('ul', 'plain-list');
  list.forEach((h) => {
    const li = el('li');
    const a = el('a', 'row-link');
    a.href = `#/hadith/${h.id}`;
    a.appendChild(el('span', 'rl-title', h.name));
    a.appendChild(el('span', 'rl-sub', `${toAr(h.count)} حديث · ${toAr(h.books.length)} كتابًا`));
    li.appendChild(a);
    ul.appendChild(li);
  });
  page.appendChild(ul);
  app.replaceChildren(page);
}

async function renderHadithBooks(id) {
  view = { type: 'hadith' };
  const list = await getHadithIndex().catch(() => []);
  const h = list.find((x) => x.id === id);
  if (!h) { location.hash = '#/hadith'; return; }
  document.title = `${h.name} — الأحاديث`;
  const page = el('div', 'page');
  page.appendChild(crumbs([{ label: 'الأحاديث', href: '#/hadith' }, { label: h.name }]));
  page.appendChild(sectionHead(h.name, `${toAr(h.count)} حديث في ${toAr(h.books.length)} كتابًا`));

  const ul = el('ul', 'plain-list compact');
  const audioMap = await getHadithAudio().catch(() => ({}));
  const hasAudio = audioMap[h.id] || {};
  h.books.forEach((b) => {
    const li = el('li');
    const a = el('a', 'row-link');
    a.href = `#/hadith/${h.id}/${b.b}`;
    a.appendChild(el('span', 'rl-title', b.name));
    a.appendChild(el('span', 'rl-sub', `${toAr(b.n)} حديث${hasAudio[String(b.b)] ? ' · صوت' : ''}`));
    li.appendChild(a);
    ul.appendChild(li);
  });
  page.appendChild(ul);
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}

async function renderHadithBook(id, bookNo) {
  view = { type: 'hadith' };
  const list = await getHadithIndex().catch(() => []);
  const h = list.find((x) => x.id === id);
  const book = h && h.books.find((b) => b.b === bookNo);
  if (!h || !book) { location.hash = '#/hadith'; return; }
  document.title = `${book.name} — ${h.name}`;

  const page = el('div', 'page');
  page.appendChild(crumbs([{ label: 'الأحاديث', href: '#/hadith' }, { label: h.name, href: `#/hadith/${h.id}` }, { label: book.name }]));
  page.appendChild(sectionHead(book.name, `${h.name} · ${toAr(book.n)} حديث`));

  const hadTools = el('div', 'surah-tools');
  hadTools.appendChild(textButton('تحميل الكتاب',
    () => items.map((it) => `${it.n}. ${it.t}`).join('\n\n'),
    () => `${h.name} - ${book.name}.txt`));
  page.appendChild(hadTools);

  /* استماع للكتاب كامل لو فيه تسجيل */
  try {
    const audioMap = await getHadithAudio();
    const entry = audioMap && audioMap[h.id] && audioMap[h.id][String(book.b)];
    if (entry && entry.u && typeof libRow === 'function') {
      const box = el('div', 'lib-sec had-audio');
      box.appendChild(el('h2', 'lib-sec-h', 'استماع للكتاب كامل'));
      const list = el('div', 'lib-list');
      list.appendChild(libRow({
        title: `${h.name} — ${book.name}`,
        sub: `${megabytes(entry.m * 1048576)} · MP3`,
        url: entry.u,
        file: `${h.name} - ${book.name}.mp3`,
      }));
      box.appendChild(list);
      page.appendChild(box);
    }
  } catch (e) { /* مفيش صوت */ }

  const audioCard = el('div', 'had-audio');
  audioCard.hidden = true;
  page.appendChild(audioCard);

  const field = el('div', 'search-field');
  field.innerHTML = ICON.search;
  const input = document.createElement('input');
  input.type = 'search';
  input.dir = 'rtl';
  input.placeholder = 'ابحث في أحاديث هذا الكتاب';
  input.setAttribute('aria-label', 'ابحث في هذا الكتاب');
  field.appendChild(input);
  page.appendChild(field);
  const status = el('p', 'search-status');
  page.appendChild(status);
  const box = el('div', 'had-list');
  page.appendChild(box);
  app.replaceChildren(page);

  let items = [];
  try {
    items = await getJSON(`data/hadith/${h.id}/${String(book.b).padStart(3, '0')}.json`);
  } catch (e) {
    box.appendChild(el('div', 'notice', 'تعذّر تحميل أحاديث هذا الكتاب.'));
    return;
  }
  const norm = items.map((x) => normalize(x.t).text);

  /* book recitation from archive.org, when this book has one */
  getHadithAudio().then((map) => {
    const entry = map[h.id] && map[h.id][String(book.b)];
    if (!entry) return;
    const btn = el('button', 'btn small', null);
    btn.type = 'button';
    btn.innerHTML = ICON.play + '<span>سماع الكتاب كاملًا</span>';
    const label = btn.querySelector('span');
    btn.addEventListener('click', () => {
      if (audio.src === entry.u) {
        if (audio.paused) { audio.play().catch(() => {}); label.textContent = 'إيقاف'; }
        else { audio.pause(); label.textContent = 'سماع الكتاب كاملًا'; }
        return;
      }
      audio.src = entry.u;
      audio.play().then(() => { label.textContent = 'إيقاف'; }).catch(() => {});
    });
    audio.addEventListener('pause', () => { if (audio.src === entry.u) label.textContent = 'سماع الكتاب كاملًا'; });
    audioCard.appendChild(btn);
    audioCard.appendChild(offlineButton(entry.u, 'محفوظ بدون نت'));
    audioCard.appendChild(el('span', 'had-audio-meta', `${toAr(Math.round(entry.m))} م.ب`));
    audioCard.appendChild(el('p', 'had-audio-src', 'الصوت: «متون الحديث النبوي» على archive.org — ملكية عامة.'));
    audioCard.hidden = false;
  });

  function paint(q) {
    const term = q ? normalize(q).text : '';
    const hits = [];
    items.forEach((it, i) => {
      if (!term || norm[i].includes(term)) hits.push(i);
    });
    status.textContent = term
      ? `${toAr(hits.length)} نتيجة`
      : `${toAr(items.length)} حديث`;
    const frag = document.createDocumentFragment();
    hits.slice(0, 300).forEach((i) => {
      const it = items[i];
      const card = el('article', 'had-item');
      const top = el('div', 'had-top');
      top.appendChild(el('span', 'had-num', `حديث ${toAr(it.n)}`));
      if (it.g && it.g.length && it.g[0]) top.appendChild(el('span', 'had-grade', it.g.join(' · ')));
      card.appendChild(top);
      card.appendChild(el('div', 'had-text', it.t));
      frag.appendChild(card);
    });
    box.replaceChildren(frag);
  }

  let timer = null;
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => paint(input.value.trim()), 200);
  });
  paint('');
}

/* ---------- adhkar ---------- */

let hisn = null;

async function getHisn() {
  if (!hisn) hisn = await getJSON('data/adhkar/all.json');
  return hisn;
}

function tickState() {
  return store.get('quran.adhkar', {}) || {};
}

/* زرار تحميل ملف PDF — كلمة «تحميل» بس */
function pdfButton(href, saveAs, label) {
  const a = el('a', 'btn small', null);
  a.href = href;
  if (saveAs) a.setAttribute('download', saveAs);
  a.innerHTML = ICON.download + '<span>' + (label || 'تحميل') + '</span>';
  return a;
}

/* الذكر اللي فيه أكتر من سورة (المعوذتين والإخلاص): كل سورة في سطر لوحدها بمسافة واضحة */
function adhTextBlock(t) {
  const parts = String(t || '').split(/(?=بسم الله الرحمن الرحيم)/).map((x) => x.replace(/[\s.،؛]+$/, '').trim()).filter(Boolean);
  if (parts.length < 2) return el('div', 'adh-text', t);
  const box = el('div', 'adh-text adh-multi');
  parts.forEach((p) => box.appendChild(el('div', 'adh-part', p)));
  return box;
}

/* عدّاد الذكر: زرار مستدير بعدد المرات، ولما يوصل للعدد بيتعلّم عليه وبيتحسب في تقدّم الصفحة */
function dhikrCounter(item, key, card, st, refresh) {
  const need = Math.max(1, item.r || 1);
  const btn = el('button', 'adh-ring');
  btn.type = 'button';
  const num = el('span', 'adh-ring-n', toAr(need));
  btn.appendChild(num);
  /* الخاتم في الراحة بيوري العدد المطلوب للذكر (٣، ٧، ١٠٠...). أول دوسة
     بتحوّله ١، وبعدها ٢، ٣... لحد ما يوصل العدد المطلوب فيتعلّم الذكر،
     والدوسة اللي بعدها بتبدأ من ١ تاني. الرقم بيزيد مش بينقص. */
  const paint = () => {
    const taps = Math.min(need, Number(st[key]) || 0);
    const shown = taps === 0 ? need : taps;
    num.textContent = toAr(shown);
    btn.style.setProperty('--p', Math.round((taps / need) * 100));
    const full = taps >= need;
    btn.classList.toggle('is-full', full);
    card.classList.toggle('is-done', full);
    btn.setAttribute('aria-label', full
      ? 'خلص العدد — اضغط تبدأ من جديد'
      : 'عدّاد الذكر: ' + toAr(shown) + ' من ' + toAr(need));
    if (refresh) refresh();
  };
  btn.addEventListener('click', () => {
    const taps = Number(st[key]) || 0;
    st[key] = taps >= need ? 1 : taps + 1;
    store.set('quran.adhkar', st);
    paint();
  });
  paint();
  return btn;
}

/* صفحة أذكار واحدة: نص + صوت + عدّاد، ومفتاح حفظ لكل صفحة */
function adhPage(opts) {
  const page = el('div', 'page');
  page.appendChild(sectionHead(opts.title, opts.sub, opts.back || '#/adhkar'));
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });

  const items = opts.items || [];
  const state = tickState();
  const doneOf = () => items.filter((it, j) => (Number(state[`${opts.key}-${j}`]) || 0) >= Math.max(1, it.r || 1)).length;
  const done = doneOf();

  const counter = el('p', 'prog-label', `${toAr(done)} من ${toAr(items.length)}`);
  const bar = el('div', 'prog');
  const fill = el('div', 'prog-fill');
  fill.style.width = items.length ? `${Math.round((done / items.length) * 100)}%` : '0%';
  bar.appendChild(fill);
  page.append(counter, bar);

  const tools = el('div', 'surah-tools');
  tools.appendChild(opts.pdf
    ? pdfButton(opts.pdf, (opts.title || opts.short) + '.pdf')
    : textButton('تحميل ' + opts.short,
      () => items.map((it, i) => `${i + 1}. ${it.t}${it.r > 1 ? ` (${toAr(it.r)} مرات)` : ''}`).join('\n\n'),
      () => opts.short + '.txt'));
  page.appendChild(tools);

  const reset = el('button', 'btn small', 'إعادة الضبط');
  reset.type = 'button';
  reset.addEventListener('click', () => {
    const st = tickState();
    items.forEach((_, i) => { delete st[`${opts.key}-${i}`]; });
    store.set('quran.adhkar', st);
    adhPage(opts);
  });
  page.appendChild(reset);

  const list = el('div', 'adh-list');
  items.forEach((item, i) => {
    const key = `${opts.key}-${i}`;
    const card = el('article', 'adh-item' + ((Number(state[key]) || 0) >= Math.max(1, item.r || 1) ? ' is-done' : ''));
    card.appendChild(adhTextBlock(item.t));
    const row = el('div', 'adh-row');
    if (item.au) {
      row.appendChild(window.readButton({ url: item.au, title: item.t.slice(0, 40) }));
    }
    if (item.r > 1) {
      row.appendChild(dhikrCounter(item, key, card, state, () => {
        const now = doneOf();
        counter.textContent = `${toAr(now)} من ${toAr(items.length)}`;
        fill.style.width = `${Math.round((now / items.length) * 100)}%`;
      }));
    } else {
    const tick = el('button', 'tick', state[key] ? '✓ تم' : 'تم');
    tick.type = 'button';
    tick.addEventListener('click', () => {
      const st = tickState();
      if (st[key]) delete st[key]; else st[key] = 1;
      store.set('quran.adhkar', st);
      card.classList.toggle('is-done', !!st[key]);
      tick.textContent = st[key] ? '✓ تم' : 'تم';
      const now = items.filter((_, j) => st[`${opts.key}-${j}`]).length;
      counter.textContent = `${toAr(now)} من ${toAr(items.length)}`;
      fill.style.width = `${Math.round((now / items.length) * 100)}%`;
    });
    row.appendChild(tick);
    }
    card.appendChild(row);
    list.appendChild(card);
  });
  page.appendChild(list);
}

/* بالمساء بنقول أمسينا بدل أصبحنا، وده اللي ورد في حصن المسلم للوقتين */
function adhEveningText(t) {
  return String(t)
    .replace(/أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ/g, 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ')
    .replace(/أَصْبَحْنَا/g, 'أَمْسَيْنَا')
    .replace(/أَصْبَحْتُ/g, 'أَمْسَيْتُ')
    .replace(/أَصْبَحَ بِي/g, 'أَمْسَى بِي');
}

const WIRD_REFS = {
  morning: [['27', 2], ['27', 3], ['27', 16], ['27', 17], ['27', 21], ['27', 23]],
  evening: [['27', 14], ['27', 9], ['27', 11], ['27', 16], ['27', 21], ['27', 23], ['28', 5], ['28', 6]],
};

function renderAdhkarSet(id, evening) {
  view = { type: 'adhkar' };
  document.title = 'الأذكار — مشكاة';
  getHisn().then((cats) => {
    const set = cats.find((c) => String(c.id) === String(id));
    if (!set) { location.hash = '#/adhkar'; return; }
    const items = set.items;
    const pageTitle = evening ? 'أذكار المساء' : (String(set.id) === '27' ? 'الأذكار الصباحية' : set.title);
    document.title = pageTitle + ' — مشكاة';
    adhPage({
      title: pageTitle,
      sub: 'حصن المسلم · بالنص كما ورد',
      key: (evening ? 'evening' : 'set') + '-' + set.id,
      short: evening ? 'أذكار المساء' : set.title,
      pdf: 'data/pdf/adhkar/' + (evening ? 'evening' : 'set-' + set.id) + '.pdf',
      items,
      back: '#/adhkar',
    });
  }).catch(() => app.replaceChildren(el('div', 'notice', 'تعذّر تحميل الأذكار.')));
}

function renderWird(kind) {
  view = { type: 'adhkar' };
  const title = kind === 'evening' ? 'ورد يومي يُقال ليلًا' : 'ورد يومي يُقال صباحًا';
  document.title = title + ' — مشكاة';
  getHisn().then((cats) => {
    const byId = {};
    cats.forEach((c) => { byId[String(c.id)] = c; });
    const items = [];
    (WIRD_REFS[kind] || []).forEach(([cid, idx]) => {
      const c = byId[cid];
      const it = c && c.items[idx];
      if (!it) return;
      items.push(it);
    });
    adhPage({ title, sub: 'ورد واحد · يتقال كامل', key: 'wird-' + kind, short: title,
      pdf: 'data/pdf/adhkar/wird-' + kind + '.pdf', items, back: '#/adhkar' });
  }).catch(() => app.replaceChildren(el('div', 'notice', 'تعذّر تحميل الورد.')));
}

/* ---------- duas ---------- */

function renderDuas() {
  view = { type: 'duas' };
  document.title = 'أدعية';
  const page = el('div', 'page');
  page.appendChild(sectionHead('أدعية', 'من حصن المسلم، كل باب بدعواته', '#/'));
  app.replaceChildren(page);

  getHisn().then((cats) => {
    const list = cats.filter((c) => c.id !== 27);
    const field = el('div', 'search-field');
    field.innerHTML = ICON.search;
    const input = document.createElement('input');
    input.type = 'search';
    input.dir = 'rtl';
    input.placeholder = 'ابحث في الأدعية';
    field.appendChild(input);
    page.insertBefore(field, page.firstChild.nextSibling);

    const ul = el('ul', 'plain-list compact');
    page.appendChild(ul);
    function paint(q) {
      const term = q ? normalize(q).text : '';
      const frag = document.createDocumentFragment();
      list.forEach((c) => {
        const hit = !term || c.items.some((it) => normalize(it.t).text.includes(term)) || normalize(c.title).text.includes(term);
        if (!hit) return;
        const li = el('li');
        const a = el('a', 'row-link');
        a.href = `#/duas/${c.id}`;
        a.appendChild(el('span', 'rl-title', c.title));
        a.appendChild(el('span', 'rl-sub', `${toAr(c.items.length)} دعاء`));
        li.appendChild(a);
        frag.appendChild(li);
      });
      ul.replaceChildren(frag);
    }
    input.addEventListener('input', () => paint(input.value.trim()));
    paint('');
  }).catch(() => page.appendChild(el('div', 'notice', 'تعذّر تحميل الأدعية.')));
}

function renderDuaCategory(id) {
  view = { type: 'duas' };
  const page = el('div', 'page');
  page.appendChild(crumbs([{ label: 'أدعية', href: '#/duas/read' }, { label: '…' }]));
  app.replaceChildren(page);
  getHisn().then((cats) => {
    const cat = cats.find((c) => c.id === id);
    if (!cat) { location.hash = '#/duas'; return; }
    document.title = `${cat.title} — أدعية`;
    page.replaceChildren(
      crumbs([{ label: 'أدعية', href: '#/duas/read' }, { label: cat.title }]),
      sectionHead(cat.title, `حصن المسلم · ${toAr(cat.items.length)} دعاء`)
    );
    page.appendChild((() => {
      const row = el('div', 'surah-tools');
      row.appendChild(textButton('تحميل الباب',
        () => cat.items.map((it, i) => `${i + 1}. ${it.t}${it.r > 1 ? ` (${toAr(it.r)} مرات)` : ''}`).join('\n\n'),
        () => `${cat.title}.txt`));
      return row;
    })());

    const list = el('div', 'adh-list');
    const dst = tickState();
    cat.items.forEach((item, di) => {
      const card = el('article', 'adh-item');
      card.appendChild(adhTextBlock(item.t));
      const row = el('div', 'adh-row');
      if (item.r > 1) row.appendChild(dhikrCounter(item, `dua-${cat.id}-${di}`, card, dst, null));
      if (item.au) {
        row.appendChild(window.readButton({ url: item.au, title: item.t.slice(0, 40) }));
        row.appendChild(offlineButton(item.au));
      }
      card.appendChild(row);
      list.appendChild(card);
    });
    page.appendChild(list);
  });
}

/* ---------- tasbih ---------- */

/* ترتيب التسبيح: كل ذكر ٩٩ مرة، وبين كل ذكر واللي بعده «لا إله إلا الله وحده لا شريك له» مرة واحدة */
const TASBIH_BASE = [
  'سُبْحَانَ اللَّهِ',
  'الْحَمْدُ لِلَّهِ',
  'اللَّهُ أَكْبَرُ',
  'أَسْتَغْفِرُ اللَّهَ',
  'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
  'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
];
const TASBIH_FILLER = 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ';
const TASBIH_ITEMS = [];
TASBIH_BASE.forEach((t, i) => {
  TASBIH_ITEMS.push({ t: t, target: 99 });
  if (i < TASBIH_BASE.length - 1) TASBIH_ITEMS.push({ t: TASBIH_FILLER, target: 1 });
});

function renderTasbih() {
  view = { type: 'tasbih' };
  document.title = 'المسبحة — مشكاة';

  const CHIPS = [
    'سُبْحَانَ اللَّهِ',
    'الْحَمْدُ لِلَّهِ',
    'اللَّهُ أَكْبَرُ',
    'أَسْتَغْفِرُ اللَّهَ'
  ];
  const GOALS = [33, 99, 500];
  const KEY = 'quran.tasbih.page';
  const NS = 'http://www.w3.org/2000/svg';

  const todayKey = () => {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };
  const buzz = (ms) => { if (navigator.vibrate) { try { navigator.vibrate(ms); } catch (e) {} } };

  const saved = store.get(KEY, null) || {};
  const st = {
    i: Number.isInteger(saved.i) ? Math.max(0, Math.min(CHIPS.length - 1, saved.i)) : 0,
    c: typeof saved.c === 'number' && saved.c >= 0 ? saved.c : 0,
    goal: GOALS.indexOf(saved.goal) >= 0 ? saved.goal : 33,
    day: typeof saved.day === 'string' ? saved.day : todayKey(),
    today: typeof saved.today === 'number' ? saved.today : 0,
    last: typeof saved.last === 'number' ? saved.last : 0,
    done: typeof saved.done === 'number' ? saved.done : 0
  };
  if (st.day !== todayKey()) { st.day = todayKey(); st.today = 0; st.done = 0; st.c = 0; }
  if (st.c > st.goal) st.c = 0;
  const save = () => store.set(KEY, st);

  const page = el('div', 'page tsb-page');
  page.appendChild(sectionHead('المسبحة', '', '#/'));

  /* شرائط الذكر: المختار بيمتلئ ذهبي */
  const picker = el('div', 'tsb-chips');
  const chipEls = CHIPS.map((t, i) => {
    const b = el('button', 'tsb-chip', t);
    b.type = 'button';
    b.addEventListener('click', () => {
      st.i = i; st.c = 0; save(); paintChips(); paintAll();
    });
    picker.appendChild(b);
    return b;
  });
  const paintChips = () => chipEls.forEach((b, i) => b.classList.toggle('is-on', i === st.i));
  paintChips();
  page.appendChild(picker);

  const card = el('div', 'tsb-card');
  const dhikrEl = el('p', 'tsb-dhikr', CHIPS[st.i]);
  card.appendChild(dhikrEl);

  const stage = el('button', 'tsb-stage');
  stage.type = 'button';
  stage.setAttribute('aria-label', 'عدّ تسبيحة');

  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 320 320');
  svg.setAttribute('class', 'tsb-ring');
  svg.setAttribute('aria-hidden', 'true');
  const CX = 160, CY = 160, RR = 128;
  let beadEls = [];
  const beadsFor = (goal) => (goal <= 33 ? 33 : (goal <= 99 ? 99 : 50));
  const buildRing = () => {
    svg.replaceChildren();
    const N = beadsFor(st.goal);
    const stepA = (Math.PI * 2) / N;
    const r = Math.min(6.4, ((2 * Math.PI * RR) / N) * 0.34);
    beadEls = [];
    for (let k = 0; k < N; k++) {
      const a = -Math.PI / 2 + k * stepA;
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('cx', (CX + Math.cos(a) * RR).toFixed(2));
      c.setAttribute('cy', (CY + Math.sin(a) * RR).toFixed(2));
      c.setAttribute('r', r.toFixed(2));
      c.setAttribute('class', 'tsb-bead');
      svg.appendChild(c);
      beadEls.push(c);
    }
  };
  buildRing();

  const center = el('div', 'tsb-center');
  const countEl = el('span', 'tsb-count', '');
  const ofEl = el('span', 'tsb-of', '');
  center.append(countEl, ofEl);
  stage.append(svg, center);
  card.appendChild(stage);

  card.appendChild(el('p', 'tsb-hint', 'دوسة واحدة بتحسب مرة'));

  const goals = el('div', 'tsb-goals');
  goals.appendChild(el('span', 'tsb-goals-lb', 'الهدف'));
  const goalEls = GOALS.map((g) => {
    const b = el('button', 'tsb-goal', toAr(g));
    b.type = 'button';
    b.addEventListener('click', () => {
      if (st.goal === g) return;
      st.goal = g; st.c = 0; save(); buildRing(); paintAll();
    });
    goals.appendChild(b);
    return b;
  });
  card.appendChild(goals);

  const reset = el('button', 'tsb-reset', 'تصفير');
  reset.type = 'button';
  reset.addEventListener('click', () => {
    st.last = st.c; st.c = 0; save(); paintAll(); buzz(14);
  });
  card.appendChild(reset);
  page.appendChild(card);

  /* شريط اليوم تحت الكارت */
  const strip = el('div', 'tsb-today');
  const cell = (lb) => {
    const d = el('div', 'tsb-cell');
    d.appendChild(el('span', 'tsb-cell-lb', lb));
    const v = el('span', 'tsb-cell-n', '');
    d.appendChild(v);
    strip.appendChild(d);
    return v;
  };
  const vDone = cell('أذكار');
  const vLast = cell('آخر جلسة');
  const vToday = cell('اليوم');
  page.appendChild(strip);

  function paintAll() {
    const N = beadEls.length;
    const filled = st.goal > 0 ? Math.round((st.c / st.goal) * N) : 0;
    beadEls.forEach((c, k) => {
      c.classList.toggle('is-full', k < filled);
      c.classList.toggle('is-next', k === filled && st.c < st.goal);
    });
    dhikrEl.textContent = CHIPS[st.i];
    countEl.textContent = toAr(st.c);
    ofEl.textContent = 'من ' + toAr(st.goal);
    goalEls.forEach((b, j) => b.classList.toggle('is-on', GOALS[j] === st.goal));
    vDone.textContent = toAr(st.done);
    vLast.textContent = toAr(st.last);
    vToday.textContent = toAr(st.today);
    countEl.classList.toggle('is-full', st.c >= st.goal && st.c > 0);
  }

  let flipTimer = null;
  stage.addEventListener('click', () => {
    if (flipTimer) return;                      /* بيفلّب للذكر اللي بعده — استنى لحظة */
    if (st.c >= st.goal) {
      st.c = 0;
    } else {
      st.c += 1;
      st.today += 1;
      if (st.c === st.goal) { st.done += 1; buzz(26); } else { buzz(10); }
    }
    save();
    paintAll();
    countEl.classList.remove('pop');
    void countEl.offsetWidth;
    countEl.classList.add('pop');
    /* خلّص العدد؟ بينتقل لوحده للذكر اللي بعده بنفس الهدف */
    if (st.c === st.goal) {
      flipTimer = setTimeout(() => {
        flipTimer = null;
        if (!document.body.contains(stage)) return;
        st.i = (st.i + 1) % CHIPS.length;
        st.c = 0;
        save();
        paintChips();
        paintAll();
        countEl.classList.remove('pop');
        void countEl.offsetWidth;
        countEl.classList.add('pop');
        buzz(18);
      }, 850);
    }
  });

  paintAll();
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}

/* ---------- offline audio store ---------- */

const AUDIO_CACHE = 'quran-audio-v1';

const audioStore = {
  ok() { return 'caches' in window; },
  async open() { return caches.open(AUDIO_CACHE); },
  async list() {
    if (!this.ok()) return [];
    const c = await this.open();
    const keys = await c.keys();
    const out = [];
    for (const req of keys) {
      const res = await c.match(req);
      const size = res ? Number(res.headers.get('content-length') || 0) : 0;
      out.push({ url: req.url, size });
    }
    return out;
  },
  async has(url) {
    if (!this.ok()) return false;
    const c = await this.open();
    return !!(await c.match(url, { ignoreSearch: true }));
  },
  async save(url, onProgress) {
    const c = await this.open();
    const res = await fetch(url, { mode: 'cors' });
    if (!res.ok) throw new Error('http ' + res.status);
    const total = Number(res.headers.get('content-length') || 0);
    if (!res.body || !total) {
      await c.put(url, res.clone());
      return total;
    }
    const reader = res.body.getReader();
    const chunks = [];
    let got = 0;
    for (;;) {
      const step = await reader.read();
      if (step.done) break;
      chunks.push(step.value);
      got += step.value.length;
      if (onProgress) onProgress(got / total);
    }
    const blob = new Blob(chunks, { type: 'audio/mpeg' });
    await c.put(url, new Response(blob, { headers: { 'Content-Type': 'audio/mpeg', 'Content-Length': String(blob.size) } }));
    return blob.size;
  },
  async drop(url) {
    const c = await this.open();
    await c.delete(url, { ignoreSearch: true });
  },
};

function offlineBadge(url, node) {
  if (!audioStore.ok()) return;
  audioStore.has(url).then((yes) => { if (yes) node.classList.add('is-saved'); }).catch(() => {});
}

/** A small button that stores one audio file for offline listening, or removes it. */
function offlineButton(url, labelSaved) {
  const b = el('button', 'offline-btn', 'تحميل');
  b.type = 'button';
  b.setAttribute('aria-label', 'حفظ للاستماع بدون نت');
  audioStore.has(url).then((yes) => {
    if (yes) { b.textContent = labelSaved || 'محفوظ'; b.classList.add('is-on'); }
  }).catch(() => {});
  b.addEventListener('click', async () => {
    if (b.dataset.busy) return;
    const saved = await audioStore.has(url).catch(() => false);
    if (saved) {
      await audioStore.drop(url).catch(() => {});
      b.textContent = 'تحميل';
      b.classList.remove('is-on');
      return;
    }
    b.dataset.busy = '1';
    b.textContent = '٠٪';
    try {
      await audioStore.save(url, (p) => { b.textContent = `${toAr(Math.round(p * 100))}٪`; });
      b.textContent = labelSaved || 'محفوظ';
      b.classList.add('is-on');
    } catch (e) {
      b.textContent = 'فشل';
    }
    delete b.dataset.busy;
  });
  return b;
}

/* ---------- offline page ---------- */

function renderOffline() {
  view = { type: 'offline' };
  document.title = 'بدون نت';
  const page = el('div', 'page');
  page.appendChild(sectionHead('الاستماع بدون نت', 'الملفات المحفوظة على جهازك', '#/'));
  const sum = el('p', 'dl-sum', '…');
  const list = el('div', 'off-list');
  page.append(sum, list);
  app.replaceChildren(page);

  audioStore.list().then((items) => {
    const total = items.reduce((a, b) => a + b.size, 0);
    sum.textContent = items.length
      ? `${toAr(items.length)} ملف · ${megabytes(total)}`
      : 'مفيش ملفات محفوظة لحد الآن.';
    if (!items.length) return;
    items.sort((a, b) => b.size - a.size).forEach((it) => {
      const row = el('div', 'off-row');
      const name = decodeURIComponent(it.url.split('/').pop() || it.url).slice(0, 60);
      row.appendChild(el('span', 'off-name', name));
      row.appendChild(el('span', 'off-size', megabytes(it.size)));
      const del = el('button', 'btn small', 'حذف');
      del.type = 'button';
      del.addEventListener('click', async () => {
        await audioStore.drop(it.url);
        renderOffline();
      });
      row.appendChild(del);
      list.appendChild(row);
    });
    const clear = el('button', 'btn small', 'حذف الكل');
    clear.type = 'button';
    clear.addEventListener('click', async () => {
      const c = await audioStore.open();
      for (const it of items) await c.delete(it.url, { ignoreSearch: true });
      renderOffline();
    });
    page.appendChild(clear);
  }).catch(() => { sum.textContent = 'تعذّر قراءة الملفات المحفوظة.'; });
}

/* ---------- router extension ---------- */

/* اختيار البالِت: ?pal=B أو المحفوظ على الجهاز، والافتراضي A */
(function initPalette() {
  let p = null;
  try {
    const q = new URLSearchParams(location.search).get('pal');
    if (q && /^[ABC]$/.test(q.toUpperCase())) {
      p = q.toUpperCase();
      try { localStorage.setItem('mishkat.pal', p); } catch (e) {}
    } else {
      p = localStorage.getItem('mishkat.pal');
    }
  } catch (e) {}
  document.documentElement.dataset.pal = p && /^[ABC]$/.test(p) ? p : 'A';
})();

/* ---------- تحميل المصحف كامل كملف مضغوط ---------- */

function zipEta(bytes) {
  const mins = Math.max(1, Math.round(bytes / (2 * 1048576) / 60));
  if (mins < 60) return `${toAr(mins)} دقيقة`;
  const h = (mins / 60).toFixed(1).replace('.', '\u066b');
  return `${toAr(h)} ساعة`;
}

function zipEntryName(s) {
  return pad3(s.n) + ' - ' + s.name + '.mp3';
}

/* كارت قصير بعد تنزيل سورة: الاسم وسطر واحد بيقول راح فين */
window.surahSavedCard = function (name) {
  let box = document.getElementById('dl-done-box');
  if (!box) {
    box = el('div', 'dl-done-box');
    box.id = 'dl-done-box';
    const host = document.querySelector('.page') || app;
    host.appendChild(box);
  }
  const card = el('div', 'dl-done');
  card.appendChild(el('p', 'dd-h', 'الملف جاهز'));
  const nameP = el('p', 'dd-name');
  const ext = String(name).match(/^(.*?)(\.[A-Za-z0-9]{1,6})$/);
  if (ext) {
    nameP.appendChild(document.createTextNode(ext[1]));
    const tail = el('span', 'dd-ext', ext[2]);
    tail.setAttribute('dir', 'ltr');
    nameP.appendChild(tail);
  } else {
    nameP.textContent = name;
  }
  card.appendChild(nameP);
  card.appendChild(el('p', 'dd-where', whereFilesGo()));
  box.replaceChildren(card);
  try { box.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { /* ignore */ }
};

/* ---------- تفسير الشعراوي ---------- */
let shCache = null;
async function shData() {
  if (shCache) return shCache;
  try { shCache = await getJSON('data/shaarawy.json'); } catch (e) { shCache = { tafsir: [], khawatir: [], anbiya: [] }; }
  return shCache;
}

/* قسم التفسير: بيانات التفسير لوحدها (من غير أي دروس) */
let shTafsirCache = null;
async function shTafsirData() {
  if (shTafsirCache) return shTafsirCache;
  try { shTafsirCache = await getJSON('data/shaarawy-tafsir.json'); } catch (e) { shTafsirCache = { surahs: [] }; }
  return shTafsirCache;
}

function shLessonRow(t, d, u) {
  const row = el('button', 'ls-row');
  row.type = 'button';
  const ic = el('span', 'ls-play');
  ic.innerHTML = ICON.play;
  const txt = el('span', 'ls-txt');
  txt.appendChild(el('span', 'ls-t', t));
  if (d) txt.appendChild(el('span', 'ls-d', d));
  row.append(ic, txt);
  row.addEventListener('click', () => {
    if (typeof playGeneric === 'function') playGeneric(t, 'الشيخ محمد متولي الشعراوي', u, ic);
  });
  return row;
}

/* فهرس سور التفسير: السور ورا بعضها، وجنب كل سورة زرار تشغيل مباشر */
function shSuraGrid(list, base, filesOf, sub) {
  const grid = el('div', 'sh-sura-grid');
  list.forEach((s) => {
    const row = el('div', 'sh-sura-row');
    const urls = filesOf ? filesOf(s) : null;
    if (urls && urls.length) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sh-sura-play';
      b.setAttribute('aria-label', 'تشغيل تفسير سورة ' + s.name);
      b.innerHTML = ICON.play;
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        if (typeof window.playGenericList === 'function') {
          window.playGenericList('تفسير سورة ' + s.name, sub || '', urls, b);
        }
      });
      row.appendChild(b);
    }
    const a = el('a', 'sh-sura');
    a.href = (base || '#/tafsir/shaarawy/') + s.n;
    a.appendChild(el('span', 'sh-sura-n', toAr(s.n)));
    a.appendChild(el('span', 'sh-sura-name', s.name));
    row.appendChild(a);
    grid.appendChild(row);
  });
  return grid;
}

const ARCHIVE = (f) => 'https://archive.org/download/' + f.i + '/' + encodeURIComponent(f.f);
const FILES_OF = (s) => (s.files || []).map(ARCHIVE);

/* ترتيب قصص الأنبياء بترتيب الأنبياء المعروف */
const NABI_ORDER = ['ادم', 'إدريس', 'ادريس', 'نوح', 'هود', 'صالح', 'ابراهيم', 'إبراهيم', 'لوط', 'اسماعيل', 'إسماعيل',
  'اسحاق', 'إسحاق', 'يعقوب', 'يوسف', 'ايوب', 'أيوب', 'شعيب', 'موسى', 'هارون', 'داود', 'داوود', 'سليمان', 'يونس',
  'زكريا', 'يحيى', 'عيسى', 'محمد'];
function nabiRank(t) {
  for (let i = 0; i < NABI_ORDER.length; i++) { if (t.indexOf(NABI_ORDER[i]) >= 0) return i; }
  return 999;
}

async function renderShaarawyPage(sh, page) {
  const d = await shData();
  const tabs = el('div', 'sh-tabs');
  const body = el('div', 'sh-tab-body');
  const defs = [
    { k: 'anbiya', label: 'قصص الأنبياء', art: 'orn-anbiya', name: 'قصص الأنبياء' },
    { k: 'khawatir', label: 'خواطر إيمانية', art: 'orn-lessons', name: 'خواطر إيمانية' },
  ];
  let cur = 'anbiya';
  const paint = () => {
    body.replaceChildren();
    const def = defs.filter((x) => x.k === cur)[0];
    const banner = el('div', 'sh-tab-banner');
    banner.appendChild(el('span', 'sh-tab-banner-name', def.name));
    const im = document.createElement('img');
    im.className = 'sh-tab-banner-img';
    im.src = 'assets/banners/' + def.art + '.svg';
    im.alt = '';
    im.loading = 'lazy';
    banner.appendChild(im);
    body.appendChild(banner);
    {
      const list = el('div', 'ls-list');
      let items = (cur === 'anbiya' ? d.anbiya : d.khawatir) || [];
      if (cur === 'anbiya') {
        items = items.slice().sort((a, b) => {
          const ra = nabiRank(a.t), rb = nabiRank(b.t);
          return ra !== rb ? ra - rb : a.t.localeCompare(b.t, 'ar');
        });
      }
      items.forEach((x) => list.appendChild(shLessonRow(x.t, x.d, x.u)));
      body.appendChild(list);
    }
    tabs.querySelectorAll('.sh-tab').forEach((b) => b.classList.toggle('is-on', b.dataset.k === cur));
  };
  defs.forEach((t) => {
    const b = el('button', 'sh-tab', t.label);
    b.type = 'button';
    b.dataset.k = t.k;
    b.addEventListener('click', () => { cur = t.k; paint(); });
    tabs.appendChild(b);
  });
  page.appendChild(tabs);
  page.appendChild(body);
  paint();
}

async function renderTafsirHub() {
  view = { type: 'tafsir' };
  document.title = 'تفسير — مشكاة';
  const page = el('div', 'page');
  page.appendChild(sectionHead('تفسير', 'تفسير القرآن الكريم صوتًا', '#/'));
  const grid = el('div', 'sh-grid');
  const mk = (name, imgSrc, sub, href, hue) => {
    const card = el('button', 'sh-card sr-hue-' + hue);
    card.type = 'button';
    const band = el('div', 'sh-banner');
    band.appendChild(el('span', 'sh-wm', 'مشكاة'));
    const im = document.createElement('img');
    im.className = 'sh-photo';
    im.src = imgSrc;
    im.alt = '';
    im.loading = 'lazy';
    band.appendChild(im);
    band.appendChild(el('span', 'sh-name', name));
    const body = el('div', 'sh-card-body');
    body.appendChild(el('span', 'sh-card-sub', sub));
    const acts = el('div', 'sh-card-actions');
    const go = el('span', 'btn gold sh-card-go', null);
    go.innerHTML = ICON.list + '<span>فهرس السور</span>';
    acts.appendChild(go);
    body.appendChild(acts);
    card.append(band, body);
    card.addEventListener('click', () => { location.hash = href; });
    return card;
  };
  grid.appendChild(mk('الشيخ محمد متولي الشعراوي', 'assets/portraits/shaarawy.jpg', 'تفسير القرآن الكريم', '#/tafsir/shaarawy', 0));
  grid.appendChild(mk('الشيخ محمد بن صالح العثيمين', 'assets/banners/orn-tafsir.svg', 'تفسير القرآن الكريم', '#/tafsir/uthaymeen', 1));
  grid.appendChild(mk('د. محمد بن عبد العزيز الخضيري', 'assets/banners/orn-tafsir.svg', 'تفسير قصار السور', '#/tafsir/khudairi', 2));
  page.appendChild(grid);
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}

async function uthData() {
  if (window.__uth) return window.__uth;
  try { window.__uth = await getJSON('data/ibn-uthaymeen.json'); } catch (e) { window.__uth = { surahs: [] }; }
  return window.__uth;
}

async function renderUthaymeenIndex() {
  view = { type: 'tafsir' };
  document.title = 'تفسير ابن عثيمين — مشكاة';
  const page = el('div', 'page');
  page.appendChild(sectionHead('الشيخ محمد بن صالح العثيمين', 'تفسير القرآن الكريم', '#/tafsir'));
  const d = await uthData();
  page.appendChild(shSuraGrid(d.surahs || [], '#/tafsir/uthaymeen/', FILES_OF, 'الشيخ محمد بن صالح العثيمين'));
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}

async function renderUthaymeenSura(n) {
  view = { type: 'tafsir' };
  const d = await uthData();
  const s = (d.surahs || []).filter((x) => x.n === n)[0];
  if (!s) { location.hash = '#/tafsir/uthaymeen'; return; }
  document.title = 'تفسير سورة ' + s.name + ' — ابن عثيمين — مشكاة';
  const page = el('div', 'page');
  page.appendChild(sectionHead('تفسير سورة ' + s.name, 'الشيخ محمد بن صالح العثيمين', '#/tafsir/uthaymeen'));
  const rows = el('div', 'ls-list');
  s.files.forEach((f, i) => {
    const mm = Math.round((f.d || 0) / 60);
    const label = 'المقطع ' + toAr(i + 1);
    const row = shLessonRow(label, toAr(mm) + ' دقيقة', 'https://archive.org/download/' + f.i + '/' + encodeURIComponent(f.f));
    rows.appendChild(row);
  });
  page.appendChild(rows);
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}

let khCache = null;
async function khData() {
  if (khCache) return khCache;
  try { khCache = await getJSON('data/khudairi.json'); } catch (e) { khCache = { surahs: [] }; }
  return khCache;
}

async function renderKhudairiIndex() {
  view = { type: 'tafsir' };
  document.title = 'تفسير الخضيري — مشكاة';
  const page = el('div', 'page');
  page.appendChild(sectionHead('د. محمد بن عبد العزيز الخضيري', 'تفسير قصار السور', '#/tafsir'));
  const d = await khData();
  page.appendChild(shSuraGrid(d.surahs || [], '#/tafsir/khudairi/', (s) => (s.i && s.f ? [ARCHIVE(s)] : []), 'د. محمد بن عبد العزيز الخضيري'));
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}

async function renderKhudairiSura(n) {
  view = { type: 'tafsir' };
  const d = await khData();
  const s = (d.surahs || []).filter((x) => x.n === n)[0];
  if (!s) { location.hash = '#/tafsir/khudairi'; return; }
  document.title = 'تفسير سورة ' + s.name + ' — الخضيري — مشكاة';
  const page = el('div', 'page');
  page.appendChild(sectionHead('تفسير سورة ' + s.name, 'د. محمد بن عبد العزيز الخضيري', '#/tafsir/khudairi'));
  const rows = el('div', 'ls-list');
  const mm = Math.max(1, Math.round((s.d || 0) / 60));
  const url = 'https://archive.org/download/' + s.i + '/' + encodeURIComponent(s.f);
  rows.appendChild(shLessonRow('تفسير سورة ' + s.name, toAr(mm) + ' دقيقة', url));
  page.appendChild(rows);
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}

async function renderJazairi() {
  view = { type: 'tafsir' };
  document.title = 'تفسير الجزائري — مشكاة';
  const page = el('div', 'page');
  page.appendChild(sectionHead('الشيخ أبو بكر الجزائري', 'شرح أيسر التفاسير', '#/tafsir'));
  let d;
  try { d = await getJSON('data/jazairi.json'); } catch (e) { d = { lessons: [] }; }
  const rows = el('div', 'ls-list');
  (d.lessons || []).forEach((x) => rows.appendChild(shLessonRow(x.t, x.d, x.u)));
  page.appendChild(rows);
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}

async function renderShaarawyTafsir() {
  view = { type: 'sheikh', id: 'shaarawy' };
  document.title = 'تفسير القرآن — الشعراوي — مشكاة';
  const page = el('div', 'page');
  page.appendChild(sectionHead('تفسير القرآن الكريم', 'الشيخ محمد متولي الشعراوي', '#/tafsir'));
  const d = await shTafsirData();
  if (view.type !== 'sheikh') return;
  page.appendChild(shSuraGrid(d.surahs || [], '#/tafsir/shaarawy/', FILES_OF, 'الشيخ محمد متولي الشعراوي'));
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}

async function renderShaarawySura(n) {
  view = { type: 'sheikh', id: 'shaarawy' };
  const d = await shTafsirData();
  const s = (d.surahs || []).filter((x) => x.n === n)[0];
  if (!s) { location.hash = '#/tafsir/shaarawy'; return; }
  document.title = 'تفسير سورة ' + s.name + ' — الشعراوي — مشكاة';
  const page = el('div', 'page');
  page.appendChild(sectionHead('تفسير سورة ' + s.name, 'الشيخ محمد متولي الشعراوي', '#/tafsir/shaarawy'));
  const rows = el('div', 'ls-list');
  s.files.forEach((f, i) => {
    const row = el('button', 'ls-row');
    row.type = 'button';
    const ic = el('span', 'ls-play');
    ic.innerHTML = ICON.play;
    const txt = el('span', 'ls-txt');
    const label = f.part ? ('المقطع ' + toAr(f.part)) : ('الآيات ' + toAr(f.a) + '–' + toAr(f.b));
    txt.appendChild(el('span', 'ls-t', label));
    const mm = Math.round((f.d || 0) / 60);
    txt.appendChild(el('span', 'ls-d', toAr(mm) + ' دقيقة'));
    row.append(ic, txt);
    const url = 'https://archive.org/download/' + f.i + '/' + encodeURIComponent(f.f);
    row.addEventListener('click', () => {
      if (typeof playGeneric === 'function') playGeneric('تفسير سورة ' + s.name + ' — ' + label, 'الشيخ محمد متولي الشعراوي', url, ic);
    });
    rows.appendChild(row);
  });
  page.appendChild(rows);
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}



/* ---------- فهرس صور المصحف: كل صفحة مربّع، والدوسة بتفتح الصورة ---------- */
let MUSHAF = null;
function loadMushaf(cb) {
  if (MUSHAF) { cb(MUSHAF); return; }
  fetch('data/mushaf.json', { cache: 'force-cache' }).then((r) => r.json()).then((d) => {
    MUSHAF = d; cb(d);
  }).catch(() => { cb(null); });
}

const JUZ_WORDS = ['الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن','التاسع','العاشر','الحادي عشر','الثاني عشر','الثالث عشر','الرابع عشر','الخامس عشر','السادس عشر','السابع عشر','الثامن عشر','التاسع عشر','العشرون','الحادي والعشرون','الثاني والعشرون','الثالث والعشرون','الرابع والعشرون','الخامس والعشرون','السادس والعشرون','السابع والعشرون','الثامن والعشرون','التاسع والعشرون','الثلاثون'];


const JUZ_START = [[1,1],[2,142],[2,253],[3,93],[4,24],[4,148],[5,82],[6,111],[7,88],[8,41],[9,93],[11,6],[12,53],[15,1],[16,1],[18,75],[21,1],[23,1],[25,21],[27,56],[29,46],[33,31],[36,28],[39,32],[41,47],[46,1],[51,31],[58,1],[67,1],[78,1]];
function surahVerses(n) {
  const list = (meta && meta.surahs) ? meta.surahs : [];
  return (list[n - 1] && list[n - 1].verses) || 0;
}
function juzEndAyah(j) {
  if (j >= 30) return [114, surahVerses(114)];
  const [s2, a2] = JUZ_START[j];            /* بداية الجزء اللي بعده */
  if (a2 > 1) return [s2, a2 - 1];          /* الجزء بينتهي قبل بداية اللي بعده بآية */
  return [s2 - 1, surahVerses(s2 - 1)];     /* اللي بعده بيبدأ سورة جديدة => نهاية السورة اللي قبلها */
}
function surahNameOf(n) {
  const list = (meta && meta.surahs) ? meta.surahs : [];
  return (list[n - 1] && list[n - 1].name) || '';
}
/* (سورة، آية) -> صفحة */
function pageOfAyah(d, s2, a2) {
  if (!d || !d.pages) return null;
  for (let i = 0; i < d.pages.length; i++) {
    const r = d.pages[i];
    if (r.s === s2 && r.a != null && r.a >= a2) return r.p;
    if (r.s > s2) return r.p;
  }
  return null;
}
function normAr(t) {
  return String(t || '').replace(/[أإآٱ]/g, 'ا').replace(/[ىي]/g, 'ي').replace(/ة/g, 'ه').replace(/^ال/, '').replace(/\s+/g, '');
}
function surahByName(q) {
  const list = (meta && meta.surahs) ? meta.surahs : [];
  const key = normAr(q);
  if (!key) return 0;
  for (const s2 of list) if (normAr(s2.name) === key) return s2.n;
  for (const s2 of list) if (normAr(s2.name).indexOf(key) > -1) return s2.n;
  return 0;
}
function surahNameAt(d, p) {
  const list = (meta && meta.surahs) ? meta.surahs : [];
  const rec = d && d.pages ? d.pages[p - 1] : null;
  const n = rec ? rec.s : 1;
  return (list[n - 1] && list[n - 1].name) || '';
}

function juzRanges(d) {
  const jp = (d && d.juz) ? d.juz.slice() : [];
  const total = (d && d.count) || 827;
  return jp.map((p0, i) => {
    const p1 = (i + 1 < jp.length) ? jp[i + 1] - 1 : total;
    return { j: i + 1, from: p0, to: p1 };
  });
}

/* ---------- فهرس الصور: ٣٠ جزءًا، كل مربّع جزء ---------- */
function renderQuranIndex() {
  document.title = 'فهرس الصور — مشكاة';
  const page = el('div', 'page');
  const head = sectionHead('فهرس الصور', 'المصحف كله ٣٠ جزءًا — اضغط على الجزء تفتح صفحاته', '#/');
  const h1 = head.querySelector('h1');
  const headline = el('div', 'qidx-headline');
  h1.replaceWith(headline);
  headline.appendChild(h1);

  /* السورة اللي في السياق: آخر صفحة اتفتحت، أو الفاتحة أول مرة */
  const sbox = el('div', 'qidx-search');
  const ctx = document.createElement('select');
  ctx.className = 'qidx-ctx';
  ctx.setAttribute('aria-label', 'السورة');
  (meta && meta.surahs ? meta.surahs : []).forEach((s2) => {
    const o = document.createElement('option');
    o.value = String(s2.n);
    o.textContent = s2.name;
    ctx.appendChild(o);
  });
  ctx.value = String(qctx || 1);
  const sinput = document.createElement('input');
  sinput.type = 'number';
  sinput.min = '1';
  sinput.inputMode = 'numeric';
  sinput.className = 'qidx-search-in';
  sinput.placeholder = 'رقم الآية';
  sinput.setAttribute('aria-label', 'رقم الآية');
  const serr = el('p', 'qidx-search-err', '');
  sbox.append(ctx, sinput);
  head.appendChild(sbox);
  head.appendChild(serr);
  page.appendChild(head);

  let typedTimer = null;
  const openAyah = () => {
    const sn = +ctx.value || 1;
    const ay = +String(sinput.value || '').replace(/[٠-٩]/g, (c) => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[^0-9]/g, '');
    serr.textContent = '';
    if (!ay) return;
    loadMushaf((d) => {
      if (!d) { serr.textContent = 'الفهرس مش محمّل، جرّب تاني.'; return; }
      const pg = pageOfAyah(d, sn, ay);
      if (pg) { openPageViewer(pg); return; }
      serr.textContent = 'سورة ' + surahNameOf(sn) + ' مفيهاش آية ' + toAr(ay) + '.';
    });
  };
  sinput.addEventListener('input', () => {
    if (typedTimer) clearTimeout(typedTimer);
    typedTimer = setTimeout(openAyah, 550);     /* بيفتح لوحده من غير زرار */
  });
  sinput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); if (typedTimer) clearTimeout(typedTimer); openAyah(); }
  });
  ctx.addEventListener('change', () => { qctx = +ctx.value || 1; if (String(sinput.value || '').trim()) openAyah(); });
  window.__qctxChip = ctx;

  const grid = el('div', 'juz-grid');
  page.appendChild(grid);
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });

  loadMushaf((d) => {
    if (!d) { grid.appendChild(el('p', 'muted-line', 'تعذّر تحميل الفهرس. جرّب تاني.')); return; }
    const ranges = juzRanges(d);
    const io = ('IntersectionObserver' in window) ? new IntersectionObserver((es) => {
      es.forEach((e) => { if (!e.isIntersecting) return; const im = e.target; if (im.dataset.src) { im.src = im.dataset.src; delete im.dataset.src; } io.unobserve(im); });
    }, { rootMargin: '300px 0px' }) : null;
    ranges.forEach((r) => {
      const a = el('a', 'juz-tile');
      a.href = '#/quran/index/j/' + r.j;
      const art = el('span', 'juz-art');
      const img = document.createElement('img');
      img.alt = 'الجزء ' + JUZ_WORDS[r.j - 1];
      img.width = 150; img.height = 212;
      img.loading = 'lazy'; img.decoding = 'async';
      img.dataset.src = 'assets/thumbs/p' + r.from + '.webp';
      img.addEventListener('load', () => img.classList.add('is-loaded'));
      art.appendChild(img);
      const name = el('span', 'juz-name', 'الجزء ' + JUZ_WORDS[r.j - 1]);
      const st = JUZ_START[r.j - 1];
      const en = juzEndAyah(r.j);
      const label = (st[0] === en[0])
        ? 'سورة ' + surahNameOf(st[0]) + ' آية ' + toAr(st[1]) + ' إلى آية ' + toAr(en[1])
        : 'من سورة ' + surahNameOf(st[0]) + ' آية ' + toAr(st[1]) + ' إلى سورة ' + surahNameOf(en[0]) + ' آية ' + toAr(en[1]);
      a.append(art, name, el('span', 'juz-range', label));
      grid.appendChild(a);
      if (io) io.observe(img); else img.src = img.dataset.src;
    });
  });
}

/* ---------- صفحات جزء واحد ---------- */
function renderJuzPages(jn) {
  const n = Math.min(30, Math.max(1, +jn || 1));
  document.title = 'الجزء ' + JUZ_WORDS[n - 1] + ' — مشكاة';
  const page = el('div', 'page');
  page.appendChild(sectionHead('الجزء ' + JUZ_WORDS[n - 1], '', '#/quran/index'));
  const grid = el('div', 'qidx-grid');
  page.appendChild(grid);
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });

  loadMushaf((d) => {
    if (!d) return;
    const r = juzRanges(d)[n - 1];
    const sub = document.querySelector('.section-head .sh-sub, .sh-sub');
    if (sub) {
      const st = JUZ_START[n - 1];
      const en = juzEndAyah(n);
      sub.textContent = (st[0] === en[0])
        ? 'سورة ' + surahNameOf(st[0]) + ' آية ' + toAr(st[1]) + ' إلى آية ' + toAr(en[1])
        : 'من سورة ' + surahNameOf(st[0]) + ' آية ' + toAr(st[1]) + ' إلى سورة ' + surahNameOf(en[0]) + ' آية ' + toAr(en[1]);
    }
    const io = ('IntersectionObserver' in window) ? new IntersectionObserver((es) => {
      es.forEach((e) => { if (!e.isIntersecting) return; const im = e.target; if (im.dataset.src) { im.src = im.dataset.src; delete im.dataset.src; } io.unobserve(im); });
    }, { rootMargin: '400px 0px' }) : null;
    const list = d.pages.filter((x) => x.p >= r.from && x.p <= r.to);
    list.forEach((rec) => {
      const a = el('a', 'qidx-tile qidx-page');
      a.href = '#/quran/index';
      const th = el('span', 'qidx-thumb');
      const img = document.createElement('img');
      img.alt = 'صورة ' + rec.p;
      img.width = 150; img.height = 212;
      img.loading = 'lazy'; img.decoding = 'async';
      img.dataset.src = 'assets/thumbs/p' + rec.p + '.webp';
      img.addEventListener('load', () => img.classList.add('is-loaded'));
      th.appendChild(img);
      th.appendChild(el('span', 'qidx-pnum', toAr(rec.p)));
      a.appendChild(th);
      a.addEventListener('click', (e) => { e.preventDefault(); openPageViewer(rec.p); });
      grid.appendChild(a);
      if (io) io.observe(img); else img.src = img.dataset.src;
    });
  });
}

/* ---------- عارض صور المصحف: الصفحة كاملة، تكبير، وسحب على كل المصحف ---------- */
let qview = null;
let qctx = 1;
function openPageViewer(startPage) {
  if (qview) { qview.remove(); qview = null; }
  const total = (MUSHAF && MUSHAF.count) || 827;
  let cur = Math.min(total, Math.max(1, +startPage || 1));

  const wrap = el('div', 'qview');
  wrap.setAttribute('role', 'dialog');
  wrap.setAttribute('aria-modal', 'true');
  wrap.setAttribute('aria-label', 'عارض صفحات المصحف');

  const bar = el('div', 'qview-bar');
  const back = el('button', 'qview-back');
  back.type = 'button';
  back.setAttribute('aria-label', 'رجوع إلى الفهرس');
  back.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>رجوع</span>';
  const t = el('span', 'qview-t', '');
  const rd = el('button', 'qview-read', 'اقرأ');
  rd.type = 'button';
  bar.append(back, t, rd);

  const stage = el('div', 'qview-stage');
  const frame = el('div', 'qview-frame');
  const img = document.createElement('img');
  img.className = 'qview-img';
  img.decoding = 'async';
  img.draggable = false;
  frame.appendChild(img);
  stage.appendChild(frame);
  wrap.append(bar, stage);

  const prevOverflow = document.body.style.overflow;
  document.body.appendChild(wrap);
  document.body.classList.add('qview-open');
  document.body.style.overflow = 'hidden';
  qview = wrap;

  let scale = 1, tx = 0, ty = 0, baseW = 0, baseH = 0, raf = 0;

  /* الصورة بتتقاس على قد الشاشة بالظبط: أقصى عرض/طول للمسرح ناقص هامش صغير */
  const fit = () => {
    const pad = 8;
    const sw = Math.max(80, stage.clientWidth - pad * 2);
    const sh = Math.max(80, stage.clientHeight - pad * 2);
    const iw = img.naturalWidth || 700, ih = img.naturalHeight || 992;
    const k = Math.min(sw / iw, sh / ih);
    baseW = Math.max(40, Math.floor(iw * k));
    baseH = Math.max(40, Math.floor(ih * k));
    frame.style.width = baseW + 'px';
    frame.style.height = baseH + 'px';
    img.style.width = baseW + 'px';
    img.style.height = baseH + 'px';
  };
  const paint = () => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      frame.style.transform = 'translate3d(' + Math.round(tx) + 'px,' + Math.round(ty) + 'px,0) scale(' + scale + ')';
    });
  };
  const clampT = () => {
    const mx = Math.max(0, (baseW * (scale - 1)) / 2);
    const my = Math.max(0, (baseH * (scale - 1)) / 2);
    tx = Math.min(mx, Math.max(-mx, tx));
    ty = Math.min(my, Math.max(-my, ty));
  };
  const resetT = () => { scale = 1; tx = 0; ty = 0; frame.style.transition = ''; paint(); };

  const recOf = (p) => {
    if (!MUSHAF) return { p: p, s: 1, k: p, t: p, j: 1 };
    return MUSHAF.pages[p - 1] || { p: p, s: 1, k: p, t: p, j: 1 };
  };
  const surahName = (n) => {
    const list = (meta && meta.surahs) ? meta.surahs : [];
    return (list[n - 1] && list[n - 1].name) || '';
  };
  const prefetch = (p) => { if (p >= 1 && p <= total) { const i = new Image(); i.src = 'assets/pages/p' + p + '.webp'; } };

  img.onload = () => {
    fit();
    paint();
    img.classList.add('is-loaded');
  };
  const show = (p) => {
    cur = Math.min(total, Math.max(1, p));
    const r = recOf(cur);
    qctx = r.s;
    if (window.__qctxChip) { window.__qctxChip.value = String(r.s); }
    t.textContent = 'سورة ' + surahName(r.s) + ' · صورة ' + toAr(r.k) + ' من ' + toAr(r.t);
    scale = 1; tx = 0; ty = 0;
    img.classList.remove('is-loaded');
    img.src = 'assets/pages/p' + cur + '.webp';
    img.alt = 'صورة ' + cur;
    prefetch(cur + 1); prefetch(cur - 1);
  };

  let histPushed = false;
  const onPop = () => { histPushed = false; close(true); };
  const close = (fromPop) => {
    if (!qview) return;
    qview.remove(); qview = null;
    document.body.classList.remove('qview-open');
    document.body.style.overflow = prevOverflow;
    document.removeEventListener('keydown', onKey);
    window.removeEventListener('popstate', onPop);
    window.removeEventListener('resize', onResize);
    window.__qview = null;
    if (!fromPop && histPushed) { histPushed = false; history.back(); }
  };
  const onKey = (e) => {
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'ArrowLeft') show(cur + 1);
    else if (e.key === 'ArrowRight') show(cur - 1);
  };
  const onResize = () => { if (qview) { fit(); resetT(); } };
  document.addEventListener('keydown', onKey);
  window.addEventListener('popstate', onPop);
  window.addEventListener('resize', onResize);
  window.addEventListener('orientationchange', onResize);
  back.addEventListener('click', () => close());
  rd.addEventListener('click', () => { const n = recOf(cur).s; close(); location.hash = '#/s/' + n; });

  /* زرار الرجوع بتاع الموبايل يقفل العارض مش الصفحة */
  try { history.pushState({ mishkahQview: 1 }, ''); histPushed = true; } catch (_) {}

  let sx = 0, sy = 0, dx = 0, dy = 0, pinch = 0, startScale = 1, lastTap = 0, moved = false;
  stage.addEventListener('touchstart', (e) => {
    if (e.touches.length === 2) {
      pinch = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY) || 1;
      startScale = scale;
    } else if (e.touches.length === 1) {
      sx = e.touches[0].clientX; sy = e.touches[0].clientY; dx = 0; dy = 0; moved = false;
      const now = Date.now();
      if (now - lastTap < 300 && scale === 1) { scale = 2; paint(); }
      else if (now - lastTap < 300 && scale > 1) { scale = 1; tx = 0; ty = 0; paint(); }
      lastTap = now;
    }
  }, { passive: true });
  stage.addEventListener('touchmove', (e) => {
    if (e.touches.length === 2 && pinch) {
      const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
      scale = Math.min(4, Math.max(1, startScale * (d / pinch)));
      clampT(); paint();
      e.preventDefault();
    } else if (e.touches.length === 1) {
      dx = e.touches[0].clientX - sx; dy = e.touches[0].clientY - sy;
      if (Math.abs(dx) > 8 || Math.abs(dy) > 8) moved = true;
      if (scale > 1) { tx += (e.touches[0].clientX - sx); ty += (e.touches[0].clientY - sy); sx = e.touches[0].clientX; sy = e.touches[0].clientY; clampT(); paint(); e.preventDefault(); }
    }
  }, { passive: false });
  stage.addEventListener('touchend', () => {
    if (scale <= 1.02 && moved && Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) show(cur + 1); else show(cur - 1);
    }
    if (scale < 1.05) { scale = 1; tx = 0; ty = 0; paint(); }
    pinch = 0;
  });
  stage.addEventListener('touchcancel', () => { pinch = 0; });

  show(cur);
  fit();
  window.__qview = { next: () => show(cur + 1), prev: () => show(cur - 1), go: show, cur: () => cur, close: close, total: total, fit: fit, scale: () => scale };
}
window.openPageViewer = openPageViewer;

function routeExtra(path, params) {
  document.body.dataset.route = path;
  if (!path.startsWith('/downloads')) document.body.classList.remove('is-downloads');
  const mh = document.getElementById('masthead');
  /* الهيدر (مشكاة + الساعة) ظاهر فوق في كل الصفحات زي الرئيسية */
  if (mh) mh.hidden = false;
  document.body.classList.toggle('is-home', path === '/');
  /* صفحات الأيقونات القصيرة: علامة مائية كبيرة باللوجو */
  const HUB_MARKS = { '/quran': 1, '/hadith': 1, '/duas': 1 };
  const wasHub = document.body.classList.contains('is-hub');
  document.body.classList.toggle('is-hub', !!HUB_MARKS[path] || path.indexOf('/clips') === 0);
  if (wasHub !== document.body.classList.contains('is-hub') && typeof paintWatermarkWords === 'function') paintWatermarkWords();

  if (path === '/') { renderHome(); return true; }
  if (path === '/quran') { renderQuranHub(); return true; }
  if (path === '/quran/read') { renderIndex(); return true; }
  if (path === '/quran/index') { renderQuranIndex(); return true; }
  let jz = path.match(/^\/quran\/index\/j\/(\d{1,2})$/);
  if (jz) { renderJuzPages(+jz[1]); return true; }
  if (path === '/hadith') { renderHadithHub(); return true; }
  if (path === '/hadith/read') { renderHadithCollections(); return true; }
  if (path === '/adhkar') { renderAdhkarHub(); return true; }
  if (path === '/adhkar/morning') { renderAdhkarSet(27, false); return true; }
  if (path === '/adhkar/evening') { renderAdhkarSet(27, true); return true; }
  if (path.startsWith('/adhkar/set/')) { renderAdhkarSet(path.slice('/adhkar/set/'.length), false); return true; }
  if (path === '/adhkar/wird/morning') { renderWird('morning'); return true; }
  if (path === '/adhkar/wird/evening') { renderWird('evening'); return true; }
  if (path === '/zip') { location.replace('#/reciters'); return true; }
  if (path === '/listen') { renderListen(params.get('r') || (store.get('quran.reciter', null))); return true; }
  if (path === '/reciters/all') { renderAllReciters(); return true; }
  if (path === '/reciters') { renderReciters(); return true; }
  if (path === '/clips') { if (typeof window.renderClips === 'function') { window.renderClips(); return true; } return false; }
  let clp = path.match(/^\/clips\/([a-z0-9-]+)$/);
  if (clp) { if (typeof window.renderClipSheikh === 'function') { window.renderClipSheikh(clp[1]); return true; } return false; }
  clp = path.match(/^\/clips\/([a-z0-9-]+)\/([a-z0-9-]+)$/);
  if (clp) { if (typeof window.renderClipList === 'function') { window.renderClipList(clp[1], clp[2]); return true; } return false; }
  if (path === '/find') { if (typeof window.renderFind === 'function') { window.renderFind(params.get('q') || ''); return true; } return false; }
  if (path === '/lessons') { renderLessons(); return true; }
  if (path === '/radio') { if (typeof window.renderRadio === 'function') { window.renderRadio(); return true; } return false; }
  if (path === '/nasheed') { renderNasheed(); return true; }
  let ns = path.match(/^\/nasheed\/([a-z0-9-]+)$/);
  if (ns) { renderMunshid(ns[1]); return true; }
  if (path === '/tafsir') { renderTafsirHub(); return true; }
  if (path === '/tafsir/shaarawy') { renderShaarawyTafsir(); return true; }
  if (path === '/tafsir/khudairi') { renderKhudairiIndex(); return true; }
  let khd = path.match(/^\/tafsir\/khudairi\/(\d{1,3})$/);
  if (khd) { renderKhudairiSura(parseInt(khd[1], 10)); return true; }
  if (path === '/tafsir/uthaymeen') { renderUthaymeenIndex(); return true; }
  let uth = path.match(/^\/tafsir\/uthaymeen\/(\d{1,3})$/);
  if (uth) { renderUthaymeenSura(parseInt(uth[1], 10)); return true; }
  let sht = path.match(/^\/tafsir\/shaarawy\/(\d{1,3})$/);
  if (sht) { renderShaarawySura(parseInt(sht[1], 10)); return true; }
  let lsn = path.match(/^\/lessons\/([a-z0-9-]+)$/);
  if (lsn) { renderSheikh(lsn[1]); return true; }
  lsn = path.match(/^\/lessons\/([a-z0-9-]+)\//);
  if (lsn) { renderSheikh(lsn[1]); return true; }
  const pv = path.match(/^\/pdf\/view\/([a-z0-9-]+)$/);
  if (pv) { renderPdfViewer(pv[1]); return true; }
  if (path === '/pdf') { renderPdf(); return true; }
  if (path === '/offline') { renderOffline(); return true; }
  if (path.startsWith('/anbiya/read/')) { renderAnbiyaRead(path.slice('/anbiya/read/'.length)); return true; }
  if (path === '/anbiya/audio') { renderAnbiyaAudio(); return true; }
  if (path === '/anbiya/kids') { renderAnbiyaKids(); return true; }
  if (path === '/anbiya') { renderAnbiya(); return true; }
  if (path === '/seerah') { renderSeerahHub(); return true; }
  if (path === '/seerah/read') { renderSeerahRead(); return true; }
  let sr = path.match(/^\/seerah\/read\/([a-z0-9-]+)$/);
  if (sr) { renderSeerahChapter(sr[1]); return true; }
  if (path === '/seerah/stories') { renderSeerahStories(); return true; }
  sr = path.match(/^\/seerah\/stories\/([a-z0-9-]+)$/);
  if (sr) { renderSeerahStory(sr[1]); return true; }
  if (path === '/seerah/lessons') { renderSeerahLessons(); return true; }
  if (path === '/seerah/listen') { renderSeerahListen(); return true; }
  if (path === '/seerah/video') { renderSeerahVideo(); return true; }
  let ssp = path.match(/^\/seerah\/listen\/([a-z0-9-]+)$/);
  if (ssp) { renderSeerahSpeaker(ssp[1]); return true; }
  if (path === '/sources') { location.replace('#/'); return true; }
  if (path === '/tafsir' || path.startsWith('/tafsir/')) { renderTafsirUnavailable(); return true; }
  let m = path.match(/^\/tafsir\/([a-z]+)$/);
  if (m) { renderTafsirSurahs(m[1]); return true; }
  m = path.match(/^\/tafsir\/([a-z]+)\/(\d{1,3})$/);
  if (m) { renderTafsirChapter(m[1], +m[2]); return true; }
  m = path.match(/^\/hadith\/([a-z]+)$/);
  if (m) { renderHadithBooks(m[1]); return true; }
  m = path.match(/^\/hadith\/([a-z]+)\/(\d{1,3})$/);
  if (m) { renderHadithBook(m[1], +m[2]); return true; }
  if (path === '/duas') { renderDuasHub(); return true; }
  if (path === '/duas/read') { renderDuas(); return true; }
  m = path.match(/^\/duas\/(\d{1,3})$/);
  if (m) { renderDuaCategory(+m[1]); return true; }
  if (path === '/tasbih') { renderTasbih(); return true; }
  return false;
}

document.addEventListener('DOMContentLoaded', () => {
  applyQuranFont(store.get('quran.face', 'amiri'));
  tafsirId = store.get('quran.tafsir', null);
});


/* ---------- سبحة الخرز ---------- */

const DHIKR = [
  { t: 'سبحان الله', target: 100 },
  { t: 'الحمد لله', target: 100 },
  { t: 'الله أكبر', target: 100 },
  { t: 'لا إله إلا الله', target: 100 }
];


/* دلاية السبحة: شوية سلاسل ذهب نازلة على طول من حباية المشربة */
function beadsPendant(NS, cx, y0, opts) {
  const o = opts || {};
  const s = o.scale || 1;
  const cls = o.cls || 'beads-pendant';
  const gold = o.goldFill || 'url(#imamG)';
  const g = document.createElementNS(NS, 'g');
  g.setAttribute('class', cls);

  /* حلقة صغيرة معلّقة في الحباية */
  const loop = document.createElementNS(NS, 'circle');
  loop.setAttribute('cx', cx.toFixed(2));
  loop.setAttribute('cy', (y0 + 1.3 * s).toFixed(2));
  loop.setAttribute('r', (1.5 * s).toFixed(2));
  loop.setAttribute('fill', 'none');
  loop.setAttribute('stroke', '#c2a878');
  loop.setAttribute('stroke-width', (0.85 * s).toFixed(2));
  loop.setAttribute('class', 'pendant-loop');
  g.appendChild(loop);

  /* خمس سلاسل نازلة على طول، أطول واحدة في النص */
  const CH = [
    { dx: -5.4, len: 8 },
    { dx: -2.7, len: 11 },
    { dx: 0, len: 14 },
    { dx: 2.7, len: 11 },
    { dx: 5.4, len: 8 }
  ];
  const top = y0 + 3.1 * s;
  /* الخيوط الأول (تحت بعض) وبعدين الحبات فوقها */
  CH.forEach((ch) => {
    const x = cx + ch.dx * s;
    const bot = top + ch.len * s;
    const line = document.createElementNS(NS, 'path');
    line.setAttribute('d', 'M' + cx.toFixed(2) + ' ' + (y0 + 1.4 * s).toFixed(2)
      + ' L' + x.toFixed(2) + ' ' + top.toFixed(2)
      + ' L' + x.toFixed(2) + ' ' + bot.toFixed(2));
    line.setAttribute('class', 'pendant-chain');
    g.appendChild(line);
  });
  CH.forEach((ch) => {
    const x = cx + ch.dx * s;
    const bot = top + ch.len * s;
    [0.42, 0.75].forEach((t) => {
      const b = document.createElementNS(NS, 'circle');
      b.setAttribute('cx', x.toFixed(2));
      b.setAttribute('cy', (top + (bot - top) * t).toFixed(2));
      b.setAttribute('r', (1.3 * s).toFixed(2));
      b.setAttribute('fill', gold);
      g.appendChild(b);
    });
    const tip = document.createElementNS(NS, 'circle');
    tip.setAttribute('cx', x.toFixed(2));
    tip.setAttribute('cy', bot.toFixed(2));
    tip.setAttribute('r', (1.7 * s).toFixed(2));
    tip.setAttribute('fill', gold);
    g.appendChild(tip);
  });

  return g;
}


/* الأرقام الهندية: الصفر العربي بيتعرض دايرة ذهب بدل النقطة (في أي رقم، مش بس الصفر لوحده) */
function arCountHTML(str) {
  let out = '';
  for (const ch of String(str)) {
    out += (ch === '٠') ? '<span class="cnt-o"></span>' : ch;
  }
  return out;
}

/* توزيع الحبات بالتساوي على طول مسار البيضاوي (مش بالزاوية) عشان ما يتكدسوش عند الطرفين */
function ellipseArc(C, CY, RX, RY, startAngle) {
  const STEPS = 1440;
  const cum = [0];
  let total = 0;
  let px = C + RX * Math.cos(startAngle);
  let py = CY + RY * Math.sin(startAngle);
  for (let i = 1; i <= STEPS; i++) {
    const a = startAngle + (i / STEPS) * Math.PI * 2;
    const x = C + RX * Math.cos(a);
    const y = CY + RY * Math.sin(a);
    total += Math.hypot(x - px, y - py);
    cum.push(total);
    px = x; py = y;
  }
  const perimeter = total;
  return {
    perimeter,
    angleAt(t) {
      const target = (((t % 1) + 1) % 1) * perimeter;
      let lo = 0, hi = STEPS;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (cum[mid] < target) lo = mid + 1; else hi = mid;
      }
      return startAngle + (lo / STEPS) * Math.PI * 2;
    },
  };
}

function beadsWidget(opts = {}) {
  const items = opts.items || DHIKR;
  const N = 100;                   /* ٩٩ حباية + حباية المشربة */
  const S = 360, H = 196;          /* بيضاوي بعرض الكارت + الدلاية تحت */
  const C = S / 2, CY = 85;
  const RX = C - 8, RY = 74;
  const NS = 'http://www.w3.org/2000/svg';
  const PER = 360 / N;
  const RAD = Math.PI / 180;
  const DONE_TEXT = 'لا إله إلا الله وحده لا شريك له';   /* نص حباية المشربة، زي ما هو */

  const wrap = el('section', 'beads');
  const banner = el('div', 'beads-banner');
  banner.appendChild(el('h2', 'beads-title', 'المسبحة'));
  wrap.appendChild(banner);

  let dIdx = 0;
  const done = new Set();
  let atLeader = false;        // واقفين على حباية المشربة
  let angle = 0;
  let last = null;
  let moved = 0;

  const dhikrRow = el('div', 'beads-dhikr-row');
  const dhikrEl = el('span', 'beads-dhikr', items[0].t);
  const stepEl = el('span', 'beads-step', '');
  dhikrRow.append(dhikrEl, stepEl);
  wrap.appendChild(dhikrRow);

  const stage = el('div', 'beads-stage');
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 ' + S + ' ' + H);
  svg.setAttribute('class', 'beads-svg');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', 'سبحة: اسحب لتدوير الخرز والعدّ');

  const defs = document.createElementNS(NS, 'defs');
  defs.innerHTML = '<radialGradient id="beadG" cx="35%" cy="30%" r="70%">'
    + '<stop offset="0%" stop-color="#fff3cf"/><stop offset="45%" stop-color="#d8ae52"/>'
    + '<stop offset="100%" stop-color="#8a6a1e"/></radialGradient>'
    + '<radialGradient id="imamG" cx="35%" cy="30%" r="70%">'
    + '<stop offset="0%" stop-color="#fff8e2"/><stop offset="40%" stop-color="#e6c07a"/>'
    + '<stop offset="100%" stop-color="#9c7622"/></radialGradient>';
  svg.appendChild(defs);

  const thread = document.createElementNS(NS, 'ellipse');
  thread.setAttribute('cx', C);
  thread.setAttribute('cy', CY);
  thread.setAttribute('rx', RX);
  thread.setAttribute('ry', RY);
  thread.setAttribute('class', 'beads-thread');
  svg.appendChild(thread);

  /* دلاية «مشكاة» نازلة من حباية المشربة */
  svg.appendChild(beadsPendant(NS, C, CY + RY + 4, { scale: 1.6, cls: 'beads-pendant', goldFill: 'url(#imamG)' }));

  const ring = document.createElementNS(NS, 'g');
  ring.setAttribute('class', 'beads-ring');
  /* المشربة تحت مع الشرابة، والعدّ يبدأ من الحباية اللي بعدها */
  const arc = ellipseArc(C, CY, RX, RY, Math.PI / 2);
  const BEAD_R = Math.max(3.9, Math.min(5.4, (arc.perimeter / N) * 0.56));
  const at = (deg) => {
    const a = arc.angleAt(deg / 360);
    return [C + RX * Math.cos(a), CY + RY * Math.sin(a)];
  };
  for (let i = 0; i < N; i++) {
    const p0 = at(i * PER);
    const r = i === 0 ? BEAD_R * 1.5 : BEAD_R;
    const b = document.createElementNS(NS, 'circle');
    b.setAttribute('cx', p0[0].toFixed(2));
    b.setAttribute('cy', p0[1].toFixed(2));
    b.setAttribute('r', String(r));
    b.setAttribute('fill', i === 0 ? 'url(#imamG)' : 'url(#beadG)');
    b.setAttribute('class', i === 0 ? 'bead bead-imam' : 'bead');
    ring.appendChild(b);
    const sh = document.createElementNS(NS, 'circle');
    sh.setAttribute('cx', (p0[0] - r * 0.3).toFixed(2));
    sh.setAttribute('cy', (p0[1] - r * 0.35).toFixed(2));
    sh.setAttribute('r', (r * 0.3).toFixed(2));
    sh.setAttribute('fill', '#fffdf2');
    sh.setAttribute('opacity', '0.5');
    sh.setAttribute('class', 'bead-shine');
    ring.appendChild(sh);
  }
  svg.appendChild(ring);

  /* الحباية اللي بتتحرك: واحدة بس، حباية حباية */
  const mover = document.createElementNS(NS, 'circle');
  mover.setAttribute('r', (BEAD_R * 1.69).toFixed(2));
  mover.setAttribute('fill', '#fff3cf');
  mover.setAttribute('stroke', '#8a6a1e');
  mover.setAttribute('stroke-width', '1');
  mover.setAttribute('class', 'beads-mover');
  svg.appendChild(mover);

  function place(deg) {
    const p0 = at(deg);
    const onLeader = Math.abs(((deg % 360) + 360) % 360) < 0.001;
    mover.setAttribute('cx', p0[0].toFixed(2));
    mover.setAttribute('cy', p0[1].toFixed(2));
    mover.setAttribute('r', onLeader ? (BEAD_R * 2.73).toFixed(2) : (BEAD_R * 1.69).toFixed(2));
  }
  place(0);
  mover.setAttribute('opacity', '0');

  const center = el('div', 'beads-center');
  const countEl = el('span', 'beads-count', '٠');
  const perEl = el('span', 'beads-sub', '');
  center.append(countEl, perEl);

  stage.append(svg, center);
  wrap.appendChild(stage);

  const actions = el('div', 'beads-actions');
  const reset = el('button', 'btn small', 'تصفير');
  reset.type = 'button';
  actions.appendChild(reset);
  if (opts.fullLink !== false) {
    const full = el('a', 'btn small', 'المسبحة كاملة');
    full.href = '#/tasbih';
    actions.appendChild(full);
  }
  wrap.appendChild(actions);

  function cap() { return items[dIdx].target; }
  function current() { return Math.min(cap(), Math.max(0, Math.floor(angle / PER + 1e-6))); }
  function save() { if (opts.storeKey) store.set(opts.storeKey, { i: dIdx, c: current() }); }

  let animating = false;

  function setRing(deg) {
    place(deg);
  }

  /* الحباية بتزحف خطوة واحدة على الحلقة */
  function animateTurn(fromA, toA, dur) {
    animating = true;
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      setRing(fromA + (toA - fromA) * e);
      if (k < 1) { requestAnimationFrame(step); return; }
      setRing(angle);
      animating = false;
    };
    requestAnimationFrame(step);
  }

  function paint() {
    if (!animating) setRing(angle);
    mover.setAttribute('opacity', (atLeader || current() > 0) ? '1' : '0');
    if (atLeader) {
      countEl.textContent = DONE_TEXT;
      countEl.classList.add('is-done');
      perEl.textContent = '';
    } else {
      countEl.textContent = String(current());
      countEl.classList.remove('is-done');
      countEl.classList.toggle('is-zero', current() === 0);
      perEl.textContent = 'تسبيحة';
    }
    wrap.dataset.count = String(current());
    save();
  }

  function goTo(i) {
    dIdx = Math.max(0, Math.min(items.length - 1, i));
    atLeader = false;
    angle = 0;
    dhikrEl.textContent = items[dIdx].t;
    stepEl.textContent = toAr(dIdx + 1) + ' من ' + toAr(items.length);
    perEl.textContent = 'تسبيحة';
    paint();
    if (typeof opts.onChange === 'function') opts.onChange(dIdx);
  }

  function angleAt(ev) {
    const r = svg.getBoundingClientRect();
    const x = ev.clientX - r.left - r.width / 2;
    const y = ev.clientY - r.top - r.height / 2;
    return (Math.atan2(y, x) * 180) / Math.PI;
  }

  svg.addEventListener('pointerdown', (ev) => {
    try { svg.setPointerCapture(ev.pointerId); } catch (e) { /* synthetic pointer */ }
    last = angleAt(ev);
    moved = 0;
    svg.classList.add('is-drag');
  });

  svg.addEventListener('pointermove', (ev) => {
    if (last === null) return;
    const a = angleAt(ev);
    let d = a - last;
    if (d > 180) d -= 360;
    if (d < -180) d += 360;
    angle = Math.min(cap() * PER, Math.max(0, angle + d));
    moved += Math.abs(d);
    last = a;
    animating = false;
    setRing(angle);
    paint();
  });

  function release() {
    if (last !== null && moved < 6) {
      if (atLeader) {
        atLeader = false;
        goTo(dIdx >= items.length - 1 ? 0 : dIdx + 1);
        last = null;
        svg.classList.remove('is-drag');
        return;
      }
      if (current() >= cap()) {
        const fromA = angle;
        atLeader = true;
        angle = N * PER;
        animateTurn(fromA, angle, 420);
        paint();
        last = null;
        svg.classList.remove('is-drag');
        return;
      }
      const from = angle;
      angle = Math.min(cap() * PER, angle + PER);
      if (angle !== from) animateTurn(from, angle, 380);
      paint();
    }
    last = null;
    svg.classList.remove('is-drag');
  }
  svg.addEventListener('pointerup', release);
  svg.addEventListener('pointercancel', release);

  reset.addEventListener('click', () => { angle = 0; perEl.textContent = 'تسبيحة'; paint(); });

  if (opts.storeKey) {
    const saved = store.get(opts.storeKey, null);
    if (saved && typeof saved.i === 'number') {
      dIdx = Math.max(0, Math.min(items.length - 1, saved.i));
      dhikrEl.textContent = items[dIdx].t;
      stepEl.textContent = toAr(dIdx + 1) + ' من ' + toAr(items.length);
      angle = Math.min(items[dIdx].target * PER, (saved.c || 0) * PER);
    }
  }

  wrap.goToDhikr = goTo;
  wrap.dhikrIndex = () => dIdx;
  paint();
  return wrap;
}

/* مسبحة حقيقية على كارت الرئيسية: خرز متلاصق في حلقة كاملة + خرزة الإمام + الشرابة + العدّاد في النص */
function misbahaCard(onDhikr) {
  const NS = 'http://www.w3.org/2000/svg';
  const S = 360, H = 171, C = 180, CY = 74, RX = 172, RY = 64, N = 100;
  const RAD = Math.PI / 180;
  const wrap = el('div', 'misbaha');
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 ' + S + ' ' + H);
  svg.setAttribute('class', 'misbaha-svg');
  svg.setAttribute('aria-hidden', 'true');

  const defs = document.createElementNS(NS, 'defs');
  defs.innerHTML =
    '<radialGradient id="mbG" cx="35%" cy="28%" r="72%">'
    + '<stop offset="0%" stop-color="#fff8e2"/><stop offset="42%" stop-color="#d8ae52"/>'
    + '<stop offset="100%" stop-color="#8a6a1e"/></radialGradient>'
    + '<radialGradient id="mbI" cx="34%" cy="26%" r="74%">'
    + '<stop offset="0%" stop-color="#fffdf3"/><stop offset="38%" stop-color="#e6c07a"/>'
    + '<stop offset="100%" stop-color="#a8802a"/></radialGradient>';
  svg.appendChild(defs);

  /* الخيط */
  const thread = document.createElementNS(NS, 'ellipse');
  thread.setAttribute('cx', C); thread.setAttribute('cy', CY);
  thread.setAttribute('rx', RX); thread.setAttribute('ry', RY);
  thread.setAttribute('class', 'misbaha-thread');
  svg.appendChild(thread);

  /* ٣٣ خرزة متلاصقة في حلقة كاملة، وكل حباية بتلف حوالين نفسها */
  const ring = document.createElementNS(NS, 'g');
  ring.setAttribute('class', 'misbaha-ring');
  /* المشربة تحت، والعدّ يبدأ من الحباية اللي بعدها ويرجع لها عند ١٠٠ */
  const arc = ellipseArc(C, CY, RX, RY, Math.PI / 2);
  const BEAD_R = Math.max(3.9, Math.min(5.4, (arc.perimeter / N) * 0.56));
  const at = (deg) => {
    const a = arc.angleAt(deg / 360);
    return [C + RX * Math.cos(a), CY + RY * Math.sin(a)];
  };
  for (let i = 0; i < N; i++) {
    const p0 = at(i * (360 / N));
    const b = document.createElementNS(NS, 'circle');
    b.setAttribute('cx', p0[0].toFixed(2));
    b.setAttribute('cy', p0[1].toFixed(2));
    b.setAttribute('r', (i === 0 ? BEAD_R * 1.5 : BEAD_R).toFixed(2));
    b.setAttribute('fill', 'url(#mbG)');
    b.setAttribute('class', i === 0 ? 'misbaha-bead misbaha-leader' : 'misbaha-bead');
    ring.appendChild(b);
    const sh = document.createElementNS(NS, 'circle');
    sh.setAttribute('cx', (p0[0] - 1.2).toFixed(2));
    sh.setAttribute('cy', (p0[1] - 1.4).toFixed(2));
    sh.setAttribute('r', '1.2');
    sh.setAttribute('fill', '#fffdf2');
    sh.setAttribute('opacity', '0.5');
    sh.setAttribute('class', 'misbaha-shine');
    ring.appendChild(sh);
  }
  svg.appendChild(ring);

  /* الحباية اللي بتتحرك */
  const mover = document.createElementNS(NS, 'circle');
  mover.setAttribute('r', (BEAD_R * 1.65).toFixed(2));
  mover.setAttribute('fill', '#fff3cf');
  mover.setAttribute('stroke', '#8a6a1e');
  mover.setAttribute('stroke-width', '1');
  mover.setAttribute('class', 'misbaha-mover');
  svg.appendChild(mover);

  const place = (deg) => {
    const p0 = at(deg);
    const onLeader = Math.abs(((deg % 360) + 360) % 360) < 0.001;
    mover.setAttribute('cx', p0[0].toFixed(2));
    mover.setAttribute('cy', p0[1].toFixed(2));
    mover.setAttribute('r', onLeader ? (BEAD_R * 2.68).toFixed(2) : (BEAD_R * 1.65).toFixed(2));
  };
  place(0);
  mover.setAttribute('opacity', '0');

  /* حباية المشربة هي نفسها حباية الحلقة، مش حباية تانية ورا */

  /* الدلاية: «مشكاة» نازلة من حباية المشربة */
  svg.appendChild(beadsPendant(NS, C, CY + RY + 3, { scale: 1.45, cls: 'misbaha-pendant', goldFill: 'url(#mbI)' }));

  wrap.appendChild(svg);

  const saved = store.get('quran.tasbih', null);
  let dhikrIdx = saved && typeof saved.i === 'number' ? saved.i : 0;
  let n = saved && typeof saved.c === 'number' ? saved.c : 0;
  const countEl = el('span', 'misbaha-count', '');
  countEl.textContent = String(n);
  wrap.appendChild(countEl);
  const itemsList = (typeof TASBIH_ITEMS !== 'undefined' && TASBIH_ITEMS.length) ? TASBIH_ITEMS : [{ t: 'سُبْحَانَ اللَّهِ', target: 33 }];
  let dhikrText = itemsList[Math.max(0, Math.min(itemsList.length - 1, dhikrIdx))].t;
  const paintDhikr = () => { if (typeof onDhikr === 'function') onDhikr(dhikrText); };
  paintDhikr();

  const PER = 360 / N;
  const setRing = (deg) => place(deg);
  const paint = () => {
    countEl.textContent = String(n);
    countEl.classList.toggle('is-zero', n === 0);
    mover.setAttribute('opacity', n > 0 ? '1' : '0');
    setRing(n * PER);
  };
  /* اللف الحقيقي: الحلقة بتقدّم حباية، وكل حباية بتلف حوالين نفسها */
  function turn(fromCount, toCount, dur) {
    const t0 = performance.now();
    const a0 = fromCount * PER;
    const a1 = toCount * PER;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      setRing(a0 + (a1 - a0) * e);
      if (k < 1) { requestAnimationFrame(step); return; }
      setRing(a1);
    };
    requestAnimationFrame(step);
  }
  paint();

  /* الدوسة في نص السبحة: الخرز بيلف خطوة والعدّ بيزيد، وبيتحفظ مع نفس عدّاد صفحة المسبحة */
  let atLeader = false;
  const DONE_TEXT = 'لا إله إلا الله وحده لا شريك له';   /* نص حباية المشربة، زي ما هو */
  wrap.countOne = () => {
    const items = (typeof TASBIH_ITEMS !== 'undefined' && TASBIH_ITEMS.length) ? TASBIH_ITEMS : [{ target: 99 }];
    dhikrIdx = Math.max(0, Math.min(items.length - 1, dhikrIdx));
    const target = items[dhikrIdx].target || 99;

    /* واقفين على المشربة: الضغطة الجديدة تنقل للذكر اللي بعده */
    if (atLeader) {
      atLeader = false;
      n = 0;
      dhikrIdx = (dhikrIdx + 1) % items.length;
      dhikrText = items[dhikrIdx].t || '';
      paintDhikr();
      store.set('quran.tasbih', { i: dhikrIdx, c: n });
      countEl.textContent = String(n);
      countEl.classList.remove('is-done');
      countEl.classList.toggle('is-zero', n === 0);
      mover.setAttribute('opacity', '0');
      setRing(0);
      countEl.classList.remove('pop'); void countEl.offsetWidth; countEl.classList.add('pop');
      if (navigator.vibrate) { try { navigator.vibrate(12); } catch (e) {} }
      return n;
    }

    /* خلصنا ٩٩: الضغطة الجديدة بتحطّنا على حباية المشربة ونطلع النص */
    if (n >= target) {
      atLeader = true;
      countEl.textContent = DONE_TEXT;
      countEl.classList.add('is-done');
      countEl.classList.remove('is-zero');
      mover.setAttribute('opacity', '1');
      turn(n, N, 420);
      store.set('quran.tasbih', { i: dhikrIdx, c: target, leader: 1 });
      countEl.classList.remove('pop'); void countEl.offsetWidth; countEl.classList.add('pop');
      if (navigator.vibrate) { try { navigator.vibrate(12); } catch (e) {} }
      return N;
    }

    const prev = n;
    n += 1;
    dhikrText = items[dhikrIdx].t || '';
    paintDhikr();
    store.set('quran.tasbih', { i: dhikrIdx, c: n });
    countEl.textContent = String(n);
    countEl.classList.remove('is-done');
    countEl.classList.toggle('is-zero', n === 0);
    mover.setAttribute('opacity', '1');
    turn(prev, n, 380);
    countEl.classList.remove('pop');
    void countEl.offsetWidth;
    countEl.classList.add('pop');
    if (navigator.vibrate) { try { navigator.vibrate(12); } catch (e) {} }
    return n;
  };
  return wrap;
}

/* كارت قسم بعرض الصفحة */
function bigSubjectCard(href, key, title, sub) {
  const a = el('a', 'big-card big-big');
  a.href = href;
  if (key === 'tasbih') {
    /* كارت المسبحة: الدوسة في النص بتعدّ، والاسم تحت بيفتح الصفحة */
    const box = el('div', 'big-card big-misbaha');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'misbaha-tap';
    btn.setAttribute('aria-label', 'عدّ تسبيحة');
    const subEl = el('span', 'big-sub misbaha-dhikr-line', '');
    const widget = misbahaCard((txt) => { subEl.textContent = txt; });
    btn.appendChild(widget);
    btn.addEventListener('click', () => widget.countOne());
    box.appendChild(btn);
    const txt2 = document.createElement('a');
    txt2.className = 'big-txt big-txt-link';
    txt2.href = href;
    txt2.appendChild(el('span', 'big-name', title));
    txt2.appendChild(subEl);
    box.appendChild(txt2);
    const wrap2 = el('div', 'big-cards');
    wrap2.appendChild(box);
    return wrap2;
  }
  /* الاسم فوق الكارت زي السيرة والأنبياء، والرسم تحته — على شريط كحلي غامق */
  const head = el('span', 'big-name-plate');
  head.appendChild(el('span', 'big-name big-name-top', title));
  a.appendChild(head);
  const img = document.createElement('img');
  img.className = 'big-img';
  applyCardArt(img, key, 'assets/banners/' + (key === 'tafsir' ? 'subj-tafsir' : 'subj-' + key) + '.png');
  img.alt = '';
  img.loading = 'lazy';
  img.decoding = 'async';
  a.appendChild(img);
  const wrap = el('div', 'big-cards');
  wrap.appendChild(a);
  return wrap;
}

/* ---------- كود QR للموقع والتطبيق ---------- */
function appQrSheet() {
  const old = document.getElementById('qr-sheet');
  if (old) { old.remove(); return; }
  const sheet = el('div', 'qr-sheet');
  sheet.id = 'qr-sheet';
  const card = el('div', 'qr-card');
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'qr-close';
  close.setAttribute('aria-label', 'إغلاق');
  close.textContent = '×';
  close.addEventListener('click', () => sheet.remove());
  sheet.addEventListener('click', (e) => { if (e.target === sheet) sheet.remove(); });
  card.appendChild(close);
  card.appendChild(el('h2', 'qr-h', 'تطبيق مشكاة والموقع'));

  const grid = el('div', 'qr-grid');
  [['/qr-app.png?v=819', 'تطبيق مشكاة', '/app/mishkah.apk', 'تحميل التطبيق (APK)'],
   ['/qr.png?v=819', 'موقع مشكاة', '/', 'افتح الموقع']
  ].forEach((it) => {
    const tile = el('div', 'qr-tile');
    const img = document.createElement('img');
    img.src = it[0];
    img.alt = 'كود ' + it[1];
    img.loading = 'lazy';
    tile.appendChild(img);
    tile.appendChild(el('span', 'qr-tile-name', it[1]));
    const btn = el('a', 'qr-btn', it[3]);
    btn.href = it[2];
    if (it[2].indexOf('.apk') > -1) btn.setAttribute('download', '');
    tile.appendChild(btn);
    grid.appendChild(tile);
  });
  card.appendChild(grid);
  sheet.appendChild(card);
  document.body.appendChild(sheet);
}

document.addEventListener('click', (e) => {
  const b = e.target.closest && e.target.closest('#app-qr-btn');
  if (b) { e.preventDefault(); appQrSheet(); }
});

/* زرار التطبيق ثابت في الهيدر — مفيش نقل ولا إخفاء */


/* ---------- الثيمات: اتنين بس — كحلي وبني دافي ---------- */
const SKINS = [
  { k: 'navy', label: 'كحلي وذهبي', dot: '#0b1220' },
  { k: 'brown', label: 'بني دافي وذهبي', dot: '#4a3319' },
];
function getSkin() {
  /* ألوان قديمة متسجّلة على الجهاز (onyx/emerald/…) بترجع لكحلي — مفيش غير اتنين */
  try { return localStorage.getItem('mishkah.skin') === 'brown' ? 'brown' : 'navy'; } catch (e) { return 'navy'; }
}
function applySkin(k) {
  if (k !== 'brown') k = 'navy';
  const root = document.documentElement;
  /* بنكتب اللون صريح دايمًا (navy أو brown) — مفيش حالة "من غير سكين" تسيب أثر قديم */
  root.setAttribute('data-skin', k);
  try { localStorage.setItem('mishkah.skin', k); } catch (e) {}
  if (typeof setTheme === 'function') setTheme('dark', { manual: true });
  else setTimeout(() => { if (typeof setTheme === 'function') setTheme('dark', { manual: true }); }, 400);
  /* إعادة بناء الصفحة الحالية باللون الجديد: الكروت بتترسم من الأول فمفيش لون قديم فاضل */
  setTimeout(function () {
    try { window.dispatchEvent(new HashChangeEvent('hashchange')); } catch (e) { try { location.reload(); } catch (e2) {} }
    try { if (typeof window.paintThemeArt === 'function') window.paintThemeArt(); } catch (e) {}
    /* دفعة إعادة رسم بعد ما الستايل الجديد يتطبق */
    void root.offsetHeight;
  }, 40);
}
function themeSheet() {
  let sheet = document.getElementById('skin-sheet');
  if (sheet) { sheet.hidden = false; paintSkinRows(sheet); return; }
  sheet = el('div', 'skin-sheet');
  sheet.id = 'skin-sheet';
  const scrim = el('div', 'skin-scrim');
  const card = el('div', 'skin-card');
  card.appendChild(el('p', 'skin-title', 'لون الموقع'));
  SKINS.forEach((sk) => {
    const row = el('button', 'skin-row');
    row.type = 'button';
    row.dataset.skin = sk.k;
    const dot = el('span', 'skin-dot');
    dot.style.background = sk.dot;
    row.appendChild(dot);
    row.appendChild(el('span', 'skin-lb', sk.label));
    row.appendChild(el('span', 'skin-check', '✓'));
    row.addEventListener('click', () => {
      applySkin(sk.k);
      if (document.documentElement.getAttribute('data-theme') === 'light') setTheme('dark', { manual: true });
      paintSkinRows(sheet);
      setTimeout(() => { sheet.hidden = true; }, 220);
    });
    card.appendChild(row);
  });
  scrim.addEventListener('click', () => { sheet.hidden = true; });
  sheet.appendChild(scrim);
  sheet.appendChild(card);
  document.body.appendChild(sheet);
  paintSkinRows(sheet);
}
function paintSkinRows(sheet) {
  const cur = getSkin();
  sheet.querySelectorAll('.skin-row').forEach((r) => {
    const k = r.dataset.skin;
    const on = k === cur;
    r.classList.toggle('is-on', on);
    const c = r.querySelector('.skin-check');
    if (c) c.style.visibility = on ? 'visible' : 'hidden';
  });
}
window.__openThemeSheet = themeSheet;
window.__applySkin = applySkin;
applySkin(getSkin());
/* زرار الثيم في الهيدر: خفيف وبيبان بالضغط */
(function themeBtnGhost() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  let t = null;
  const show = () => { btn.classList.add('is-shown'); if (t) { clearTimeout(t); t = null; } };
  const hide = () => { if (t) clearTimeout(t); t = setTimeout(() => btn.classList.remove('is-shown'), 700); };
  ['pointerdown', 'touchstart', 'mousedown'].forEach((ev) => btn.addEventListener(ev, show, { passive: true }));
  ['pointerup', 'pointercancel', 'touchend', 'mouseup'].forEach((ev) => btn.addEventListener(ev, hide, { passive: true }));
  btn.addEventListener('click', (e) => {
    e.preventDefault(); e.stopPropagation(); show(); hide();
    /* كل ضغطة تنقّل للون اللي بعده وتلف على الخمسة */
    const order = SKINS.map((x) => x.k);
    const next = order[(order.indexOf(getSkin()) + 1) % order.length];
    applySkin(next);
    btn.setAttribute('aria-label', 'تغيير الألوان');
  }, true);
})();

/* ---------- شريط التنقل السفلي العائم ---------- */
(function bottomNav() {
  const I = {
    quran: '<path d="M4 5.6c2.7-1 5-1 6.2.5V19c-1.2-1.5-3.5-1.5-6.2-.5V5.6Z"/><path d="M20 5.6c-2.7-1-5-1-6.2.5V19c1.2-1.5 3.5-1.5 6.2-.5V5.6Z"/>',
    prayer: '<path d="M4 20v-6.2c0-1.7 1.4-3 3-3h10c1.7 0 3 1.4 3 3V20"/><path d="M9.6 20v-4a2.4 2.4 0 0 1 4.8 0v4"/><path d="M12 4.4c1.4 1.3 2.1 2.3 2.1 3.2a2.1 2.1 0 0 1-4.2 0c0-.9.7-1.9 2.1-3.2Z"/><path d="M3 20h18"/>',
    home: '<path d="M4 10.6 12 4l8 6.6V20H4v-9.4Z"/><path d="M9.6 20v-5.4h4.8V20"/>',
    adhkar: '<path d="M5.4 15.6a6.6 6.6 0 0 1 13.2 0"/><circle cx="5.4" cy="15.6" r="1.5"/><circle cx="8.6" cy="10.2" r="1.5"/><circle cx="15.4" cy="10.2" r="1.5"/><circle cx="18.6" cy="15.6" r="1.5"/><path d="M12 4.2v3.2"/>',
    more: '<circle cx="5.2" cy="12" r="1.7" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none"/><circle cx="18.8" cy="12" r="1.7" fill="currentColor" stroke="none"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    audio: '<path d="M12 4v10.5"/><path d="M12 4.4 18.6 3v10.2"/><circle cx="9.4" cy="16.4" r="2.6"/><circle cx="16" cy="15" r="2.6"/>',
    book: '<path d="M5 4.5h9a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3V4.5Z"/><path d="M5 17h12"/>',
    dua: '<path d="M7.5 11.5V6.8a1.4 1.4 0 0 1 2.8 0v4"/><path d="M10.3 10.4V5.6a1.4 1.4 0 0 1 2.8 0v4.8"/><path d="M13.1 10.6V6.4a1.4 1.4 0 0 1 2.8 0v6.2"/><path d="M15.9 12.6c1.6-.7 3 .2 3 1.7 0 2.6-2.6 5.2-5.6 5.2h-1.6c-2.3 0-4.1-1.6-4.1-4.2v-3"/>',
    star: '<path d="m12 4 2.4 5 5.6.8-4 3.9 1 5.5-5-2.6-5 2.6 1-5.5-4-3.9 5.6-.8L12 4Z"/>',
    khatma: '<path d="M7 4h9l3 3v13H7z"/><path d="M10 10h6M10 14h6M10 18h4"/>',
    sunan: '<path d="M5 19h14"/><path d="M7 19V9.5L12 5l5 4.5V19"/><path d="M10 19v-4.5h4V19"/>',
    lessons: '<path d="M4 7l8-3 8 3-8 3-8-3Z"/><path d="M4 12l8 3 8-3"/><path d="M4 17l8 3 8-3"/>',
    qibla: '<circle cx="12" cy="12" r="8.2"/><path d="m15.4 8.6-2.1 4.7-4.7 2.1 2.1-4.7 4.7-2.1Z"/>',
    listen: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><path d="M4 14h3v6H5.6a1.6 1.6 0 0 1-1.6-1.6V14Z"/><path d="M20 14h-3v6h1.4a1.6 1.6 0 0 0 1.6-1.6V14Z"/>'
  };
  const svg = (k) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (I[k] || I.book) + '</svg>';

  /* الشريط من اليمين للشمال: القرآن الكريم، الصلاة، الرئيسية (في النص)، الأحاديث، المزيد */
  /* الشريط السفلي: الرئيسية بس — الباقي كله له كروت في الرئيسية */
  const items = [
    { key: 'home',    href: '#/',         label: 'الرئيسية' },
    { key: 'planner', href: '#/planner',  label: 'أجندة' }
  ];

  /* «المزيد» فيه بس اللي مش موجود في الرئيسية ولا جوه الصلاة: ختمة الصلاة.
     أي حاجة ليها كارت في الرئيسية أو في شريطها متشالة من هنا عشان مفيش تكرار. */
  const more = [];

  const orderFn = window.orderedMoreKeys || window.orderedKeys;
  if (typeof orderFn === 'function') {
    const order = orderFn(more.map((m) => m.key));
    more.sort((a, b) => order.indexOf(a.key) - order.indexOf(b.key));
  }
  /* الأدعية وختمة الصلاة والسنن بتفضل بعد الأذكار على طول */
  const PINNED = ['duas', 'khatma', 'sunan'];
  const pinnedItems = PINNED.map((k) => more.find((m) => m.key === k)).filter(Boolean);
  if (pinnedItems.length) {
    const rest = more.filter((m) => PINNED.indexOf(m.key) < 0);
    const at = rest.findIndex((m) => m.key === 'adhkar');
    rest.splice(at < 0 ? rest.length : at + 1, 0, ...pinnedItems);
    more.length = 0;
    more.push(...rest);
  }

  const nav = document.createElement('nav');
  nav.className = 'bnav' + (items.length === 1 ? ' bnav-solo' : '') + ' bnav-ghost';
  nav.setAttribute('aria-label', 'تنقل سريع');
  items.forEach((it) => {
    const a = document.createElement('a');
    a.className = 'bnav-item';
    a.href = it.href;
    a.dataset.key = it.key;
    a.innerHTML = '<span class="bnav-ico">' + svg(it.key) + '</span><span class="bnav-lb">' + it.label + '</span>';
    if (it.sheet) {
      a.addEventListener('click', (e) => { e.preventDefault(); openSheet(); });
    }
    nav.appendChild(a);
  });

  const sheet = document.createElement('div');
  sheet.className = 'msheet';
  sheet.hidden = true;
  const rows = more.map((r) => '<a class="msheet-row" href="' + r.href + '">' + svg(r.icon) + '<span>' + r.label + '</span></a>').join('');
  /* سطر صغير أسفل الشيت: نسبة الصور الخارجية (ويكيميديا كومنز — CC BY / CC BY-SA) */
  const credit = '<div class="msheet-credit">بعض الصور من ويكيميديا كومنز برخصة CC BY أو CC BY-SA</div>';
  sheet.innerHTML = '<div class="msheet-scrim"></div><div class="msheet-card">' + rows + credit + '</div>';
  sheet.querySelector('.msheet-scrim').addEventListener('click', () => closeSheet());
  sheet.querySelectorAll('.msheet-row').forEach((r) => r.addEventListener('click', () => closeSheet()));

  function openSheet() { sheet.hidden = false; paint('more'); }
  function closeSheet() { sheet.hidden = true; paint(); }

  function groupOf(path) {
    if (path === '/') return 'home';
    if (path.startsWith('/prayer')) return 'prayer';
    if (path.startsWith('/planner')) return 'planner';
    if (path.startsWith('/hadith')) return 'hadith';
    if (path.startsWith('/quran') || path.startsWith('/s/') || path.startsWith('/search') ||
        path.startsWith('/downloads') || path.startsWith('/audio') || path.startsWith('/reciters') ||
        path.startsWith('/zip') || path.startsWith('/pdf') || path.startsWith('/offline')) return 'quran';
    return 'more';
  }

  function paint(force) {
    const path = location.hash.replace(/^#/, '').split('?')[0] || '/';
    const on = force || groupOf(path);
    nav.querySelectorAll('.bnav-item').forEach((a) => a.classList.toggle('is-on', a.dataset.key === on));
  }

  /* زرار الرئيسية العايم: شفاف على طول، وبيبان بس وقت اللمس/الضغط */
  let ghostT = null;
  const ghostShow = () => { nav.classList.add('is-shown'); if (ghostT) { clearTimeout(ghostT); ghostT = null; } };
  const ghostHide = () => {
    if (ghostT) clearTimeout(ghostT);
    ghostT = setTimeout(() => nav.classList.remove('is-shown'), 700);
  };
  ['pointerdown', 'touchstart', 'mousedown'].forEach((ev) => nav.addEventListener(ev, ghostShow, { passive: true }));
  ['pointerup', 'pointercancel', 'pointerleave', 'touchend', 'touchcancel', 'mouseup'].forEach((ev) => nav.addEventListener(ev, ghostHide, { passive: true }));
  nav.addEventListener('click', () => { ghostShow(); ghostHide(); });
  nav.addEventListener('focusin', ghostShow);
  nav.addEventListener('focusout', ghostHide);

  document.body.appendChild(nav);
  document.body.appendChild(sheet);
  window.addEventListener('hashchange', () => { closeSheet(); paint(); });
  paint();
})();

/* ---------- لمعة مشتركة على الكروت (نفس لمعة «مشكاة» في الهيرو) ---------- */

const GLOW_SWEEP_SEL = '[class*="card"], [class*="tile"], .beads, .loc-card, .surah-head, .sh-card, .sr-tile, .hub-tile, .adh-big, .adh-mini, .ad-card, .lib-row';

function applyGlowSweep() {
  const nodes = document.querySelectorAll(GLOW_SWEEP_SEL);
  for (let i = 0; i < nodes.length; i++) {
    const n = nodes[i];
    if (n.querySelector(':scope > .gsweep')) continue;
    /* كروت بس: حجم معقول، ومش جوه كارت تاني (منع تكرار اللمعة) */
    const r = n.getBoundingClientRect();
    if (r.width < 150 || r.height < 56) continue;
    if (n.parentElement && n.parentElement.closest(GLOW_SWEEP_SEL)) continue;
    if (getComputedStyle(n).position === 'static') n.style.position = 'relative';
    const s = document.createElement('span');
    s.className = 'gsweep';
    s.setAttribute('aria-hidden', 'true');
    /* إزاحة صغيرة بين الكروت عشان اللمعة تلف كموجة، نفس السرعة */
    s.style.setProperty('--gs-delay', (-(i % 6) * 0.42).toFixed(2) + 's');
    n.appendChild(s);
  }
}

let gsweepQueued = false;
function queueGlowSweep() {
  if (gsweepQueued) return;
  gsweepQueued = true;
  requestAnimationFrame(function () { gsweepQueued = false; applySignature(); });
}

/* لمعة داخل الحروف: نفس توقيع «مشكاة»، على العناوين والأسماء والأزرار */
const SHEEN_SEL = '.sec-head h1, .section-head h2, .sc-title, .hub-name, .sh-name, .sr-tile-title, .rc-card-name, .rc-name, .big-name, .subj-name, .orn-card-name, .adh-big-name, .adh-mini-name, .anb-name, .s-name, .pt-tab, .chip, .tab, .btn, .pray-card b, .pray-card strong';

function applySheen() {
  const list = document.querySelectorAll(SHEEN_SEL);
  for (let i = 0; i < list.length; i++) {
    const el = list[i];
    if (el.querySelector('svg, img')) {
      const kids = el.querySelectorAll('span');
      for (let j = 0; j < kids.length; j++) {
        const k = kids[j];
        if (!k.querySelector('*') && k.textContent.trim()) k.classList.add('sheen-text');
      }
    } else if (!el.querySelector('*') && el.textContent.trim()) {
      el.classList.add('sheen-text');
    }
  }
}

/* الأيقونات: توهّج خفيف بنفس الإيقاع */
const ICON_SEL = '.subj-card svg, .big-card svg, .hub-tile svg, .hub-icon, .tile-icon, .orn-img, img.art3d, .pray-card svg, .pt-tab svg';

function applyIconSheen() {
  const list = document.querySelectorAll(ICON_SEL);
  for (let i = 0; i < list.length; i++) list[i].classList.add('icon-sheen');
}

function applySignature() { applySheen(); applyIconSheen(); }  /* اللمعة على الحروف بس، مفيش لمعان على سطح الكارت */

(function initGlowSweep() {
  const root = document.getElementById('app') || document.body;
  applySignature();
  if (window.MutationObserver) new MutationObserver(queueGlowSweep).observe(root, { childList: true, subtree: true });
  window.addEventListener('hashchange', queueGlowSweep);
})();

/* شغّل التحميل المسبق بعد ما الصفحة تخلص تحميل */
if (document.readyState === 'complete') setTimeout(prefetchBigLists, 1200);
else window.addEventListener('load', function () { setTimeout(prefetchBigLists, 1200); });

/* ---------- تنبيه نسخة جديدة جوه تطبيق الأندرويد (APK) ---------- */
(function () {
  var APP = window.__MISHKAH_APP;
  if (!APP && typeof window.MishkahApp !== 'undefined' && window.MishkahApp) {
    /* نسخ التطبيق القديمة مفيهاش رقم نسخة جوه الصفحة، وآخر نسخة قديمة كانت ٤ */
    APP = { versionCode: 4, versionName: 'legacy' };
  }
  if (!APP || !APP.versionCode) return;
  var KEY = 'mishkah.appUpdate.skip';
  function showBar(v) {
    if (document.querySelector('.app-update-bar')) return;
    var bar = el('div', 'app-update-bar');
    var txt = el('span', 'aub-t', 'فيه نسخة جديدة من مشكاة');
    var btn = el('a', 'aub-btn', 'تحميل');
    btn.href = v.apk || 'app/mishkah.apk';
    btn.setAttribute('rel', 'noopener');
    var x = el('button', 'aub-x', '✕');
    x.type = 'button';
    x.setAttribute('aria-label', 'إخفاء');
    x.addEventListener('click', function () {
      try { localStorage.setItem(KEY, String(v.versionCode)); } catch (e) { }
      bar.remove();
      document.body.classList.remove('has-app-update');
    });
    bar.append(txt, btn, x);
    document.body.insertBefore(bar, document.body.firstChild);
    document.body.classList.add('has-app-update');
  }
  function check() {
    fetch('version.json?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (v) {
        if (!v || !v.versionCode) return;
        if (v.versionCode <= APP.versionCode) return;
        try { if (localStorage.getItem(KEY) === String(v.versionCode)) return; } catch (e) { }
        showBar(v);
      })
      .catch(function () { });
  }
  setTimeout(check, 2200);
})();

/* ===== 872: تركيب بانرات رؤوس الصفحات الداخلية ===== */
(function () {
  var STRIPS = {
    '/lessons': ['lessons-357x60.png', 357, 60],
    '/tafsir': ['tafsir-357x60.png', 357, 60],
    '/nasheed': ['nasheed-357x60.png', 357, 60],
    '/clips': ['clips-357x60.png', 357, 60],
    '/tasbih': ['tasbih-357x52.png', 357, 52],
    '/anbiya/audio': ['anbiya-audio-357x62.png', 357, 62],
    '/anbiya/kids': ['anbiya-kids-357x62.png', 357, 62],
    '/reciters/all': ['reciters-all-357x62.png', 357, 62],
    '/hadith/read': ['hadith-read-357x60.png', 357, 60],
    '/duas/read': ['duas-read-357x60.png', 357, 60],
    '/adhkar/morning': ['adhkar-morning-357x60.png', 357, 60],
    '/adhkar/evening': ['adhkar-evening-357x60.png', 357, 60],
    '/pdf': ['pdf-357x60.png', 357, 60],
    '/planner': ['planner-327x66.png', 327, 66]
  };
  /* 909: بانرات صفحات الأقسام (1920x1080) — زي ما هي من غير أي تعديل ولا كتابة فوقها */
  var BANNERS = {
    '/quran': 'sec-quran.png',
    '/hadith': 'sec-hadith.png',
    '/tafsir': 'sec-tafsir.png',
    '/duas': 'sec-duas.png',
    '/adhkar': 'sec-adhkar.png',
    '/clips': 'sec-clips.png',
    '/lessons': 'sec-lessons.png',
    '/nasheed': 'sec-nasheed.png',
    '/tasbih': 'sec-tasbih.png',
    '/planner': 'sec-planner.png',
    '/prayer': 'sec-prayer.png',
    '/ramadan': 'sec-ramadan.png'
  };

  var RAM_TILES = ['ram-khayr-112x42.png', 'ram-yawmak-112x42.png', 'ram-istaidd-112x42.png'];
  var RAM_TOOLS = ['ram-imsakiya-172x65.png', 'ram-khatma-172x65.png', 'ram-fasting-172x65.png',
    'ram-ten-nights-172x65.png', 'ram-zakat-172x65.png', 'ram-share-card-172x65.png'];

  function stripFor(p) {
    if (STRIPS[p]) return STRIPS[p];
    if (p.indexOf('/adhkar/set/') === 0) return ['adhkar-set-357x60.png', 357, 60];
    var roots = ['/lessons', '/tafsir', '/nasheed', '/clips'];
    for (var i = 0; i < roots.length; i++) {
      if (p.indexOf(roots[i] + '/') === 0) return STRIPS[roots[i]];
    }
    return null;
  }

  function swapImgs(sel, list) {
    var els = document.querySelectorAll(sel);
    for (var i = 0; i < els.length && i < list.length; i++) {
      var s = 'assets/banners/' + list[i];
      if (els[i].getAttribute('src') !== s) els[i].setAttribute('src', s);
    }
  }

  function run() {
    var p = (location.hash || '').replace(/^#/, '').split('?')[0] || '/';
    document.body.dataset.route = p;
    var page = document.querySelector('#app .page');
    if (!page) return;

    /* 909-r2: شيلنا بانر القسم الكبير من فوق كل صفحة قسم — العنوان .sec-head هو اللي بيحمل الاسم */
    var bigCur = page.querySelector('.pg-banner');
    if (bigCur) bigCur.remove();
    var st1 = page.querySelector('.pg-strip');
    if (BANNERS[p]) {
      if (st1) st1.remove();
    } else {
    var want = stripFor(p);
    var cur = page.querySelector('.pg-strip');
    if (want) {
      if (!cur || cur.getAttribute('data-k') !== want[0]) {
        if (cur) cur.remove();
        var box = document.createElement('div');
        box.className = 'pg-strip';
        box.setAttribute('data-k', want[0]);
        var im = document.createElement('img');
        im.src = 'assets/banners/' + want[0];
        im.alt = '';
        im.style.width = want[1] + 'px';
        im.style.height = want[2] + 'px';
        box.appendChild(im);
        page.insertBefore(box, page.firstChild);
      }
    } else if (cur) {
      cur.remove();
    }
    }

    if (p === '/ramadan') {
      swapImgs('.ram-tile-img', RAM_TILES);
      swapImgs('.ram-tool-img', RAM_TOOLS);
    }

    var q = document.querySelector('.page.home .big-card .big-img img[src*="subj-quran"]');
    if (q) {
      var card = q.closest ? q.closest('.big-card') : null;
      if (card) { card.classList.add('has-quran-art'); q.style.visibility = 'hidden'; }
    }
  }

  var t = null;
  function soon() { clearTimeout(t); t = setTimeout(run, 40); }
  window.addEventListener('hashchange', soon);
  document.addEventListener('DOMContentLoaded', soon);
  var appEl = document.getElementById('app');
  if (appEl && window.MutationObserver) new MutationObserver(soon).observe(appEl, { childList: true, subtree: true });
  setTimeout(run, 250);
})();

/* ===== 876: صورة فن التقويم جوه الكارت ===== */
(function () {
  function fix() {
    var dc = document.querySelector('.page.home .big-card.datecard');
    if (!dc) return;
    var im = dc.querySelector('.dc-art');
    if (!im) {
      im = document.createElement('img');
      im.className = 'dc-art';
      im.src = 'assets/banners/home-calendar-222x97@2x.png';
      im.alt = '';
    }
    if (dc.lastElementChild !== im) dc.appendChild(im);
  }
  var t = null;
  function soon() { clearTimeout(t); t = setTimeout(fix, 40); }
  window.addEventListener('hashchange', soon);
  var appEl = document.getElementById('app');
  if (appEl && window.MutationObserver) new MutationObserver(soon).observe(appEl, { childList: true, subtree: true });
  setTimeout(fix, 300);
})();


/* ===== زخرفة إسلامية تملأ الأجزاء الفاضية في كل كارت وبنر وشريحة ===== */
(function () {
  var SEL = 'div,section,article,aside,button,a,li,header,footer,nav,main,ul,ol,h2,h3,p';
  var HAVE = '.orn-card,.tile,.surah-row,.adh-big,.adh-mini,.hub-tile,.orn-fill';
  function lum(r, g, b) { return 0.2126 * r + 0.7152 * g + 0.0722 * b; }
  function parse(c) {
    var m = /rgba?\(([^)]+)\)/.exec(c || '');
    if (!m) return null;
    var p = m[1].split(',').map(function (x) { return parseFloat(x); });
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  }
  function hasText(el) { return (el.textContent || '').trim().length > 0; }
  function hasBigChild(el, r) {
    var a = r.width * r.height;
    for (var i = 0; i < el.children.length; i++) {
      var c = el.children[i].getBoundingClientRect();
      if (c.width * c.height >= a * 0.5) return true;
    }
    return false;
  }
  var NAME_RE = /card|tile|panel|banner|strip|bar|box|plate|sheet|slide|frame|item|btn|chip|pill|head|hero|note|alert|group|block|wrap-|pane/i;
  function ok(el) {
    if (el.classList.contains('orn-fill') || el.matches(HAVE)) return false;
    var par = el.parentElement;
    if (par && par.classList.contains('orn-fill')) {
      var pr = par.getBoundingClientRect();
      var rr0 = el.getBoundingClientRect();
      if (rr0.width * rr0.height >= pr.width * pr.height * 0.6) return false;
    }
    if (el.closest('input,textarea,select,option')) return false;
    var cls = (el.className || '').toString();
    if (!NAME_RE.test(cls)) return false;
    var r = el.getBoundingClientRect();
    if (r.width < 110 || r.height < 36 || r.width * r.height < 5000) return false;
    var cs = getComputedStyle(el);
    if (cs.display === 'inline' || cs.visibility === 'hidden' || cs.opacity === '0') return false;
    var bg = parse(cs.backgroundColor);
    if (!bg) return false;
    var darkTheme = document.documentElement.getAttribute('data-theme') !== 'light';
    var bi = cs.backgroundImage || 'none';
    var hasGrad = bi.indexOf('gradient') > -1;
    var dark = lum(bg.r, bg.g, bg.b) <= 110;
    var surface = (dark && (bg.a >= 0.5 || (darkTheme && bg.a >= 0.04))) || (darkTheme && hasGrad);
    if (!surface) return false;
    if (bi.indexOf('url(') > -1 && bg.a < 0.5) return false;
    var radius = parseFloat(cs.borderTopLeftRadius) || 0;
    var bw = parseFloat(cs.borderTopWidth) || 0;
    if (radius < 6 && bw < 1 && r.height > 130) return false;
    for (var i = 0; i < el.children.length; i++) {
      var c = el.children[i];
      var cr = c.getBoundingClientRect();
      var ccs = getComputedStyle(c);
      var cbg = parse(ccs.backgroundColor) || { a: 0 };
      var crad = parseFloat(ccs.borderTopLeftRadius) || 0;
      var cgrad = (ccs.backgroundImage || '').indexOf('gradient') > -1;
      if (cr.width * cr.height >= r.width * r.height * 0.8 && (c.children.length > 0 || crad >= 6)) return false;
      var cp = ccs.position;
      if (cs.position === 'static' && (cp === 'absolute' || cp === 'fixed')) return false;
    }
    return true;
  }
  function sweep() {
    var root = document.getElementById('app') || document.body;
    var nodes = root.querySelectorAll(SEL);
    var n = 0;
    for (var i = 0; i < nodes.length; i++) {
      if (!ok(nodes[i])) continue;
      var rr = nodes[i].getBoundingClientRect();
      nodes[i].classList.add('orn-fill');
      if (rr.width < 220 || rr.height < 130) nodes[i].classList.add('orn-fill-sm');
      n++;
    }
    window.__ornCount = n;
    return n;
  }
  var t = null;
  function soon() { clearTimeout(t); t = setTimeout(sweep, 250); }
  window.__ornSweep = sweep;
  if (document.readyState !== 'loading') soon();
  else document.addEventListener('DOMContentLoaded', soon);
  window.addEventListener('hashchange', soon);
  if (window.MutationObserver) new MutationObserver(soon).observe(document.body, { childList: true, subtree: true });
  setInterval(sweep, 1500);
})();

/* طبقة الزخرفة الخلفية */
(function () {
  function add() {
    if (document.querySelector('.orn-bg')) return;
    var d = document.createElement('div');
    d.className = 'orn-bg';
    d.setAttribute('aria-hidden', 'true');
    document.body.appendChild(d);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add);
  else add();
})();
