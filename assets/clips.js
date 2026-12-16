/* ---------- مقتطفات إيمانية: كروت الشيوخ، ولكل واحد فرعين «فيديو» و«شورتس» ---------- */

let clipsCache = null;

/* ترتيب الكروت في صفحة المقتطفات */
const CLIP_SHEIKHS = ['shaarawy', 'abdelraouf', 'harami'];

async function getClips() {
  if (!clipsCache) {
    try { clipsCache = await getJSON('data/clips.json'); } catch (e) { clipsCache = null; }
  }
  return clipsCache;
}

function clipDur(sec) {
  if (!sec) return '';
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return toAr(m) + ':' + toAr(s < 10 ? '0' + s : s);
}

/* مشغّل المقطع: إطار جوه الصفحة، وتحته لينك يفتح في تيك توك أو يوتيوب */
function openClipPlayer(c) {
  closeClipPlayer();
  const modal = el('div', 'clip-modal');
  modal.id = 'clip-modal';
  const sheet = el('div', 'clip-sheet');
  const head = el('div', 'clip-head');
  head.appendChild(el('span', 'clip-head-title', c.t || 'مقطع'));
  const x = el('button', 'clip-close', null);
  x.type = 'button';
  x.innerHTML = ICON.close;
  x.setAttribute('aria-label', 'إغلاق');
  head.appendChild(x);
  sheet.appendChild(head);

  const frame = el('div', 'clip-frame' + (c.k === 'yt' ? ' is-wide' : ''));
  const f = document.createElement('iframe');
  /* يوتيوب من غير autoplay: التشغيل التلقائي بيخلّي يوتيوب يطلب تسجيل دخول
     («Sign in to confirm you're not a bot») جوه المتصفح المدمج */
  const src = c.k === 'yt'
    ? 'https://www.youtube.com/embed/' + c.id + '?playsinline=1&rel=0'
    : 'https://www.tiktok.com/player/v1/' + c.id + '?autoplay=1&loop=0&music_info=0&description=0&rel=0';
  f.src = src;
  f.setAttribute('allow', 'autoplay; encrypted-media; fullscreen; picture-in-picture');
  f.setAttribute('allowfullscreen', '');
  f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
  frame.appendChild(f);
  sheet.appendChild(frame);

  const acts = el('div', 'clip-acts');
  const out = el('a', 'btn gold clip-open', null);
  out.href = c.u;
  out.target = '_blank';
  out.rel = 'noopener';
  out.textContent = c.k === 'yt' ? 'افتح في يوتيوب' : 'افتح في تيك توك';
  acts.appendChild(out);
  if (c.d) acts.appendChild(el('span', 'clip-meta', clipDur(c.d)));
  sheet.appendChild(acts);

  modal.appendChild(sheet);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeClipPlayer(); });
  x.addEventListener('click', closeClipPlayer);
  document.body.appendChild(modal);
}

function closeClipPlayer() {
  const m = document.getElementById('clip-modal');
  if (m) m.remove();
}

/* سطر مقطع: العنوان والمدة وزر التشغيل */
function clipRow(c) {
  const r = el('div', 'lib-row clip-row');
  const main = el('div', 'lib-main');
  main.appendChild(el('span', 'lib-title', c.t || 'مقطع'));
  r.appendChild(main);
  const acts = el('div', 'lib-acts');
  /* المدة جنب زرار التشغيل (مش تحت الاسم — الموقع كله من غير سطور تفاصيل تحت الأسماء) */
  if (c.d) acts.appendChild(el('span', 'clip-dur', clipDur(c.d)));
  const p = el('button', 'lib-btn', null);
  p.type = 'button';
  p.innerHTML = ICON.play;
  const kindName = c.k === 'audio' ? 'صوت' : (c.k === 'yt' ? 'يوتيوب' : 'تيك توك');
  p.setAttribute('aria-label', 'تشغيل: ' + (c.t || 'مقطع') + (c.d ? ' — ' + clipDur(c.d) : '') + ' — ' + kindName);
  acts.appendChild(p);
  r.appendChild(acts);
  /* دروس صوتية (زي قصص الأنبياء للشعراوي): بتشتغل بمشغّل الموقع نفسه */
  if (c.k === 'audio') {
    const play = () => {
      if (typeof window.libPlay === 'function') window.libPlay(c.u, p, c.t || '', clipDur(c.d));
      else window.open(c.u, '_blank');
    };
    p.addEventListener('click', play);
    r.addEventListener('click', (e) => { if (!e.target.closest('.lib-btn')) play(); });
    return r;
  }
  p.addEventListener('click', () => openClipPlayer(c));
  r.addEventListener('click', (e) => { if (!e.target.closest('.lib-btn')) openClipPlayer(c); });
  return r;
}

