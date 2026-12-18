/* ---------- السيرة النبوية ---------- */

const SR_ICON = {
  seerah: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V11a8 8 0 0 1 16 0v9"/><path d="M4 20h16"/><path d="M12 20v-5a2.5 2.5 0 0 1 5 0"/><path d="M12 3v2"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M8 7h7"/><path d="M8 11h7"/></svg>',
  listen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><path d="M4 14h3v6H5.5A1.5 1.5 0 0 1 4 18.5z"/><path d="M20 14h-3v6h1.5a1.5 1.5 0 0 0 1.5-1.5z"/></svg>',
  story: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.5S9.5 4 6 4H3v13h3c3.5 0 6 2.5 6 2.5s2.5-2.5 6-2.5h3V4h-3c-3.5 0-6 2.5-6 2.5z"/><path d="M12 6.5v13"/></svg>',
  lesson: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9V15h7v-1.1A6 6 0 0 0 12 3z"/></svg>',
};
if (typeof SEC_ICON !== 'undefined') SEC_ICON.seerah = SR_ICON.seerah;

/* رسم خطي لكل قصة — نفس أسلوب بنرات الرئيسية (320×230، خلفية غامقة) */
const SR_ART = {
    kahf: 'cave', fil: 'elephant', maryam: 'palm', yusuf: 'well', musa: 'sea',
    jannatan: 'garden', 'ashab-jannah': 'garden', qarun: 'treasure', sabt: 'boat',
    saba: 'dam', ukhdud: 'flames', hudhud: 'bird', talut: 'sword', baqara: 'cow',
    'dhul-qarnayn': 'gate', 'firoun-mumin': 'lantern', asiya: 'dome', 'miata-aam': 'moon',
    luqman: 'garden', 'ashab-qarya': 'gate', 'dawud-khasman': 'scales',
    'sulayman-naml': 'ant', 'umm-musa': 'palm', ijl: 'cow', maidah: 'table',
    khidr: 'boat', 'ibrahim-malik': 'scales', thamud: 'camel',
    'ard-muqaddasa': 'mountain', arabi: 'dome', qam: 'dome', ghulam: 'lantern',
    ghar: 'cave', 'miata-nafs': 'mountain', kalb: 'dog', jurayj: 'lantern',
    aqra: 'coins', 'malik-ghulam': 'flames', isra: 'moon'
};
function srArtOf(id) { return 'assets/banners/st-' + (SR_ART[id] || 'cave') + '.svg'; }

const seerahStore = { data: null };
async function seerahData() {
  if (seerahStore.data) return seerahStore.data;
  seerahStore.data = await getJSON('data/seerah/index.json');
  return seerahStore.data;
}

/* ---------- استماع لنصوص السيرة (صوت مسجّل مسبقًا) ---------- */
const ttsStore = { data: null, audio: null, btn: null };
async function ttsData() {
  if (ttsStore.data) return ttsStore.data;
  try { ttsStore.data = await getJSON('data/seerah/tts.json'); } catch (e) { ttsStore.data = { items: {} }; }
  return ttsStore.data;
}
function ttsAudio() {
  if (!ttsStore.audio) {
    const a = new Audio();
    a.preload = 'none';
    a.addEventListener('ended', () => {
      if (a.__keep) return;
      if (ttsStore.btn) { ttsStore.btn.classList.remove('is-on'); ttsStore.btn = null; }
    });
    a.addEventListener('error', () => { if (ttsStore.btn) { ttsStore.btn.classList.remove('is-on'); ttsStore.btn = null; } });
    ttsStore.audio = a;
  }
  return ttsStore.audio;
}
function ttsStop() {
  if (ttsStore.audio) { try { ttsStore.audio.pause(); } catch (e) { /* مفيش */ } }
  if (ttsStore.btn) { ttsStore.btn.classList.remove('is-on'); ttsStore.btn = null; }
}
if (typeof window !== 'undefined') window.addEventListener('hashchange', ttsStop);

const TTS_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6L19 12 8 5.2Z" fill="currentColor"/></svg>';
const TTS_PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="5" width="3.6" height="14" rx="1" fill="currentColor"/><rect x="13.4" y="5" width="3.6" height="14" rx="1" fill="currentColor"/></svg>';

