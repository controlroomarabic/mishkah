/* ---------- السيرة النبوية ---------- */

const SR_ICON = {
  seerah: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V11a8 8 0 0 1 16 0v9"/><path d="M4 20h16"/><path d="M12 20v-5a2.5 2.5 0 0 1 5 0"/><path d="M12 3v2"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M8 7h7"/><path d="M8 11h7"/></svg>',
  listen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><path d="M4 14h3v6H5.5A1.5 1.5 0 0 1 4 18.5z"/><path d="M20 14h-3v6h1.5a1.5 1.5 0 0 0 1.5-1.5z"/></svg>',
  story: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.5S9.5 4 6 4H3v13h3c3.5 0 6 2.5 6 2.5s2.5-2.5 6-2.5h3V4h-3c-3.5 0-6 2.5-6 2.5z"/><path d="M12 6.5v13"/></svg>',
  lesson: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9V15h7v-1.1A6 6 0 0 0 12 3z"/></svg>',
};
if (typeof SEC_ICON !== 'undefined') SEC_ICON.seerah = SR_ICON.seerah;

const seerahStore = { data: null };
async function seerahData() {
  if (seerahStore.data) return seerahStore.data;
  seerahStore.data = await getJSON('data/seerah/index.json');
  return seerahStore.data;
}

function srSection(title, sub, back) {
  return sectionHead(title, sub, back || '#/seerah');
}

function srTile(href, iconKey, title, sub, hue) {
  const a = el('a', 'sr-tile sr-hue-' + hue);
  a.href = href;
  const banner = el('span', 'sr-banner');
  banner.innerHTML = SR_ICON[iconKey] || SR_ICON.book;
  const body = el('span', 'sr-tile-body');
  body.appendChild(el('span', 'sr-tile-title', title));
  body.appendChild(el('span', 'sr-tile-sub', sub));
  a.append(banner, body);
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
  grid.appendChild(srTile('#/seerah/read', 'book', 'السيرة المكتوبة', `${toAr(d.chapters.length)} فصلًا بالتواريخ`, 0));
  grid.appendChild(srTile('#/seerah/listen', 'listen', 'استماع', '٥ سلاسل · استماع وتحميل', 1));
  grid.appendChild(srTile('#/seerah/stories', 'story', 'قصص من القرآن والسيرة', `${toAr(d.stories.length)} قصص وعبرها`, 2));
  grid.appendChild(srTile('#/seerah/lessons', 'lesson', 'مواقف ودروس من الحياة اليومية', `${toAr(d.lessons.length)} دروس`, 3));
  page.appendChild(grid);
  page.appendChild(el('p', 'sr-note', d.notice));
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}

async function renderSeerahRead() {
  view = { type: 'seerah' };
  document.title = 'السيرة المكتوبة — مشكاة';
  const page = el('div', 'page');
  page.appendChild(srSection('السيرة المكتوبة', 'فصول مرتبة بالتاريخ', '#/seerah'));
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
  body.appendChild(el('p', 'sr-text', c.text));
  c.evidence.forEach((ev) => body.appendChild(srQuoteBlock(ev)));
  body.appendChild(el('p', 'sr-note', 'النصوص بمصدرها، والتلخيص من إعداد الموقع.'));
  page.appendChild(body);

  const dl = el('button', 'btn small', 'تحميل الفصل نصًا');
  dl.type = 'button';
  dl.addEventListener('click', () => {
    const lines = [`${c.title}\n${c.when}\n`, c.text, ''];
    c.evidence.forEach((ev) => { lines.push(`${ev.ref}:`, ev.text, ''); });
    lines.push('المصدر: تلخيص من إعداد موقع مشكاة، والنصوص المنقولة من صحيح البخاري وصحيح مسلم ونص القرآن (مشروع تنزيل).');
    downloadText(`السيرة - ${c.title}.txt`, lines.join('\n'));
  });
  page.appendChild(dl);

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
  const d = await seerahData();
  if (view.type !== 'seerah') return;
  const list = el('div', 'sr-list');
  d.stories.forEach((s, i) => {
    const a = el('a', 'sr-row');
    a.href = '#/seerah/stories/' + s.id;
    a.appendChild(el('span', 'sr-num', toAr(i + 1)));
    const box = el('span', 'sr-row-body');
    box.appendChild(el('span', 'sr-row-title', s.title));
    box.appendChild(el('span', 'sr-row-when', (s.kind === 'seerah' ? 'من السيرة · ' : 'من القرآن · ') + s.refs));
    a.appendChild(box);
    list.appendChild(a);
  });
  page.appendChild(list);
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}