/* كارت شيخ: نفس شكل كروت خطب ودروس بالحرف */
function clipsSheikhCard(id, sh) {
  const card = el('button', 'sh-card sr-hue-' + (CLIP_SHEIKHS.indexOf(id) % 4));
  card.type = 'button';
  const band = el('div', 'sh-banner');
  band.appendChild(el('span', 'sh-wm', 'مشكاة'));
  const img = document.createElement('img');
  img.className = 'sh-photo';
  img.src = sh.photo || ('assets/portraits/' + id + '.jpg');
  img.alt = '';
  img.loading = 'lazy';
  img.decoding = 'async';
  band.appendChild(img);
  band.appendChild(el('span', 'sh-name', sh.name || ''));
  card.appendChild(band);
  const body = el('div', 'sh-card-body');
  const acts = el('div', 'sh-card-actions');
  const go = el('span', 'btn gold sh-card-go', null);
  go.innerHTML = ICON.list + '<span>الفيديوهات والمقاطع</span>';
  acts.appendChild(go);
  body.appendChild(acts);
  card.appendChild(body);
  card.addEventListener('click', () => { location.hash = '#/clips/' + id; });
  return card;
}

/* أول مستوى: كروت الشيوخ */
async function renderClips() {
  view = { type: 'clips' };
  document.title = 'مقتطفات إيمانية — مشكاة';
  const page = el('div', 'page');
  page.appendChild(sectionHead('مقتطفات إيمانية', '', '#/'));
  const data = await getClips();
  if (view.type !== 'clips') return;
  const grid = el('div', 'sh-grid');
  CLIP_SHEIKHS.forEach((id) => {
    if (data && data[id]) grid.appendChild(clipsSheikhCard(id, data[id]));
  });
  page.appendChild(grid);
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}

/* تاني مستوى: فرعين «فيديو» و«شورتس» كمربعين جانب بعض */
async function renderClipSheikh(id) {
  view = { type: 'clipSheikh', id };
  const data = await getClips();
  if (view.type !== 'clipSheikh' || view.id !== id) return;
  const sh = (data && data[id]) || { name: '', videos: [], shorts: [] };
  document.title = (sh.name || 'مقتطفات') + ' — مشكاة';
  const page = el('div', 'page');
  page.appendChild(sectionHead(sh.name || '', '', '#/clips'));
  const folders = sh.folders || [];
  const g = ornGrid(folders.map((f) => ({
    href: '#/clips/' + id + '/' + f.key,
    label: f.label + (f.items && f.items.length ? ' · ' + toAr(f.items.length) : ''),
    img: f.img || 'assets/banners/orn-clip-video.svg'
  })));
  g.classList.add('orn-grid-2');
  /* سهم على كل مربع: الدوسة على أي واحد (أو على السهم) بتفتح محتواه */
  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg>';
  g.querySelectorAll('.orn-card').forEach((a) => {
    const go = el('span', 'orn-go', null);
    go.innerHTML = ARROW;
    a.appendChild(go);
    a.addEventListener('click', (e) => {
      if (e.target.closest('.orn-go')) { location.hash = a.getAttribute('href'); }
    });
  });
  page.appendChild(g);
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}

/* تالت مستوى: قائمة المقاطع */
async function renderClipList(id, kind) {
  view = { type: 'clipList', id, kind };
  const data = await getClips();
  if (view.type !== 'clipList' || view.id !== id || view.kind !== kind) return;
  const sh = (data && data[id]) || { name: '', folders: [] };
  const folder = (sh.folders || []).filter((f) => f.key === kind)[0] || { label: '', items: [] };
  document.title = (folder.label || 'مقتطفات') + ' — ' + (sh.name || '') + ' — مشكاة';
  const page = el('div', 'page');
  page.appendChild(sectionHead(folder.label || '', '', '#/clips/' + id));
  const items = folder.items || [];
  if (!items.length) {
    page.appendChild(el('p', 'sr-note', 'مفيش مقاطع في القسم ده لسه.'));
    app.replaceChildren(page);
    window.scrollTo({ top: 0 });
    return;
  }
  const list = el('div', 'clip-list');
  items.forEach((c) => list.appendChild(clipRow(c)));
  page.appendChild(list);
  app.replaceChildren(page);
  window.scrollTo({ top: 0 });
}

window.renderClips = renderClips;
window.renderClipSheikh = renderClipSheikh;
window.renderClipList = renderClipList;
window.openClipPlayer = openClipPlayer;