function ttsListButton(ids) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'sr-tts sr-tts-wide';
  b.setAttribute('aria-label', 'استماع للنص كامل');
  b.innerHTML = TTS_PLAY + '<span class="sr-tts-lb">استماع</span>';
  const a = ttsAudio();
  let i = 0;
  const stop = () => {
    a.__keep = false;
    b.classList.remove('is-on');
    b.innerHTML = TTS_PLAY + '<span class="sr-tts-lb">استماع</span>';
    ttsStore.btn = null;
  };
  const playAt = async (k) => {
    const d = await ttsData();
    const it = d.items && d.items[ids[k]];
    if (!it) { stop(); return; }
    a.setAttribute('data-src', it.f);
    a.src = it.f;
    a.currentTime = 0;
    const p = a.play();
    if (p && p.catch) p.catch(() => stop());
  };
  a.addEventListener('ended', () => {
    if (!b.classList.contains('is-on')) return;
    i += 1;
    if (i < ids.length) playAt(i); else stop();
  });
  b.addEventListener('click', () => {
    if (ttsStore.btn === b && !a.paused) { a.pause(); stop(); return; }
    if (ttsStore.btn && ttsStore.btn !== b) {
      ttsStore.btn.classList.remove('is-on');
      ttsStore.btn.innerHTML = TTS_PLAY + '<span class="sr-tts-lb">استماع</span>';
    }
    ttsStore.btn = b;
    a.__keep = true;
    b.classList.add('is-on');
    b.innerHTML = TTS_PAUSE + '<span class="sr-tts-lb">إيقاف</span>';
    i = 0;
    playAt(0);
  });
  return b;
}

function ttsButton(id) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'sr-tts';
  b.setAttribute('aria-label', 'استماع للنص');
  b.innerHTML = TTS_PLAY;
  b.addEventListener('click', async () => {
    const d = await ttsData();
    const it = d.items && d.items[id];
    if (!it) return;
    const a = ttsAudio();
    if (ttsStore.btn === b && !a.paused) { a.pause(); b.classList.remove('is-on'); b.innerHTML = TTS_PLAY; ttsStore.btn = null; return; }
    if (ttsStore.btn && ttsStore.btn !== b) { ttsStore.btn.classList.remove('is-on'); ttsStore.btn.innerHTML = TTS_PLAY; }
    ttsStore.btn = b;
    b.classList.add('is-on');
    b.innerHTML = TTS_PAUSE;
    if (a.getAttribute('data-src') !== it.f) { a.setAttribute('data-src', it.f); a.src = it.f; }
    a.currentTime = 0;
    const p = a.play();
    if (p && p.catch) p.catch(() => { b.classList.remove('is-on'); b.innerHTML = TTS_PLAY; ttsStore.btn = null; });
  });
  return b;
}

/* فقرة نص + زرار استماع صغير جنبها */
function ttsPara(text, id, cls) {
  const row = el('div', 'sr-para');
  row.appendChild(ttsButton(id));
  row.appendChild(el('p', cls, text));
  return row;
}

/* بنر رسم خطي أعلى التاب */
function srOrnBanner(name) {
  const box = el('div', 'sr-pbanner sr-pbanner-art');
  const im = el('img', 'sr-pbanner-img');
  im.src = 'assets/banners/orn-' + name + '.svg';
  im.alt = '';
  im.loading = 'lazy';
  box.appendChild(im);
  return box;
}

/* بنر مصوّر أعلى كل تاب من تابات السيرة */
function srBanner(file) {
  const box = el('div', 'sr-pbanner');
  const im = el('img', 'sr-pbanner-img');
  im.src = 'assets/art/scenes/' + file + '.jpg';
  im.alt = '';
  im.loading = 'lazy';
  box.appendChild(im);
  return box;
}

function srSection(title, sub, back) {
  return sectionHead(title, sub, back || '#/seerah');
}

function srTile(href, art, title, sub, hue) {
  /* بنفس شكل تابات الرئيسية: الاسم في شريط فوق، وتحته رسم خطي متاخد من اسم التاب */
  const a = el('a', 'sr-tile sr-tile-art sr-hue-' + hue);
  a.href = href;
  a.appendChild(el('span', 'sr-tile-strip', title));
  const banner = el('span', 'sr-banner sr-banner-art');
  if (art) {
    const im = el('img');
    im.src = 'assets/banners/orn-' + art + '.svg';
    im.alt = '';
    im.loading = 'lazy';
    banner.appendChild(im);
  }
  a.appendChild(banner);
  if (sub) a.appendChild(el('span', 'sr-tile-sub2', sub));
  return a;
}

async function renderSeerahHub() {
  view = { type: 'seerah' };
  document.title = 'السيرة النبوية — مشكاة';
  const page = el('div', 'page');
  page.appendChild(srSection('السيرة النبوية', 'قراءة · استماع · قصص وعبر', '#/'));
  const d = await seerahData();
  if (view.type !== 'seerah') return;
  const grid = el('div', 'sr-grid');
  grid.appendChild(srTile('#/seerah/read', 'sr-read', 'السيرة المكتوبة', `${toAr(d.chapters.length)} فصلًا بالتواريخ`, 0));
  grid.appendChild(srTile('#/seerah/listen', 'sr-listen', 'استماع', '٥ سلاسل · استماع وتحميل', 1));
  grid.appendChild(srTile('#/seerah/video', 'sr-read', 'السيرة فيديو · أحمد عامر', '٢٦ حلقة بالترتيب', 4));
  grid.appendChild(srTile('#/seerah/stories', 'sr-stories', 'قصص من القرآن والسيرة', `${toAr(d.stories.length)} قصص وعبرها`, 2));
  grid.appendChild(srTile('#/seerah/lessons', 'sr-lessons', 'مواقف ودروس من الحياة اليومية', `${toAr(d.lessons.length)} دروس`, 3));
  page.appendChild(grid);
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}

