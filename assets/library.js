'use strict';

/* =========================================================================
   صفحات «استماع وتحميل» للأحاديث والأذكار والأدعية
   كل صف: تشغيل، تحميل على الجهاز، وحفظ داخل الموقع للاستماع بدون نت.
   ========================================================================= */

(function () {
  let libAudio = null;
  let currentBtn = null;

  function player() {
    if (!libAudio) {
      libAudio = new Audio();
      libAudio.preload = 'none';
      window.libAudioEl = libAudio;
    }
    return libAudio;
  }

  function shortText(t, n) {
    const s = String(t || '').replace(/\s+/g, ' ').trim();
    return s.length > n ? s.slice(0, n) + '…' : s;
  }

  function playBtn(url, btn, title, sub) {
    if (window.playGeneric) { window.playGeneric(title || '', sub || '', url, btn); return; }
    const a = player();
    if (currentBtn === btn && !a.paused) {
      a.pause();
      return;
    }
    if (currentBtn && currentBtn !== btn) currentBtn.innerHTML = ICON.play;
    a.pause();
    a.src = url;
    a.play().then(() => { btn.innerHTML = ICON.pause; }).catch(() => { btn.innerHTML = ICON.play; });
    currentBtn = btn;
    btn.innerHTML = ICON.pause;
    a.onpause = () => { if (currentBtn === btn) btn.innerHTML = ICON.play; };
    a.onended = () => { if (currentBtn === btn) btn.innerHTML = ICON.play; };
  }

  function row(item, opts) {
    const noPlay = !!(opts && opts.noPlay);
    const noDl = !!(opts && opts.noDl);
    const r = el('div', 'lib-row' + (noPlay ? ' lib-row-dl' : '') + (noDl ? ' lib-row-play' : ''));
    const main = el('div', 'lib-main');
    main.appendChild(el('span', 'lib-title', item.title));
    if (item.sub) main.appendChild(el('span', 'lib-sub', item.sub));
    r.appendChild(main);

    const acts = el('div', 'lib-acts');

    if (!noPlay) {
      const p = el('button', 'lib-btn', null);
      p.type = 'button';
      p.innerHTML = ICON.play;
      p.setAttribute('aria-label', 'استماع: ' + item.title);
      p.addEventListener('click', () => playBtn(item.url, p, item.title, item.sub));
      acts.appendChild(p);
    }

    /* علامة تحميل واحدة جوّاها جزئين: الكتاب (PDF) والصوت */
    if (noDl) { r.appendChild(acts); return r; }
    const split = el('span', 'lib-split');
    const audBtn = el('button', 'lib-half', null);
    audBtn.type = 'button';
    audBtn.innerHTML = ICON.download;
    audBtn.setAttribute('aria-label', 'تحميل الصوت: ' + item.title);
    audBtn.addEventListener('click', () => dlToggle(item.url, item.file, audBtn));
    if (item.pdfHref) {
      const pdfBtn = el('a', 'lib-half lib-half-pdf');
      pdfBtn.href = item.pdfHref;
      pdfBtn.innerHTML = ICON.book;
      pdfBtn.setAttribute('aria-label', 'تحميل الكتاب PDF: ' + item.title);
      split.append(pdfBtn, audBtn);
    } else {
      split.appendChild(audBtn);
    }
    acts.appendChild(split);

    r.appendChild(acts);
    return r;
  }

  function head(title, sub) {
    return sectionHead(title, sub, '#/');
  }

  /* ---------- الأحاديث ---------- */

  async function renderHadithAudio() {
    document.title = 'استماع وتحميل الأحاديث — مشكاة';
    const page = el('div', 'page');
    page.appendChild(head('استماع وتحميل الأحاديث', 'تسجيلات صوتية لكتب الحديث — استماع وتحميل'));
    app.replaceChildren(page);
    window.scrollTo({ top: 0 });

    const [audio, index] = await Promise.all([
      getJSON('data/hadith/audio.json'),
      getJSON('data/hadith/index.json'),
    ]);

    const frag = document.createDocumentFragment();
    let total = 0;
    index.forEach((h) => {
      const books = audio[h.id];
      if (!books) return;
      const sec = el('div', 'lib-sec');
      sec.appendChild(el('h2', 'lib-sec-h', h.name));
      const list = el('div', 'lib-list');
      Object.keys(books).forEach((b) => {
        const entry = books[b];
        const meta = (h.books || []).find((x) => String(x.b) === String(b)) || {};
        const name = meta.name || `كتاب ${b}`;
        list.appendChild(row({
          title: name,
          sub: `${h.name} · ${megabytes(entry.m * 1048576)}`,
          url: entry.u,
          file: `${h.name} - ${name}.mp3`,
          readHref: `#/hadith/${h.id}/${b}`,
          pdfHref: h.id === 'bukhari' ? '#/pdf' : '',
        }));
        total++;
      });
      sec.appendChild(list);
      frag.appendChild(sec);
    });
    page.appendChild(frag);
    if (!total) page.appendChild(el('p', 'dl-note', 'مفيش تسجيلات متاحة حاليًا.'));
    if (view.type !== 'hadith-audio') return;
  }

  /* ---------- الأذكار والأدعية ---------- */

  async function renderAdhkarAudio(kind, opts) {
    const isAdhkar = kind === 'adhkar';
    const o = opts || {};
    const dl = !!o.noPlay;
    const play = !!o.noDl;
    document.title = isAdhkar ? 'استماع وتحميل الأذكار — مشكاة'
      : (dl ? 'تحميل الأدعية — مشكاة' : 'استماع الأدعية — مشكاة');
    const page = el('div', 'page');
    page.appendChild(head(
      isAdhkar ? 'استماع وتحميل الأذكار' : (dl ? 'تحميل الأدعية' : 'استماع الأدعية'),
      isAdhkar ? 'أذكار الصباح والمساء بالصوت — استماع وتحميل'
        : (dl ? 'كل دعاء على جهازك — الصوت أو ملف PDF'
          : 'أدعية من حصن المسلم — صوت فقط'),
    ));
    app.replaceChildren(page);
    window.scrollTo({ top: 0 });

    const all = await getJSON('data/adhkar/all.json');
    const cats = isAdhkar
      ? all.filter((c) => c.id === 27)
      : all.filter((c) => c.id !== 27 && !/أذكار|الأذكار|^الذكر/.test(String(c.title || '')));

    const frag = document.createDocumentFragment();
    let total = 0;
    cats.forEach((cat) => {
      const items = (cat.items || []).filter((it) => it.au);
      if (!items.length) return;
      const sec = el('div', 'lib-sec');
      sec.appendChild(el('h2', 'lib-sec-h', cat.title));
      const list = el('div', 'lib-list');
      items.forEach((it, i) => {
        list.appendChild(row({
          title: shortText(it.t, 78),
          sub: `${cat.title} · ذكر ${toAr(i + 1)}`,
          url: it.au,
          file: `${cat.title} - ${i + 1}.mp3`,
          pdfHref: 'data/pdf/adhkar-duas.pdf',
        }, { noPlay: dl, noDl: play }));
        total++;
      });
      sec.appendChild(list);
      frag.appendChild(sec);
    });
    page.appendChild(frag);
    if (!total) page.appendChild(el('p', 'dl-note', 'مفيش تسجيلات متاحة حاليًا.'));
    if (view.type !== 'audio-kind') return;
  }

  /* ---------- الراوتر ---------- */

  const prev = window.routeExtra;
  window.routeExtra = function (path, p) {
    if (path === '/audio/hadith') { view = { type: 'hadith-audio' }; renderHadithAudio(); return true; }
    if (path === '/audio/adhkar') { view = { type: 'audio-kind' }; renderAdhkarAudio('adhkar'); return true; }
    if (path === '/audio/duas') { view = { type: 'audio-kind' }; renderAdhkarAudio('duas', { noDl: true }); return true; }
    if (path === '/audio/duas/download') { view = { type: 'audio-kind' }; renderAdhkarAudio('duas', { noPlay: true }); return true; }
    return prev ? prev(path, p) : false;
  };

  window.libRow = row;
  window.libPlay = playBtn;
})();


