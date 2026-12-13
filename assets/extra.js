'use strict';

/* =========================================================================
   Sections: home, tafsir, hadith, adhkar, duas, tasbih
   Loaded after app.js and reuses its helpers (meta, el, store, app, ...).
   ========================================================================= */

const HOME_SECTIONS = [
  { href: '#/quran',   key: 'quran',   title: 'القرآن',               sub: '١١٤ سورة بالرسم العثماني' },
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
  duas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 20c-2.5 0-4-1.8-4-4.2 0-2.8 2.2-4.3 3.4-6.3.9-1.5 1.2-3.4 1.2-4.5 0-1 .8-1.8 1.7-1.8.9 0 1.6.7 1.6 1.7 0 1.6-.7 3-.7 4.4 0 .8.4 1.2 1.1 1.2H16"/><path d="M16 20c2.5 0 4-1.8 4-4.2 0-1.6-.6-2.7-1.3-3.8"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5v11m0 0 4-4m-4 4-4-4M4.5 17.5v1a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-1"/></svg>',
  pdf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M7 3.5h7l4 4v13H7v-17Z"/><path d="M14 3.5v4h4"/><path d="M9.5 13h5M9.5 16h5"/></svg>',
  tasbih: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="13" r="7"/><circle cx="12" cy="6" r="1.6"/><circle cx="6" cy="9.5" r="1.4"/><circle cx="18" cy="9.5" r="1.4"/><circle cx="7" cy="16" r="1.4"/><circle cx="17" cy="16" r="1.4"/></svg>',
  anbiya: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 3.2l2.1 5.1 5.5.4-4.2 3.6 1.3 5.4L12 14.9l-4.7 2.8 1.3-5.4L4.4 8.7l5.5-.4L12 3.2Z"/><path d="M6 20.5h12"/></svg>',
};

/* ---------- shared bits ---------- */

function sectionHead(title, sub, back) {
  const head = el('div', 'sec-head');
  if (back) {
    const a = el('a', 'back-link', back === '#/' ? '→ الرئيسية' : '→ رجوع');
    a.href = back.startsWith('#') ? back : '#/';
    head.appendChild(a);
  }
  head.appendChild(el('h1', null, title));
  if (sub) head.appendChild(el('p', 'sec-sub', sub));
  return head;
}