async function renderSeerahRead() {
  view = { type: 'seerah' };
  document.title = 'السيرة المكتوبة — مشكاة';
  const page = el('div', 'page');
  page.appendChild(srSection('السيرة المكتوبة', 'فصول مرتبة بالتاريخ', '#/seerah'));
  /* البوستر اللي كان فوق اتشال — الصفحة تبدأ بالفصول على طول */
  const d = await seerahData();
  if (view.type !== 'seerah') return;
  const list = el('div', 'sr-list');
  d.chapters.forEach((c, i) => {
    const a = el('a', 'sr-row');
    a.href = '#/seerah/read/' + c.id;
    a.appendChild(el('span', 'sr-num', toAr(i + 1)));
    const box = el('span', 'sr-row-body');
    box.appendChild(el('span', 'sr-row-title', c.title));
    box.appendChild(el('span', 'sr-row-when', c.when));
    a.appendChild(box);
    list.appendChild(a);
  });
  page.appendChild(list);
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}

function srQuoteBlock(ev) {
  const wrap = el('div', 'sr-quote' + (ev.kind === 'ayah' ? ' is-ayah' : ''));
  wrap.appendChild(el('span', 'sr-quote-label', ev.kind === 'ayah' ? 'نص قرآني' : 'نص حديث منقول'));
  wrap.appendChild(el('p', 'sr-quote-text', ev.text));
  wrap.appendChild(el('span', 'sr-quote-ref', ev.ref));
  return wrap;
}

async function renderSeerahChapter(id) {
  view = { type: 'seerah' };
  const d = await seerahData();
  const idx = d.chapters.findIndex((c) => c.id === id);
  if (idx < 0) { location.hash = '#/seerah/read'; return; }
  const c = d.chapters[idx];
  document.title = `${c.title} — السيرة — مشكاة`;
  const page = el('div', 'page');
  page.appendChild(srSection(c.title, c.when, '#/seerah/read'));
  const body = el('div', 'sr-chap');
  body.appendChild(ttsPara(c.text, `ch-${c.id}`, 'sr-text'));
  c.evidence.forEach((ev) => body.appendChild(srQuoteBlock(ev)));
  page.appendChild(body);

  const nav = el('div', 'sr-nav');
  if (idx > 0) { const p = el('a', 'btn small', 'السابق: ' + d.chapters[idx - 1].title); p.href = '#/seerah/read/' + d.chapters[idx - 1].id; nav.appendChild(p); }
  if (idx < d.chapters.length - 1) { const n = el('a', 'btn small', 'التالي: ' + d.chapters[idx + 1].title); n.href = '#/seerah/read/' + d.chapters[idx + 1].id; nav.appendChild(n); }
  page.appendChild(nav);
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}

async function renderSeerahStories() {
  view = { type: 'seerah' };
  document.title = 'قصص من القرآن والسيرة — مشكاة';
  const page = el('div', 'page');
  page.appendChild(srSection('قصص من القرآن والسيرة', 'نص القصة ثم العبرة', '#/seerah'));
  /* البانر اللي فوق اتشال — الصفحة تبدأ بالكروت على طول */
  const d = await seerahData();
  if (view.type !== 'seerah') return;
  const list = el('div', 'sr-story-grid');
  d.stories.forEach((s, i) => {
    const a = el('a', 'sr-story-card');
    a.href = '#/seerah/stories/' + s.id;
    a.appendChild(el('span', 'sr-story-strip', s.title));
    const art = el('span', 'sr-story-art');
    const im = document.createElement('img');
    im.src = srArtOf(s.id);
    im.alt = '';
    im.loading = 'lazy';
    im.decoding = 'async';
    art.appendChild(im);
    a.appendChild(art);
    a.appendChild(el('span', 'sr-story-ref', (s.kind === 'seerah' ? 'من السيرة · ' : 'من القرآن · ') + s.refs));
    list.appendChild(a);
  });
  page.appendChild(list);
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}

/* نصوص الآيات بتيجي من ملفات المصحف نفسه — مفيش نص آية مكتوب بالإيد */
const SR_VERSES = {};
async function srSurah(n) {
  if (!SR_VERSES[n]) {
    SR_VERSES[n] = await getJSON('data/s/' + String(n).padStart(3, '0') + '.json').catch(() => null);
  }
  return SR_VERSES[n];
}
async function srVersesText(refs) {
  const parts = [];
  for (const pair of (refs || [])) {
    const sn = pair[0];
    const ay = pair[1];
    const d = await srSurah(sn);
    const t = d && d.v ? d.v[ay - 1] : '';
    if (!t) continue;
    parts.push(t + ' ﴿' + toAr(ay) + '﴾');
  }
  return parts.join(' ');
}