/* ---------- تكرار كلمة العلامة المائية على طول الصفحة ---------- */

function paintWatermarkWords() {
  const mark = document.querySelector('.bg-mark');
  if (!mark) return;
  mark.replaceChildren();

  const EMBLEM = '<svg class="bg-emblem" viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
    + '<circle cx="100" cy="100" r="80"/>'
    + '<path d="M70 126V97a30 30 0 0 1 60 0v29"/>'
    + '<path d="M60 126h80"/>'
    + '<path d="M100 74c7.4 5.9 11 10.4 11 15.6a11 11 0 0 1-22 0c0-5.2 3.6-9.7 11-15.6Z" fill="currentColor" stroke="none"/>'
    + '<text x="100" y="158" text-anchor="middle" font-family="Amiri, Amiri Quran, serif" font-size="22" fill="currentColor" stroke="none">مشكاة</text>'
    + '</svg>';

  /* صفحات الأيقونات: علامة واحدة كبيرة في نص الشاشة بدل التكرار */
  if (document.body.classList.contains('is-hub')) {
    const one = document.createElement('div');
    one.className = 'bg-emblem-wrap is-hub-one';
    one.setAttribute('aria-hidden', 'true');
    one.innerHTML = EMBLEM;
    mark.appendChild(one);
    return;
  }

  const step = Math.max(380, Math.round(window.innerHeight * 0.86));
  const total = Math.max(document.documentElement.scrollHeight, window.innerHeight);
  const count = Math.min(16, Math.max(3, Math.ceil(total / step)));
  for (let i = 0; i < count; i++) {
    const box = document.createElement('div');
    box.className = 'bg-emblem-wrap';
    box.setAttribute('aria-hidden', 'true');
    box.style.top = Math.round(300 + i * step) + 'px';
    box.innerHTML = EMBLEM;
    mark.appendChild(box);
  }
}


window.addEventListener('load', paintWatermarkWords);
document.addEventListener('visibilitychange', () => { if (!document.hidden) paintWatermarkWords(); });
setTimeout(paintWatermarkWords, 900);
setTimeout(paintWatermarkWords, 2500);
