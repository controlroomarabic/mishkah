/* =========================================================================
   تقويم التاريخ: شريحتين تحت الهيدر (ميلادي وهجري) وكل واحدة بتفتح تقويم شهر كامل
   الهجري بيتحسب بـ Umm al-Qura من نفس مصدر سطر التاريخ في الهيدر (Intl islamic-umalqura)
   ========================================================================= */
(function () {
  const AR = '٠١٢٣٤٥٦٧٨٩';
  const ar = (v) => String(v).replace(/[0-9]/g, (d) => AR[+d]);
  const HIJRI_MONTHS = ['محرم', 'صفر', 'ربيع الأول', 'ربيع الآخر', 'جمادى الأولى', 'جمادى الآخرة',
    'رجب', 'شعبان', 'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'];
  const GREG_MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو',
    'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  const DAYS_SHORT = ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];
  const DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

  const hFmt = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { day: 'numeric', month: 'numeric', year: 'numeric' });
  function hijri(d) {
    const p = {};
    hFmt.formatToParts(d).forEach((x) => { p[x.type] = x.value; });
    return { d: +p.day, m: +p.month, y: +p.year };
  }
  const cmp = (a, b) => (a.y - b.y) || (a.m - b.m) || (a.d - b.d);
  /* يوم ميلادي من (سنة/شهر/يوم هجري) — بحث ثنائي على الأيام، فبياخد نفس تقويم أم القرى */
  function gregFromHijri(hy, hm, hd) {
    let lo = Date.UTC(1900, 0, 1), hi = Date.UTC(2200, 0, 1);
    const want = { y: hy, m: hm, d: hd };
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      const day = new Date(mid);
      if (cmp(hijri(day), want) < 0) lo = mid + 86400000; else hi = mid;
    }
    const d = new Date(lo);
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }

  function isEn() { return !!(window.LANG && window.LANG.isEn && window.LANG.isEn()); }

  function todayChips() {
    const now = new Date();
    const h = hijri(now);
    return {
      greg: `${ar(now.getDate())} ${GREG_MONTHS[now.getMonth()]} ${ar(now.getFullYear())}`,
      hijri: `${ar(h.d)} ${HIJRI_MONTHS[h.m - 1]} ${ar(h.y)}`,
      hijriFull: `${DAYS[now.getDay()]} ${ar(h.d)} ${HIJRI_MONTHS[h.m - 1]} ${ar(h.y)} هـ`,
      now, h,
    };
  }

  /* ---------- كارت «التقويم» الصغير (بنفس مقاس كروت الشبكة) ---------- */
  const CAL_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 9.5h17M8 3.5v3M16 3.5v3"/><path d="M7.5 13h3M13.5 13h3M7.5 17h3M13.5 17h3"/></svg>';

  function openDateMenu() {
    const t = todayChips();
    const back = document.createElement('div');
    back.className = 'dmenu-back';
    const box = document.createElement('div');
    box.className = 'dmenu';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'التقويم');

    const head = document.createElement('div');
    head.className = 'dmenu-head';
    head.appendChild(elSpan('dmenu-h', 'التقويم'));
    const close = document.createElement('button');
    close.type = 'button'; close.className = 'dmenu-x'; close.textContent = '×'; close.setAttribute('aria-label', 'إغلاق');
    close.addEventListener('click', () => back.remove());
    head.appendChild(close);
    box.appendChild(head);

    [['hijri', 'هجري', t.hijri], ['greg', 'ميلادي', t.greg]].forEach(([k, lb, val]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'dmenu-row';
      b.appendChild(elSpan('dm-lb', lb));
      b.appendChild(elSpan('dm-val', val));
      b.addEventListener('click', () => { back.remove(); openCalendar(k); });
      box.appendChild(b);
    });

    back.appendChild(box);
    back.addEventListener('click', (e) => { if (e.target === back) back.remove(); });
    document.body.appendChild(back);
  }
  function elSpan(cls, txt) {
    const s = document.createElement('span');
    s.className = cls;
    s.textContent = txt;
    return s;
  }

  window.dateCard = function dateCard() {
    const wrap = document.createElement('div');
    wrap.className = 'datecard-wrap';
    const card = document.createElement('button');
    card.type = 'button';
    /* نفس عيلة الكروت الكبيرة: نفس الإطار اللامع والتدرّج وشريط الاسم الذهبي */
    card.className = 'big-card big-big datecard';
    card.setAttribute('aria-label', 'التقويم — افتح الهجري والميلادي');
    const name = document.createElement('span');
    name.className = 'big-name big-name-top';
    name.textContent = 'التقويم';
    const ic = document.createElement('span');
    ic.className = 'datecard-ic';
    ic.innerHTML = CAL_SVG;
    card.append(name, ic);
    card.addEventListener('click', openDateMenu);
    wrap.appendChild(card);
    return wrap;
  };

  /* ---------- التقويم: شهر واحد في صندوق واحد، بأسهم للشهر اللي فات واللي جاي ---------- */
  let sheet = null;
  function closeCal() { if (sheet) { sheet.remove(); sheet = null; document.body.classList.remove('cal-open'); } }
  const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

  /* أيام شهر هجري: أول يوم ميلادي من أم القرى، وبعدها نمشي يوم يوم */
  function hijriMonthDays(hy, hm) {
    const first = gregFromHijri(hy, hm, 1);
    const out = [];
    for (let i = 0; i < 31; i++) {
      const d = new Date(first.getFullYear(), first.getMonth(), first.getDate() + i);
      const h = hijri(d);
      if (h.m !== hm || h.y !== hy) break;
      out.push({ n: h.d, date: d });
    }
    return out;
  }
  function gregMonthDays(gy, gm) {
    const len = new Date(gy, gm, 0).getDate();
    const out = [];
    for (let i = 1; i <= len; i++) out.push({ n: i, date: new Date(gy, gm - 1, i) });
    return out;
  }

  function openCalendar(kind) {
    closeCal();
    const isH = kind === 'hijri';
    const today = new Date();
    const th = hijri(today);
    let view = isH ? { y: th.y, m: th.m } : { y: today.getFullYear(), m: today.getMonth() + 1 };

    sheet = document.createElement('div');
    sheet.className = 'cal-sheet';
    sheet.setAttribute('role', 'dialog');
    sheet.setAttribute('aria-modal', 'true');
    sheet.setAttribute('aria-label', isH ? 'التقويم الهجري' : 'التقويم الميلادي');

    const head = document.createElement('div');
    head.className = 'cal-head';
    const prev = document.createElement('button');
    prev.type = 'button'; prev.className = 'cal-nav'; prev.textContent = '›'; prev.setAttribute('aria-label', 'الشهر السابق');
    const next = document.createElement('button');
    next.type = 'button'; next.className = 'cal-nav'; next.textContent = '‹'; next.setAttribute('aria-label', 'الشهر التالي');
    const title = document.createElement('div');
    title.className = 'cal-title';
    head.append(prev, title, next);

    const grid = document.createElement('div');
    grid.className = 'cal-grid';

    const bodyWrap = document.createElement('div');
    bodyWrap.className = 'cal-body';

    const foot = document.createElement('div');
    foot.className = 'cal-foot';
    const todayB = document.createElement('button');
    todayB.type = 'button'; todayB.className = 'cal-today'; todayB.textContent = 'اليوم';
    const closeB = document.createElement('button');
    closeB.type = 'button'; closeB.className = 'cal-close'; closeB.textContent = 'إغلاق'; closeB.setAttribute('aria-label', 'إغلاق التقويم');
    closeB.addEventListener('click', closeCal);
    foot.append(todayB, closeB);
    bodyWrap.append(grid, foot);
    sheet.append(head, bodyWrap);
    document.body.appendChild(sheet);
    document.body.classList.add('cal-open');

    function step(dir) {
      view.m += dir;
      if (view.m < 1) { view.m = 12; view.y -= 1; }
      if (view.m > 12) { view.m = 1; view.y += 1; }
      paint();
    }
    prev.addEventListener('click', () => step(-1));
    next.addEventListener('click', () => step(1));
    todayB.addEventListener('click', () => {
      const n = new Date();
      const hh = hijri(n);
      view = isH ? { y: hh.y, m: hh.m } : { y: n.getFullYear(), m: n.getMonth() + 1 };
      paint();
    });

    function paint() {
      title.textContent = isH
        ? HIJRI_MONTHS[view.m - 1] + ' ' + ar(view.y) + ' هـ'
        : GREG_MONTHS[view.m - 1] + ' ' + ar(view.y);

      const days = isH ? hijriMonthDays(view.y, view.m) : gregMonthDays(view.y, view.m);
      grid.replaceChildren();

      const wk = document.createElement('div');
      wk.className = 'cal-week';
      DAYS_SHORT.forEach((d) => {
        const sp = document.createElement('span');
        sp.className = 'cal-wd';
        sp.textContent = d;
        wk.appendChild(sp);
      });
      grid.appendChild(wk);

      const gd = document.createElement('div');
      gd.className = 'cal-days';
      const startDow = days.length ? days[0].date.getDay() : 0;
      for (let i = 0; i < startDow; i++) {
        const e = document.createElement('span');
        e.className = 'cal-day is-empty';
        gd.appendChild(e);
      }
      days.forEach((it) => {
        const b = document.createElement('span');
        b.className = 'cal-day' + (sameDay(it.date, today) ? ' is-today' : '');
        b.textContent = ar(it.n);
        if (sameDay(it.date, today)) b.setAttribute('aria-current', 'date');
        gd.appendChild(b);
      });
      grid.appendChild(gd);
    }

    paint();
    document.addEventListener('keydown', function onKey(e) {
      if (!sheet) { document.removeEventListener('keydown', onKey); return; }
      if (e.key === 'Escape') { closeCal(); document.removeEventListener('keydown', onKey); }
    });
  }

  window.openCalendar = openCalendar;
  window.openDateMenu = openDateMenu;
  window.todayChips = todayChips;
  window.hijriParts = hijri;

  /* أي تنقّل بين الصفحات يقفل التقويم وقايمة التقويم وشيت الألوان */
  window.addEventListener('hashchange', function () {
    closeCal();
    document.querySelectorAll('.dmenu-back, .skin-sheet, .skin-scrim').forEach(function (n) { n.remove(); });
  });
})();