async function renderSeerahStory(id) {
  view = { type: 'seerah' };
  const d = await seerahData();
  const s = d.stories.find((x) => x.id === id);
  if (!s) { location.hash = '#/seerah/stories'; return; }
  document.title = `${s.title} — مشكاة`;
  const page = el('div', 'page');
  /* العنوان نفسه في شريط البنر تحت — هنا بس رجوع لسياق القصص */
  page.appendChild(srSection('قصص من القرآن والسيرة', '', '#/seerah/stories'));
  /* بنر رسم لكل قصة في صفحتها — الاسم في شريط فوق والرسم تحته */
  const hero = el('div', 'sr-phero');
  hero.appendChild(el('span', 'sr-phero-strip', s.title));
  const hart = el('span', 'sr-phero-art');
  const him = el('img');
  him.src = srArtOf(s.id);
  him.alt = '';
  hart.appendChild(him);
  hero.appendChild(hart);
  hero.appendChild(el('span', 'sr-phero-ref', (s.kind === 'seerah' ? 'من السيرة · ' : 'من القرآن · ') + s.refs));
  page.appendChild(hero);
  const wrap = el('div', 'sr-chap');
  if (s.hadith) {
    wrap.appendChild(srQuoteBlock(s.hadith));
  } else {
    const box = el('div', 'sr-quote is-ayah');
    box.appendChild(el('span', 'sr-quote-label', 'نص قرآني · ' + s.refs));
    const body = el('p', 'sr-quote-text', '…');
    box.appendChild(body);
    wrap.appendChild(box);
    srVersesText(s.verses).then((t) => { if (t) body.textContent = t; });
  }
  /* القصة كاملة ثم العبرة — النص من مصدر مذكور تحته */
  if (s.narr && s.narr.length) {
    const story = el('div', 'sr-narr');
    const storyHead = el('div', 'sr-narr-head');
    storyHead.appendChild(el('span', 'sr-quote-label', 'القصة'));
    const ids = s.narr.map((_, i) => `${s.id}-n${i + 1}`);
    if (s.lesson) ids.push(`${s.id}-lesson`);
    storyHead.appendChild(ttsListButton(ids));
    story.appendChild(storyHead);
    s.narr.forEach((par) => story.appendChild(el('p', 'sr-narr-p', par)));
    if (s.src) {
      const src = el('a', 'sr-narr-src');
      src.textContent = s.src.label;
      if (s.src.url) { src.href = s.src.url; src.target = '_blank'; src.rel = 'noopener'; }
      story.appendChild(src);
    }
    wrap.appendChild(story);
  }
  const lesson = el('div', 'sr-lesson');
  lesson.appendChild(el('span', 'sr-quote-label', 'العبرة — تعليق من إعداد الموقع'));
  lesson.appendChild(el('p', 'sr-text', s.lesson));
  wrap.appendChild(lesson);
  page.appendChild(wrap);
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}

async function renderSeerahLessons() {
  view = { type: 'seerah' };
  document.title = 'مواقف ودروس من الحياة اليومية — مشكاة';
  const page = el('div', 'page');
  page.appendChild(srSection('مواقف ودروس من الحياة اليومية', 'من السيرة إلى يومك', '#/seerah'));
  /* الصورة/البوستر اللي كان فوق اتشال — الصفحة تبدأ بالعنوان والمحتوى */
  const d = await seerahData();
  if (view.type !== 'seerah') return;
  d.lessons.forEach((l) => {
    const card = el('section', 'sr-card');
    card.appendChild(el('h2', 'sr-card-title', l.title));
    card.appendChild(el('span', 'sr-quote-label', 'الموقف — كما في النص التالي'));
    card.appendChild(el('p', 'sr-text', l.situation));
    card.appendChild(srQuoteBlock(l.ev));
    const today = el('div', 'sr-lesson');
    today.appendChild(el('span', 'sr-quote-label', 'في حياتنا اليوم — تعليق من إعداد الموقع'));
    today.appendChild(el('p', 'sr-text', l.today));
    card.appendChild(today);
    page.appendChild(card);
  });
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}

function seerahDur(sec) {
  if (!sec) return '';
  const m = Math.round(sec / 60);
  if (m < 60) return `${toAr(m)} دقيقة`;
  const h = Math.floor(m / 60);
  const r = m % 60;
  return r ? `${toAr(h)} س ${toAr(r)} د` : `${toAr(h)} ساعة`;
}