/* شبكة كروت زخرفية: بانر فيه الاسم + أيقونة تحته — تُستخدم في كل مجموعات اللينكات السريعة */
function ornGrid(items) {
  const grid = el('div', 'orn-grid');
  items.forEach((it) => {
    const a = el('a', 'orn-card');
    a.href = it.href;
    const banner = el('span', 'orn-card-banner');
    banner.appendChild(el('span', 'orn-card-name', it.label));
    const icon = el('span', 'orn-card-icon');
    icon.innerHTML = SEC_ICON[it.icon] || SEC_ICON.quran;
    a.append(banner, icon);
    grid.appendChild(a);
  });
  return grid;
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

function renderHome() {
  view = { type: 'home' };
  document.title = 'مشكاة — القرآن الكريم';
  const page = el('div', 'page home');

  if (typeof prayerHomeCard === 'function') {
    try { page.appendChild(prayerHomeCard()); } catch (e) {}
  }

  /* كارت الصلاة أول كارت في الصفحة، بعرض الصفحة */
  page.appendChild(bigSubjectCard('#/prayer', 'prayer', 'الصلاة', 'مواقيت الصلاة · الأذان · سنن الصلوات · أدعية قبل الصلاة وبعدها'));

  const pos = store.get('quran.pos', null);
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

  const subjects = [
    { href: '#/quran', key: 'quran', title: 'القرآن', sub: 'قراءة · استماع · PDF' },
    { href: '#/hadith', key: 'hadith', title: 'الأحاديث', sub: 'قراءة · استماع · PDF' },
    { href: '#/duas', key: 'duas', title: 'الأدعية', sub: 'من حصن المسلم' },
    { href: '#/adhkar', key: 'adhkar', title: 'الأذكار', sub: 'صباح ومساء' },
    { href: '#/seerah', key: 'seerah', title: 'السيرة النبوية', sub: 'قراءة · استماع' },
    { href: '#/anbiya', key: 'anbiya', title: 'قصص الأنبياء', sub: '١٩ قصة · صوت وPDF' },
  ];

  const grid = el('div', 'subj-grid');
  subjects.forEach((it) => {
    const a = el('a', 'subj-card subj-' + it.key);
    a.href = it.href;
    const img = document.createElement('img');
    img.className = 'subj-img';
    img.src = 'assets/banners/subj-' + it.key + '.svg';
    img.alt = '';
    img.loading = 'lazy';
    img.decoding = 'async';
    const name = el('span', 'subj-name', it.title);
    const body = el('span', 'subj-body');
    body.append(el('span', 'subj-sub', it.sub));
    a.append(img, name, body);
    grid.appendChild(a);
  });
  page.appendChild(grid);

  /* المسبحة بعد الستة، بنفس مقاس كارت الصلاة */
  page.appendChild(bigSubjectCard('#/tasbih', 'tasbih', 'المسبحة', 'عدّاد تسبيح بالخرز'));

  page.appendChild(ornGrid([
    { href: '#/quran/read', label: 'فهرس السور', icon: 'quran' },
    { href: '#/duas/read', label: 'أدعية', icon: 'duas' },
    { href: '#/search', label: 'بحث في القرآن', icon: 'tafsir' },
    { href: '#/audio', label: 'كل الصوتيات', icon: 'download' },
    { href: '#/downloads', label: 'تحميل الصوتيات', icon: 'download' },
    { href: '#/prayer', label: 'مواقيت الصلاة', icon: 'adhkar' },
    { href: '#/imsakiya', label: 'امساكية رمضان', icon: 'tasbih' }
  ]));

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

function renderQuranHub() {
  view = { type: 'hub' };
  document.title = 'القرآن — مشكاة';
  const page = el('div', 'page');
  page.appendChild(sectionHead('القرآن', 'المصحف كاملًا — قراءة واستماع وتحميل', '#/'));
  page.appendChild(optionGrid([
    { href: '#/quran/read', key: 'quran', title: 'قراءة', sub: '١١٤ سورة بالرسم العثماني' },
    { href: '#/reciters', key: 'adhkar', title: 'استماع', sub: 'خمسة عشر قارئًا · استماع وتحميل' },
    { href: '#/downloads', key: 'download', title: 'تحميل الصوت', sub: 'سورة بسورة' },
  ]));
  page.appendChild(completeCard());
  app.replaceChildren(page);
}

async function renderAnbiya() {
  view = { type: 'anbiya' };
  document.title = 'قصص الأنبياء — مشكاة';
  const page = el('div', 'page');
  page.appendChild(sectionHead('قصص الأنبياء', 'قصة كل نبي كاملة في ملف صوت واحد', '#/'));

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
    /* لون مختلف لكل قصة: من الأخضر المزرق للذهبي، كله جوه بالِت الموقع */
    const total = data.items.length;
    const hue = Math.round(168 - (i * (168 - 38)) / Math.max(1, total - 1));
    banner.style.backgroundColor = `hsl(${hue}, 30%, ${i % 2 ? 15 : 18}%)`;
    const num = el('span', 'anb-num', String(i + 1).padStart(2, '0'));
    const glyph = el('span', 'anb-glyph');
    glyph.innerHTML = SEC_ICON.anbiya || '';
    const txt = el('span', 'anb-txt');
    txt.appendChild(el('span', 'anb-name', it.name));
    txt.appendChild(el('span', 'anb-meta', `${seerahDur(it.sec)} · ${megabytes((it.mb || 0) * 1048576)}`));
    banner.append(num, glyph, txt);
    card.appendChild(banner);
    const list = el('div', 'lib-list anb-list');
    const row = el('div', 'lib-row');
    const main = el('div', 'lib-main');
    main.appendChild(el('span', 'lib-title', 'استماع القصة كاملة'));
    main.appendChild(el('span', 'lib-sub', `${seerahDur(it.sec)} · ملف واحد`));
    row.appendChild(main);

    const acts = el('div', 'lib-acts');
    const hasIt = hasPdf(it.id);
    const pdfUrl = 'data/pdf/anbiya/' + it.id + '.pdf';
    const pdfName = `قصص الأنبياء - ${it.name}.pdf`;

    const play = el('button', 'lib-btn', null);
    play.type = 'button';
    play.innerHTML = ICON.play;
    play.setAttribute('aria-label', 'استماع: ' + it.name);
    play.addEventListener('click', () => { if (window.libPlay) window.libPlay(it.url, play, 'قصة ' + it.name, seerahDur(it.sec) + ' · ملف واحد'); });
    acts.appendChild(play);

    const pb = el('button', 'lib-btn lib-btn-pdf', null);
    pb.innerHTML = ICON.download;
    pb.type = 'button';
    pb.setAttribute('aria-label', 'تحميل القصة PDF: ' + it.name);
    pb.addEventListener('click', () => {
      if (isIOS()) {
        const a = document.createElement('a');
        a.href = pdfUrl;
        a.target = '_blank';
        a.rel = 'noopener';
        document.body.appendChild(a);
        a.click();
        a.remove();
        return;
      }
      dlToggle(pdfUrl, pdfName, pb, 'application/pdf');
    });
    if (!hasIt) { pb.disabled = true; pb.title = 'ملف PDF مش جاهز'; }
    acts.appendChild(pb);

    row.appendChild(acts);
    list.appendChild(row);
    card.appendChild(list);
    page.appendChild(card);
  });

  if (data.video) {
    const v = el('a', 'btn anbiya-video', 'شاهد السلسلة على يوتيوب');
    v.href = data.video;
    v.target = '_blank';
    v.rel = 'noopener noreferrer';
    page.appendChild(v);
  }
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
    { href: '#/audio/hadith', key: 'adhkar', title: 'استماع وتحميل', sub: 'تسجيلات الكتب · بدون نت' },
    { href: '#/pdf', key: 'pdf', title: 'PDF', sub: 'صحيح البخاري' },
  ]));
  app.replaceChildren(page);
}

