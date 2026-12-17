'use strict';

/* =========================================================================
   مواقيت الصلاة · التاريخ الهجري · امساكية رمضان
   الحساب محلي في المتصفح بمكتبة adhan (طريقة الهيئة المصرية العامة للمسح)
   عشان يشتغل بدون نت، ويصحّ مع تغيير التوقيت الصيفي لأنه بيتحسب من التاريخ
   الحقيقي والمنطقة الزمنية للجهاز، مش أرقام محفوظة.
   ========================================================================= */

(function () {
  const PIN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/></svg>';
  const AR = '٠١٢٣٤٥٦٧٨٩';
  const ar = (v) => {
    const s = String(v);
    if (isEn()) return s;
    return s.replace(/[0-9]/g, (d) => AR[+d]);
  };

  const DEVICE_TZ = (() => {
    try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Africa/Cairo'; }
    catch (e) { return 'Africa/Cairo'; }
  })();

  const HIJRI_MONTHS = ['محرم', 'صفر', 'ربيع الأول', 'ربيع الآخر', 'جمادى الأولى', 'جمادى الآخرة',
    'رجب', 'شعبان', 'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'];
  const GREG_MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو',
    'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  const DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

  const hijriFmt = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
    day: 'numeric', month: 'numeric', year: 'numeric',
  });
  const timeFmt = new Intl.DateTimeFormat('ar-EG', { hour: 'numeric', minute: '2-digit', hour12: true });

  function hijri(d) {
    const p = {};
    hijriFmt.formatToParts(d).forEach((x) => { p[x.type] = x.value; });
    return { day: +p.day, month: +p.month, year: +p.year };
  }
  /* أسماء الشهور والأيام بالإنجليزي لما اللغة إنجليزي (والأرقام تفضل عربية زي ما هي) */
  const HIJRI_MONTHS_EN = ['Muharram', 'Safar', 'Rabi\u02BB I', 'Rabi\u02BB II', 'Jumada I', 'Jumada II',
    'Rajab', 'Shaban', 'Ramadan', 'Shawwal', 'Dhul Qa\u02BBdah', 'Dhul Hijjah'];
  const GREG_MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
    'August', 'September', 'October', 'November', 'December'];
  const DAYS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const isEn = () => !!(window.LANG && window.LANG.isEn && window.LANG.isEn());

  function hijriText(d) {
    const h = hijri(d);
    if (isEn()) return `${ar(h.day)} ${HIJRI_MONTHS_EN[h.month - 1]} ${ar(h.year)} AH`;
    return `${ar(h.day)} ${HIJRI_MONTHS[h.month - 1]} ${ar(h.year)} هـ`;
  }
  /* الإمساك والإفطار بيظهروا في رمضان وفي اليوم اللي قبله بس */
  function imsakVisible(now) {
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const t = hijri(today);
    if (t.month === 9) return true;
    const tom = new Date(today.getTime() + 86400000);
    return hijri(tom).month === 9;
  }

  function gregText(d) {
    if (isEn()) return `${DAYS_EN[d.getDay()]} ${ar(d.getDate())} ${GREG_MONTHS_EN[d.getMonth()]} ${ar(d.getFullYear())}`;
    return `${DAYS[d.getDay()]} ${ar(d.getDate())} ${GREG_MONTHS[d.getMonth()]} ${ar(d.getFullYear())} م`;
  }
  const timeFmtEn = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
  const fmtTime = (d) => {
    if (!d) return '—';
    if (!isEn()) return timeFmt.format(d);
    return toAr(timeFmtEn.format(d));
  };

  /* ---------- حساب المواقيت ---------- */

  function params() {
    const p = adhan.CalculationMethod.Egyptian();
    p.madhab = adhan.Madhab.Shafi;
    return p;
  }

  function timesFor(lat, lon, date) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12, 0, 0);
    return new adhan.PrayerTimes(new adhan.Coordinates(lat, lon), d, params());
  }

  const PRAYERS = [
    ['fajr', 'الفجر'],
    ['sunrise', 'الشروق'],
    ['dhuhr', 'الظهر'],
    ['asr', 'العصر'],
    ['maghrib', 'المغرب'],
    ['isha', 'العشاء'],
  ];

  function offsetText() {
    try {
      const parts = new Intl.DateTimeFormat('en', { timeZone: DEVICE_TZ, timeZoneName: 'shortOffset' }).formatToParts(new Date());
      const tz = parts.find((p) => p.type === 'timeZoneName');
      return (tz ? tz.value : '').replace('GMT', 'UTC').replace(/:00$/, '');
    } catch (e) { return ''; }
  }

  /* ---------- الموقع ---------- */

  const LOC_KEY = 'quran.loc.v1';
  const PLACE_KEY = 'quran.place.v1';

  function savedLoc() {
    const v = store.get(LOC_KEY, null);
    return v && typeof v.lat === 'number' && typeof v.lon === 'number' ? v : null;
  }

  function saveLoc(loc) { store.set(LOC_KEY, loc); }

  function askPosition() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) { reject(new Error('nogeo')); return; }
      navigator.geolocation.getCurrentPosition(
        (pos) => resolve({
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
          acc: Math.round(pos.coords.accuracy || 0),
          at: Date.now(),
        }),
        (err) => reject(err),
        { enableHighAccuracy: false, timeout: 20000, maximumAge: 10 * 60 * 1000 },
      );
    });
  }

  async function placeName(lat, lon) {
    const key = `${lat.toFixed(3)},${lon.toFixed(3)}`;
    const cached = store.get(PLACE_KEY, {});
    if (cached[key]) return cached[key];
    try {
      const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=12&accept-language=ar&lat=${lat}&lon=${lon}`;
      const res = await fetch(url, { headers: { Accept: 'application/json' } });
      if (res.ok) {
        const d = await res.json();
        const a = d.address || {};
        const name = a.city || a.town || a.village || a.municipality || a.county || a.state_district
          || a.state || a.governorate || d.name || '';
        if (name) {
          cached[key] = name;
          store.set(PLACE_KEY, cached);
          return name;
        }
      }
    } catch (e) { /* بلا شبكة: نعرض الإحداثيات */ }
    return '';
  }

  function coordsText(lat, lon) {
    const en = isEn();
    const dec = (v) => (en ? Math.abs(v).toFixed(3) : ar(Math.abs(v).toFixed(3).replace('.', '\u066b')));
    const f = (v, pos, neg) => dec(v) + '° ' + (v >= 0 ? pos : neg);
    if (en) return `${f(lat, 'N', 'S')}, ${f(lon, 'E', 'W')}`;
    return `${f(lat, 'ش', 'ج')}، ${f(lon, 'ق', 'غ')}`;
  }

  function placeLine(loc) {
    const name = loc.place || '';
    const c = coordsText(loc.lat, loc.lon);
    return name ? `${name} · ${c}` : `${isEn() ? 'Your location' : 'موقعك الحالي'} · ${c}`;
  }

  /* ---------- واجهة مشتركة: طلب الموقع ---------- */

  function locationCard(page, opts) {
    const card = el('div', 'loc-card');
    const p = el('p', 'loc-note');
    p.textContent = opts.message;
    card.appendChild(p);

    const btn = el('button', 'btn', null);
    btn.type = 'button';
    btn.innerHTML = PIN + '<span>' + opts.button + '</span>';
    card.appendChild(btn);

    const status = el('p', 'loc-hint');
    card.appendChild(status);

    btn.addEventListener('click', async () => {
      btn.disabled = true;
      status.textContent = 'بنقرأ موقعك…';
      try {
        const pos = await askPosition();
        const name = await placeName(pos.lat, pos.lon);
        const loc = { lat: pos.lat, lon: pos.lon, acc: pos.acc, at: pos.at, place: name };
        saveLoc(loc);
        opts.onLocated(loc);
      } catch (e) {
        btn.disabled = false;
        const denied = e && (e.code === 1 || e.message === 'denied');
        status.textContent = denied
          ? 'المتصفح رفض إذن الموقع. من إعدادات الموقع في المتصفح اسمح بالموقع وبعدها اضغط تاني.'
          : 'مش قادرين نحدد موقعك دلوقتي (الخدمة مش متاحة أو النت واقف). جرّب تاني، أو اتأكد إن تحديد الموقع مفتوح في الجهاز.';
      }
    });

    page.appendChild(card);
  }

  /* ---------- صفحة مواقيت الصلاة ---------- */

  function nextPrayer(pt, now) {
    const list = PRAYERS.filter(([k]) => k !== 'sunrise').map(([k, label]) => ({ k, label, d: pt[k] }));
    for (const item of list) if (item.d > now) return item;
    return null;
  }


  /* ---------- تنبيهات الصلاة: قبل الأذان ٥ دقائق · الأذان · بعده ٥ دقائق ---------- */

  const ALERT_KEY = 'prayer.alerts';
  const ALERT_KINDS = [
    { id: 'pre', offset: -10, label: 'استعد للصلاة',
      title: (l) => `${l} بعد ١٠ دقايق`, body: 'استعد للصلاة', vibe: [120, 80, 120] },
    { id: 'now', offset: 0, label: 'الصلاة',
      title: (l) => `حان وقت الصلاة — ${l}`, body: 'الصلاة', vibe: [320, 120, 320, 120, 320] },
    { id: 'post', offset: 10, label: 'تقبل الله',
      title: (l) => `${l} من ١٠ دقايق`, body: 'تقبل الله', vibe: [600] },
  ];

  const KINDS_KEY = 'prayer.alerts.kinds';
  const PRAYER_KEYS = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];

  function kindsOn() {
    const v = store.get(KINDS_KEY, null);
    if (v && typeof v === 'object') return v;
    const all = {};
    PRAYER_KEYS.forEach((k) => { all[k] = true; });
    return all;
  }
  function setKind(k, val) {
    const v = kindsOn();
    v[k] = val;
    store.set(KINDS_KEY, v);
  }

  const MUEZ_KEY = 'prayer.alerts.muezzin';
  let adhanItems = null;

  function muezzinFor(k) {
    const v = store.get(MUEZ_KEY, null);
    return (v && v[k]) ? v[k] : null;
  }
  function setMuezzin(k, file) {
    const v = store.get(MUEZ_KEY, null) || {};
    v[k] = file;
    store.set(MUEZ_KEY, v);
  }
  function getAdhans() {
    if (adhanItems) return Promise.resolve(adhanItems);
    return fetch('data/prayer/adhans.json').then((r) => r.json()).then((d) => {
      adhanItems = d.items || [];
      return adhanItems;
    }).catch(() => []);
  }
  function shortMuezzin(name) {
    return String(name).replace(/^الشيخ\s+/, '').split('—')[0].trim();
  }
  function chosenAdhan(k, items) {
    const list = items || adhanItems || [];
    const file = muezzinFor(k);
    const hit = file ? list.find((x) => x.file === file) : null;
    return hit || list[0] || null;
  }

  let alertTimers = [];
  const firedTags = new Set();

  function alertsOn() { return store.get(ALERT_KEY, false) === true; }
  /* هل إحنا جوه تطبيق أندرويد (WebView)؟ */
  function inApp() {
    const ua = navigator.userAgent || '';
    return /; wv\)/.test(ua) || !!window.MishkahApp;
  }

  function canNotify() { return 'Notification' in window && Notification.permission === 'granted'; }

  function swReady() {
    return navigator.serviceWorker && navigator.serviceWorker.ready ? navigator.serviceWorker.ready : Promise.resolve(null);
  }

  async function fireAlert(kind, label, prayerKey, preview) {
    const tag = preview ? `${kind.id}-${label}-pv-${Date.now()}` : `${kind.id}-${label}`;
    if (!preview) {
      if (firedTags.has(tag)) return;
      firedTags.add(tag);
    }
    const reg = await swReady().catch(() => null);
    const opts = {
      body: kind.body,
      tag,
      renotify: true,
      vibrate: kind.vibe,
      icon: 'assets/icons/icon-192.png',
      badge: 'assets/icons/icon-192.png',
      dir: 'rtl',
      lang: 'ar',
    };
    try {
      if (reg && reg.showNotification) await reg.showNotification(kind.title(label), opts);
      else if (canNotify()) new Notification(kind.title(label), opts);
    } catch (e) { /* مش مسموح */ }
    if (kind.id === 'now') playAdhanSound(prayerKey);
  }

  function playAdhanSound(prayerKey) {
    getAdhans().then((items) => {
      const pick = chosenAdhan(prayerKey, items);
      if (pick && typeof window.playGeneric === 'function') {
        window.playGeneric('الأذان', pick.name, pick.url, null);
      }
    }).catch(() => {});
  }

  function scheduleAlerts(loc) {
    alertTimers.forEach((t) => clearTimeout(t));
    alertTimers = [];
    if (!loc || !alertsOn() || !canNotify()) return;
    const now = new Date();
    const pt = timesFor(loc.lat, loc.lon, now);
    const horizon = 26 * 3600 * 1000;
    const on = kindsOn();
    PRAYERS.filter(([k]) => k !== 'sunrise' && on[k] !== false).forEach(([k, label]) => {
      ALERT_KINDS.forEach((kind) => {
        const when = new Date(pt[k].getTime() + kind.offset * 60000);
        const delay = when - now;
        if (delay <= 0 || delay > horizon) return;
        alertTimers.push(setTimeout(() => fireAlert(kind, label, k), delay));
      });
    });
  }

  function alertTimes(pt, k) {
    return ALERT_KINDS.map((kind) => fmtTime(new Date(pt[k].getTime() + kind.offset * 60000)));
  }

  function previewSheet(pt, next) {
    const sheet = el('div', 'sheet');
    const panel = el('div', 'sheet-panel');
    const head = el('div', 'sheet-head');
    head.appendChild(el('span', 'sheet-where', 'شكل التنبيهات الثلاثة'));
    const close = el('button', 'sheet-close', '✕');
    close.type = 'button';
    close.setAttribute('aria-label', 'إغلاق');
    close.addEventListener('click', () => sheet.remove());
    head.appendChild(close);
    panel.appendChild(head);

    const label = next ? next.label : 'الفجر';
    const base = next ? next.d : new Date();
    const list = el('div', 'notif-list');
    ALERT_KINDS.forEach((kind) => {
      const card = el('div', 'notif-card notif-' + kind.id);
      const top = el('div', 'notif-top');
      top.appendChild(el('span', 'notif-app', 'مشكاة'));
      top.appendChild(el('span', 'notif-time', fmtTime(new Date(base.getTime() + kind.offset * 60000))));
      card.appendChild(top);
      card.appendChild(el('p', 'notif-title', kind.title(label)));
      card.appendChild(el('p', 'notif-body', kind.body));
      const send = el('button', 'btn small notif-send', 'جرّبها دلوقتي');
      send.type = 'button';
      send.addEventListener('click', () => fireAlert(kind, label));
      card.appendChild(send);
      list.appendChild(card);
    });
    panel.appendChild(list);
    sheet.appendChild(panel);
    sheet.addEventListener('click', (e) => { if (e.target === sheet) sheet.remove(); });
    document.body.appendChild(sheet);
  }

  function muezzinSheet(k, label, onPick) {
    const sheet = el('div', 'sheet');
    const panel = el('div', 'sheet-panel');
    const head = el('div', 'sheet-head');
    head.appendChild(el('span', 'sheet-where', 'مؤذن ' + label));
    const close = el('button', 'sheet-close', '✕');
    close.type = 'button';
    close.setAttribute('aria-label', 'إغلاق');
    close.addEventListener('click', () => sheet.remove());
    head.appendChild(close);
    panel.appendChild(head);
    const list = el('div', 'mz-list');
    const chosen = chosenAdhan(k);
    getAdhans().then((items) => {
      items.forEach((it) => {
        const row = el('button', 'mz-row' + (chosen && chosen.file === it.file ? ' is-on' : ''));
        row.type = 'button';
        row.appendChild(el('span', 'mz-name', it.name));
        row.appendChild(el('span', 'mz-mark', chosen && chosen.file === it.file ? '✓' : ''));
        row.addEventListener('click', () => {
          setMuezzin(k, it.file);
          sheet.remove();
          if (onPick) onPick();
        });
        list.appendChild(row);
      });
      if (!items.length) list.appendChild(el('p', 'dl-note', 'مفيش تسجيلات متاحة حاليًا.'));
    });
    panel.appendChild(list);
    sheet.appendChild(panel);
    sheet.addEventListener('click', (e) => { if (e.target === sheet) sheet.remove(); });
    document.body.appendChild(sheet);
  }

  function nextNow(loc) {
    const now = new Date();
    const pt = timesFor(loc.lat, loc.lon, now);
    let nx = nextPrayer(pt, now);
    if (!nx) {
      const tmr = timesFor(loc.lat, loc.lon, new Date(now.getTime() + 86400000));
      nx = { k: 'fajr', label: 'الفجر', d: tmr.fajr };
    }
    return { now, pt, nx };
  }

  /* تحديث سطر «الصلاة القادمة» وكارت الصلاة القادمة كل دقيقة من غير ما نعمل رندر للصفحة */
  function refreshNextLine() {
    const loc = savedLoc();
    if (!loc) return;
    const n = nextNow(loc);
    const nameEl = document.querySelector('.pt-alerts-next-name');
    if (nameEl) nameEl.textContent = n.nx.label;
    const topName = document.querySelector('.pt-next-name');
    if (topName) topName.textContent = `${n.nx.label} · ${fmtTime(n.nx.d)}`;
    const leftEl = document.querySelector('.pt-next-left');
    if (leftEl) {
      const mins = Math.max(0, Math.round((n.nx.d - n.now) / 60000));
      const hh = Math.floor(mins / 60);
      const mm = mins % 60;
      leftEl.textContent = hh ? `بعد ${ar(hh)} ساعة و${ar(mm)} دقيقة` : `بعد ${ar(mm)} دقيقة`;
    }
    /* النقطة الحمرا بتتنقل لوحدها للصلاة اللي بعدها أول ما الصلاة الحالية تخلص */
    document.querySelectorAll('.pt-table .pt-row').forEach((r) => {
      const k = r.dataset.k;
      const isNext = k === n.nx.k;
      r.classList.toggle('is-next', isNext);
      const nm = r.querySelector('.pt-name');
      const dot = nm ? nm.querySelector('.pt-dot-row') : null;
      if (isNext && nm && !dot) nm.appendChild(el('span', 'pt-dot pt-dot-row'));
      if (!isNext && dot) dot.remove();
      const t = r.querySelector('.pt-time');
      if (t && n.pt[k]) t.textContent = fmtTime(n.pt[k]);
    });
    /* نفس الحكاية في كارت مواقيت اليوم اللي في الرئيسية */
    document.querySelectorAll('.hp-row .hp-cell').forEach((c) => {
      const k = c.dataset.k;
      c.classList.toggle('is-next', k === n.nx.k);
      const t = c.querySelector('.hp-time');
      if (t && n.pt[k]) t.textContent = fmtTime(n.pt[k]);
    });
    const ims = document.querySelector('.hp-ims');
    if (ims) ims.textContent = `الإمساك ${fmtTime(n.pt.fajr)} · الإفطار ${fmtTime(n.pt.maghrib)}`;
  }
  setInterval(refreshNextLine, 30000);

  function alertsCard(pt, loc, next) {
    const box = el('div', 'pt-alerts');
    const head = el('div', 'pt-alerts-head');
    head.appendChild(el('span', 'pt-alerts-h', 'تنبيهات الصلاة'));
    const state = el('span', 'pt-alerts-state', alertsOn() && canNotify() ? 'تشغيل' : 'إيقاف');
    state.classList.toggle('is-on', alertsOn() && canNotify());
    head.appendChild(state);
    box.appendChild(head);

    const nextLine = el('p', 'pt-alerts-next');
    nextLine.append('الصلاة القادمة — ');
    nextLine.appendChild(el('span', 'pt-alerts-next-name', next ? next.label : 'الفجر'));
    box.appendChild(nextLine);

    const pattern = el('div', 'pt-alerts-pattern');
    const refK = next ? next.k : 'fajr';
    const tms = alertTimes(pt, refK);
    ALERT_KINDS.forEach((kind, i) => {
      const chip = el('div', 'pt-alert-chip pt-alert-' + kind.id);
      chip.appendChild(el('span', 'pa-time', tms[i]));
      chip.appendChild(el('span', 'pa-label', kind.label));
      pattern.appendChild(chip);
    });
    box.appendChild(pattern);

    /* زرار واحد متحرك (سويتش) بدل تشغيل/إيقاف */
    const live = alertsOn() && canNotify();
    const acts = el('div', 'pt-alerts-acts');
    const sw = el('button', 'pt-switch' + (live ? ' is-on' : ''), '');
    sw.type = 'button';
    sw.setAttribute('role', 'switch');
    sw.setAttribute('aria-checked', live ? 'true' : 'false');
    sw.setAttribute('aria-label', 'تنبيهات الصلاة');
    sw.appendChild(el('span', 'pt-switch-knob'));

    sw.addEventListener('click', async () => {
      if (alertsOn() && canNotify()) {
        store.set(ALERT_KEY, false);
        scheduleAlerts(loc);
        renderPrayerPage(loc);
        return;
      }
      if (!('Notification' in window)) {
        state.textContent = 'المتصفح مش بيدعم التنبيهات';
        return;
      }
      const perm = Notification.permission === 'granted' ? 'granted' : await Notification.requestPermission();
      store.set(ALERT_KEY, perm === 'granted');
      if (perm === 'granted') scheduleAlerts(loc);
      renderPrayerPage(loc);
    });
    acts.appendChild(sw);
    box.appendChild(acts);

    /* جوه تطبيق أندرويد الإشعارات بتتظبط من التطبيق نفسه، مش من إذن المتصفح */
    if (inApp()) {

    } else if (!alertsOn()) {

    } else if (!canNotify()) {
      box.appendChild(el('p', 'pt-alerts-note', 'التنبيهات مقفولة من إعدادات المتصفح.'));
    }
    return box;
  }

  let prayerTab = 'times';

  function renderPrayerPage(loc) {
    document.title = 'الصلاة — مشكاة';
    const page = el('div', 'page');
    page.appendChild(sectionHead('الصلاة', 'المواقيت · الأذان · السنن · الأدعية · ختمة الصلاة', '#/'));

    /* شرايط التابات: واضحة وكبيرة، وبتفضل ثابتة فوق */
    const TABS = [['times', 'المواقيت'], ['adhan', 'الأذان'], ['sunan', 'السنن'], ['duas', 'الأدعية'], ['khatma', 'ختمة الصلاة']];
    const strip = el('div', 'pt-tabs');
    const panels = {};
    TABS.forEach(([k, label]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pt-tab';
      b.textContent = label;
      b.dataset.k = k;
      b.addEventListener('click', () => showTab(k));
      strip.appendChild(b);
      const pn = el('div', 'pt-panel');
      pn.dataset.k = k;
      panels[k] = pn;
    });
    const showTab = (k) => {
      prayerTab = k;
      [...strip.children].forEach((b) => b.classList.toggle('is-on', b.dataset.k === k));
      Object.keys(panels).forEach((x) => { panels[x].hidden = x !== k; });
    };

    const timesPanel = panels.times;
    if (!loc) {
      locationCard(timesPanel, {
        message: 'محتاجين مكانك نحسب المواقيت.',
        button: 'استخدم موقعي',
        onLocated: () => renderPrayerPage(savedLoc()),
      });
    } else {
      const now = new Date();
      const pt = timesFor(loc.lat, loc.lon, now);

      const head = el('div', 'pt-place');
      head.appendChild(el('span', 'pt-place-name', loc.place || 'موقعك الحالي'));
      head.appendChild(el('span', 'pt-place-coords', placeLine(loc)));
      panels.times.appendChild(head);

      const dateLine = el('p', 'pt-date', `${gregText(now)} · ${hijriText(now)}`);
      panels.times.appendChild(dateLine);

      let next = nextPrayer(pt, now);
      if (!next) {
        /* بعد العشاء: الصلاة الجاية هي فجر بكرة */
        const tmr = timesFor(loc.lat, loc.lon, new Date(now.getTime() + 86400000));
        next = { k: 'fajr', label: 'الفجر', d: tmr.fajr, tomorrow: true };
      }
      if (next) {
        const box = el('div', 'pt-next');
        const diff = Math.max(0, next.d - now);
        const mins = Math.round(diff / 60000);
        const hh = Math.floor(mins / 60);
        const mm = mins % 60;
        const left = hh ? `بعد ${ar(hh)} ساعة و${ar(mm)} دقيقة` : `بعد ${ar(mm)} دقيقة`;
        box.appendChild(el('span', 'pt-next-label', 'الصلاة القادمة'));
        box.appendChild(el('span', 'pt-next-name', `${next.label} · ${fmtTime(next.d)}`));
        box.appendChild(el('span', 'pt-next-left', left));
        panels.times.appendChild(box);
      }

      const alertsSlot = el('div', 'pt-alerts-slot');
      const table = el('div', 'pt-table');
      PRAYERS.forEach(([k, label]) => {
        const row = el('div', 'pt-row' + (next && next.k === k ? ' is-next' : '') + (k === 'sunrise' ? ' is-sun' : ''));
        row.dataset.k = k;
        const nameEl = el('span', 'pt-name', label);
        if (next && next.k === k) nameEl.appendChild(el('span', 'pt-dot pt-dot-row'));
        row.appendChild(nameEl);
        row.appendChild(el('span', 'pt-time', fmtTime(pt[k])));
        if (k !== 'sunrise') {
          const on = kindsOn()[k] !== false;
          const sw = el('button', 'pt-sw' + (on ? ' is-on' : ''));
          sw.type = 'button';
          sw.setAttribute('aria-pressed', on ? 'true' : 'false');
          sw.setAttribute('aria-label', `تنبيه ${label}`);
          sw.innerHTML = '<span class="pt-sw-dot"></span>';
          sw.addEventListener('click', (e) => {
            e.stopPropagation();
            setKind(k, kindsOn()[k] === false);
            scheduleAlerts(loc);
            renderPrayerPage(loc);
          });
          row.appendChild(sw);
          const mz = el('button', 'pt-mz');
          mz.type = 'button';
          mz.setAttribute('aria-label', `مؤذن ${label}`);
          mz.appendChild(el('span', 'pt-mz-name', 'المؤذن'));
          mz.addEventListener('click', (e) => {
            e.stopPropagation();
            muezzinSheet(k, label, () => renderPrayerPage(loc));
          });
          row.appendChild(mz);
        }
        table.appendChild(row);
      });
      panels.times.appendChild(table);
      alertsSlot.appendChild(alertsCard(pt, loc, next));
      panels.times.appendChild(alertsSlot);
      scheduleAlerts(loc);

      const method = el('div', 'pt-method pt-method-strip');
      [
        'طريقة الحساب: الهيئة المصرية العامة للمساحة · مذهب الشافعي',
        `الإحداثيات: ${coordsText(loc.lat, loc.lon)}`,
        `المنطقة الزمنية: ${DEVICE_TZ} · ${offsetText()}`,
      ].forEach((t) => method.appendChild(el('p', 'pt-method-line', t)));
      panels.times.appendChild(method);

      const actions = el('div', 'pt-actions');
      const refresh = el('button', 'btn small pt-refresh', null);
      refresh.type = 'button';
      refresh.appendChild(el('span', 'pt-dot'));
      refresh.appendChild(el('span', 'pt-refresh-lb', 'تحديث موقعي'));
      refresh.addEventListener('click', async () => {
        refresh.disabled = true;
        refresh.querySelector('.pt-refresh-lb').textContent = 'بنقرأ موقعك…';
        try {
          const pos = await askPosition();
          const name = await placeName(pos.lat, pos.lon);
          saveLoc({ lat: pos.lat, lon: pos.lon, acc: pos.acc, at: pos.at, place: name });
          renderPrayerPage(savedLoc());
        } catch (e) {
          refresh.disabled = false;
          refresh.querySelector('.pt-refresh-lb').textContent = 'تحديث موقعي';
          const st = el('p', 'loc-hint', 'مش قادرين نقرأ موقعك دلوقتي. اتأكد إن إذن الموقع مسموح في المتصفح وجرّب تاني.');
          actions.appendChild(st);
        }
      });
      actions.appendChild(refresh);

      const ims = el('a', 'btn small pt-ims-btn', 'امساكية رمضان');
      ims.href = '#/imsakiya';
      ims.setAttribute('aria-label', 'امساكية رمضان');
      ims.title = 'امساكية رمضان';
      actions.appendChild(ims);
      panels.times.appendChild(actions);
    }

    /* الأذان بأصوات مؤذنين */
    const adhanBox = el('div', 'lib-sec');
    adhanBox.appendChild(el('h2', 'lib-sec-h', 'الأذان'));
    const adhanList = el('div', 'lib-list');
    adhanBox.appendChild(adhanList);
    panels.adhan.appendChild(adhanBox);
    fetch('data/prayer/adhans.json').then((r) => r.json()).then((d) => {
      (d.items || []).forEach((a) => {
        adhanList.appendChild(libRow({
          title: a.name,
          sub: seerahDur(a.sec),
          url: a.url,
          file: 'أذان - ' + a.name + '.mp3',
        }));
      });
    }).catch(() => {});

    /* سنن الصلوات */
    const sunBox = el('div', 'lib-sec');
    sunBox.appendChild(el('h2', 'lib-sec-h', 'سنن الصلوات'));
    const sunTable = el('div', 'pt-table sun-table');
    [['الفجر', 'ركعتان قبلها', 'ركعتان'],
     ['الظهر', 'أربع قبلها وأربع بعدها', 'أربع'],
     ['العصر', 'أربع قبلها (غير مؤكدة)', 'أربع'],
     ['المغرب', 'ركعتان بعدها', 'ثلاث'],
     ['العشاء', 'ركعتان بعدها ثم الوتر', 'أربع']
    ].forEach((row) => {
      const r = el('div', 'pt-row');
      r.appendChild(el('span', 'pt-name', row[0]));
      r.appendChild(el('span', 'pt-sun', row[1]));
      r.appendChild(el('span', 'pt-time', row[2]));
      sunTable.appendChild(r);
    });
    sunBox.appendChild(sunTable);
    sunBox.appendChild(el('p', 'pt-method-line', 'السنن الرواتب المؤكدة اثنتا عشرة ركعة: ركعتان قبل الفجر، وأربع قبل الظهر وركعتان بعده، وركعتان بعد المغرب، وركعتان بعد العشاء.'));

    panels.sunan.appendChild(sunBox);

    /* أدعية قبل الصلاة وبعدها */
    const duaBox = el('div', 'lib-sec');
    duaBox.appendChild(el('h2', 'lib-sec-h', 'أدعية قبل الصلاة وبعدها'));
    const duaList = el('div', 'dua-list');
    [
      ['بعد الأذان', 'اللهم رب هذه الدعوة التامة والصلاة القائمة، آت محمدًا الوسيلة والفضيلة، وابعثه مقامًا محمودًا الذي وعدته.', 'https://www.hisnmuslim.com/audio/ar/25.mp3'],
      ['بعد الأذان', 'وأنا أشهد أن لا إله إلا الله وحده لا شريك له، وأن محمدًا عبده ورسوله، رضيت بالله ربًا وبالإسلام دينًا وبمحمد نبيًا.', 'https://www.hisnmuslim.com/audio/ar/23.mp3'],
      ['عند الشروع في الصلاة', 'سبحانك اللهم وبحمدك، وتبارك اسمك، وتعالى جدك، ولا إله غيرك.', 'https://www.hisnmuslim.com/audio/ar/28.mp3'],
      ['بعد السلام', 'أستغفر الله، أستغفر الله، أستغفر الله. اللهم أنت السلام ومنك السلام، تباركت يا ذا الجلال والإكرام.', 'https://www.hisnmuslim.com/audio/ar/66.mp3'],
      ['بعد السلام', 'لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير، اللهم لا مانع لما أعطيت ولا معطي لما منعت ولا ينفع ذا الجد منك الجد.', 'https://www.hisnmuslim.com/audio/ar/67.mp3'],
      ['تسبيح بعد الصلاة', 'سبحان الله ثلاثًا وثلاثين، والحمد لله ثلاثًا وثلاثين، والله أكبر ثلاثًا وثلاثين، ثم: لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.', 'https://www.hisnmuslim.com/audio/ar/69.mp3'],
      ['آية الكرسي', 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ.', 'https://www.hisnmuslim.com/audio/ar/71.mp3']
    ].forEach((d) => {
      const c = el('div', 'dua-card');
      c.appendChild(el('span', 'dua-t', d[0]));
      c.appendChild(el('span', 'dua-b', d[1]));
      const rb = window.readButton({ url: d[2], title: d[0] });
      if (rb) {
        const row = el('div', 'dua-acts');
        row.appendChild(rb);
        c.appendChild(row);
      }
      duaList.appendChild(c);
    });
    duaBox.appendChild(duaList);
    panels.duas.appendChild(duaBox);

    (function buildKhatma() {
      const box = el('div', 'dua-box');
      box.appendChild(el('p', 'dua-h', 'ختمة الصلاة'));
      const note = el('p', 'adm-mini', 'اتقالت بعد السلام من الصلاة المفروضة، بالترتيب.');
      box.appendChild(note);
      const list = el('div', 'kh-list');
      box.appendChild(list);
      panels.khatma.appendChild(box);
      fetch('data/khatma.json').then((r) => r.json()).then((d) => {
        (d.items || []).forEach((it, i) => {
          const card = el('div', 'kh-card');
          const top = el('div', 'kh-top');
          top.appendChild(el('span', 'kh-num', ar(i + 1)));
          top.appendChild(el('span', 'kh-r', it.r > 1 ? ar(it.r) + ' مرة' : 'مرة واحدة'));
          if (it.au) {
            const rb = window.readButton({ url: it.au, title: it.t.slice(0, 40) });
            if (rb) top.appendChild(rb);
          }
          card.appendChild(top);
          card.appendChild(el('p', 'kh-t', it.t));
          if (it.n) card.appendChild(el('p', 'kh-note', it.n));
          if (it.r > 1) {
            let n = 0;
            const cbtn = el('button', 'btn small kh-count', '٠ / ' + ar(it.r));
            cbtn.type = 'button';
            cbtn.addEventListener('click', () => {
              n += 1;
              if (n > it.r) n = 0;
              cbtn.textContent = n === it.r ? 'خلصت ✓' : ar(n) + ' / ' + ar(it.r);
              cbtn.classList.toggle('is-done', n === it.r);
            });
            card.appendChild(cbtn);
          }
          list.appendChild(card);
        });
      }).catch(() => { note.textContent = 'مش قادرين نحمّل الأذكار دلوقتي.'; });
    })();

    page.appendChild(strip);
    TABS.forEach(([k]) => page.appendChild(panels[k]));
    showTab(prayerTab);

    app.replaceChildren(page);
    window.scrollTo({ top: 0 });
  }

  /* ---------- امساكية رمضان ---------- */

  const IMS_YEARS = [1448, 1449];

  function ramadanDays(year) {
    const days = [];
    const start = new Date(2026, 0, 1, 12);
    const end = new Date(2030, 0, 1, 12);
    for (let d = new Date(start); d < end; d.setDate(d.getDate() + 1)) {
      const h = hijri(d);
      if (h.month === 9 && h.year === year) days.push(new Date(d));
    }
    return days;
  }

  function hm(ms) {
    const m = Math.round(ms / 60000);
    return `${ar(Math.floor(m / 60))}:${ar(String(m % 60).padStart(2, '0'))}`;
  }

  function imsakiyaRows(loc, year) {
    return ramadanDays(year).map((d, i) => {
      const pt = timesFor(loc.lat, loc.lon, d);
      const h = hijri(d);
      return {
        n: h.day || i + 1,
        date: `${DAYS[d.getDay()]} ${ar(d.getDate())} ${GREG_MONTHS[d.getMonth()]} ${ar(d.getFullYear())}`,
        suhoor: pt.fajr,
        iftar: pt.maghrib,
        len: pt.maghrib - pt.fajr,
      };
    });
  }

  function renderImsakiya(loc, year) {
    document.title = `امساكية رمضان ${ar(year)} هـ — مشكاة`;
    const page = el('div', 'page');
    page.appendChild(sectionHead('امساكية رمضان', `رمضان ${ar(year)} هـ — الإمساك والإفطار وطول الصيام`, '#/'));

    if (!loc) {
      locationCard(page, {
        message: 'الامساكية بتتحسب لمكانك.',
        button: 'استخدم موقعي',
        onLocated: () => renderImsakiya(savedLoc(), year),
      });
      app.replaceChildren(page);
      window.scrollTo({ top: 0 });
      return;
    }

    const tabs = el('div', 'dl-tabs');
    IMS_YEARS.forEach((y) => {
      const a = el('a', 'dl-tab' + (y === year ? ' is-on' : ''), `رمضان ${ar(y)} هـ`);
      a.href = `#/imsakiya/${y}`;
      tabs.appendChild(a);
    });
    page.appendChild(tabs);

    const rows = imsakiyaRows(loc, year);

    const where = el('p', 'pt-date', `${loc.place || 'موقعك الحالي'} · ${coordsText(loc.lat, loc.lon)} · ${DEVICE_TZ} · ${offsetText()}`);
    page.appendChild(where);

    if (!rows.length) {
      page.appendChild(el('p', 'dl-note', 'مش لاقيين أيام رمضان للسنة دي في التقويم.'));
      app.replaceChildren(page);
      return;
    }

    const first = rows[0];
    const last = rows[rows.length - 1];
    const lens = rows.map((r) => r.len);
    const minLen = Math.min(...lens);
    const maxLen = Math.max(...lens);
    const summary = el('p', 'dl-sum',
      `${ar(rows.length)} يومًا · من ${first.date} إلى ${last.date} · أقصر صيام ${hm(minLen)} وأطول صيام ${hm(maxLen)}`);
    page.appendChild(summary);

    const table = el('div', 'ims-table');
    const head = el('div', 'ims-row ims-head');
    ['رمضان', 'اليوم', 'الإمساك', 'الإفطار', 'طول الصيام'].forEach((t) => head.appendChild(el('span', null, t)));
    table.appendChild(head);

    rows.forEach((r) => {
      const row = el('div', 'ims-row');
      row.appendChild(el('span', 'ims-n', ar(r.n)));
      row.appendChild(el('span', 'ims-d', r.date));
      row.appendChild(el('span', 'ims-t', fmtTime(r.suhoor)));
      row.appendChild(el('span', 'ims-t', fmtTime(r.iftar)));
      row.appendChild(el('span', 'ims-l', hm(r.len)));
      table.appendChild(row);
    });
    page.appendChild(table);

    const note = el('div', 'pt-method');
    note.appendChild(el('p', 'pt-method-line',
      'الحساب: الهيئة المصرية العامة للمسح (الفجر ١٩٫٥°، العشاء ١٧٫٥°، العصر شافعي)، على إحداثياتك، وبتوقيت جهازك مع التوقيت الصيفي/الشتوي.'));

    const dl = el('button', 'btn small', null);
    dl.type = 'button';
    dl.innerHTML = ICON.download + '<span>تحميل الامساكية</span>';
    dl.addEventListener('click', () => {
      const lines = [`امساكية رمضان ${ar(year)} هـ — ${loc.place || 'موقعك'} (${coordsText(loc.lat, loc.lon)})`];
      lines.push('رمضان\tاليوم\tالإمساك\tالإفطار\tطول الصيام');
      rows.forEach((r) => {
        lines.push([ar(r.n), r.date, fmtTime(r.suhoor), fmtTime(r.iftar), hm(r.len)].join('\t'));
      });
      lines.push('المصدر: حساب الهيئة المصرية العامة للمسح على جهازك.');
      saveBlob(new Blob(['\ufeff' + lines.join('\n')], { type: 'text/plain;charset=utf-8' }), `imsakiya-ramadan-${year}.txt`);
    });
    note.appendChild(dl);
    page.appendChild(note);

    app.replaceChildren(page);
    window.scrollTo({ top: 0 });
  }

  /* ---------- الشريط والتاريخ فوق ---------- */

  const TICKER_TEXTS = [
    'اللهم صل وسلم وبارك على سيدنا محمد وعلى آله وصحبه أجمعين.',
    'اللهم صلِّ وسلم على نبينا محمد، عدد ما ذكره الذاكرون، وغفل عن ذكره الغافلون.',
  ];

  function tickerLines() {
    return TICKER_TEXTS.slice();
  }

  /* الساعة جنب التاريخ: ١٢ ساعة مع صباحاً/مساءً */
  function clockText(d) {
    let h = d.getHours();
    const en = isEn();
    const half = en ? (h < 12 ? 'AM' : 'PM') : (h < 12 ? 'صباحاً' : 'مساءً');
    h = h % 12;
    if (h === 0) h = 12;
    const m = d.getMinutes();
    /* إنجليزي: أرقام لاتينية AM/PM — عربي: أرقام عربية وصباحاً/مساءً */
    const dg = (n) => (en ? String(n) : toAr(n));
    const mm = m < 10 ? dg(0) + dg(m) : dg(m);
    return dg(h) + ':' + mm + ' ' + half;
  }

  function paintClock() {
    const txt = clockText(new Date());
    const el = document.getElementById('mh-time');
    if (el) el.textContent = txt;
    const hc = document.getElementById('hdr-clock');
    if (hc) hc.textContent = txt;
  }

  function paintDates() {
    const now = new Date();
    const hj = document.getElementById('db-hijri');
    const gr = document.getElementById('db-greg');
    paintClock();
    const track = document.getElementById('ticker-track');
    if (hj) hj.textContent = hijriText(now);
    if (gr) gr.textContent = gregText(now);
    const ticker = document.querySelector('.ticker');
    if (track) {
      const lines = tickerLines().filter(Boolean);
      if (!lines.length) {
        track.replaceChildren();
        if (ticker) ticker.hidden = true;
        return;
      }
      if (ticker) ticker.hidden = false;
      track.replaceChildren();
      /* الصيغتين جنب بعض وعلامة مشكاة قبل كل واحدة */
      for (let i = 0; i < 3; i++) {
        lines.forEach((t) => track.appendChild(el('span', 'ticker-item', '◆ ' + t + ' ')));
      }
    }
  }

  /* ---------- كارت المواقيت المختصر في الصفحة الرئيسية ---------- */

  function homeCard() {
    const wrap = el('div', 'home-pray');
    const loc = savedLoc();

    if (!loc) {
      const head0 = el('div', 'hp-head');
      head0.appendChild(el('span', 'hp-title', 'مواقيت اليوم'));
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'hp-place hp-place-btn';
      b.textContent = 'اعرف موقعك';
      b.setAttribute('aria-label', 'تحديد موقعك لمعرفة المواقيت');
      b.addEventListener('click', async () => {
        b.disabled = true;
        b.textContent = 'بنقرأ موقعك…';
        try {
          const pos = await askPosition();
          const name = await placeName(pos.lat, pos.lon);
          saveLoc({ lat: pos.lat, lon: pos.lon, acc: pos.acc, at: pos.at, place: name });
          if (typeof renderHome === 'function') renderHome();
        } catch (e) {
          b.disabled = false;
          b.textContent = 'اسمح بالموقع من المتصفح وجرّب تاني';
        }
      });
      head0.appendChild(b);
      wrap.appendChild(head0);
      return wrap;
    }

    const now = new Date();
    const pt = timesFor(loc.lat, loc.lon, now);
    const next = nextPrayer(pt, now);

    const head = el('div', 'hp-head');
    head.appendChild(el('span', 'hp-title', 'مواقيت اليوم'));
    /* اسم المكان: بالضغط عليه بيعمل بحث على موقعك الحالي ويغيّره */
    const place = loc.place || 'تغيير الموقع';
    const placeBtn = document.createElement('button');
    placeBtn.type = 'button';
    placeBtn.className = 'hp-place hp-place-btn';
    placeBtn.textContent = place;
    placeBtn.setAttribute('aria-label', 'تغيير الموقع');
    placeBtn.addEventListener('click', async () => {
      const before = placeBtn.textContent;
      placeBtn.disabled = true;
      placeBtn.textContent = 'بنبحث عن موقعك…';
      try {
        const pos = await askPosition();
        const name = await placeName(pos.lat, pos.lon);
        saveLoc({ lat: pos.lat, lon: pos.lon, acc: pos.acc, at: pos.at, place: name });
        if (typeof renderHome === 'function') renderHome();
      } catch (e) {
        placeBtn.disabled = false;
        placeBtn.textContent = before;
      }
    });
    head.appendChild(placeBtn);
    wrap.appendChild(head);

    const row = el('div', 'hp-row');
    [['fajr', 'الفجر'], ['dhuhr', 'الظهر'], ['asr', 'العصر'], ['maghrib', 'المغرب'], ['isha', 'العشاء']].forEach(([k, label]) => {
      const c = el('span', 'hp-cell' + (next && next.label === label ? ' is-next' : ''));
      c.dataset.k = k;
      c.appendChild(el('span', 'hp-name', label));
      c.appendChild(el('span', 'hp-time', fmtTime(pt[k])));
      row.appendChild(c);
    });
    wrap.appendChild(row);

    const foot = el('div', 'hp-foot');
    foot.appendChild(el('span', 'hp-ims', `الإمساك ${fmtTime(pt.fajr)} · الإفطار ${fmtTime(pt.maghrib)}`));
    wrap.appendChild(foot);
    return wrap;
  }

  window.prayerHomeCard = homeCard;
  /* ---------- صفحة البوصلة ---------- */

  function qiblaDistanceKm(lat, lon) {
    const R = 6371;
    const dLat = (KAABA.lat - lat) * Math.PI / 180;
    const dLon = (KAABA.lon - lon) * Math.PI / 180;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat * Math.PI / 180) * Math.cos(KAABA.lat * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
    return Math.round(2 * R * Math.asin(Math.sqrt(a)));
  }

  function dirWord(b) {
    const names = ['شمال', 'شمال شرق', 'شرق', 'جنوب شرق', 'جنوب', 'جنوب غرب', 'غرب', 'شمال غرب'];
    return names[Math.round(((b % 360) + 360) % 360 / 45) % 8];
  }

  function compassSvg(size) {
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 240 240');
    svg.setAttribute('class', 'qb-svg');
    svg.style.width = size + 'px';
    svg.style.height = size + 'px';
    svg.setAttribute('aria-hidden', 'true');
    let h = '<circle cx="120" cy="120" r="112" fill="none" stroke="rgba(212,162,76,.35)" stroke-width="1.6"/>';
    h += '<circle cx="120" cy="120" r="94" fill="none" stroke="rgba(212,162,76,.18)" stroke-width="1"/>';
    for (let d = 0; d < 360; d += 10) {
      const a = (d - 90) * Math.PI / 180;
      const major = d % 30 === 0;
      const r1 = major ? 100 : 106;
      h += '<line x1="' + (120 + r1 * Math.cos(a)).toFixed(1) + '" y1="' + (120 + r1 * Math.sin(a)).toFixed(1)
        + '" x2="' + (120 + 112 * Math.cos(a)).toFixed(1) + '" y2="' + (120 + 112 * Math.sin(a)).toFixed(1)
        + '" stroke="rgba(212,162,76,' + (major ? '.55' : '.2') + ')" stroke-width="' + (major ? '1.5' : '1') + '"/>';
    }
    h += '<text x="120" y="34" text-anchor="middle" fill="#9fb0c4" font-size="12">ش</text>';
    h += '<text x="120" y="216" text-anchor="middle" fill="#9fb0c4" font-size="12">ج</text>';
    h += '<text x="30" y="124" text-anchor="middle" fill="#9fb0c4" font-size="12">غ</text>';
    h += '<text x="210" y="124" text-anchor="middle" fill="#9fb0c4" font-size="12">ق</text>';
    svg.innerHTML = h;
    const needle = document.createElementNS(NS, 'g');
    needle.setAttribute('class', 'qb-needle');
    needle.innerHTML =
      '<line x1="120" y1="120" x2="120" y2="40" stroke="#d4a24c" stroke-width="3.4" stroke-linecap="round"/>'
      + '<line x1="120" y1="120" x2="120" y2="176" stroke="rgba(212,162,76,.35)" stroke-width="2.6" stroke-linecap="round"/>'
      + '<circle cx="120" cy="120" r="7" fill="#0b1220" stroke="#d4a24c" stroke-width="2.2"/>';
    const kaaba = document.createElementNS(NS, 'g');
    kaaba.innerHTML =
      '<rect x="111" y="24" width="18" height="18" rx="3" fill="#1f6f5c" stroke="#e6c07a" stroke-width="1.6"/>'
      + '<line x1="111" y1="31" x2="129" y2="31" stroke="#e6c07a" stroke-width="1.1"/>';
    svg.appendChild(needle);
    svg.appendChild(kaaba);
    svg.__needle = needle;
    svg.__kaaba = kaaba;
    return svg;
  }

  function renderQiblaPage() {
    view = { type: 'qibla' };
    document.title = 'القبلة — مشكاة';
    const page = el('div', 'page');
    page.appendChild(sectionHead('القبلة', 'اتجاه القبلة من مكانك', '#/'));
    const loc = savedLoc();

    if (!loc) {
      const box = el('div', 'qb-empty');
      box.appendChild(el('p', 'qb-empty-t', 'محتاجين موقعك نحسب اتجاه القبلة.'));
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn small';
      b.textContent = 'اعرف موقعك';
      b.addEventListener('click', async () => {
        b.disabled = true;
        b.textContent = 'بنقرأ موقعك…';
        try {
          const pos = await askPosition();
          const name = await placeName(pos.lat, pos.lon);
          saveLoc({ lat: pos.lat, lon: pos.lon, acc: pos.acc, at: pos.at, place: name });
          renderQiblaPage();
        } catch (e) {
          b.disabled = false;
          b.textContent = 'اسمح بالموقع من المتصفح وجرّب تاني';
        }
      });
      box.appendChild(b);
      page.appendChild(box);
      app.replaceChildren(page);
      window.scrollTo({ top: 0 });
      return;
    }

    const bearing = qiblaBearing(loc.lat, loc.lon);
    const km = qiblaDistanceKm(loc.lat, loc.lon);
    const card = el('div', 'qb-card');
    const svg = compassSvg(250);
    card.appendChild(svg);
    page.appendChild(card);

    /* زرار واحد واضح تحت البوصلة على طول: بيظهر بس لو البوصلة واقفة ومحتاجة تصريح */
    const act = el('button', 'btn small qb-act', 'شغّل البوصلة');
    act.type = 'button';
    act.hidden = true;
    act.addEventListener('click', () => {
      if (!window.Qibla) return;
      act.disabled = true;
      Promise.resolve(window.Qibla.ask(true)).then((r) => {
        act.disabled = false;
        if (r !== 'granted') act.hidden = false;
      });
    });
    page.appendChild(act);

    const facts = el('div', 'qb-facts');
    facts.appendChild(el('span', 'qb-big', `${Math.round(bearing)}°`));
    facts.appendChild(el('span', 'qb-word', dirWord(bearing)));
    facts.appendChild(el('span', 'qb-sub', `${loc.place ? loc.place + ' · ' : ''}مكة المكرمة · ${km.toLocaleString('en-US')} كم`));
    page.appendChild(facts);

    const hint = el('p', 'qb-hint', 'السهم الذهبي بيشاور على الكعبة. لفّ الموبايل على الأرض كأنه بوصلة، وامشي في اتجاه السهم.');
    page.appendChild(hint);

    const status = el('p', 'qb-state', '');
    page.appendChild(status);


    const spin = (heading) => {
      const a = heading == null ? bearing : (bearing - heading + 360) % 360;
      svg.__needle.setAttribute('transform', `rotate(${a.toFixed(1)} 120 120)`);
      svg.__kaaba.setAttribute('transform', `rotate(${a.toFixed(1)} 120 120)`);
    };
    spin(null);

    let unsub = null;
    let wasIn = false;
    const paintState = (st) => {
      if (document.body.contains(svg)) wasIn = true;
      else if (wasIn) { if (unsub) unsub(); if (window.Qibla) window.Qibla.pageIn(false); return; }
      spin(st.heading);
      if (st.state === 'live') {
        status.textContent = 'العقرب بيتحرك مع الموبايل — لفّ الموبايل والسهم يفضل على الكعبة.';
      } else if (st.state === 'starting') {
        status.textContent = 'بنجهّز القبلة…';
      } else if (st.state === 'need') {
        status.textContent = 'دوس «شغّل البوصلة» مرة واحدة بس، وبعد كده هتشتغل لوحدها من غير ما نسألك تاني.';
        act.hidden = false;
      } else if (st.state === 'denied') {
        status.textContent = 'المتصفح رفض إذن الاتجاه، ومش هنسأل تاني لوحدنا. اسمح بالوصول للحركة والاتجاه من إعدادات الجهاز، وبعدها دوس «شغّل البوصلة».';
        act.hidden = false;
      } else if (st.state === 'nope') {
        status.textContent = 'الموبايل ده مش بيدّي اتجاه بوصلة، فالسهم متثبت على زاوية القبلة من الشمال.';
      } else {
        status.textContent = '';
      }
      if (st.state === 'live' || st.state === 'starting') act.hidden = true;
    };

    app.replaceChildren(page);
    window.scrollTo({ top: 0 });
    if (window.Qibla) { window.Qibla.pageIn(true); unsub = window.Qibla.sub(paintState); }
  }

  window.renderQiblaPage = renderQiblaPage;

  /* ---------- بوصلة القبلة في الصفحة الرئيسية ---------- */

  const KAABA = { lat: 21.422487, lon: 39.826206 };

  function qiblaBearing(lat, lon) {
    const R = Math.PI / 180;
    const dLon = (KAABA.lon - lon) * R;
    const y = Math.sin(dLon);
    const x = Math.cos(lat * R) * Math.tan(KAABA.lat * R) - Math.sin(lat * R) * Math.cos(dLon);
    const b = Math.atan2(y, x) / R;
    return (b + 360) % 360;
  }



  /* ---------- وصل الصفحات بالراوتر ---------- */

  const baseRoute = typeof routeExtra === 'function' ? routeExtra : function () { return false; };
  window.routeExtra = function (path, p) {
    if (path === '/prayer' || path.indexOf('/prayer/') === 0) {
      const t = path.split('/')[2];
      if (t && ['times', 'adhan', 'sunan', 'duas', 'khatma'].indexOf(t) > -1) prayerTab = t;
      renderPrayerPage(savedLoc());
      return true;
    }
    if (path === '/qibla' || path.startsWith('/qibla/')) {
      renderQiblaPage();
      return true;
    }
    if (path === '/imsakiya' || path.startsWith('/imsakiya/')) {
      const y = +(path.split('/')[2] || IMS_YEARS[0]);
      renderImsakiya(savedLoc(), IMS_YEARS.includes(y) ? y : IMS_YEARS[0]);
      return true;
    }
    return baseRoute(path, p);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', paintDates);
  } else {
    paintDates();
  }
  setInterval(paintDates, 60000);
  setInterval(paintClock, 10000);
  window.paintDatesNow = paintDates;

  /* لو التنبيهات متسجّلة، بنجدولها مع فتح الموقع */
  if (alertsOn() && canNotify()) {
    const loc0 = savedLoc();
    if (loc0) setTimeout(() => scheduleAlerts(loc0), 2500);
  }
})();