/* ---------- سلسلة السيرة النبوية — أحمد عامر (فيديو) ---------- */
async function renderSeerahVideo() {
  view = { type: 'seerah' };
  document.title = 'السيرة — أحمد عامر — مشكاة';
  const page = el('div', 'page');
  page.appendChild(srSection('السيرة النبوية · أحمد عامر', '', '#/seerah'));
  let data = null;
  try { data = await getJSON('data/seerah/amer-video.json'); } catch (e) { data = null; }
  if (view.type !== 'seerah') return;
  if (!data || !data.items || !data.items.length) {
    page.appendChild(el('p', 'sr-note', 'مفيش حلقات متاحة دلوقتي.'));
    app.replaceChildren(page);
    return;
  }
  const top = el('div', 'sr-vid-top');
  const play = el('button', 'btn small', 'شغّل السلسلة من الأول');
  play.type = 'button';
  play.addEventListener('click', () => {
    if (typeof window.openClipPlayer === 'function') {
      const it = data.items[0];
      window.openClipPlayer({ t: it.t, k: 'yt', id: it.id, u: it.u, d: 0 });
    }
  });
  top.appendChild(play);
  const pl = el('a', 'btn small sr-vid-pl', 'المسلسل كامل على يوتيوب');
  pl.href = data.playlist;
  pl.target = '_blank';
  pl.rel = 'noopener';
  top.appendChild(pl);
  page.appendChild(top);

  listenCss();
  const list = el('div', 'sr-vid-list');
  data.items.forEach((it) => {
    const b = el('div', 'sr-vid-row');
    b.setAttribute('role', 'button');
    b.setAttribute('tabindex', '0');
    b.setAttribute('aria-label', 'فيديو: ' + it.t);
    b.appendChild(el('span', 'sr-vid-n', toAr(it.n)));
    const mid = el('span', 'sr-vid-mid');
    mid.appendChild(el('span', 'sr-vid-t', it.t));
    mid.appendChild(el('span', 'sr-vid-s', 'أحمد عامر'));
    b.appendChild(mid);
    const acts = el('span', 'sr-vid-acts');
    const ln = el('button', 'sr-listen', 'استماع');
    ln.type = 'button';
    ln.setAttribute('aria-label', 'استماع صوتي: ' + it.t);
    ln.addEventListener('click', (e) => { e.stopPropagation(); openListenPlayer(it); });
    const vd = el('button', 'sr-listen sr-video-btn', 'فيديو');
    vd.type = 'button';
    vd.setAttribute('aria-label', 'فيديو: ' + it.t);
    vd.addEventListener('click', (e) => {
      e.stopPropagation();
      if (typeof window.openClipPlayer === 'function') window.openClipPlayer({ t: it.t, k: 'yt', id: it.id, u: it.u, d: 0 });
      else window.open(it.u, '_blank', 'noopener');
    });
    acts.append(ln, vd);
    b.appendChild(acts);
    b.appendChild(el('span', 'sr-vid-d', it.dur));
    const playVideo = () => {
      if (typeof window.openClipPlayer === 'function') {
        window.openClipPlayer({ t: it.t, k: 'yt', id: it.id, u: it.u, d: 0 });
      } else {
        window.open(it.u, '_blank', 'noopener');
      }
    };
    b.addEventListener('click', playVideo);
    b.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); playVideo(); } });
    list.appendChild(b);
  });
  page.appendChild(list);
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}

async function renderSeerahListen() {
  view = { type: 'seerah' };
  document.title = 'استماع السيرة — مشكاة';
  const page = el('div', 'page');
  page.appendChild(srSection('استماع السيرة', 'تسجيلات كاملة تُسمع هنا', '#/seerah'));

  let data = null;
  try { data = await getJSON('data/seerah/audio.json'); } catch (e) { data = null; }
  if (view.type !== 'seerah') return;
  if (!data || !data.series || !data.series.length) {
    page.appendChild(el('p', 'sr-note', 'مفيش تسجيلات متاحة دلوقتي.'));
    app.replaceChildren(page);
    return;
  }

  /* كل شيخ في تاب لوحده: صورة واسم وعدد حلقاته */
  const groups = [];
  const bySlug = {};
  data.series.forEach((s) => {
    const slug = s.slug || 'spk';
    if (!bySlug[slug]) {
      bySlug[slug] = { slug: slug, speaker: s.speaker, photo: s.photo || '', count: 0, series: [] };
      groups.push(bySlug[slug]);
    }
    const g = bySlug[slug];
    if (!g.photo && s.photo) g.photo = s.photo;
    g.series.push(s);
    g.count += (s.items || []).length;
  });

  /* الترتيب: عثمان الخميس وبدر المشاري الأول، وبعدهم اللي عندهم صور، واللي بلا صورة آخر الصف */
  const FIRST = ['khamis', 'badr'];
  groups.sort((a, b) => {
    const ia = FIRST.indexOf(a.slug), ib = FIRST.indexOf(b.slug);
    if (ia >= 0 || ib >= 0) return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    return (a.photo ? 0 : 1) - (b.photo ? 0 : 1);
  });
  const grid = el('div', 'sr-spk-grid');
  groups.forEach((g) => {
    const a = el('a', 'sr-spk');
    a.href = '#/seerah/listen/' + g.slug;
    if (g.photo) {
      const ph = el('span', 'sr-spk-photo');
      const im = el('img');
      im.src = g.photo;
      im.alt = '';
      im.loading = 'lazy';
      ph.appendChild(im);
      a.appendChild(ph);
    } else {
      /* مفيش صورة مؤكدة: الاسم بياخد مكان الصورة من غير مربع فاضي */
      a.classList.add('sr-spk-nophoto');
    }
    const box = el('span', 'sr-spk-body');
    box.appendChild(el('span', 'sr-spk-name', g.speaker));
    box.appendChild(el('span', 'sr-spk-n', toAr(g.count) + ' حلقة'));
    a.appendChild(box);
    grid.appendChild(a);
  });
  page.appendChild(grid);
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}