async function renderSeerahStory(id) {
  view = { type: 'seerah' };
  const d = await seerahData();
  const s = d.stories.find((x) => x.id === id);
  if (!s) { location.hash = '#/seerah/stories'; return; }
  document.title = `${s.title} — مشكاة`;
  const page = el('div', 'page');
  page.appendChild(srSection(s.title, s.refs, '#/seerah/stories'));
  const wrap = el('div', 'sr-chap');
  if (s.hadith) wrap.appendChild(srQuoteBlock(s.hadith));
  else wrap.appendChild(srQuoteBlock({ kind: 'ayah', text: s.verses.map(([sn, a]) => `﴿${a}﴾`).join(' '), ref: s.refs }));
  const lesson = el('div', 'sr-lesson');
  lesson.appendChild(el('span', 'sr-quote-label', 'العبرة — تعليق من إعداد الموقع'));
  lesson.appendChild(el('p', 'sr-text', s.lesson));
  wrap.appendChild(lesson);
  page.appendChild(wrap);
  const srActs = el('div', 'sr-acts');
  const dl = el('button', 'btn small', 'تحميل القصة نصًا');
  dl.type = 'button';
  dl.addEventListener('click', () => {
    const body = s.hadith ? [s.hadith.ref, s.hadith.text] : [s.refs, s.verses.map(([, a]) => `﴿${a}﴾`).join(' '), 'النص القرآني من مشروع تنزيل (tanzil.net) كما هو.'];
    downloadText(`قصة ${s.title}.txt`, [`${s.title} (${s.refs})\n`].concat(body, ['', 'العبرة (تعليق من إعداد الموقع):', s.lesson]).join('\n'));
  });
  srActs.appendChild(dl);
  page.appendChild(srActs);
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}

async function renderSeerahLessons() {
  view = { type: 'seerah' };
  document.title = 'مواقف ودروس من الحياة اليومية — مشكاة';
  const page = el('div', 'page');
  page.appendChild(srSection('مواقف ودروس من الحياة اليومية', 'من السيرة إلى يومك', '#/seerah'));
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

async function renderSeerahListen() {
  view = { type: 'seerah' };
  document.title = 'استماع السيرة — مشكاة';
  const page = el('div', 'page');
  page.appendChild(srSection('استماع السيرة', 'تسجيلات كاملة تُسمع هنا وتُنزّل MP3', '#/seerah'));

  let data = null;
  try { data = await getJSON('data/seerah/audio.json'); } catch (e) { data = null; }
  if (view.type !== 'seerah') return;
  if (!data || !data.series || !data.series.length) {
    page.appendChild(el('p', 'sr-note', 'مفيش تسجيلات متاحة دلوقتي.'));
    app.replaceChildren(page);
    return;
  }

  const LIMIT = 40;
  const frag = document.createDocumentFragment();
  data.series.forEach((s) => {
    const sec = el('div', 'lib-sec');
    sec.appendChild(el('h2', 'lib-sec-h', s.title));
    sec.appendChild(el('p', 'sr-row-when', `${s.speaker} · ${toAr(s.count)} حلقة`));
    const list = el('div', 'lib-list');
    const items = s.items || [];
    const fileBase = s.title + ' - ' + String(s.speaker).split(' —')[0];
    const paint = (from, to) => {
      items.slice(from, to).forEach((it) => {
        list.appendChild(libRow({
          title: `${s.count > 60 ? 'الحلقة' : 'الحلقة'} ${toAr(it.n)}`,
          sub: seerahDur(it.sec),
          url: it.url,
          file: `${fileBase} - ${String(it.n).padStart(3, '0')}.mp3`,
        }));
      });
    };
    paint(0, Math.min(LIMIT, items.length));
    sec.appendChild(list);
    if (items.length > LIMIT) {
      let shown = Math.min(LIMIT, items.length);
      const more = el('button', 'btn small sr-more', `اعرض باقي الحلقات (${toAr(items.length - shown)})`);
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
