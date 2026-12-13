'use strict';

/* =========================================================================
   قسم «كل الصوتيات» — كل صوت في الموقع في صفحة واحدة بالترتيب:
   تلاوات القرآن · السيرة · الأحاديث · قصص الأنبياء · الأذان · الأذكار والأدعية
   ========================================================================= */

(function () {
  function linkRow(item) {
    const r = el('div', 'lib-row');
    const main = el('div', 'lib-main');
    main.appendChild(el('span', 'lib-title', item.title));
    if (item.sub) main.appendChild(el('span', 'lib-sub', item.sub));
    r.appendChild(main);
    const acts = el('div', 'lib-acts');
    (item.links || []).forEach((l) => {
      const a = el('a', 'lib-btn lib-btn-link', l.label);
      a.href = l.href;
      acts.appendChild(a);
    });
    r.appendChild(acts);
    return r;
  }

  function sec(title) {
    const s = el('div', 'lib-sec');
    s.appendChild(el('h2', 'lib-sec-h', title));
    const list = el('div', 'lib-list');
    s.appendChild(list);
    return { box: s, list };
  }

  async function renderAllAudio() {
    view = { type: 'all-audio' };
    document.title = 'كل الصوتيات — مشكاة';
    const page = el('div', 'page');
    page.appendChild(sectionHead('كل الصوتيات', 'القرآن · السيرة · الأحاديث · قصص الأنبياء · الأذان · الأذكار والأدعية', '#/'));
    app.replaceChildren(page);
    window.scrollTo({ top: 0 });

    /* ١) تلاوات القرآن */
    const q = sec('تلاوات القرآن');
    page.appendChild(q.box);
    try {
      const [metaData, sizes] = await Promise.all([getJSON('data/meta.json'), getJSON('data/audio-sizes.json').catch(() => ({}))]);
      const reciters = (metaData && metaData.reciters) || [];
      reciters.forEach((r) => {
        const arr = sizes && sizes[r.id];
        const mb = (arr && arr.length) ? megabytes(arr.reduce((a, b) => a + b, 0)) : '';
        q.list.appendChild(linkRow({
          title: r.name,
          sub: toAr(reciterCount(r)) + ' سورة' + (mb ? ' · ' + mb : ''),
          links: [
            { label: 'استماع', href: '#/quran' },
            { label: 'السور', href: '#/downloads?r=' + r.id },
          ],
        }));
      });
      if (!reciters.length) q.list.appendChild(el('p', 'dl-note', 'مفيش تلاوات متاحة حاليًا.'));
    } catch (e) {
      q.list.appendChild(el('p', 'dl-note', 'مفيش تلاوات متاحة حاليًا.'));
    }
    if (view.type !== 'all-audio') return;

    /* ٢) السيرة النبوية */
    const sr = sec('السيرة النبوية');
    page.appendChild(sr.box);
    try {
      const d = await getJSON('data/seerah/audio.json');
      (d.series || []).forEach((s) => {
        sr.list.appendChild(linkRow({
          title: s.title,
          sub: s.speaker + ' · ' + toAr(s.count) + ' حلقة',
          links: [{ label: 'الحلقات', href: '#/seerah/listen' }],
        }));
      });
      if (!(d.series || []).length) sr.list.appendChild(el('p', 'dl-note', 'مفيش تسجيلات متاحة حاليًا.'));
    } catch (e) { sr.list.appendChild(el('p', 'dl-note', 'مفيش تسجيلات متاحة حاليًا.')); }
    if (view.type !== 'all-audio') return;

    /* ٣) الأحاديث */
    const hd = sec('الأحاديث');
    page.appendChild(hd.box);
    try {
      const [audio, index] = await Promise.all([getJSON('data/hadith/audio.json'), getJSON('data/hadith/index.json')]);
      index.forEach((h) => {
        const books = audio[h.id];
        if (!books) return;
        Object.keys(books).forEach((b) => {
          const entry = books[b];
          const meta = (h.books || []).find((x) => String(x.b) === String(b)) || {};
          const name = meta.name || ('كتاب ' + b);
          hd.list.appendChild(libRow({
            title: name,
            sub: h.name + ' · ' + megabytes(entry.m * 1048576),
            url: entry.u,
            file: h.name + ' - ' + name + '.mp3',
          }));
        });
      });
    } catch (e) { hd.list.appendChild(el('p', 'dl-note', 'مفيش تسجيلات متاحة حاليًا.')); }
    if (view.type !== 'all-audio') return;

    /* ٤) قصص الأنبياء */
    const an = sec('قصص الأنبياء');
    page.appendChild(an.box);
    try {
      const d = await getJSON('data/anbiya/index.json');
      const list = (d.stories || d || []);
      list.forEach((s) => {
        an.list.appendChild(libRow({
          title: s.name,
          sub: (s.mb ? megabytes(s.mb * 1048576) : ''),
          url: s.url,
          file: 'قصص الأنبياء - ' + s.name + '.mp3',
        }));
      });
      if (!list.length) an.list.appendChild(el('p', 'dl-note', 'مفيش تسجيلات متاحة حاليًا.'));
    } catch (e) { an.list.appendChild(el('p', 'dl-note', 'مفيش تسجيلات متاحة حاليًا.')); }
    if (view.type !== 'all-audio') return;

    /* ٥) الأذان */
    const az = sec('الأذان');
    page.appendChild(az.box);
    try {
      const d = await getJSON('data/prayer/adhans.json');
      (d.items || []).forEach((a) => {
        az.list.appendChild(libRow({
          title: a.name,
          sub: seerahDur(a.sec),
          url: a.url,
          file: 'أذان - ' + a.name + '.mp3',
        }));
      });
    } catch (e) { az.list.appendChild(el('p', 'dl-note', 'مفيش تسجيلات متاحة حاليًا.')); }
    if (view.type !== 'all-audio') return;

    /* ٦) الأذكار والأدعية */
    const ad = sec('الأذكار والأدعية');
    page.appendChild(ad.box);
    ad.list.appendChild(linkRow({
      title: 'الأذكار',
      sub: 'أذكار الصباح والمساء بالصوت',
      links: [{ label: 'افتح', href: '#/audio/adhkar' }],
    }));
    ad.list.appendChild(linkRow({
      title: 'الأدعية',
      sub: 'أدعية من حصن المسلم بالصوت',
      links: [{ label: 'افتح', href: '#/audio/duas' }],
    }));
  }

  const prev = window.routeExtra;
  window.routeExtra = function (path, p) {
    if (path === '/audio') { renderAllAudio(); return true; }
    return prev ? prev(path, p) : false;
  };
})();