/* حلقات شيخ واحد */
async function renderSeerahSpeaker(slug) {
  view = { type: 'seerah' };
  let data = null;
  try { data = await getJSON('data/seerah/audio.json'); } catch (e) { data = null; }
  if (view.type !== 'seerah') return;
  const series = ((data && data.series) || []).filter((s) => (s.slug || 'spk') === slug);
  if (!series.length) { location.hash = '#/seerah/listen'; return; }
  const speaker = series[0].speaker;
  const photo = (series.find((s) => s.photo) || {}).photo || '';
  const total = series.reduce((n, s) => n + (s.items || []).length, 0);

  document.title = speaker + ' — استماع السيرة — مشكاة';
  const page = el('div', 'page');
  page.appendChild(srSection(speaker, toAr(total) + ' حلقة', '#/seerah/listen'));

  const head = el('div', 'sr-spk-hero');
  const ph = el('span', 'sr-spk-photo' + (photo ? '' : ' is-empty'));
  if (photo) {
    const im = el('img');
    im.src = photo;
    im.alt = '';
    ph.appendChild(im);
  }
  const hb = el('div', 'sr-spk-hero-body');
  hb.appendChild(el('h2', 'sr-spk-hero-name', speaker));
  hb.appendChild(el('span', 'sr-spk-n', toAr(total) + ' حلقة'));
  head.append(ph, hb);
  page.appendChild(head);

  const LIMIT = 40;
  const frag = document.createDocumentFragment();
  series.forEach((s) => {
    const sec = el('div', 'lib-sec');
    if (series.length > 1) sec.appendChild(el('h2', 'lib-sec-h', s.title));
    const list = el('div', 'lib-list');
    const items = s.items || [];
    const fileBase = s.title + ' - ' + String(s.speaker).split(' —')[0];
    const paint = (from, to) => {
      items.slice(from, to).forEach((it) => {
        list.appendChild(libRow({
          title: 'الحلقة ' + toAr(it.n),
          sub: seerahDur(it.sec),
          url: it.url,
          file: fileBase + ' - ' + String(it.n).padStart(3, '0') + '.mp3',
        }, { noDl: true }));
      });
    };
    paint(0, Math.min(LIMIT, items.length));
    sec.appendChild(list);
    if (items.length > LIMIT) {
      let shown = Math.min(LIMIT, items.length);
      const more = el('button', 'btn small sr-more', 'اعرض باقي الحلقات (' + toAr(items.length - shown) + ')');
      more.type = 'button';
      more.addEventListener('click', () => {
        paint(shown, items.length);
        shown = items.length;
        more.remove();
      });
      sec.appendChild(more);
    }
    frag.appendChild(sec);
  });
  page.appendChild(frag);
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}

/* ---------- وضع الاستماع: صوت الحلقة في مشغّل الموقع من غير فيديو ---------- */
let ytApiPromise = null;
function loadYTApi() {
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
  if (ytApiPromise) return ytApiPromise;
  ytApiPromise = new Promise((resolve) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = function () {
      if (typeof prev === 'function') { try { prev(); } catch (e) {} }
      resolve(window.YT);
    };
    const sc = document.createElement('script');
    sc.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(sc);
  });
  return ytApiPromise;
}

