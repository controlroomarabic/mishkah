'use strict';

/* =========================================================================
   أجندتي — الأجندة اليومية جوه مشكاة
   يوم · أسبوع · شهر · مهام (شغل وشخصي بأولوية) — كله بيتحفظ على الجهاز
   ========================================================================= */

(function () {
  const KEY = 'mishkah.planner.v2';
  const OLD = 'mishkah.planner.v1';
  const PDF = 'assets/agenda-print.pdf';

  const DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  const MON = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  const PRAYERS = [['fajr', 'الفجر'], ['dhuhr', 'الظهر'], ['asr', 'العصر'], ['maghrib', 'المغرب'], ['isha', 'العشاء']];
  const ROUTINE_M = ['أذكار الصباح', 'ماء على الريق', 'ترتيب السرير', 'ورد الصباح', 'رياضة خفيفة', 'شمس وهوا'];
  const ROUTINE_E = ['أذكار المساء', 'ترتيب البيت', 'تحضير بكرة', 'مراجعة المصروف', 'قراءة قبل النوم', 'خطة بكرة'];
  const SPORTS = ['مشي', 'جري', 'جيم', 'سباحة', 'دراجة', 'تمارين بيت', 'كورة'];
  const PRIS = [['high', 'عالية'], ['mid', 'متوسطة'], ['low', 'عادية']];
  const CATS = [['work', 'شغل'], ['personal', 'شخصي']];
  const QUICK = ['فاتورة', 'مكالمة', 'اجتماع', 'تجديد', 'زيارة'];

  const AR = (n) => String(n).replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d]);
  const keyOf = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const todayKey = () => keyOf(new Date());

  function blankDay() {
    return {
      prayers: { fajr: false, dhuhr: false, asr: false, maghrib: false, isha: false },
      routine: { m: ROUTINE_M.map(() => false), e: ROUTINE_E.map(() => false) },
      study: [], sport: { type: 'مشي', mins: '', done: false }, water: 0,
      sleep: { bed: '', wake: '' }, slots: {}, notes: '',
    };
  }

  function data() {
    const d = store.get(KEY, null);
    if (d && typeof d === 'object') return { days: d.days || {}, todos: d.todos || [] };
    return migrate();
  }

  function migrate() {
    const old = store.get(OLD, null);
    const out = { days: {}, todos: [] };
    if (old && typeof old === 'object') {
      Object.keys(old.days || {}).forEach((k) => {
        const v = old.days[k] || {};
        const day = blankDay();
        if (v.prayers) PRAYERS.forEach(([p]) => { day.prayers[p] = !!v.prayers[p]; });
        ['m', 'e'].forEach((b) => {
          const src = (v.routine && v.routine[b] && v.routine[b].done) || [];
          const list = b === 'm' ? ROUTINE_M : ROUTINE_E;
          list.forEach((_, i) => { day.routine[b][i] = !!src[i]; });
        });
        day.study = (v.study || []).map((x) => ({ t: x.t || '', mins: '', done: !!x.done }));
        if (v.sport) day.sport = { type: v.sport.t || 'مشي', mins: v.sport.mins || '', done: !!v.sport.done };
        day.water = v.water || 0;
        if (v.sleep) day.sleep = { bed: v.sleep.bed || '', wake: v.sleep.wake || '' };
        day.slots = v.slots || {};
        out.days[k] = day;
      });
      out.todos = (old.todos || []).map((t) => ({
        id: t.id || 'x' + Math.random().toString(36).slice(2), t: t.t || '', due: t.due || todayKey(),
        done: !!t.done, cat: t.cat || 'work', pr: 'mid',
      }));
    }
    save(out);
    return out;
  }

  function save(d) { store.set(KEY, d); }

  function dayData(k) {
    const d = data();
    const base = blankDay();
    const v = Object.assign(base, d.days[k] || {});
    v.prayers = Object.assign(blankDay().prayers, v.prayers || {});
    const rm = (v.routine && v.routine.m) || [];
    const re = (v.routine && v.routine.e) || [];
    v.routine = { m: ROUTINE_M.map((_, i) => !!rm[i]), e: ROUTINE_E.map((_, i) => !!re[i]) };
    v.sport = Object.assign({ type: 'مشي', mins: '', done: false }, v.sport || {});
    v.sleep = Object.assign({ bed: '', wake: '' }, v.sleep || {});
    v.study = v.study || [];
    v.slots = v.slots || {};
    return v;
  }

  function setDay(k, v) { const d = data(); d.days[k] = v; save(d); }

  function score(v) {
    let a = 0, t = 0;
    PRAYERS.forEach(([p]) => { t++; if (v.prayers[p]) a++; });
    ['m', 'e'].forEach((b) => {
      (b === 'm' ? ROUTINE_M : ROUTINE_E).forEach((_, i) => { t++; if (v.routine[b][i]) a++; });
    });
    t++; if (v.water >= 8) a++;
    t++; if (v.sport.done) a++;
    t++; if (v.sleep.bed && v.sleep.wake) a++;
    (v.study || []).forEach((x) => { t++; if (x.done) a++; });
    return { a: a, t: t };
  }

  function timesFor(k) {
    try {
      const fn = window.__prayerTimesFor;
      const loc = window.__savedLoc ? window.__savedLoc() : null;
      if (!fn || !loc) return null;
      const pt = fn(loc.lat, loc.lon, new Date(k + 'T12:00:00'));
      return { fajr: pt.fajr, dhuhr: pt.dhuhr, asr: pt.asr, maghrib: pt.maghrib, isha: pt.isha };
    } catch (e) { return null; }
  }

  function fmtTime(d) {
    if (!d) return '';
    let h = d.getHours(), m = d.getMinutes();
    const pm = h >= 12;
    h = h % 12; if (h === 0) h = 12;
    return AR(h) + ':' + AR(String(m).padStart(2, '0')) + ' ' + (pm ? 'م' : 'ص');
  }

  const CSS = `
.pl-head{position:relative;border:1px solid color-mix(in srgb,var(--gold) 38%,transparent);border-radius:18px;
  background:linear-gradient(160deg,color-mix(in srgb,var(--gold) 9%,transparent),transparent 65%);padding:14px 15px;margin:0 0 12px}
.pl-top{display:flex;align-items:center;justify-content:space-between;gap:12px}
.pl-title{font-size:17px;font-weight:800;color:var(--gold);margin:0}
.pl-date{font-size:11px;color:var(--muted);margin-top:2px}
.pl-ring{position:relative;width:66px;height:66px;flex:none}
.pl-ring svg{transform:rotate(-90deg);display:block}
.pl-ring .pl-ring-tx{position:absolute;inset:0;display:grid;place-items:center;text-align:center;line-height:1.15}
.pl-ring b{font-size:14px;color:var(--ink)}
.pl-ring span{font-size:8.5px;color:var(--muted)}
.pl-acts{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}
.pl-btn{display:inline-flex;align-items:center;gap:6px;height:36px;flex:0 1 auto;min-width:0;white-space:nowrap;padding:0 13px;border-radius:11px;
  border:1px solid var(--line);background:var(--surface);color:var(--ink);font-size:12px;font-weight:700;cursor:pointer}
.pl-btn svg{width:15px;height:15px}
.pl-btn.gold{border-color:color-mix(in srgb,var(--gold) 55%,transparent);color:var(--gold)}
.pl-btn.ghost{background:transparent;color:var(--muted)}
.pl-tabs{display:flex;gap:6px;margin:0 0 12px;overflow-x:auto;scrollbar-width:none;min-width:0}
.pl-tabs::-webkit-scrollbar{display:none}
.pl-tab{flex:1 0 auto;height:36px;padding:0 14px;border-radius:11px;border:1px solid var(--line);
  background:var(--surface);color:var(--ink);font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap}
.pl-tab.on{border-color:color-mix(in srgb,var(--gold) 60%,transparent);color:var(--gold);background:color-mix(in srgb,var(--gold) 10%,transparent)}
.pl-card{border:1px solid var(--line);border-radius:16px;background:var(--surface);padding:12px 13px;margin:0 0 10px}
.pl-card > h3{font-size:12.5px;font-weight:800;color:var(--gold);margin:0 0 9px;display:flex;align-items:center;gap:7px;flex-wrap:wrap}
.pl-card > h3 em{font-style:normal;font-size:10px;color:var(--muted);font-weight:400}
.pl-wrap{overflow-x:clip;max-width:100%}
.pl-grid2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}
.pl-sub{font-size:10px;color:var(--accent);font-weight:700;margin:0 0 6px}
.pl-row{display:flex;align-items:center;gap:9px;padding:8px 9px;border-radius:11px;border:1px solid var(--line);
  background:color-mix(in srgb,var(--surface-2) 55%,transparent);margin-bottom:6px;font-size:12.5px;cursor:pointer}
.pl-row:last-child{margin-bottom:0}
.pl-row .pl-nm{flex:1 1 auto;text-align:start}
.pl-row .pl-tm{font-size:14.5px;font-weight:700;color:var(--gold);letter-spacing:.3px;font-family:'Noto Naskh Arabic',serif;font-variant-numeric:tabular-nums}
.pl-chk{width:21px;height:21px;border-radius:7px;border:1px solid color-mix(in srgb,var(--gold) 55%,transparent);
  display:grid;place-items:center;flex:none;font-size:11px;color:var(--gold);background:transparent;padding:0}
.pl-chk.on{background:color-mix(in srgb,var(--gold) 24%,transparent)}
.pl-row.on{border-color:color-mix(in srgb,var(--gold) 45%,transparent)}
.pl-row.on .pl-nm{color:var(--gold)}
.pl-in{flex:1 1 auto;min-width:0;width:100%;height:34px;border-radius:10px;border:1px solid var(--line);background:var(--paper);
  color:var(--ink);padding:0 10px;font:inherit;font-size:12.5px}
.pl-in:focus{outline:none;border-color:color-mix(in srgb,var(--gold) 55%,transparent)}
.pl-in.num{max-width:78px;flex:0 0 auto;text-align:center}
.pl-hours{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:6px 10px}
.pl-hr{display:flex;align-items:center;gap:6px}
.pl-hr b{font-size:10px;color:var(--muted);min-width:34px;font-weight:600}
.pl-hr .pl-in{height:30px;font-size:11.5px;min-width:0;width:100%}
.pl-cups{display:flex;gap:6px;margin:2px 0 10px}
.pl-cup{width:20px;height:26px;border-radius:4px 4px 8px 8px;border:1px solid color-mix(in srgb,var(--gold) 50%,transparent);
  background:transparent;cursor:pointer;padding:0}
.pl-cup.on{background:color-mix(in srgb,var(--gold) 55%,transparent);border-color:var(--gold)}
.pl-wrow{display:flex;align-items:center;gap:10px;padding:10px 11px;border-radius:12px;border:1px solid var(--line);
  background:var(--surface);margin-bottom:6px;cursor:pointer;text-align:start;width:100%}
.pl-wrow.on{border-color:color-mix(in srgb,var(--gold) 55%,transparent)}
.pl-wrow .pl-wl{display:flex;flex-direction:column;gap:1px;min-width:74px}
.pl-wrow .pl-wn{font-size:12.5px;font-weight:800;color:var(--ink)}
.pl-wrow .pl-wd{font-size:10px;color:var(--muted)}
.pl-wrow .pl-wbar{flex:1 1 auto;height:7px;border-radius:99px;background:color-mix(in srgb,var(--line) 70%,transparent);overflow:hidden}
.pl-wbar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--gold),color-mix(in srgb,var(--gold) 55%,transparent))}
.pl-wrow .pl-ws{font-size:10.5px;color:var(--gold);min-width:52px;text-align:end}
.pl-month{display:grid;grid-template-columns:repeat(7,1fr);gap:5px}
.pl-mhd{font-size:9.5px;color:var(--muted);text-align:center;padding-bottom:2px}
.pl-mcell{aspect-ratio:1/1;border-radius:9px;border:1px solid var(--line);background:var(--surface);display:flex;
  flex-direction:column;align-items:center;justify-content:center;gap:1px;font-size:11px;color:var(--ink);cursor:pointer;padding:0}
.pl-mcell.empty{border:0;background:transparent;cursor:default}
.pl-mcell.today{border-color:var(--gold);box-shadow:0 0 0 1px color-mix(in srgb,var(--gold) 45%,transparent) inset}
.pl-mcell .pl-mdot{width:5px;height:5px;border-radius:99px;background:transparent}
.pl-mcell.s1 .pl-mdot{background:color-mix(in srgb,var(--gold) 35%,transparent)}
.pl-mcell.s2 .pl-mdot{background:color-mix(in srgb,var(--gold) 65%,transparent)}
.pl-mcell.s3 .pl-mdot{background:var(--gold)}
.pl-mnav{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:9px}
.pl-mnav b{font-size:12.5px;color:var(--gold)}
.pl-mnav button{width:30px;height:30px;border-radius:9px;border:1px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer;font-size:13px}
.pl-chips{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}
.pl-chip{height:30px;padding:0 11px;border-radius:99px;border:1px solid var(--line);background:var(--surface);
  color:var(--muted);font-size:11px;font-weight:700;cursor:pointer}
.pl-chip.on{border-color:color-mix(in srgb,var(--gold) 60%,transparent);color:var(--gold);background:color-mix(in srgb,var(--gold) 10%,transparent)}
.pl-add{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}
.pl-add .pl-in{flex:1 1 120px;min-width:0}
.pl-add select.pl-in{flex:1 1 92px;min-width:0;max-width:none}
.pl-item{display:flex;align-items:center;gap:9px;padding:9px 10px;border-radius:12px;border:1px solid var(--line);
  background:var(--surface);margin-bottom:6px;flex-wrap:wrap;min-width:0}
.pl-item.done{opacity:.55}
.pl-item.done .pl-it{text-decoration:line-through}
.pl-it{flex:1 1 auto;min-width:0;overflow-wrap:anywhere;font-size:12.5px;color:var(--ink)}
.pl-it .pl-meta{display:block;font-size:10px;color:var(--muted);margin-top:1px}
.pl-badge{font-size:9.5px;padding:2px 7px;border-radius:99px;border:1px solid var(--line);color:var(--muted);white-space:nowrap}
.pl-badge.late{border-color:#d98324;color:#d98324}
.pl-badge.today{border-color:var(--gold);color:var(--gold)}
.pl-badge.high{border-color:#c25b4a;color:#c25b4a}
.pl-badge.personal{border-color:var(--accent);color:var(--accent)}
.pl-mini{height:26px;padding:0 8px;border-radius:8px;border:1px solid var(--line);background:transparent;color:var(--muted);font-size:10px;cursor:pointer;flex:none}
.pl-del{width:26px;height:26px;border-radius:8px;border:1px solid var(--line);background:transparent;color:var(--muted);cursor:pointer;font-size:11px;flex:none}
.pl-empty{font-size:11.5px;color:var(--muted);margin:4px 0}
.pl-counts{display:flex;gap:8px;flex-wrap:wrap;font-size:10.5px;color:var(--muted);margin-bottom:8px}
.pl-counts b{color:var(--gold);font-weight:800}
.pl-note{width:100%;min-height:64px;border-radius:11px;border:1px solid var(--line);background:var(--paper);
  color:var(--ink);font:inherit;font-size:12.5px;padding:9px 10px;resize:vertical}
@media (max-width:360px){ .pl-grid2{grid-template-columns:1fr} }
`;

  function injectCSS() {
    if (document.getElementById('pl-style')) return;
    const s = document.createElement('style');
    s.id = 'pl-style'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  const state = { tab: 'day', sel: todayKey(), month: new Date(), cat: 'all', due: 'all', addCat: 'work', addPr: 'mid' };

  function paint() {
    const y = window.scrollY;
    const host = document.getElementById('app');
    if (!host) return;
    /* عنوان الصفحة في التاب والمشاركة: «أجندتي — مشكاة» زي باقي الصفحات */
    document.title = 'أجندتي — مشكاة';
    const page = el('div', 'page pl-wrap');
    page.appendChild(sectionHead('أجندتي', 'يوم · أسبوع · شهر · مهام', '#/'));
    page.appendChild(headerCard());
    page.appendChild(tabsRow());
    if (state.tab === 'day') page.appendChild(dayPanel());
    else if (state.tab === 'week') page.appendChild(weekPanel());
    else if (state.tab === 'month') page.appendChild(monthPanel());
    else page.appendChild(todoPanel());
    host.replaceChildren(page);
    window.scrollTo({ top: y });
  }

  function headerCard() {
    const v = dayData(state.sel);
    const s = score(v);
    const pct = s.t ? Math.round((s.a / s.t) * 100) : 0;
    const R = 29, C = 2 * Math.PI * R;
    const box = el('div', 'pl-head');
    const top = el('div', 'pl-top');
    const left = el('div');
    const d = new Date(state.sel + 'T12:00:00');
    left.appendChild(el('h2', 'pl-title', 'أجندة ' + DAYS[d.getDay()]));
    let sub = AR(d.getDate()) + ' ' + MON[d.getMonth()] + ' ' + AR(d.getFullYear()) + ' م';
    if (window.hijriText) { try { sub += ' · ' + window.hijriText(d); } catch (e) { /* ignore */ } }
    left.appendChild(el('div', 'pl-date', sub));
    top.appendChild(left);

    const ring = el('div', 'pl-ring');
    ring.innerHTML = '<svg width="66" height="66" viewBox="0 0 66 66">' +
      '<circle cx="33" cy="33" r="' + R + '" fill="none" stroke="var(--line)" stroke-width="5"/>' +
      '<circle cx="33" cy="33" r="' + R + '" fill="none" stroke="var(--gold)" stroke-width="5" stroke-linecap="round" ' +
      'stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + (C * (1 - pct / 100)).toFixed(1) + '"/></svg>';
    const tx = el('div', 'pl-ring-tx');
    tx.appendChild(el('b', null, AR(s.a) + '/' + AR(s.t)));
    tx.appendChild(el('span', null, AR(pct) + '٪'));
    ring.appendChild(tx);
    top.appendChild(ring);
    box.appendChild(top);

    const acts = el('div', 'pl-acts');
    const pdf = el('a', 'pl-btn gold');
    pdf.href = PDF;
    pdf.setAttribute('download', 'agendaty-print.pdf');
    pdf.innerHTML = (ICON && ICON.download ? ICON.download : '') + '<span>نسخة PDF للطبع</span>';
    acts.appendChild(pdf);
    const goToday = el('button', 'pl-btn', 'النهارده');
    goToday.onclick = () => { state.sel = todayKey(); state.tab = 'day'; paint(); };
    acts.appendChild(goToday);
    const reset = el('button', 'pl-btn ghost', 'صفّر اليوم');
    reset.onclick = () => {
      if (!window.confirm('تصفير كل علامات اليوم ده؟')) return;
      setDay(state.sel, blankDay()); paint();
    };
    acts.appendChild(reset);
    box.appendChild(acts);
    return box;
  }

  function tabsRow() {
    const box = el('div', 'pl-tabs');
    [['day', 'اليوم'], ['week', 'الأسبوع'], ['month', 'الشهر'], ['todo', 'المهام']].forEach(([k, label]) => {
      const b = el('button', 'pl-tab' + (state.tab === k ? ' on' : ''), label);
      b.onclick = () => { state.tab = k; paint(); };
      box.appendChild(b);
    });
    return box;
  }

  function dayPanel() {
    const box = el('div');
    const v = dayData(state.sel);
    const times = timesFor(state.sel);

    const pr = el('div', 'pl-card');
    const prh = el('h3', null, 'الصلوات');
    if (times) prh.appendChild(el('em', null, 'المواقيت لمكانك'));
    pr.appendChild(prh);
    PRAYERS.forEach(([k, label]) => {
      const row = el('div', 'pl-row' + (v.prayers[k] ? ' on' : ''));
      const chk = el('button', 'pl-chk' + (v.prayers[k] ? ' on' : ''), v.prayers[k] ? '✓' : '');
      chk.onclick = (e) => { e.stopPropagation(); const x = dayData(state.sel); x.prayers[k] = !x.prayers[k]; setDay(state.sel, x); paint(); };
      row.appendChild(chk);
      row.appendChild(el('span', 'pl-nm', label));
      if (times && times[k]) row.appendChild(el('span', 'pl-tm', fmtTime(times[k])));
      row.onclick = () => chk.click();
      pr.appendChild(row);
    });
    box.appendChild(pr);

    const rt = el('div', 'pl-card');
    rt.appendChild(el('h3', null, 'الروتين'));
    const g = el('div', 'pl-grid2');
    [['m', 'روتين الصبح', ROUTINE_M], ['e', 'روتين المساء', ROUTINE_E]].forEach(([b, title, list]) => {
      const col = el('div');
      col.appendChild(el('p', 'pl-sub', title));
      list.forEach((label, i) => {
        const on = !!v.routine[b][i];
        const row = el('div', 'pl-row' + (on ? ' on' : '') + '');
        const chk = el('button', 'pl-chk' + (on ? ' on' : ''), on ? '✓' : '');
        chk.onclick = (e) => {
          e.stopPropagation();
          const x = dayData(state.sel); x.routine[b][i] = !x.routine[b][i]; setDay(state.sel, x); paint();
        };
        row.appendChild(chk);
        row.appendChild(el('span', 'pl-nm', label));
        row.onclick = () => chk.click();
        col.appendChild(row);
      });
      g.appendChild(col);
    });
    rt.appendChild(g);
    box.appendChild(rt);

    const hr = el('div', 'pl-card');
    hr.appendChild(el('h3', null, 'مواعيد اليوم', 'كل ساعة بموعدها'));
    const grid = el('div', 'pl-hours');
    const HRS = [['٦ ص', 6], ['٧ ص', 7], ['٨ ص', 8], ['٩ ص', 9], ['١٠ ص', 10], ['١١ ص', 11], ['١٢ م', 12],
      ['١ م', 13], ['٢ م', 14], ['٣ م', 15], ['٤ م', 16], ['٥ م', 17], ['٦ م', 18], ['٧ م', 19], ['٨ م', 20], ['٩ م', 21], ['١٠ م', 22], ['١١ م', 23]];
    HRS.forEach(([label, h]) => {
      const cell = el('div', 'pl-hr');
      cell.appendChild(el('b', null, label));
      const inp = document.createElement('input');
      inp.className = 'pl-in'; inp.type = 'text'; inp.value = v.slots[h] || ''; inp.placeholder = '—';
      let t = null;
      inp.oninput = () => {
        clearTimeout(t);
        t = setTimeout(() => {
          const x = dayData(state.sel);
          if (inp.value.trim()) x.slots[h] = inp.value.trim(); else delete x.slots[h];
          setDay(state.sel, x);
        }, 400);
      };
      cell.appendChild(inp);
      grid.appendChild(cell);
    });
    hr.appendChild(grid);
    box.appendChild(hr);

    const st = el('div', 'pl-card');
    st.appendChild(el('h3', null, 'مذاكرة', 'المادة والوقت والعلامة'));
    (v.study || []).forEach((item, i) => {
      const row = el('div', 'pl-item' + (item.done ? ' done' : ''));
      const chk = el('button', 'pl-chk' + (item.done ? ' on' : ''), item.done ? '✓' : '');
      chk.onclick = () => { const x = dayData(state.sel); x.study[i].done = !x.study[i].done; setDay(state.sel, x); paint(); };
      row.appendChild(chk);
      const mid = el('span', 'pl-it', item.t || '');
      if (item.mins) mid.appendChild(el('span', 'pl-meta', AR(item.mins) + ' دقيقة'));
      row.appendChild(mid);
      const del = el('button', 'pl-del', '✕');
      del.onclick = () => { const x = dayData(state.sel); x.study.splice(i, 1); setDay(state.sel, x); paint(); };
      row.appendChild(del);
      st.appendChild(row);
    });
    if (!(v.study || []).length) st.appendChild(el('p', 'pl-empty', 'مفيش مذاكرة مسجّلة النهارده.'));
    const add = el('div', 'pl-add');
    const inS = document.createElement('input'); inS.className = 'pl-in'; inS.type = 'text'; inS.placeholder = 'مذاكرة إيه؟';
    const inM = document.createElement('input'); inM.className = 'pl-in num'; inM.type = 'number'; inM.placeholder = 'دقيقة';
    const bS = el('button', 'pl-btn gold', 'أضف');
    const doAdd = () => {
      const t = inS.value.trim(); if (!t) { inS.focus(); return; }
      const x = dayData(state.sel);
      x.study.push({ t: t, mins: inM.value || '', done: false });
      setDay(state.sel, x); paint();
    };
    bS.onclick = doAdd;
    inS.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); doAdd(); } };
    add.append(inS, inM, bS);
    st.appendChild(add);
    box.appendChild(st);

    const g2 = el('div', 'pl-grid2');
    const sp = el('div', 'pl-card');
    sp.appendChild(el('h3', null, 'رياضة'));
    const rowT = el('div', 'pl-add');
    const sel = document.createElement('select'); sel.className = 'pl-in';
    SPORTS.forEach((s) => { const o = document.createElement('option'); o.value = s; o.textContent = s; sel.appendChild(o); });
    sel.value = v.sport.type || 'مشي';
    sel.onchange = () => { const x = dayData(state.sel); x.sport.type = sel.value; setDay(state.sel, x); };
    const inMi = document.createElement('input'); inMi.className = 'pl-in num'; inMi.type = 'number'; inMi.placeholder = 'دقيقة'; inMi.value = v.sport.mins || '';
    inMi.onchange = () => { const x = dayData(state.sel); x.sport.mins = inMi.value; setDay(state.sel, x); };
    rowT.append(sel, inMi);
    sp.appendChild(rowT);
    const rowD = el('div', 'pl-row' + (v.sport.done ? ' on' : ''));
    const chkS = el('button', 'pl-chk' + (v.sport.done ? ' on' : ''), v.sport.done ? '✓' : '');
    chkS.onclick = (e) => { e.stopPropagation(); const x = dayData(state.sel); x.sport.done = !x.sport.done; setDay(state.sel, x); paint(); };
    rowD.appendChild(chkS);
    rowD.appendChild(el('span', 'pl-nm', 'عملت الرياضة'));
    rowD.onclick = () => chkS.click();
    sp.appendChild(rowD);
    g2.appendChild(sp);

    const wn = el('div', 'pl-card');
    wn.appendChild(el('h3', null, 'ماء ونوم'));
    const cups = el('div', 'pl-cups');
    for (let i = 0; i < 8; i++) {
      const c = el('button', 'pl-cup' + (v.water > i ? ' on' : ''));
      c.setAttribute('aria-label', 'كوب ' + AR(i + 1));
      c.onclick = () => { const x = dayData(state.sel); x.water = (x.water === i + 1) ? i : i + 1; setDay(state.sel, x); paint(); };
      cups.appendChild(c);
    }
    wn.appendChild(cups);
    const srow = el('div', 'pl-add');
    const bed = document.createElement('input'); bed.className = 'pl-in'; bed.type = 'time'; bed.value = v.sleep.bed || '';
    bed.onchange = () => { const x = dayData(state.sel); x.sleep.bed = bed.value; setDay(state.sel, x); paint(); };
    const wake = document.createElement('input'); wake.className = 'pl-in'; wake.type = 'time'; wake.value = v.sleep.wake || '';
    wake.onchange = () => { const x = dayData(state.sel); x.sleep.wake = wake.value; setDay(state.sel, x); paint(); };
    srow.append(bed, wake);
    wn.appendChild(srow);
    if (v.sleep.bed && v.sleep.wake) {
      const bh = v.sleep.bed.split(':').map(Number), wh = v.sleep.wake.split(':').map(Number);
      let mins = (wh[0] * 60 + wh[1]) - (bh[0] * 60 + bh[1]);
      if (mins < 0) mins += 1440;
      wn.appendChild(el('p', 'pl-sub', 'نمت ' + AR(Math.floor(mins / 60)) + ' ساعة و' + AR(mins % 60) + ' دقيقة'));
    }
    g2.appendChild(wn);
    box.appendChild(g2);

    const nt = el('div', 'pl-card');
    nt.appendChild(el('h3', null, 'ملاحظات اليوم'));
    const ta = document.createElement('textarea');
    ta.className = 'pl-note'; ta.placeholder = 'أي حاجة عايز تفتكرها…'; ta.value = v.notes || '';
    let tt = null;
    ta.oninput = () => { clearTimeout(tt); tt = setTimeout(() => { const x = dayData(state.sel); x.notes = ta.value; setDay(state.sel, x); }, 450); };
    nt.appendChild(ta);
    box.appendChild(nt);
    return box;
  }

  function weekPanel() {
    const box = el('div');
    const base = new Date(state.sel + 'T12:00:00');
    const start = new Date(base); start.setDate(start.getDate() - ((start.getDay() + 1) % 7));
    for (let i = 0; i < 7; i++) {
      const d = new Date(start); d.setDate(start.getDate() + i);
      const k = keyOf(d);
      const s = score(dayData(k));
      const pct = s.t ? Math.round((s.a / s.t) * 100) : 0;
      const open = data().todos.filter((t) => !t.done && t.due === k).length;
      const row = el('button', 'pl-wrow' + (k === state.sel ? ' on' : ''));
      const wl = el('div', 'pl-wl');
      wl.appendChild(el('span', 'pl-wn', DAYS[d.getDay()] + (k === todayKey() ? ' · النهارده' : '')));
      wl.appendChild(el('span', 'pl-wd', AR(d.getDate()) + ' ' + MON[d.getMonth()]));
      row.appendChild(wl);
      const bar = el('div', 'pl-wbar'); const fill = document.createElement('i'); fill.style.width = pct + '%'; bar.appendChild(fill);
      row.appendChild(bar);
      row.appendChild(el('span', 'pl-ws', AR(s.a) + ' من ' + AR(s.t) + (open ? ' · ' + AR(open) + ' مهمة' : '')));
      row.onclick = () => { state.sel = k; state.tab = 'day'; paint(); };
      box.appendChild(row);
    }
    box.appendChild(el('p', 'pl-empty', 'دوس على أي يوم تفتح صفحته.'));
    return box;
  }

  function monthPanel() {
    const box = el('div', 'pl-card');
    const cur = state.month;
    const nav = el('div', 'pl-mnav');
    const prev = el('button', null, '‹');
    prev.onclick = () => { state.month = new Date(cur.getFullYear(), cur.getMonth() - 1, 1); paint(); };
    const next = el('button', null, '›');
    next.onclick = () => { state.month = new Date(cur.getFullYear(), cur.getMonth() + 1, 1); paint(); };
    nav.appendChild(prev);
    nav.appendChild(el('b', null, MON[cur.getMonth()] + ' ' + AR(cur.getFullYear())));
    nav.appendChild(next);
    box.appendChild(nav);

    const grid = el('div', 'pl-month');
    ['أحد', 'اثن', 'ثلا', 'أرب', 'خمي', 'جمع', 'سبت'].forEach((n) => grid.appendChild(el('div', 'pl-mhd', n)));
    const first = new Date(cur.getFullYear(), cur.getMonth(), 1);
    const days = new Date(cur.getFullYear(), cur.getMonth() + 1, 0).getDate();
    for (let i = 0; i < first.getDay(); i++) grid.appendChild(el('div', 'pl-mcell empty'));
    for (let day = 1; day <= days; day++) {
      const d = new Date(cur.getFullYear(), cur.getMonth(), day);
      const k = keyOf(d);
      const s = score(dayData(k));
      const pct = s.t ? s.a / s.t : 0;
      const cls = 'pl-mcell' + (k === todayKey() ? ' today' : '') + (pct >= 0.75 ? ' s3' : pct >= 0.4 ? ' s2' : pct > 0 ? ' s1' : '');
      const cell = el('button', cls);
      cell.appendChild(el('span', null, AR(day)));
      cell.appendChild(el('span', 'pl-mdot'));
      cell.onclick = () => { state.sel = k; state.tab = 'day'; paint(); };
      grid.appendChild(cell);
    }
    box.appendChild(grid);
    box.appendChild(el('p', 'pl-empty', 'النقطة الدهبي = نسبة إنجاز اليوم. دوس على أي يوم تفتحه.'));
    return box;
  }

  function todoPanel() {
    const box = el('div');
    const d = data();
    const tk = todayKey();
    const weekEnd = new Date(); weekEnd.setDate(weekEnd.getDate() + 7);
    const weekKey = keyOf(weekEnd);

    const counts = el('div', 'pl-counts');
    const late = d.todos.filter((t) => !t.done && t.due < tk).length;
    const today = d.todos.filter((t) => !t.done && t.due === tk).length;
    const next = d.todos.filter((t) => !t.done && t.due > tk).length;
    counts.innerHTML = '<span>متأخرة <b>' + AR(late) + '</b></span><span>النهارده <b>' + AR(today) + '</b></span><span>جاي <b>' + AR(next) + '</b></span>';
    box.appendChild(counts);

    const chips = el('div', 'pl-chips');
    [['all', 'الكل'], ['work', 'شغل'], ['personal', 'شخصي']].forEach(([k, label]) => {
      const b = el('button', 'pl-chip' + (state.cat === k ? ' on' : ''), label);
      b.onclick = () => { state.cat = k; paint(); };
      chips.appendChild(b);
    });
    box.appendChild(chips);
    const chips2 = el('div', 'pl-chips');
    [['all', 'كل المواعيد'], ['late', 'متأخرة'], ['today', 'النهارده'], ['week', 'الأسبوع'], ['done', 'خلصت']].forEach(([k, label]) => {
      const b = el('button', 'pl-chip' + (state.due === k ? ' on' : ''), label);
      b.onclick = () => { state.due = k; paint(); };
      chips2.appendChild(b);
    });
    box.appendChild(chips2);

    const add = el('div', 'pl-add');
    const inp = document.createElement('input'); inp.className = 'pl-in'; inp.type = 'text'; inp.placeholder = 'مهمة جديدة…';
    const due = document.createElement('input'); due.className = 'pl-in'; due.type = 'date'; due.value = tk;
    const catSel = document.createElement('select'); catSel.className = 'pl-in';
    CATS.forEach(([k, label]) => { const o = document.createElement('option'); o.value = k; o.textContent = label; catSel.appendChild(o); });
    catSel.value = state.addCat;
    catSel.onchange = () => { state.addCat = catSel.value; };
    const prSel = document.createElement('select'); prSel.className = 'pl-in';
    PRIS.forEach(([k, label]) => { const o = document.createElement('option'); o.value = k; o.textContent = label; prSel.appendChild(o); });
    prSel.value = state.addPr;
    prSel.onchange = () => { state.addPr = prSel.value; };
    const bAdd = el('button', 'pl-btn gold', 'أضف');
    const doAdd = () => {
      const t = inp.value.trim(); if (!t) { inp.focus(); return; }
      const x = data();
      x.todos.push({ id: 'x' + Date.now(), t: t, due: due.value || tk, done: false, cat: state.addCat, pr: state.addPr });
      save(x); paint();
    };
    bAdd.onclick = doAdd;
    inp.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); doAdd(); } };
    add.append(inp, catSel, prSel, due, bAdd);
    box.appendChild(add);

    const quick = el('div', 'pl-chips');
    QUICK.forEach((q) => {
      const b = el('button', 'pl-chip', '+ ' + q);
      b.onclick = () => { inp.value = q + ' '; inp.focus(); };
      quick.appendChild(b);
    });
    box.appendChild(quick);

    let list = d.todos.slice();
    if (state.cat !== 'all') list = list.filter((t) => (t.cat || 'work') === state.cat);
    if (state.due === 'late') list = list.filter((t) => !t.done && t.due < tk);
    else if (state.due === 'today') list = list.filter((t) => !t.done && t.due === tk);
    else if (state.due === 'week') list = list.filter((t) => !t.done && t.due >= tk && t.due <= weekKey);
    else if (state.due === 'done') list = list.filter((t) => t.done);

    const rank = (t) => (t.done ? 3 : (t.due < tk ? 0 : (t.due === tk ? 1 : 2)));
    const prRank = (t) => ({ high: 0, mid: 1, low: 2 }[t.pr || 'mid']);
    list.sort((a, b) => {
      const ra = rank(a), rb = rank(b);
      if (ra !== rb) return ra - rb;
      if (prRank(a) !== prRank(b)) return prRank(a) - prRank(b);
      return String(a.due).localeCompare(String(b.due));
    });

    const card = el('div', 'pl-card');
    card.appendChild(el('h3', null, state.cat === 'personal' ? 'مهام شخصية' : state.cat === 'work' ? 'مهام الشغل' : 'كل المهام'));
    if (!list.length) card.appendChild(el('p', 'pl-empty', 'مفيش مهام في الفلتر ده.'));
    list.forEach((t) => {
      const row = el('div', 'pl-item' + (t.done ? ' done' : ''));
      const chk = el('button', 'pl-chk' + (t.done ? ' on' : ''), t.done ? '✓' : '');
      chk.onclick = () => {
        const x = data();
        const it = x.todos.find((y) => y.id === t.id);
        if (it) it.done = !it.done;
        save(x); paint();
      };
      row.appendChild(chk);
      const mid = el('span', 'pl-it', t.t);
      const dd = new Date(t.due + 'T12:00:00');
      mid.appendChild(el('span', 'pl-meta', DAYS[dd.getDay()] + ' ' + AR(dd.getDate()) + ' ' + MON[dd.getMonth()]));
      row.appendChild(mid);
      if (!t.done) {
        const diff = Math.round((dd - new Date(tk + 'T12:00:00')) / 86400000);
        row.appendChild(el('span', 'pl-badge' + (diff < 0 ? ' late' : diff === 0 ? ' today' : ''),
          diff < 0 ? 'متأخرة' : diff === 0 ? 'النهارده' : 'بعد ' + AR(diff) + ' يوم'));
        if (diff < 0) {
          const mv = el('button', 'pl-mini', 'لبكرة');
          mv.onclick = () => {
            const x = data();
            const it = x.todos.find((y) => y.id === t.id);
            if (it) {
              const nd = new Date(); nd.setDate(nd.getDate() + 1);
              it.due = keyOf(nd);
            }
            save(x); paint();
          };
          row.appendChild(mv);
        }
      }
      if ((t.pr || 'mid') === 'high') row.appendChild(el('span', 'pl-badge high', 'عالية'));
      if ((t.cat || 'work') === 'personal') row.appendChild(el('span', 'pl-badge personal', 'شخصي'));
      const del = el('button', 'pl-del', '✕');
      del.onclick = () => {
        const x = data();
        x.todos = x.todos.filter((y) => y.id !== t.id);
        save(x); paint();
      };
      row.appendChild(del);
      card.appendChild(row);
    });
    const clean = el('button', 'pl-btn ghost', 'امسح اللي خلص');
    clean.onclick = () => {
      const x = data();
      x.todos = x.todos.filter((t) => !t.done);
      save(x); paint();
    };
    card.appendChild(clean);
    box.appendChild(card);
    return box;
  }

  injectCSS();

  const prevRoute = typeof routeExtra === 'function' ? routeExtra : function () { return false; };
  window.routeExtra = function (path, params) {
    if (path === '/planner' || path.indexOf('/planner/') === 0) {
      paint();
      return true;
    }
    return prevRoute(path, params);
  };

  window.renderPlanner = paint;
})();
