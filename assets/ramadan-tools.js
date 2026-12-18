'use strict';

/* =========================================================================
   أدوات رمضان: الختمة · أحكام الصيام · العشر الأواخر · الزكاة · بطاقة مشاركة
   ========================================================================= */
(function () {
  const AR = '٠١٢٣٤٥٦٧٨٩';
  const ar = (v) => String(v).replace(/[0-9]/g, (d) => AR[+d]);
  const TOTAL_PAGES = 604;
  const KH_KEY = 'quran.khatma.pos.v1';

  const hijriToday = () => {
    try {
      const f = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { day: 'numeric', month: 'numeric', year: 'numeric' });
      const p = {};
      f.formatToParts(new Date()).forEach((x) => { p[x.type] = x.value; });
      return { day: +p.day, month: +p.month, year: +p.year };
    } catch (e) { return { day: 1, month: 9, year: 1448 }; }
  };

  /* ---------- ١) متابعة الختمة ---------- */
  function khatmaNode() {
    const box = el('div', 'rt-box');
    const h = hijriToday();
    const dayIdx = h.month === 9 ? h.day : 1;
    const saved = store.get(KH_KEY, null) || {};
    let start = typeof saved.start === 'number' ? saved.start : 1;
    let page = typeof saved.page === 'number' ? saved.page : start - 1;

    const head = el('div', 'rt-head');
    head.appendChild(el('span', 'rt-big', ''));
    head.appendChild(el('span', 'rt-small', `اليوم ${ar(dayIdx)} من رمضان`));
    box.appendChild(head);

    const bar = el('div', 'rt-bar');
    const fill = el('span', 'rt-fill');
    bar.appendChild(fill);
    box.appendChild(bar);

    const stat = el('p', 'rt-stat', '');
    box.appendChild(stat);

    const row = el('div', 'rt-row');
    const inp = document.createElement('input');
    inp.type = 'number';
    inp.min = '1';
    inp.max = String(TOTAL_PAGES);
    inp.className = 'rt-input';
    inp.placeholder = 'رقم الصفحة';
    inp.value = page > 0 ? String(page) : '';
    inp.inputMode = 'numeric';
    row.appendChild(inp);
    const btn = el('button', 'btn small', 'حدّث');
    btn.type = 'button';
    row.appendChild(btn);
    box.appendChild(row);

    const hint = el('p', 'rt-hint', `المصحف ${ar(TOTAL_PAGES)} صفحة · هدف النهارده ${ar(21)} صفحة`);
    box.appendChild(hint);

    const paint = () => {
      const read = Math.max(0, page - (start - 1));
      const target = Math.min(TOTAL_PAGES, dayIdx * 21);
      const gap = target - read;
      fill.style.width = Math.min(100, (read / TOTAL_PAGES) * 100).toFixed(1) + '%';
      head.firstChild.textContent = page > 0 ? `الصفحة ${ar(page)} من ${ar(TOTAL_PAGES)}` : 'حدّد صفحتك';
      if (page <= 0) { stat.textContent = 'اكتب رقم الصفحة اللي وصلت لها.'; stat.className = 'rt-stat'; return; }
      if (h.month !== 9) {
        stat.textContent = `قرأت ${ar(read)} من ${ar(TOTAL_PAGES)} صفحة · الختمة تبدأ ١ رمضان`;
        stat.className = 'rt-stat';
        return;
      }
      if (gap > 0) { stat.textContent = `ناقصك ${ar(gap)} صفحة عن جدول النهارده`; stat.className = 'rt-stat is-behind'; }
      else if (gap < 0) { stat.textContent = `متقدم ${ar(-gap)} صفحة عن الجدول`; stat.className = 'rt-stat is-ahead'; }
      else { stat.textContent = 'ماشي على الجدول بالظبط'; stat.className = 'rt-stat is-ok'; }
    };
    btn.addEventListener('click', () => {
      const v = parseInt(inp.value, 10);
      if (!isFinite(v) || v < 1 || v > TOTAL_PAGES) { inp.focus(); return; }
      page = v;
      store.set(KH_KEY, { start: start, page: page });
      paint();
    });
    /* ختمة جديدة: البداية من الصفحة اللي إنت فيها */
    const reset = el('button', 'rt-reset', 'ختمة جديدة من هنا');
    reset.type = 'button';
    reset.addEventListener('click', () => {
      start = page > 0 ? page : 1;
      store.set(KH_KEY, { start: start, page: start });
      paint();
    });
    box.appendChild(reset);
    paint();
    return box;
  }

  /* ---------- ٣) أحكام الصيام سؤال وجواب ---------- */
  const FAST_QA = [
    ['أكلت أو شربت ناسيًا؟', 'يكمّل صومه ولا قضاء عليه.', 'البخاري ١٩٣٣ · مسلم ١١٥٧'],
    ['تقيّأت متعمدًا؟', 'أفطر، ويلزمه قضاء ذلك اليوم. واللي غلبه القيء من غير تعمّد لا يفطر.', 'أبو داود ٢٣٨١ · الترمذي ٧٢٠'],
    ['جاءها الحيض أو النفاس؟', 'تفطر، وتقضي الصيام بعد رمضان، ولا تقضي الصلاة.', 'البخاري ١٩٥١'],
    ['مسافر في رمضان؟', 'له رخصة الفطر، والصيام جائز لمن يقدر. قال تعالى: ﴿فَمَن كَانَ مِنكُم مَّرِيضًا أَوْ عَلَىٰ سَفَرٍ فَعِدَّةٌ مِّنْ أَيَّامٍ أُخَرَ﴾.', 'البقرة ١٨٤'],
    ['السواك والمضمضة؟', 'السواك جائز للصائم، والمضمضة جائزة من غير مبالغة في الاستنشاق.', 'البخاري ٨٨٧ · أبو داود ٢٣٦٦'],
    ['القبلة واللمس مع الزوجة؟', 'جائزة لمن يملك نفسه، ومن خاف على نفسه تركها.', 'البخاري ١٩٢٧ · مسلم ١١٠٦'],
    ['الجماع في نهار رمضان؟', 'يفطر، وفيه الكفارة: عتق رقبة أو صيام شهرين أو إطعام ستين مسكينًا.', 'البخاري ١٩٣٦ · مسلم ١١١١'],
    ['الإبر والتحاليل والعلاج؟', 'الإبرة العلاجية أو سحب الدم للتحليل مش من المفطرات عند الأكثر، أما المحاليل المغذية فتفطر. وهي مسألة اجتهادية.', 'اجتهاد معاصر'],
    ['العطر والبخور والدهان؟', 'لا تفطر لأنها ليست أكلًا ولا شربًا، والأحوط ترك البخور الذي يدخل الدخان للجوف.', 'اجتهاد معاصر'],
  ];

  function qaNode() {
    const box = el('div', 'rt-qa');
    FAST_QA.forEach(([q, a, src]) => {
      const row = el('div', 'rt-qa-row');
      row.appendChild(el('span', 'rt-qa-q', q));
      row.appendChild(el('span', 'rt-qa-a', a));
      row.appendChild(el('span', 'rt-qa-src', src));
      box.appendChild(row);
    });
    return box;
  }

  /* ---------- ٤) العشر الأواخر وليلة القدر ---------- */
  const LAST_TEN = [
    ['تحرّيها', 'قال ﷺ: «تحرّوا ليلة القدر في العشر الأواخر من رمضان».', 'البخاري ٢٠٢٠ · مسلم ١١٦٩'],
    ['قيامها', '«من قام ليلة القدر إيمانًا واحتسابًا غُفر له ما تقدم من ذنبه».', 'البخاري ٣٥ · مسلم ٧٦٠'],
    ['دعاؤها', 'قولي: «اللهم إنك عفو تحب العفو فاعف عني».', 'الترمذي ٣٥١٣'],
    ['علامتها', '«تطلع الشمس صبيحتها لا شعاع لها».', 'مسلم ٧٦٢'],
    ['الاعتكاف', 'كان ﷺ يعتكف العشر الأواخر، فاخلِ نفسك لله وقلّل المشاغل.', 'البخاري ٢٠٢٥'],
  ];

  function lastTenNode() {
    const box = el('div', 'rt-box');
    LAST_TEN.forEach(([t, x, src]) => {
      const row = el('div', 'rt-qa-row');
      row.appendChild(el('span', 'rt-qa-q', t));
      row.appendChild(el('span', 'rt-qa-a', x));
      row.appendChild(el('span', 'rt-qa-src', src));
      box.appendChild(row);
    });
    const h = hijriToday();
    const year = h.month <= 9 ? h.year : h.year + 1;
    box.appendChild(el('p', 'rt-hint', `ليالي العشر الأواخر ${ar(year)} هـ`));
    const list = el('div', 'rt-l10');
    const MON = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    const days = [];
    for (let i = 0; i < 400 && days.length < 29; i++) {
      const d = new Date(new Date().getFullYear(), 0, 1);
      d.setDate(d.getDate() + i);
      const dh = hijriTodayOf(d);
      if (dh.month === 9 && dh.year === year) days.push([dh.day, d]);
      if (days.length >= 29) break;
    }
    days.filter(([n]) => n >= 20).forEach(([n, d]) => {
      const odd = n % 2 === 1;
      const row = el('div', 'rt-l10-row' + (odd ? ' is-odd' : ''));
      row.appendChild(el('span', 'rt-l10-n', `${ar(n)} رمضان`));
      row.appendChild(el('span', 'rt-l10-d', `${ar(d.getDate())} ${MON[d.getMonth()]}`));
      if (odd) row.appendChild(el('span', 'rt-l10-tag', 'وتر'));
      list.appendChild(row);
    });
    box.appendChild(list);
    const plan = el('div', 'rt-plan');
    ['نية الاعتكاف والخلوة في المسجد', 'ورد قرآن أكبر من أيام الشهر', 'دعاء «اللهم إنك عفو» كل ليلة', 'قيام الليل مع الإمام حتى ينصرف', 'صدقة كل ليلة من العشر'].forEach((t) => {
      plan.appendChild(el('span', 'rt-plan-i', t));
    });
    box.appendChild(plan);
    return box;
  }

  function hijriTodayOf(d) {
    try {
      const f = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { day: 'numeric', month: 'numeric', year: 'numeric' });
      const p = {};
      f.formatToParts(d).forEach((x) => { p[x.type] = x.value; });
      return { day: +p.day, month: +p.month, year: +p.year };
    } catch (e) { return { day: 0, month: 0, year: 0 }; }
  }

  /* ---------- ٥) حاسبة الزكاة ---------- */
  function zakatNode() {
    const box = el('div', 'rt-box');

    /* زكاة الفطر */
    box.appendChild(el('p', 'rt-h', 'زكاة الفطر'));
    const fRow = el('div', 'rt-row');
    const nIn = document.createElement('input');
    nIn.type = 'number'; nIn.min = '1'; nIn.value = '1'; nIn.className = 'rt-input'; nIn.inputMode = 'numeric';
    nIn.setAttribute('aria-label', 'عدد الأفراد');
    fRow.appendChild(nIn);
    const pIn = document.createElement('input');
    pIn.type = 'number'; pIn.min = '0'; pIn.className = 'rt-input'; pIn.inputMode = 'decimal';
    pIn.placeholder = 'سعر الصاع بالجنيه';
    pIn.setAttribute('aria-label', 'سعر الصاع بالجنيه');
    fRow.appendChild(pIn);
    box.appendChild(fRow);
    const fOut = el('p', 'rt-out', '');
    box.appendChild(fOut);
    box.appendChild(el('p', 'rt-hint', 'المقدار: صاع من طعام عن كل فرد ≈ ٢٫٥ كجم'));

    /* زكاة المال */
    box.appendChild(el('p', 'rt-h', 'زكاة المال'));
    const mRow = el('div', 'rt-row');
    const mIn = document.createElement('input');
    mIn.type = 'number'; mIn.min = '0'; mIn.className = 'rt-input'; mIn.inputMode = 'decimal';
    mIn.placeholder = 'المال بالجنيه';
    mIn.setAttribute('aria-label', 'المال بالجنيه');
    mRow.appendChild(mIn);
    const gIn = document.createElement('input');
    gIn.type = 'number'; gIn.min = '0'; gIn.className = 'rt-input'; gIn.inputMode = 'decimal';
    gIn.placeholder = 'سعر جرام الذهب';
    gIn.setAttribute('aria-label', 'سعر جرام الذهب');
    mRow.appendChild(gIn);
    box.appendChild(mRow);
    const mOut = el('p', 'rt-out', '');
    box.appendChild(mOut);
    const nisOut = el('p', 'rt-hint', 'النصاب: ٨٥ جرام ذهب، وحال عليه الحول.');
    box.appendChild(nisOut);

    const paint = () => {
      const n = parseInt(nIn.value, 10) || 0;
      const p = parseFloat(pIn.value) || 0;
      fOut.textContent = (n && p) ? `${ar(n)} فرد · ${ar((n * p).toFixed(0))} جنيه · ${ar((n * 2.5).toFixed(1))} كجم` : '';
      const m = parseFloat(mIn.value) || 0;
      mOut.textContent = m ? `الزكاة: ${ar((m * 0.025).toFixed(2))} جنيه` : '';
      const g = parseFloat(gIn.value) || 0;
      nisOut.textContent = g ? `النصاب ≈ ${ar((g * 85).toFixed(0))} جنيه` : 'النصاب: ٨٥ جرام ذهب، وحال عليه الحول.';
    };
    [nIn, pIn, mIn, gIn].forEach((i) => i.addEventListener('input', paint));
    paint();
    return box;
  }

  /* ---------- ٦) بطاقة مشاركة: ٣٠ رمضان + ٥ عيد فطر + ٥ عرفة وأضحى ---------- */
  const CARD_GROUPS = [
    ['رمضان', [
      { q: [2, 183] }, { q: [2, 185] }, { q: [2, 186] }, { q: [2, 187] },
      { q: [2, 152] }, { q: [2, 201] }, { q: [3, 133] }, { q: [3, 135] },
      { q: [13, 28] }, { q: [39, 53] }, { q: [40, 60] }, { q: [94, 5] },
      { q: [94, 6] }, { q: [33, 41] }, { q: [7, 56] }, { q: [2, 45] },
      { q: [42, 25] }, { q: [14, 7] }, { q: [29, 69] }, { q: [2, 127] },
      { t: 'اللهم إنك عفو تحب العفو فاعف عني', s: 'الترمذي ٣٥١٣' },
      { t: 'اللهم بلّغنا رمضان', s: 'دعاء السلف' },
      { t: 'ذهب الظمأ وابتلت العروق وثبت الأجر إن شاء الله', s: 'أبو داود ٢٣٥٧' },
      { t: 'اللهم أعني على ذكرك وشكرك وحسن عبادتك', s: 'أبو داود ١٥٢٢' },
      { t: 'تسحّروا فإن في السحور بركة', s: 'البخاري ١٩٢٣' },
      { t: 'من صام رمضان إيمانًا واحتسابًا غُفر له ما تقدم من ذنبه', s: 'البخاري ٣٨ · مسلم ٧٦٠' },
      { t: 'من قام رمضان إيمانًا واحتسابًا غُفر له ما تقدم من ذنبه', s: 'البخاري ٣٧ · مسلم ٧٥٩' },
      { t: 'كان أجود الناس، وكان أجود ما يكون في رمضان', s: 'البخاري ٦ · مسلم ٢٣٠٨' },
      { t: 'إذا جاء رمضان فُتحت أبواب الجنة', s: 'البخاري ١٨٩٦ · مسلم ١٠٧٩' },
      { t: 'ثلاثة لا تُرد دعوتهم: الصائم حتى يفطر، والإمام العادل، ودعوة المظلوم', s: 'الترمذي ٢٥٢٦' },
    ]],
    ['عيد الفطر', [
      { t: 'الله أكبر الله أكبر، لا إله إلا الله، والله أكبر الله أكبر ولله الحمد', s: 'تكبير العيد' },
      { t: 'تقبّل الله منا ومنكم صالح الأعمال', s: 'دعاء' },
      { q: [2, 185] },
      { q: [16, 97] },
      { t: 'عسى أن تكونوا من المقبولين، وكل عام وأنتم إلى الله أقرب', s: 'دعاء' },
    ]],
    ['عرفة والأضحى', [
      { t: 'ما من يوم أكثر من أن يعتق الله فيه عبدًا من النار من يوم عرفة', s: 'مسلم ١٣٤٨' },
      { t: 'الحج عرفة', s: 'الترمذي ٨٨٩' },
      { q: [22, 28] },
      { q: [2, 203] },
      { t: 'لبّيك اللهم لبّيك، لبّيك لا شريك لك لبّيك', s: 'البخاري ١٥٤٩' },
    ]],
  ];

  /* تحويل القوائم لبطاقات مرقّمة بالترتيب: رمضان ثم عيد الفطر ثم عرفة */
  const CARDS = [];
  CARD_GROUPS.forEach(([grp, items]) => {
    items.forEach((it) => { CARDS.push({ grp: grp, t: it.t || '', s: it.s || '', q: it.q || null }); });
  });

  const SURAH_NAMES = () => (window.meta && meta.surahs) || [];
  const surahCache = {};
  async function ayahText(q) {
    const n = q[0], a = q[1];
    if (!surahCache[n]) {
      try { surahCache[n] = await getJSON('data/s/' + String(n).padStart(3, '0') + '.json'); }
      catch (e) { surahCache[n] = null; }
    }
    const d = surahCache[n];
    const txt = d && d.v ? d.v[a - 1] : '';
    const nm = d && d.name ? d.name : (SURAH_NAMES()[n - 1] || {}).name || '';
    return { txt: txt || '', src: `${nm} ${ar(a)}` };
  }

  function wrapText(ctx, text, maxWidth) {
    const words = text.split(' ');
    const lines = [];
    let line = '';
    words.forEach((w) => {
      const test = line ? line + ' ' + w : w;
      if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = w; }
      else line = test;
    });
    if (line) lines.push(line);
    return lines;
  }

  function drawCard(canvas, item, body, src) {
    const W = 1080, H = 1080;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#0b1220');
    g.addColorStop(1, '#1b2740');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(212,162,76,.75)';
    ctx.lineWidth = 4;
    ctx.strokeRect(40, 40, W - 80, H - 80);
    ctx.strokeStyle = 'rgba(31,111,92,.8)';
    ctx.lineWidth = 2;
    ctx.strokeRect(64, 64, W - 128, H - 128);
    ctx.textAlign = 'center';
    ctx.direction = 'rtl';
    /* اسم المجموعة فوق */
    ctx.fillStyle = 'rgba(212,162,76,.85)';
    ctx.font = '700 30px "Amiri", serif';
    ctx.fillText(item.grp, W / 2, 140);
    ctx.fillStyle = '#e6c07a';
    let size = 60;
    let lines;
    do {
      ctx.font = `700 ${size}px "Amiri", "Times New Roman", serif`;
      lines = wrapText(ctx, body, W - 220);
      if (lines.length * size * 1.7 <= H - 420) break;
      size -= 3;
    } while (size > 24);
    const startY = H / 2 - ((lines.length - 1) * size * 1.7) / 2;
    lines.forEach((ln, i) => ctx.fillText(ln, W / 2, startY + i * size * 1.7));
    ctx.fillStyle = 'rgba(230,192,122,.9)';
    ctx.font = '700 34px "Amiri", serif';
    ctx.fillText(src, W / 2, H - 190);
    ctx.fillStyle = 'rgba(255,243,207,.85)';
    ctx.font = '700 40px "Amiri", serif';
    ctx.fillText('مشكاة', W / 2, H - 110);
  }

  function shareNode() {
    const box = el('div', 'rt-box');
    const canvas = document.createElement('canvas');
    canvas.className = 'rt-canvas';
    const meta = el('div', 'rt-cardmeta');
    const idx = el('span', 'rt-cardidx', '');
    const hint = el('span', 'rt-cardhint', 'دوس على البطاقة تجيب اللي بعدها');
    meta.append(idx, hint);
    box.appendChild(canvas);
    box.appendChild(meta);

    let i = 0;
    let busy = false;
    const paint = async () => {
      const item = CARDS[i];
      let body = item.t;
      let src = item.s;
      if (item.q) {
        const r = await ayahText(item.q);
        body = r.txt || body;
        src = r.src || src;
      }
      drawCard(canvas, item, body, src);
      idx.textContent = `${ar(i + 1)} من ${ar(CARDS.length)} · ${item.grp}`;
    };
    const next = () => {
      if (busy) return;
      busy = true;
      i = (i + 1) % CARDS.length;
      paint().then(() => { busy = false; });
    };
    canvas.addEventListener('click', next);
    canvas.setAttribute('role', 'button');
    canvas.setAttribute('tabindex', '0');
    canvas.setAttribute('aria-label', 'بدّل البطاقة');
    canvas.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); next(); } });
    paint();

    const acts = el('div', 'rt-row');
    const dl = el('button', 'btn small', 'حمّل الصورة');
    dl.type = 'button';
    dl.addEventListener('click', () => {
      const a = document.createElement('a');
      a.download = 'mishkah-card.png';
      a.href = canvas.toDataURL('image/png');
      a.click();
    });
    acts.appendChild(dl);
    const sh = el('button', 'btn small', 'شارك');
    sh.type = 'button';
    sh.addEventListener('click', () => {
      canvas.toBlob(async (blob) => {
        if (!blob) return;
        const file = new File([blob], 'mishkah-card.png', { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          try { await navigator.share({ files: [file] }); } catch (e) {}
        } else {
          dl.click();
        }
      }, 'image/png');
    });
    acts.appendChild(sh);
    box.appendChild(acts);
    return box;
  }

  window.RAM_TOOLS = [
    { key: 'imsakiya', title: 'الإمساكية', sub: 'إمساك وإفطار الشهر', banner: 'assets/banners/subj-ram-imsakiya.svg', href: '#/imsakiya' },
    { key: 'khatma', title: 'متابعة الختمة', sub: 'إنت فين في المصحف', banner: 'assets/banners/subj-ram-ward.svg', build: khatmaNode },
    { key: 'qa', title: 'أحكام الصيام', sub: 'سؤال وجواب مختصر', banner: 'assets/banners/subj-ram-imsakiya.svg', build: qaNode },
    { key: 'lastten', title: 'العشر الأواخر', sub: 'ليلة القدر والاعتكاف', banner: 'assets/banners/subj-ram-day.svg', build: lastTenNode },
    { key: 'zakat', title: 'حاسبة الزكاة', sub: 'الفطر والمال', banner: 'assets/banners/subj-ram-khayr.svg', build: zakatNode },
    { key: 'share', title: 'بطاقة مشاركة', sub: 'آية أو دعاء في صورة', banner: 'assets/banners/subj-ram-khayr.svg', build: shareNode },
  ];
})();