function listenCss() {
  if (document.getElementById('listen-style')) return;
  const st = document.createElement('style');
  st.id = 'listen-style';
  st.textContent = `
.listen-modal{position:fixed;inset:0;z-index:9000;background:rgba(4,8,14,.72);backdrop-filter:blur(3px);
  display:flex;align-items:flex-end;justify-content:center;padding:0}
.listen-sheet{width:100%;max-width:520px;background:var(--surface);border:1px solid var(--line);
  border-bottom:0;border-radius:18px 18px 0 0;padding:14px 14px calc(16px + env(safe-area-inset-bottom));}
.listen-head{display:flex;align-items:flex-start;gap:10px;margin-bottom:12px}
.listen-title{flex:1 1 auto;font-size:13.5px;font-weight:800;color:var(--gold);line-height:1.5}
.listen-x{width:30px;height:30px;border-radius:9px;border:1px solid var(--line);color:var(--muted);flex:none}
.listen-wave{display:flex;align-items:flex-end;justify-content:center;gap:3px;height:54px;margin:2px 0 10px}
.listen-wave i{width:3px;border-radius:99px;background:color-mix(in srgb,var(--gold) 60%,transparent);
  animation:lw 1.1s ease-in-out infinite;animation-play-state:paused}
.listen-sheet.is-playing .listen-wave i{animation-play-state:running}
.listen-wave i:nth-child(1){height:16px;animation-delay:0s}
.listen-wave i:nth-child(2){height:32px;animation-delay:.12s}
.listen-wave i:nth-child(3){height:46px;animation-delay:.24s}
.listen-wave i:nth-child(4){height:28px;animation-delay:.36s}
.listen-wave i:nth-child(5){height:40px;animation-delay:.48s}
.listen-wave i:nth-child(6){height:22px;animation-delay:.6s}
.listen-wave i:nth-child(7){height:34px;animation-delay:.72s}
@keyframes lw{0%,100%{transform:scaleY(.45)}50%{transform:scaleY(1)}}
.listen-bar{position:relative;height:8px;border-radius:99px;background:color-mix(in srgb,var(--line) 80%,transparent);
  margin:0 2px 8px;cursor:pointer}
.listen-bar .fill{position:absolute;inset-inline-start:0;top:0;bottom:0;width:0;border-radius:99px;background:var(--gold)}
.listen-times{display:flex;justify-content:space-between;font-size:11px;color:var(--muted);margin-bottom:12px}
.listen-acts{display:flex;align-items:center;justify-content:center;gap:12px}
.listen-btn{height:40px;min-width:44px;padding:0 14px;border-radius:12px;border:1px solid var(--line);
  background:var(--paper);color:var(--ink);font-size:12px;font-weight:700}
.listen-play{width:56px;height:56px;border-radius:50%;border:1px solid color-mix(in srgb,var(--gold) 60%,transparent);
  background:color-mix(in srgb,var(--gold) 14%,transparent);color:var(--gold);display:grid;place-items:center}
.listen-play svg{width:24px;height:24px}
.listen-yt{position:fixed;left:-9999px;top:0;width:240px;height:140px;opacity:0;pointer-events:none}
.listen-fallback{position:static;width:100%;height:180px;opacity:1;pointer-events:auto;margin-top:8px;border-radius:12px;overflow:hidden}
.listen-fallback iframe{width:100%;height:100%;border:0;display:block}
.listen-note{font-size:10.5px;color:var(--muted);text-align:center;margin-top:10px}
.sr-listen{flex:none;height:28px;padding:0 10px;border-radius:9px;border:1px solid color-mix(in srgb,var(--gold) 50%,transparent);
  background:transparent;color:var(--gold);font-size:10.5px;font-weight:700;cursor:pointer}
.sr-vid-row{cursor:pointer}
.sr-vid-acts{display:flex;gap:6px;flex:none;align-items:center}
`;
  document.head.appendChild(st);
}

function fmtClock(sec) {
  sec = Math.max(0, Math.floor(sec || 0));
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  const two = (n) => String(n).padStart(2, '0');
  return toAr(h ? h + ':' + two(m) + ':' + two(s) : m + ':' + two(s));
}

let listenPlayer = null, listenTimer = null;

function closeListenPlayer() {
  if (listenTimer) { clearInterval(listenTimer); listenTimer = null; }
  const m = document.getElementById('listen-modal');
  if (m) m.remove();
  if (listenPlayer) { try { listenPlayer.destroy(); } catch (e) {} listenPlayer = null; }
}