function renderAdhkarHub() {
  view = { type: 'hub' };
  document.title = 'الأذكار — مشكاة';
  const page = el('div', 'page');
  page.appendChild(sectionHead('الأذكار والأدعية', 'من حصن المسلم', '#/'));
  page.appendChild(optionGrid([
    { href: '#/adhkar/morning', key: 'adhkar', title: 'قراءة', sub: '٢٤ ذكرًا للصباح والمساء' },
    { href: '#/audio/adhkar', key: 'download', title: 'استماع وتحميل', sub: 'بالصوت · بدون نت' },
    { href: '#/pdf/view/adhkar-duas', key: 'pdf', title: 'PDF', sub: 'أذكار وأدعية — معاينة وتحميل' },
  ]));
  app.replaceChildren(page);
}

function renderDuasHub() {
  view = { type: 'hub' };
  document.title = 'الأدعية — مشكاة';
  const page = el('div', 'page');
  page.appendChild(sectionHead('الأدعية', 'من حصن المسلم — قراءة واستماع وتحميل', '#/'));
  page.appendChild(optionGrid([
    { href: '#/duas/read', key: 'duas', title: 'قراءة', sub: '١٣١ بابًا من الأدعية' },
    { href: '#/audio/duas', key: 'download', title: 'استماع وتحميل', sub: 'بالصوت · بدون نت' },
    { href: '#/pdf/view/adhkar-duas', key: 'pdf', title: 'PDF', sub: 'أذكار وأدعية — معاينة وتحميل' },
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

/* ---------- reciters ---------- */

function renderReciters() {
  view = { type: 'reciters' };
  document.title = 'القرآن بالصوت — مشكاة';
  const page = el('div', 'page');
  page.appendChild(sectionHead('القرآن الكريم بالصوت', 'كل قارئ في كارت — استماع وتحميل على طول', '#/'));
  const pos = store.get('quran.pos', null);
  const startN = pos && pos.n >= 1 && pos.n <= 114 ? pos.n : 1;
  const startName = meta.surahs[startN - 1].name;

  const list = el('div', 'rc-cards');
  meta.reciters.forEach((r, i) => {
    const own = reciterSurahs(r);
    const sN = own ? (own.indexOf(startN) >= 0 ? startN : own[0]) : startN;
    const sName = meta.surahs[sN - 1].name;
    const card = el('div', 'rc-card');
    const photo = el('div', 'rc-photo rc-hue-' + (i % 5));
    photo.setAttribute('aria-hidden', 'true');
    photo.appendChild(el('span', 'rc-photo-name', r.name.replace(/^الشيخ\s+/, '')));
    const body = el('div', 'rc-card-body');
    body.appendChild(el('span', 'rc-card-name', r.name));
    body.appendChild(el('span', 'rc-card-sub', `${toAr(reciterCount(r))} سورة · يبدأ من سورة ${sName}`));
    const acts = el('div', 'rc-card-actions');
    const listen = el('button', 'btn gold rc-card-listen', 'استماع');
    listen.type = 'button';
    listen.setAttribute('aria-label', `استماع لسورة ${sName} بصوت ${r.name}`);
    listen.addEventListener('click', () => {
      playSurahByReciter(sN, r);
      listen.textContent = 'بيتشغّل…';
      setTimeout(() => { listen.textContent = 'استماع'; }, 1500);
    });
    const dl = el('button', 'btn rc-card-dl', 'تحميل');
    dl.type = 'button';
    dl.setAttribute('aria-label', `تحميل سورة ${sName} بصوت ${r.name}`);
    dl.addEventListener('click', () => downloadSurah(sN, dl, r));
    const all = el('a', 'rc-all', 'كل السور');
    all.href = `#/downloads?r=${r.id}`;
    acts.append(listen, dl, all);
    body.appendChild(acts);
    card.append(photo, body);
    list.appendChild(card);
  });
  page.appendChild(list);
  app.replaceChildren(page);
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
  { file: 'adhkar-duas.pdf', title: 'أذكار وأدعية', sub: 'من حصن المسلم' },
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
  view = { type: 'pdfview' };
  document.title = p.title + ' — مشكاة';
  const page = el('div', 'page pdf-view-page');

  const back = el('a', 'back-link', '→ رجوع للملفات');
  back.href = '#/pdf';
  page.appendChild(back);

  const head = el('div', 'pdf-view-head');
  const box = el('div', 'pdf-view-box');
  box.append(el('h1', 'pdf-view-title', p.title), el('p', 'pdf-view-sub', p.sub));
  let dl;
  if (isIOS()) {
    dl = el('a', 'btn small gold', 'تحميل');
    dl.href = 'data/pdf/' + p.file;
  } else {
    dl = document.createElement('button');
    dl.type = 'button';
    dl.className = 'btn small gold';
    dl.textContent = 'تحميل';
    dl.addEventListener('click', () => {
      dlToggle('data/pdf/' + p.file, p.file, dl, 'application/pdf');
    });
  }
  dl.setAttribute('aria-label', 'تحميل ' + p.title);
  head.append(box, dl);
  page.appendChild(head);

  const fileUrl = 'data/pdf/' + p.file;
  const open = el('a', 'btn small', 'قراءة الـPDF');
  open.href = fileUrl;
  open.target = '_blank';
  open.rel = 'noopener';

  if (!isIOS()) {
    const frame = el('iframe', 'pdf-frame');
    frame.src = fileUrl + '#view=FitH';
    frame.title = p.title;
    frame.setAttribute('loading', 'eager');
    page.appendChild(frame);
  } else {
    /* سفاري بيعرض الـPDF في عارض كامل الشاشة بتاعه */
    page.classList.add('is-ios-pdf', 'pdf-page-center');
    const readBox = el('div', 'pdf-read');
    readBox.appendChild(open);
    page.appendChild(readBox);
  }
  if (!isIOS()) {
    const fallback = el('div', 'pdf-fallback');
    fallback.append(el('p', 'dl-note', 'لو المعاينة ما ظهرتش — افتح الملف من هنا.'), open);
    page.appendChild(fallback);
  }

  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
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
  sheet.addEventListener('click', (e) => { if (e.target === sheet) sheet.remove(); });

  const head = el('div', 'sheet-head');
  head.appendChild(el('span', 'sheet-where', `سورة ${meta.surahs[n - 1].name} · الآية ${toAr(a)}`));
  head.appendChild(close);
  panel.appendChild(head);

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

function renderAdhkar() {
  view = { type: 'adhkar' };
  document.title = 'أذكار الصباح والمساء';
  const page = el('div', 'page');
  page.appendChild(sectionHead('أذكار الصباح والمساء', 'حصن المسلم · بالنص كما ورد', '#/'));
  app.replaceChildren(page);

  getHisn().then((cats) => {
    const set = cats.find((c) => c.id === 27) || cats[0];
    const state = tickState();
    const done = set.items.filter((_, i) => state[`27-${i}`]).length;

    const bar = el('div', 'prog');
    const fill = el('div', 'prog-fill');
    fill.style.width = `${Math.round((done / set.items.length) * 100)}%`;
    bar.appendChild(fill);
    const counter = el('p', 'prog-label', `${toAr(done)} من ${toAr(set.items.length)}`);
    page.append(counter, bar);

    const dlRow = el('div', 'surah-tools');
    dlRow.appendChild(textButton('تحميل الأذكار',
      () => set.items.map((it, i) => `${i + 1}. ${it.t}${it.r > 1 ? ` (${toAr(it.r)} مرات)` : ''}`).join('\n\n'),
      () => 'أذكار الصباح والمساء.txt'));
    page.appendChild(dlRow);

    const reset = el('button', 'btn small', 'إعادة الضبط');
    reset.type = 'button';
    reset.addEventListener('click', () => {
      store.set('quran.adhkar', {});
      renderAdhkar();
    });
    page.appendChild(reset);

    const list = el('div', 'adh-list');
    set.items.forEach((item, i) => {
      const key = `27-${i}`;
      const card = el('article', 'adh-item' + (state[key] ? ' is-done' : ''));
      const text = el('div', 'adh-text', item.t);
      card.appendChild(text);

      const row = el('div', 'adh-row');
      if (item.r > 1) row.appendChild(el('span', 'adh-rep', `${toAr(item.r)} مرات`));
      if (item.au) {
        const play = el('button', 'iconbtn small', null);
        play.type = 'button';
        play.innerHTML = ICON.play;
        play.setAttribute('aria-label', 'استماع');
        play.addEventListener('click', () => {
          audio.src = item.au;
          audio.play().catch(() => {});
        });
        row.appendChild(play);
        row.appendChild(offlineButton(item.au));
      }
      const tick = el('button', 'tick', state[key] ? '✓ تم' : 'تم');
      tick.type = 'button';
      tick.addEventListener('click', () => {
        const st = tickState();
        if (st[key]) delete st[key]; else st[key] = 1;
        store.set('quran.adhkar', st);
        card.classList.toggle('is-done', !!st[key]);
        tick.textContent = st[key] ? '✓ تم' : 'تم';
        const now = Object.keys(tickState()).length;
        counter.textContent = `${toAr(now)} من ${toAr(set.items.length)}`;
        fill.style.width = `${Math.round((now / set.items.length) * 100)}%`;
      });
      row.appendChild(tick);
      card.appendChild(row);
      list.appendChild(card);
    });
    page.appendChild(list);
  }).catch(() => page.appendChild(el('div', 'notice', 'تعذّر تحميل الأذكار.')));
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
    cat.items.forEach((item) => {
      const card = el('article', 'adh-item');
      card.appendChild(el('div', 'adh-text', item.t));
      const row = el('div', 'adh-row');
      if (item.r > 1) row.appendChild(el('span', 'adh-rep', `${toAr(item.r)} مرات`));
      if (item.au) {
        const play = el('button', 'iconbtn small', null);
        play.type = 'button';
        play.innerHTML = ICON.play;
        play.setAttribute('aria-label', 'استماع');
        play.addEventListener('click', () => { audio.src = item.au; audio.play().catch(() => {}); });
        row.appendChild(play);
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

  const page = el('div', 'page');
  page.appendChild(sectionHead('المسبحة', '', '#/'));

  const picker = el('div', 'tas-pick');
  const widget = beadsWidget({
    items: TASBIH_ITEMS,
    fullLink: false,
    storeKey: 'quran.tasbih',
    onChange: (i) => paintTabs(i)
  });
  /* الشرائط للذكر الأساسي بس (٦ أذكار)، والذكر الفاصل بيظهر لوحده بينهم */
  TASBIH_BASE.forEach((t, i) => {
    const b = el('button', 'tas-tab', t);
    b.type = 'button';
    b.addEventListener('click', () => widget.goToDhikr(i * 2));
    picker.appendChild(b);
  });
  function paintTabs(active) {
    const base = Math.floor(active / 2);
    picker.querySelectorAll('.tas-tab').forEach((x, j) => x.classList.toggle('is-on', j === base));
  }
  paintTabs(widget.dhikrIndex());

  page.appendChild(picker);
  page.appendChild(widget);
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

function routeExtra(path, params) {
  if (!path.startsWith('/downloads')) document.body.classList.remove('is-downloads');
  const mh = document.getElementById('masthead');
  if (mh) mh.hidden = path !== '/';
  document.body.classList.toggle('is-home', path === '/');

  if (path === '/') { renderHome(); return true; }
  if (path === '/quran') { renderQuranHub(); return true; }
  if (path === '/quran/read') { renderIndex(); return true; }
  if (path === '/hadith') { renderHadithHub(); return true; }
  if (path === '/hadith/read') { renderHadithCollections(); return true; }
  if (path === '/adhkar') { renderAdhkarHub(); return true; }
  if (path === '/adhkar/morning') { renderAdhkar(); return true; }
  if (path === '/zip') { location.replace('#/reciters'); return true; }
  if (path === '/reciters') { renderReciters(); return true; }
  const pv = path.match(/^\/pdf\/view\/([a-z0-9-]+)$/);
  if (pv) { renderPdfViewer(pv[1]); return true; }
  if (path === '/pdf') { renderPdf(); return true; }
  if (path === '/offline') { renderOffline(); return true; }
  if (path === '/anbiya') { renderAnbiya(); return true; }
  if (path === '/seerah') { renderSeerahHub(); return true; }
  if (path === '/seerah/read') { renderSeerahRead(); return true; }
  let sr = path.match(/^\/seerah\/read\/([a-z]+)$/);
  if (sr) { renderSeerahChapter(sr[1]); return true; }
  if (path === '/seerah/stories') { renderSeerahStories(); return true; }
  sr = path.match(/^\/seerah\/stories\/([a-z]+)$/);
  if (sr) { renderSeerahStory(sr[1]); return true; }
  if (path === '/seerah/lessons') { renderSeerahLessons(); return true; }
  if (path === '/seerah/listen') { renderSeerahListen(); return true; }
  if (path === '/sources') { location.replace('#/'); return true; }
  if (path === '/tafsir' || path.startsWith('/tafsir/')) { location.replace('#/quran/read'); return true; }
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

function beadsWidget(opts = {}) {
  const items = opts.items || DHIKR;
  const N = 33;
  const S = 236;
  const C = S / 2;
  const R = 94;
  const NS = 'http://www.w3.org/2000/svg';
  const PER = 360 / N;

  const wrap = el('section', 'beads');
  const banner = el('div', 'beads-banner');
  banner.appendChild(el('h2', 'beads-title', 'المسبحة'));
  wrap.appendChild(banner);

  let dIdx = 0;
  const done = new Set();      // الأذكار اللي وصلت هدفها (النقلة بتحصل مرة واحدة بس)
  let advancing = false;
  let angle = 0;
  let last = null;
  let moved = 0;

  const dhikrRow = el('div', 'beads-dhikr-row');
  const dhikrEl = el('span', 'beads-dhikr', items[0].t);
  const stepEl = el('span', 'beads-step', '١ من ' + toAr(items.length));
  dhikrRow.append(dhikrEl, stepEl);
  wrap.appendChild(dhikrRow);

  const stage = el('div', 'beads-stage');
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 ' + S + ' ' + S);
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

  const thread = document.createElementNS(NS, 'circle');
  thread.setAttribute('cx', C);
  thread.setAttribute('cy', C);
  thread.setAttribute('r', R);
  thread.setAttribute('class', 'beads-thread');
  svg.appendChild(thread);

  /* شرابة السبحة تحت خرزة الإمام */
  const tassel = document.createElementNS(NS, 'g');
  tassel.setAttribute('class', 'beads-tassel');
  const tLine = document.createElementNS(NS, 'path');
  tLine.setAttribute('d', 'M' + C + ' ' + (C - R - 13) + 'v16');
  tassel.appendChild(tLine);
  for (let k = 0; k < 4; k++) {
    const t = document.createElementNS(NS, 'path');
    const x = C - 6 + k * 4;
    t.setAttribute('d', 'M' + C + ' ' + (C - R + 3) + 'q' + (x - C) + ' 10 ' + (x - C) + ' 18');
    tassel.appendChild(t);
  }
  svg.appendChild(tassel);

  const ring = document.createElementNS(NS, 'g');
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2 - Math.PI / 2;
    const x = C + R * Math.cos(a);
    const y = C + R * Math.sin(a);
    const r = i === 0 ? 11.5 : 7.2;
    const b = document.createElementNS(NS, 'circle');
    b.setAttribute('cx', x.toFixed(2));
    b.setAttribute('cy', y.toFixed(2));
    b.setAttribute('r', String(r));
    b.setAttribute('fill', i === 0 ? 'url(#imamG)' : 'url(#beadG)');
    b.setAttribute('class', i === 0 ? 'bead bead-imam' : 'bead');
    ring.appendChild(b);
    const hi = document.createElementNS(NS, 'circle');
    hi.setAttribute('cx', (x - r * 0.3).toFixed(2));
    hi.setAttribute('cy', (y - r * 0.35).toFixed(2));
    hi.setAttribute('r', (r * 0.26).toFixed(2));
    hi.setAttribute('fill', '#fff8e2');
    hi.setAttribute('opacity', '0.55');
    hi.setAttribute('class', 'bead-shine');
    ring.appendChild(hi);
  }
  svg.appendChild(ring);

  const marker = document.createElementNS(NS, 'circle');
  marker.setAttribute('cx', C);
  marker.setAttribute('cy', C - R - 20);
  marker.setAttribute('r', 4);
  marker.setAttribute('class', 'beads-marker');
  svg.appendChild(marker);

  const center = el('div', 'beads-center');
  const countEl = el('span', 'beads-count', '٠');
  const perEl = el('span', 'beads-sub', 'تسبيحة');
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

  function paint() {
    ring.setAttribute('transform', 'rotate(' + angle.toFixed(2) + ' ' + C + ' ' + C + ')');
    countEl.textContent = toAr(current());
    wrap.dataset.count = String(current());
    save();
    if (current() >= cap() && !done.has(dIdx) && !advancing) {
      done.add(dIdx);
      advancing = true;
      setTimeout(() => {
        advancing = false;
        if (dIdx >= items.length - 1) { perEl.textContent = 'خلصت الأذكار'; return; }
        goTo(dIdx + 1);
      }, 600);
    }
  }

  function goTo(i) {
    dIdx = Math.max(0, Math.min(items.length - 1, i));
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
    paint();
  });

  function release() {
    if (last !== null && moved < 6) {
      angle = Math.min(cap() * PER, angle + PER);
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
  const S = 170, C = 85, CY = 68, R = 52, N = 33;
  const wrap = el('div', 'misbaha');
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 ' + S + ' ' + S);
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
  const thread = document.createElementNS(NS, 'circle');
  thread.setAttribute('cx', C); thread.setAttribute('cy', CY); thread.setAttribute('r', R);
  thread.setAttribute('class', 'misbaha-thread');
  svg.appendChild(thread);

  /* ٣٣ خرزة متلاصقة، فاضل فرجة تحت لخرزة الإمام */
  const ring = document.createElementNS(NS, 'g');
  ring.setAttribute('class', 'misbaha-ring');
  /* حلقة كاملة مقفولة: ٣٣ خرزة على ٣٦٠ درجة بالظبط، فاللفة بتقدّم خرزة واحدة من غير أي فرجة */
  for (let i = 0; i < N; i++) {
    const a = (i * 360 / N) * Math.PI / 180;
    const b = document.createElementNS(NS, 'circle');
    b.setAttribute('cx', (C + R * Math.cos(a)).toFixed(2));
    b.setAttribute('cy', (CY + R * Math.sin(a)).toFixed(2));
    b.setAttribute('r', '4.95');
    b.setAttribute('fill', 'url(#mbG)');
    b.setAttribute('class', 'misbaha-bead');
    ring.appendChild(b);
  }
  svg.appendChild(ring);

  /* خرزة الإمام */
  const imam = document.createElementNS(NS, 'ellipse');
  imam.setAttribute('cx', C); imam.setAttribute('cy', CY + R + 8);
  imam.setAttribute('rx', '7'); imam.setAttribute('ry', '10.5');
  imam.setAttribute('fill', 'url(#mbI)');
  imam.setAttribute('class', 'misbaha-imam');
  svg.appendChild(imam);

  /* الشرابة */
  const tas = document.createElementNS(NS, 'path');
  const ty = CY + R + 20;
  tas.setAttribute('d', 'M' + C + ' ' + ty + ' v6 M' + (C - 6) + ' ' + (ty + 6)
    + ' q6 8 0 14 M' + C + ' ' + (ty + 6) + ' q6 9 0 16 M' + (C + 6) + ' ' + (ty + 6) + ' q6 8 0 14');
  tas.setAttribute('class', 'misbaha-tassel');
  svg.appendChild(tas);

  wrap.appendChild(svg);

  const saved = store.get('quran.tasbih', null);
  let dhikrIdx = saved && typeof saved.i === 'number' ? saved.i : 0;
  let n = saved && typeof saved.c === 'number' ? saved.c : 0;
  const countEl = el('span', 'misbaha-count', toAr(n));
  wrap.appendChild(countEl);
  const itemsList = (typeof TASBIH_ITEMS !== 'undefined' && TASBIH_ITEMS.length) ? TASBIH_ITEMS : [{ t: 'سُبْحَانَ اللَّهِ', target: 33 }];
  let dhikrText = itemsList[Math.max(0, Math.min(itemsList.length - 1, dhikrIdx))].t;
  const paintDhikr = () => { if (typeof onDhikr === 'function') onDhikr(dhikrText); };
  paintDhikr();

  const PER = 360 / N;
  const paint = () => {
    countEl.textContent = toAr(n);
    countEl.classList.toggle('is-zero', n === 0);
    ring.setAttribute('transform', 'rotate(' + (n * PER).toFixed(2) + ' ' + C + ' ' + CY + ')');
  };
  paint();

  /* الدوسة في نص السبحة: الخرز بيلف خطوة والعدّ بيزيد، وبيتحفظ مع نفس عدّاد صفحة المسبحة */
  wrap.countOne = () => {
    const items = (typeof TASBIH_ITEMS !== 'undefined' && TASBIH_ITEMS.length) ? TASBIH_ITEMS : [{ target: 33 }];
    dhikrIdx = Math.max(0, Math.min(items.length - 1, dhikrIdx));
    const target = items[dhikrIdx].target || 33;
    n += 1;
    /* زي صفحة المسبحة: أول ما يوصل للهدف بينتقل للذكر اللي بعده لوحده */
    if (n >= target) { n = 0; dhikrIdx = (dhikrIdx + 1) % items.length; }
    dhikrText = items[dhikrIdx].t || '';
    paintDhikr();
    store.set('quran.tasbih', { i: dhikrIdx, c: n });
    paint();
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
  } else {
    const img = document.createElement('img');
    img.className = 'big-img';
    img.src = 'assets/banners/subj-' + key + '.svg';
    img.alt = '';
    img.loading = 'lazy';
    img.decoding = 'async';
    a.appendChild(img);
  }
  const txt = el('span', 'big-txt');
  txt.appendChild(el('span', 'big-name', title));
  txt.appendChild(el('span', 'big-sub', sub));
  a.appendChild(txt);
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
  [['/qr-app.png', 'تطبيق مشكاة', '/app/mishkah.apk', 'تحميل التطبيق (APK)'],
   ['/qr.png', 'موقع مشكاة', '/', 'افتح الموقع']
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

/* الأيقونة بتظهر في سطر العلامة على الرئيسية، وبتختفي في الصفحات التانية */
(function syncAppBtn() {
  const btn = document.getElementById('app-qr-btn');
  const mh = document.getElementById('masthead');
  if (!btn || !mh) return;
  /* بره الشريط العلوي: عنده backdrop-filter بيمنع position:fixed من الثبات على الشاشة */
  if (btn.parentElement !== document.body) document.body.appendChild(btn);
  const sync = () => btn.classList.toggle('in-bar', mh.hasAttribute('hidden'));
  new MutationObserver(sync).observe(mh, { attributes: true, attributeFilter: ['hidden'] });
  sync();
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
    star: '<path d="m12 4 2.4 5 5.6.8-4 3.9 1 5.5-5-2.6-5 2.6 1-5.5-4-3.9 5.6-.8L12 4Z"/>'
  };
  const svg = (k) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + I[k] + '</svg>';

  const items = [
    { key: 'quran',  href: '#/quran',  label: 'القرآن الكريم' },
    { key: 'prayer', href: '#/prayer', label: 'الصلاة' },
    { key: 'home',   href: '#/',       label: 'الرئيسية' },
    { key: 'adhkar', href: '#/adhkar', label: 'الأذكار' },
    { key: 'more',   href: '#',        label: 'المزيد', sheet: true }
  ];

  const more = [
    { href: '#/hadith',     label: 'الأحاديث',        icon: 'book' },
    { href: '#/duas',       label: 'الأدعية',          icon: 'dua' },
    { href: '#/seerah',     label: 'السيرة النبوية',   icon: 'star' },
    { href: '#/anbiya',     label: 'قصص الأنبياء',     icon: 'book' },
    { href: '#/audio',      label: 'كل الصوتيات',      icon: 'audio' },
    { href: '#/quran/read', label: 'فهرس السور',       icon: 'quran' },
    { href: '#/search',     label: 'بحث في القرآن',    icon: 'search' },
    { href: '#/tasbih',     label: 'المسبحة',          icon: 'adhkar' }
  ];

  const nav = document.createElement('nav');
  nav.className = 'bnav';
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
  sheet.innerHTML = '<div class="msheet-scrim"></div><div class="msheet-card">' + rows + '</div>';
  sheet.querySelector('.msheet-scrim').addEventListener('click', () => closeSheet());
  sheet.querySelectorAll('.msheet-row').forEach((r) => r.addEventListener('click', () => closeSheet()));

  function openSheet() { sheet.hidden = false; paint('more'); }
  function closeSheet() { sheet.hidden = true; paint(); }

  function groupOf(path) {
    if (path === '/') return 'home';
    if (path.startsWith('/prayer')) return 'prayer';
    if (path.startsWith('/adhkar') || path.startsWith('/duas') || path.startsWith('/tasbih')) return 'adhkar';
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

  document.body.appendChild(nav);
  document.body.appendChild(sheet);
  window.addEventListener('hashchange', () => { closeSheet(); paint(); });
  paint();
})();