function openListenPlayer(item) {
  listenCss();
  closeListenPlayer();
  const modal = el('div', 'listen-modal');
  modal.id = 'listen-modal';
  const sheet = el('div', 'listen-sheet');

  const head = el('div', 'listen-head');
  head.appendChild(el('span', 'listen-title', item.t || 'حلقة'));
  const x = el('button', 'listen-x', null);
  x.type = 'button';
  x.innerHTML = ICON.close;
  x.setAttribute('aria-label', 'إغلاق');
  head.appendChild(x);
  sheet.appendChild(head);

  const wave = el('div', 'listen-wave');
  for (let i = 0; i < 7; i++) wave.appendChild(document.createElement('i'));
  sheet.appendChild(wave);

  const bar = el('div', 'listen-bar');
  const fill = el('span', 'fill');
  bar.appendChild(fill);
  sheet.appendChild(bar);

  const times = el('div', 'listen-times');
  const tCur = el('span', null, '٠:٠٠');
  const tTot = el('span', null, item.dur ? toAr(item.dur) : '٠:٠٠');
  times.append(tCur, tTot);
  sheet.appendChild(times);

  const acts = el('div', 'listen-acts');
  const back = el('button', 'listen-btn', '−١٥');
  back.type = 'button';
  const play = el('button', 'listen-play', null);
  play.type = 'button';
  play.innerHTML = ICON.play;
  play.setAttribute('aria-label', 'تشغيل');
  const fwd = el('button', 'listen-btn', '+١٥');
  fwd.type = 'button';
  acts.append(back, play, fwd);
  sheet.appendChild(acts);
  sheet.appendChild(el('p', 'listen-note', 'الصوت من حلقة يوتيوب نفسها — من غير صورة.'));

  const host = el('div', 'listen-yt');
  host.id = 'listen-yt-host';
  sheet.appendChild(host);

  modal.appendChild(sheet);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeListenPlayer(); });
  x.addEventListener('click', closeListenPlayer);
  document.body.appendChild(modal);

  let dur = 0, playing = false;

  const paintBar = () => {
    if (!listenPlayer || !listenPlayer.getCurrentTime) return;
    const cur = listenPlayer.getCurrentTime() || 0;
    const d = dur || listenPlayer.getDuration() || 0;
    if (d) { dur = d; tTot.textContent = fmtClock(d); }
    tCur.textContent = fmtClock(cur);
    fill.style.width = d ? Math.min(100, (cur / d) * 100) + '%' : '0%';
  };

  const setPlaying = (on) => {
    playing = on;
    sheet.classList.toggle('is-playing', on);
    play.innerHTML = on ? ICON.pause : ICON.play;
    play.setAttribute('aria-label', on ? 'إيقاف مؤقت' : 'تشغيل');
  };

  play.addEventListener('click', () => {
    if (!listenPlayer) return;
    if (playing) listenPlayer.pauseVideo(); else listenPlayer.playVideo();
  });
  back.addEventListener('click', () => { if (listenPlayer && listenPlayer.seekTo) listenPlayer.seekTo(Math.max(0, (listenPlayer.getCurrentTime() || 0) - 15), true); });
  fwd.addEventListener('click', () => { if (listenPlayer && listenPlayer.seekTo) listenPlayer.seekTo((listenPlayer.getCurrentTime() || 0) + 15, true); });
  bar.addEventListener('click', (e) => {
    if (!listenPlayer || !dur) return;
    const r = bar.getBoundingClientRect();
    const pct = Math.min(1, Math.max(0, (r.right - e.clientX) / r.width));
    listenPlayer.seekTo(pct * dur, true);
  });

  /* لو واجهة يوتيوب ماوصلتش في ٤ ثواني، بنعرض مشغّل يوتيوب الصغير عشان الصوت يشتغل برضه */
  let apiReady = false;
  const fallback = setTimeout(() => {
    if (apiReady) return;
    if (!document.getElementById('listen-yt-host')) return;
    const host2 = document.getElementById('listen-yt-host');
    host2.className = 'listen-fallback';
    host2.innerHTML = '';
    const fr = document.createElement('iframe');
    fr.src = 'https://www.youtube.com/embed/' + item.id + '?playsinline=1&rel=0';
    fr.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture');
    fr.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    host2.appendChild(fr);
    const nt = sheet.querySelector('.listen-note');
    if (nt) nt.textContent = 'مشغّل الصوت مش متاح على الجهاز ده دلوقتي — شغّلنا حلقة يوتيوب نفسها بدل منه.';
  }, 4000);

  loadYTApi().then((YT) => {
    apiReady = true;
    clearTimeout(fallback);
    if (!document.getElementById('listen-yt-host')) return;
    listenPlayer = new YT.Player('listen-yt-host', {
      videoId: item.id,
      playerVars: { playsinline: 1, controls: 0, rel: 0, modestbranding: 1 },
      events: {
        onReady: () => {
          dur = listenPlayer.getDuration() || 0;
          if (dur) tTot.textContent = fmtClock(dur);
        },
        onStateChange: (ev) => {
          if (ev.data === 1) setPlaying(true);
          else if (ev.data === 2 || ev.data === 0) setPlaying(false);
        },
      },
    });
    listenTimer = setInterval(paintBar, 500);
  }).catch(() => {
    const nt = sheet.querySelector('.listen-note');
    if (nt) nt.textContent = 'مشغّل الصوت مش راضي يفتح — جرّب تفتح الحلقة في يوتيوب.';
  });
}
window.openListenPlayer = openListenPlayer;
