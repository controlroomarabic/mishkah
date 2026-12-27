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

  window.hijriText = (d) => hijriText(d);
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

  window.__prayerTimesFor = (lat, lon, date) => timesFor(lat, lon, date);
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

  /* يوم الجمعة: الظهر بيتكتب «الظهر (الجمعة)» — باقي الأيام و باقي الصلوات زي ما هي */
  function isFridayToday() { return new Date().getDay() === 5; }
  function dhuhrLabel(k, label) { return (k === 'dhuhr' && isFridayToday()) ? 'الظهر (الجمعة)' : label; }

  /* ---------- سنن الجمعة: ملخّص عملي مع مصدر كل بند ---------- */
  const FRIDAY_SUNAN = [
    ['الغُسل', 'اغتسل يوم الجمعة قبل ما تخرج.', 'البخاري ٨٧٧ · مسلم ٨٤٦: «إذا جاء أحدكم الجمعة فليغتسل».'],
    ['التنظيف والطيب والسواك', 'تطهّر وتنظّف، وادهن أو تطيّب من طيب بيتك، وسوّك.', 'مسلم ٨٥٧: «لا يغتسل رجل يوم الجمعة ويتطهّر ما استطاع من طهر، ويدهن من دهنه أو يمس من طيب بيته… غُفر له ما بينه وبين الجمعة الأخرى».'],
    ['أحسن الثياب', 'البس أحسن هدومك للجمعة، مش هدوم الشغل العادية.', 'أبو داود ١٠٧٨ · ابن ماجه ١٠٩٦: «ما على أحدكم إن وجد سعة أن يتخذ ثوبين ليوم الجمعة سوى ثوبي مهنته» — صحّحه الألباني.'],
    ['التبكير للمسجد', 'روّح بدري، وامشي بهدوء، ومتخطّيش رقاب الناس.', 'البخاري ٨٨١ · مسلم ٨٥٠: «من راح في الساعة الأولى فكأنما قرّب قربانًا…».'],
    ['ركعتان قبل ما تقعد', 'لو دخلت والإمام بيخطب، صلّ ركعتين خفيفتين ثم اقعد وأنصت.', 'مسلم ٨٧٥: «إذا جاء أحدكم يوم الجمعة والإمام يخطب فليصلِّ ركعتين وليتجوّز فيهما».'],
    ['الصلاة على النبي ﷺ', 'أكتر من الصلاة عليه ﷺ في يوم الجمعة.', 'أبو داود ١٠٤٧ · ابن ماجه ١٠٨٥: «إن من أفضل أيامكم يوم الجمعة، فأكثروا عليّ من الصلاة فيه» — حسّنه الألباني.'],
    ['سورة الكهف', 'اقرأ سورة الكهف في يوم الجمعة.', 'الحاكم ٢/٣٦٨ والبيهقي: «من قرأ سورة الكهف يوم الجمعة أضاء له من النور ما بين الجمعتين» — صحّحه الألباني في صحيح الترغيب ٧٣٦.'],
    ['ساعة الإجابة', 'آخر ساعة قبل المغرب (بعد العصر): أكثر من الدعاء لنفسك ووالديك والمسلمين.', 'البخاري ٩٣٥ · مسلم ٨٥٢: «فيها ساعة لا يوافقها عبد مسلم يسأل الله شيئًا إلا أعطاه إياه» — والوقت في أبي داود ١٠٤٨ والترمذي ٤٨٩: «آخر ساعة بعد العصر».'],
  ];

  function fridaySunanSheet() {
    const sheet = el('div', 'sheet');
    const panel = el('div', 'sheet-panel fs-panel');
    const head = el('div', 'sheet-head');
    head.appendChild(el('span', 'sheet-where', 'سنن الجمعة'));
    const close = el('button', 'sheet-close', '✕');
    close.type = 'button';
    close.setAttribute('aria-label', 'إغلاق');
    close.addEventListener('click', () => sheet.remove());
    head.appendChild(close);
    panel.appendChild(head);
    const list = el('div', 'fs-list');
    FRIDAY_SUNAN.forEach(([t, x, src], i) => {
      const row = el('div', 'fs-item');
      row.appendChild(el('span', 'fs-n', toAr(i + 1)));
      const body = el('div', 'fs-body');
      body.appendChild(el('span', 'fs-t', t));
      body.appendChild(el('span', 'fs-x', x));
      body.appendChild(el('span', 'fs-src', src));
      row.appendChild(body);
      list.appendChild(row);
    });
    panel.appendChild(list);
    sheet.appendChild(panel);
    sheet.addEventListener('click', (e) => { if (e.target === sheet) sheet.remove(); });
    document.body.appendChild(sheet);
  }

  function offsetText() {
    try {
      const parts = new Intl.DateTimeFormat('en', { timeZone: DEVICE_TZ, timeZoneName: 'shortOffset' }).formatToParts(new Date());
      const tz = parts.find((p) => p.type === 'timeZoneName');
      return (tz ? tz.value : '').replace('GMT', 'UTC').replace(/:00$/, '');
    } catch (e) { return ''; }
  }

  /* ---------- الموقع ---------- */

  const LOC_KEY = 'quran.loc.v1';
  /* مسح أي اسم منطقة قديم اتكتب بإيد المستخدم قبل كده */
  try { localStorage.removeItem('quran.place.manual.v1'); } catch (e) {}
  const PLACE_KEY = 'quran.place.v1';

  window.__savedLoc = () => savedLoc();
  window.__askPosition = () => askPosition();
  function savedLoc() {
    const v = store.get(LOC_KEY, null);
    return v && typeof v.lat === 'number' && typeof v.lon === 'number' ? v : null;
  }

  function saveLoc(loc) { store.set(LOC_KEY, loc); }

  /* أفضل قراءة: بنسمع الموقع لحد ٢٠ ثانية، بنحتفظ بأدق قراءة، وبنقف بدري عند ٥ متر */
  /* دقة الموقع زي ما الجهاز قالها بالظبط: من غير تقريب، وبأرقام عربية */
  const accText = (a) => {
    const s = String(a);
    return ar(s.indexOf('.') > -1 ? s.replace(/\.(\d)\d+$/, '.$1').replace('.', '٫') : s);
  };

  /* قراءة سريعة: بناخد أول قراءة دقتها أحسن من ١٠ متر ونخلص على طول.
     لو مفيش، بنسمع ٤ ثواني بالكتير وبنحتفظ بالقراءات اللي دقتها ١٥ متر أو أحسن ونعمل متوسطها.
     الرقم المعروض هو دقة أحسن قراءة اتاخدت زي ما الجهاز قالها بالظبط، من غير تقريب ولا تصغير. */
  function askPosition() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) { reject(new Error('nogeo')); return; }
      const MAX_MS = 4000;
      const GOOD = 10;
      const KEEP = 15;
      const kept = [];
      let bestSingle = null;
      let watchId = null;
      let timer = null;
      let done = false;
      let lastErr = null;
      const finish = () => {
        if (done) return;
        done = true;
        if (watchId !== null) { try { navigator.geolocation.clearWatch(watchId); } catch (e) {} }
        if (timer) clearTimeout(timer);
        const set = kept.length ? kept : (bestSingle ? [bestSingle] : []);
        if (!set.length) { reject(lastErr || new Error('nofix')); return; }
        const lat = set.reduce((t, r) => t + r.lat, 0) / set.length;
        const lon = set.reduce((t, r) => t + r.lon, 0) / set.length;
        const acc = set.reduce((m, r) => Math.min(m, r.acc), Infinity);
        resolve({ lat, lon, acc, at: Date.now(), reads: set.length });
      };
      const take = (pos) => {
        const acc = pos.coords.accuracy || 0;
        if (!(acc > 0)) return;
        const cand = { lat: pos.coords.latitude, lon: pos.coords.longitude, acc, at: Date.now() };
        if (!bestSingle || cand.acc < bestSingle.acc) bestSingle = cand;
        if (acc <= KEEP) {
          kept.push(cand);
          if (acc < GOOD) finish();
        }
      };
      try {
        watchId = navigator.geolocation.watchPosition(take, (err) => {
          lastErr = err;
          if (!bestSingle && err && err.code === 1) finish();   /* الإذن مرفوض: مفيش فايدة من الانتظار */
        }, { enableHighAccuracy: true, maximumAge: 0, timeout: MAX_MS });
      } catch (e) { reject(e); return; }
      timer = setTimeout(finish, MAX_MS);
    });
  }

  /* تنضيف إملائي بسيط: أسماء المحافظات بالرسم المتعارف عليه،
     والكلمات المعرّفة اللي بتخلص بـ«ه» بتتكتب «ة» — من غير ما نلمس كلمات زي «الله» */
  const AR_GOV = {
    'الاسكندريه': 'الإسكندرية', 'القاهره': 'القاهرة', 'الجيزه': 'الجيزة', 'البحيره': 'البحيرة',
    'الشرقيه': 'الشرقية', 'الغربيه': 'الغربية', 'المنوفيه': 'المنوفية', 'القليوبيه': 'القليوبية',
    'الدقهليه': 'الدقهلية', 'دمياط': 'دمياط', 'كفر الشيخ': 'كفر الشيخ', 'الاسماعيليه': 'الإسماعيلية',
    'بورسعيد': 'بورسعيد', 'السويس': 'السويس', 'شمال سيناء': 'شمال سيناء', 'جنوب سيناء': 'جنوب سيناء',
    'الفيوم': 'الفيوم', 'بنيسويف': 'بني سويف', 'بني سويف': 'بني سويف', 'المنيا': 'المنيا',
    'اسيوط': 'أسيوط', 'أسيوط': 'أسيوط', 'سوهاج': 'سوهاج', 'قنا': 'قنا', 'الاقصر': 'الأقصر',
    'اسوان': 'أسوان', 'البحر الاحمر': 'البحر الأحمر', 'الوادي الجديد': 'الوادي الجديد',
    'مطروح': 'مطروح',
  };
  const AR_KEEP = { 'الله': 1, 'بالله': 1, 'لله': 1, 'والله': 1, 'تالله': 1, 'اللهم': 1, 'الوجه': 1, 'وجوه': 1, 'الشفاه': 1 };
  function arWord(w) {
    if (AR_KEEP[w]) return w;
    if (w.length > 3 && w.indexOf('ال') === 0 && /ه$/.test(w)) return w.slice(0, -1) + 'ة';
    return w;
  }
  function arName(s) {
    if (!s) return '';
    const words = String(s).trim().split(/\s+/);
    const fixed = words.map((w) => AR_GOV[w] || arWord(w));
    const joined = fixed.join(' ');
    return AR_GOV[joined] || joined;
  }

  /* اسم المكان دايمًا من الترجمة العكسية للقراءة الحالية — مفيش أي إدخال يدوي.
     الشارع من Nominatim، والحي والمحافظة من ArcGIS (أسماء الأقسام المصرية عندهم مضبوطة) */
  async function placeName(lat, lon, opts) {
    const key = `${lat.toFixed(5)},${lon.toFixed(5)}`;
    const cached = store.get(PLACE_KEY, {});
    const keep = (name) => { if (name) { cached[key] = name; store.set(PLACE_KEY, cached); } return name; };
    const fallback = () => cached[key] || '';

    const roadP = (async () => {
      try {
        const url = 'https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=' + lat
          + '&lon=' + lon + '&zoom=18&addressdetails=1&accept-language=ar';
        const res = await fetch(url, { headers: { Accept: 'application/json' } });
        if (!res.ok) return { road: '', gov: '' };
        const d = await res.json();
        const a = d.address || {};
        return { road: a.road || '', gov: a.city || a.state || a.governorate || '' };
      } catch (e) { return { road: '', gov: '' }; }
    })();

    const adminP = (async () => {
      try {
        /* ArcGIS: المدينة = القسم/الحي، والإقليم = المحافظة (ترتيب الإحداثيات: خط الطول ثم العرض) */
        const url = 'https://geocode.arcgis.com/arcgis/rest/services/World/GeocodeServer/reverseGeocode'
          + '?f=json&location=' + lon + ',' + lat
          + '&langCode=ar&featureTypes=City,Sector,Neighborhood,District';
        const res = await fetch(url, { headers: { Accept: 'application/json' } });
        if (!res.ok) return { district: '', gov: '' };
        const d = await res.json();
        const a = d.address || {};
        return { district: a.City || '', gov: a.Region || '' };
      } catch (e) { return { district: '', gov: '' }; }
    })();

    const [nom, arc] = await Promise.all([roadP, adminP]);
    const parts = [];
    const push = (v) => { if (v && parts.indexOf(v) < 0) parts.push(v); };
    push(arName(nom.road));
    push(arName(arc.district));
    push(arName(arc.gov || nom.gov));
    if (parts.length) return keep(parts.join('، '));
    return fallback();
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


  /* ---------- تنبيهات الصلاة: إشعار قبل الأذان ١٠ دقايق، وإشعار بعده ١٠ دقايق.
     عند الأذان نفسه مفيش إشعار خالص — بيتشغّل الأذان بس. ---------- */

  const ALERT_KEY = 'prayer.alerts';
  const ALERT_KINDS = [
    { id: 'pre', offset: -10, notify: true, label: 'استعد للصلاة',
      title: (l) => `${l} بعد ١٠ دقايق`, body: 'استعد للصلاة', vibe: [120, 80, 120] },
    /* عند الأذان: مفيش إشعار (notify: false) — بس الأذان بيتشغّل */
    { id: 'now', offset: 0, notify: false, label: 'الأذان',
      title: (l) => `حان وقت الصلاة — ${l}`, body: 'الصلاة', vibe: [320, 120, 320, 120, 320] },
    { id: 'post', offset: 10, notify: true, label: 'تقبل الله',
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
    if (kind.notify !== false) {
      try {
        if (reg && reg.showNotification) await reg.showNotification(kind.title(label), opts);
        else if (canNotify()) new Notification(kind.title(label), opts);
      } catch (e) { /* مش مسموح */ }
    }
    /* عند وقت الصلاة: الأذان بس، من غير أي إشعار */
    if (kind.id === 'now') playAdhanSound(prayerKey);
  }

  /* للاختبار: بنعرض الدالتين عشان نتأكد إن وقت الصلاة مابيبعتش إشعار */
  window.__alertKinds = ALERT_KINDS;
  window.__fireAlert = fireAlert;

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
    head.appendChild(el('span', 'sheet-where', 'شكل التنبيهين — والأذان بيشتغل عند الوقت'));
    const close = el('button', 'sheet-close', '✕');
    close.type = 'button';
    close.setAttribute('aria-label', 'إغلاق');
    close.addEventListener('click', () => sheet.remove());
    head.appendChild(close);
    panel.appendChild(head);

    const label = next ? next.label : 'الفجر';
    const base = next ? next.d : new Date();
    const list = el('div', 'notif-list');
    ALERT_KINDS.filter((kind) => kind.notify !== false).forEach((kind) => {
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
    paintCountdown(n);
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

  /* عدّاد تنازلي حيّ بالثواني: «بعد ٩ د ٤٢ ث»، وتحت الدقيقة «بعد ٤٢ ث» */
  function countdownText(ms) {
    const total = Math.max(0, Math.ceil(ms / 1000));
    const hh = Math.floor(total / 3600);
    const mm = Math.floor((total % 3600) / 60);
    const ss = total % 60;
    if (hh) return `بعد ${ar(hh)} س ${ar(mm)} د ${ar(ss)} ث`;
    if (mm) return `بعد ${ar(mm)} د ${ar(ss)} ث`;
    return `بعد ${ar(ss)} ث`;
  }
  function paintCountdown(n) {
    const leftEl = document.querySelector('.pt-next-left');
    if (!leftEl) return;
    const ms = n.nx.d - n.now;
    leftEl.textContent = countdownText(ms);
    leftEl.dataset.due = String(n.nx.d.getTime());
  }
  /* مؤقّت واحد بس، بيقف لما الصفحة تختفي ويرجع لما تظهر */
  let cdTimer = null;
  function cdTick() {
    const leftEl = document.querySelector('.pt-next-left');
    if (!leftEl) { stopCd(); return; }
    const due = +leftEl.dataset.due || 0;
    if (!due) { refreshNextLine(); return; }
    const ms = due - Date.now();
    if (ms <= 0) { refreshNextLine(); return; }   /* خلص الوقت: ننتقل للصلاة اللي بعدها */
    leftEl.textContent = countdownText(ms);
  }
  function startCd() {
    if (cdTimer) return;
    cdTimer = setInterval(cdTick, 1000);
  }
  function stopCd() {
    if (!cdTimer) return;
    clearInterval(cdTimer); cdTimer = null;
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopCd();
    else { refreshNextLine(); startCd(); }
  });
  startCd();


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
    nextLine.appendChild(el('span', 'pt-alerts-next-name', next ? dhuhrLabel(next.k, next.label) : 'الفجر'));
    box.appendChild(nextLine);

    const pattern = el('div', 'pt-alerts-pattern');
    const refK = next ? next.k : 'fajr';
    const tms = alertTimes(pt, refK);
    ALERT_KINDS.forEach((kind, i) => {
      if (kind.notify === false) return;
      const chip = el('div', 'pt-alert-chip pt-alert-' + kind.id);
      const ic = el('span', 'pa-ic');
      ic.innerHTML = kind.id === 'pre'
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 9.5a5.5 5.5 0 0 1 11 0c0 4 1.5 5.5 1.5 5.5H5s1.5-1.5 1.5-5.5Z"/><path d="M10 18.5a2 2 0 0 0 4 0"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7-4.3-7-9.2A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7 2.8C19 15.7 12 20 12 20Z"/></svg>';
      chip.appendChild(ic);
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
      head.appendChild(el('span', 'pt-place-coords', coordsText(loc.lat, loc.lon)));
      if (loc.acc) {
        const when = loc.at ? ' · آخر تحديث ' + fmtTime(loc.at) : '';
        head.appendChild(el('span', 'pt-place-acc', 'دقة الموقع ±' + accText(loc.acc) + ' متر' + when));
      }

      if (loc.acc && loc.acc > 30) {
        head.appendChild(el('span', 'pt-place-hint', 'الدقة ضعيفة شوية — الوقوف جنب شباك أو الخروج للشارع بيحسّنها.'));
      }

      /* رقم الإصدار: صغير وهادي، عشان نعرف أي بيلد شغال على التليفون */

      /* فتح نفس الإحداثيات على الخريطة عشان يتأكد بنفسه */
      const mapA = el('a', 'pt-place-map', 'افتح على الخريطة');
      mapA.href = 'https://www.google.com/maps/search/?api=1&query=' + loc.lat.toFixed(6) + ',' + loc.lon.toFixed(6);
      mapA.target = '_blank';
      mapA.rel = 'noopener';
      head.appendChild(mapA);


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
        box.appendChild(el('span', 'pt-next-name', `${dhuhrLabel(next.k, next.label)} · ${fmtTime(next.d)}`));
        box.appendChild(el('span', 'pt-next-left', left));
        if (isFridayToday()) {
          const sun = el('button', 'pt-sunan-btn', 'سنن الجمعة');
          sun.type = 'button';
          sun.addEventListener('click', (e) => { e.stopPropagation(); fridaySunanSheet(); });
          box.appendChild(sun);
        }
        panels.times.appendChild(box);
      }

      const alertsSlot = el('div', 'pt-alerts-slot');
      const table = el('div', 'pt-table');
      PRAYERS.forEach(([k, label]) => {
        const row = el('div', 'pt-row' + (next && next.k === k ? ' is-next' : '') + (k === 'sunrise' ? ' is-sun' : ''));
        row.dataset.k = k;
        const nameEl = el('span', 'pt-name', dhuhrLabel(k, label));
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
      refresh.appendChild(el('span', 'pt-refresh-lb', 'حدّد موقعي'));
      refresh.addEventListener('click', async () => {
        refresh.disabled = true;
        refresh.querySelector('.pt-refresh-lb').textContent = 'بنقرأ موقعك…';
        try {
          const pos = await askPosition();
          const name = await placeName(pos.lat, pos.lon, { fresh: true });
          saveLoc({ lat: pos.lat, lon: pos.lon, acc: pos.acc, at: pos.at, place: name });
          renderPrayerPage(savedLoc());
        } catch (e) {
          refresh.disabled = false;
          refresh.querySelector('.pt-refresh-lb').textContent = 'حدّد موقعي';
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

  /* سطر التاريخ: اسم اليوم / التاريخ الميلادي / التاريخ الهجري */
  function dateLineText(now) {
    const h = hijri(now);
    if (isEn()) {
      return `${DAYS_EN[now.getDay()]} / ${ar(now.getDate())} ${GREG_MONTHS_EN[now.getMonth()]} ${ar(now.getFullYear())} — ${ar(h.day)} ${HIJRI_MONTHS_EN[h.month - 1]} ${ar(h.year)} AH`;
    }
    return `${DAYS[now.getDay()]} / ${ar(now.getDate())} ${GREG_MONTHS[now.getMonth()]} ${ar(now.getFullYear())} — ${ar(h.day)} ${HIJRI_MONTHS[h.month - 1]} ${ar(h.year)}`;
  }

  function paintDates() {
    const now = new Date();
    const line = document.getElementById('db-date');
    paintClock();
    const track = document.getElementById('ticker-track');
    if (line) line.textContent = dateLineText(now);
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
    /* بعد العشاء مفيش صلاة جاية النهاردة: بنعلّم فجر بكرة عشان الكارت يفضل حيّ */
    const tmrFajr = next ? null : timesFor(loc.lat, loc.lon, new Date(now.getTime() + 86400000)).fajr;
    [['fajr', 'الفجر'], ['dhuhr', 'الظهر'], ['asr', 'العصر'], ['maghrib', 'المغرب'], ['isha', 'العشاء']].forEach(([k, label]) => {
      const isNext = (next && next.label === label) || (!next && k === 'fajr');
      const c = el('span', 'hp-cell' + (isNext ? ' is-next' : ''));
      c.dataset.k = k;
      c.appendChild(el('span', 'hp-name', dhuhrLabel(k, label)));
      c.appendChild(el('span', 'hp-time', fmtTime((!next && k === 'fajr') ? tmrFajr : pt[k])));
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

  /* مكعب الكعبة الإيزومتريك — نفس الرسمة في البانر وفي الصفحة */
  function kaabaCubeSvg() {
    /* مكعب إيزومتريك أسود بحزام ذهبي وباب واضح */
    return '<polygon points="20,4 36,12 20,20 4,12" fill="#1b2942" stroke="#d9b06a" stroke-width="1.1"/>'
      + '<polygon points="4,12 20,20 20,36 4,28" fill="#17233a" stroke="#d9b06a" stroke-width="1.1"/>'
      + '<polygon points="36,12 20,20 20,36 36,28" fill="#0a1322" stroke="#d9b06a" stroke-width="1.1"/>'
      + '<polygon points="4,17.4 20,25.4 20,29.6 4,21.6" fill="#ecc978"/>'
      + '<polygon points="36,17.4 20,25.4 20,29.6 36,21.6" fill="#c49a4c"/>'
      + '<polygon points="9,23 14.8,25.9 14.8,33.2 9,30.3" fill="#f6e0ad" stroke="#7d5210" stroke-width="0.7"/>'
      + '<polyline points="20,4 20,20" stroke="#d9b06a" stroke-width="0.9"/>';
  }

  /* ---------- بوصلة القبلة ثلاثية الأبعاد (قرص مائل + إبرة مرفوعة + الكعبة) ---------- */
  function qibla3D(bearing) {
    const NS = 'http://www.w3.org/2000/svg';
    const stage = el('div', 'qb3-stage');
    const tilt = el('div', 'qb3-tilt');
    const rot = el('div', 'qb3-rot');
    const disc = el('div', 'qb3-disc');

    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 250 250');
    svg.setAttribute('class', 'qb3-face');
    svg.setAttribute('aria-hidden', 'true');
    let h = '<defs>'
      + '<radialGradient id="qb3f" cx="50%" cy="40%" r="64%"><stop offset="0" stop-color="#1b2b46"/><stop offset=".62" stop-color="#101c30"/><stop offset="1" stop-color="#070e1a"/></radialGradient>'
      + '<linearGradient id="qb3g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff2cf"/><stop offset=".45" stop-color="#e2b662"/><stop offset="1" stop-color="#9a6a1c"/></linearGradient>'
      + '</defs>';
    h += '<circle cx="125" cy="125" r="120" fill="url(#qb3f)" stroke="url(#qb3g)" stroke-width="2.6"/>';
    h += '<circle cx="125" cy="125" r="112" fill="none" stroke="url(#qb3g)" stroke-width=".8" opacity=".45"/>';
    h += '<circle cx="125" cy="125" r="74" fill="none" stroke="url(#qb3g)" stroke-width=".8" opacity=".3"/>';
    h += '<circle cx="125" cy="125" r="30" fill="none" stroke="url(#qb3g)" stroke-width=".7" opacity=".25"/>';
    let ticks = '<g stroke="url(#qb3g)">';
    for (let a = 0; a < 360; a += 10) {
      const big = a % 30 === 0;
      const r1 = big ? 101 : 108;
      const rad = (a - 90) * Math.PI / 180;
      ticks += '<line x1="' + (125 + Math.cos(rad) * r1).toFixed(1) + '" y1="' + (125 + Math.sin(rad) * r1).toFixed(1)
        + '" x2="' + (125 + Math.cos(rad) * 119).toFixed(1) + '" y2="' + (125 + Math.sin(rad) * 119).toFixed(1)
        + '" stroke-width="' + (big ? 2.1 : 1) + '" opacity="' + (big ? .9 : .4) + '"/>';
    }
    ticks += '</g>';
    h += ticks;
    const labs = [['شمال', 0], ['شرق', 90], ['جنوب', 180], ['غرب', 270]];
    labs.forEach((pair) => {
      const rad = (pair[1] - 90) * Math.PI / 180;
      h += '<text x="' + (125 + Math.cos(rad) * 84).toFixed(1) + '" y="' + (125 + Math.sin(rad) * 84 + 4).toFixed(1)
        + '" text-anchor="middle" font-size="11" font-weight="700" fill="url(#qb3g)" opacity=".92">' + pair[0] + '</text>';
    });
    svg.innerHTML = h;
    disc.appendChild(svg);

    /* الإبرة: مرفوعة فوق القرص */
    const needle = el('div', 'qb3-needle');
    needle.style.transform = 'rotate(' + bearing.toFixed(1) + 'deg) translateZ(18px)';
    disc.appendChild(needle);

    /* نقطة على طرف الإبرة بالظبط، بنحسب مكانها على الشاشة ونحط الكعبة فوقها
       بره سياق الـ3D عشان تفضل واقفة قصاد العين بحجمها الطبيعي */
    const tip = el('span', 'qb3-tip');
    tip.style.transform = 'rotate(' + bearing.toFixed(1) + 'deg) translateY(-128px)';
    disc.appendChild(tip);

    const kbox = el('div', 'qb3-k');
    const ksvg = document.createElementNS(NS, 'svg');
    ksvg.setAttribute('viewBox', '0 0 40 40');
    ksvg.setAttribute('aria-hidden', 'true');
    ksvg.innerHTML = kaabaCubeSvg();
    kbox.appendChild(ksvg);
    stage.appendChild(kbox);

    const place = () => {
      const sr = stage.getBoundingClientRect();
      const tr = tip.getBoundingClientRect();
      if (!sr.width || !sr.height) { setTimeout(place, 90); return; }
      kbox.style.left = (tr.left - sr.left).toFixed(1) + 'px';
      kbox.style.top = (tr.top - sr.top).toFixed(1) + 'px';
    };

    rot.appendChild(disc);
    tilt.appendChild(rot);
    stage.appendChild(tilt);

    const setHeading = (heading) => {
      const hdg = (heading == null) ? 0 : heading;
      rot.style.transform = 'rotate(' + (-hdg).toFixed(1) + 'deg)';
      requestAnimationFrame(place);
    };
    setHeading(null);
    setTimeout(place, 120);
    return { el: stage, setHeading: setHeading };
  }

  function renderQiblaPage() {
    view = { type: 'qibla' };
    document.title = 'القبلة — مشكاة';
    const page = el('div', 'page');
    page.appendChild(sectionHead('القبلة', '', '#/'));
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
    const card = el('div', 'qb-card qb-card-3d');
    const view3 = qibla3D(bearing);
    card.appendChild(view3.el);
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



    const status = el('p', 'qb-state', '');
    page.appendChild(status);


    const spin = (heading) => { view3.setHeading(heading); };
    spin(null);

    let unsub = null;
    let wasIn = false;
    const paintState = (st) => {
      if (document.body.contains(view3.el)) wasIn = true;
      else if (wasIn) { if (unsub) unsub(); if (window.Qibla) window.Qibla.pageIn(false); return; }
      spin(st.heading);
      if (st.state === 'live') {
        status.textContent = 'العقرب بيتحرك مع الموبايل — لفّ الموبايل والسهم يفضل على الكعبة.';
      } else if (st.state === 'starting') {
        status.textContent = 'بنجهّز القبلة…';
      } else if (st.state === 'need') {
        status.textContent = '';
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



  /* ---------- صفحة رمضان: الإمساك والإفطار ---------- */
  function ramadanTargetYear() {
    const h = hijri(new Date());
    return h.month <= 9 ? h.year : h.year + 1;
  }

  /* خير رمضان: أعمال وأبواب أجر ثابتة بأسانيدها */
  const RAMADAN_KHAYR = [
    ['الصيام إيمانًا واحتسابًا', 'البخاري ٣٨ · مسلم ٧٦٠: «من صام رمضان إيمانًا واحتسابًا غُفر له ما تقدم من ذنبه».'],
    ['قيام رمضان', 'البخاري ٣٧ · مسلم ٧٥٩: «من قام رمضان إيمانًا واحتسابًا غُفر له ما تقدم من ذنبه».'],
    ['ليلة القدر', 'البخاري ٣٥ · مسلم ٧٦٠: «من قام ليلة القدر إيمانًا واحتسابًا غُفر له ما تقدم من ذنبه».'],
    ['السحور', 'البخاري ١٩٢٣ · مسلم ١٠٩٥: «تسحّروا فإن في السحور بركة».'],
    ['تفطير صائم', 'الترمذي ٨٠٧ · ابن ماجه ١٧٤٦: «من فطّر صائمًا كان له مثل أجره» — صححه الألباني.'],
    ['دعوة الصائم', 'الترمذي ٢٥٢٦: «ثلاثة لا تُرد دعوتهم: الصائم حتى يفطر، والإمام العادل، ودعوة المظلوم».'],
    ['الجود والقرآن', 'البخاري ٦ · مسلم ٢٣٠٨: «كان أجود الناس، وكان أجود ما يكون في رمضان»، وكان يدارس القرآن.'],
    ['العمرة في رمضان', 'البخاري ١٧٨٢ · مسلم ١٢٥٦: «عمرة في رمضان تعدل حجة».'],
  ];

  /* مقتطفات عن رمضان: فضل الشهر + إزاي تستغل يومك (روابط يوتيوب متحققة بالعنوان والقناة) */
  const RAMADAN_CLIPS = [
    { grp: 'فضل رمضان', t: 'فضل الصيام في ١٢ دقيقة', ch: 'د. محمد حسان · قناة الرحمة', id: 'TlqBLPVIGpA', d: 772 },
    { grp: 'فضل رمضان', t: 'أهم سبعة أشياء تتغير فينا في رمضان', ch: 'د. رمضان عبد الرازق', id: 'brtMYZh9jQo', d: 796 },
    { grp: 'فضل رمضان', t: 'لا تحرم نفسك من خيرات رمضان', ch: 'الشيخ عبدالرزاق البدر', id: '0CePCme9VzU', d: 0 },
    { grp: 'استغلال اليوم', t: 'هذا أفضل برنامج في رمضان', ch: 'د. راغب السرجاني', id: 'oLH6ns2L7-w', d: 619 },
    { grp: 'استغلال اليوم', t: 'جدول عملي لاغتنام رمضان', ch: 'الشيخ نواف السالم', id: 'Tp2catYfmIA', d: 751 },
    { grp: 'استغلال اليوم', t: 'خطة رمضانية عملية', ch: 'عبدالرحمن ذاكر الهاشمي', id: 'TxgjCuBmvfM', d: 0 },
  ];

  function ramadanClipsNode() {
    const box = el('div', 'ram-clips');
    ['فضل رمضان', 'استغلال اليوم'].forEach((grp) => {
      box.appendChild(el('p', 'ram-clips-grp', grp));
      RAMADAN_CLIPS.filter((c) => c.grp === grp).forEach((c) => {
        const row = el('button', 'ram-clip');
        row.type = 'button';
        row.appendChild(el('span', 'ram-clip-play', '▶'));
        const mid = el('span', 'ram-clip-mid');
        mid.appendChild(el('span', 'ram-clip-t', c.t));
        mid.appendChild(el('span', 'ram-clip-ch', c.ch));
        row.appendChild(mid);
        if (c.d) row.appendChild(el('span', 'ram-clip-d', clipDur(c.d)));
        row.addEventListener('click', () => {
          if (typeof window.openClipPlayer === 'function') {
            window.openClipPlayer({ t: c.t, k: 'yt', id: c.id, u: 'https://www.youtube.com/watch?v=' + c.id, d: c.d });
          } else {
            window.open('https://www.youtube.com/watch?v=' + c.id, '_blank', 'noopener');
          }
        });
        box.appendChild(row);
      });
    });
    return box;
  }

  function ramSheet(title, node) {
    const sheet = el('div', 'sheet');
    const panel = el('div', 'sheet-panel fs-panel ram-sheet-panel');
    const head = el('div', 'sheet-head');
    head.appendChild(el('span', 'sheet-where', title));
    const close = el('button', 'sheet-close', '✕');
    close.type = 'button';
    close.setAttribute('aria-label', 'إغلاق');
    close.addEventListener('click', () => sheet.remove());
    head.appendChild(close);
    panel.appendChild(head);
    const body = el('div', 'ram-sheet-body');
    body.appendChild(node);
    panel.appendChild(body);
    sheet.appendChild(panel);
    sheet.addEventListener('click', (e) => { if (e.target === sheet) sheet.remove(); });
    document.body.appendChild(sheet);
  }

  /* استعد لرمضان: شعبان والاستعداد على مدار السنة */
  const READY_SHBAN = [
    ['الصيام', 'أكثِر من صيام شعبان، وكان ﷺ يكثر الصيام فيه.', 'البخاري ١٩٦٩ · مسلم ١١٥٦'],
    ['قضاء الفوائت', 'اقضِ اللي عليك من رمضان الفايت قبل ما يدخل الشهر؛ عائشة كانت لا تقضي إلا في شعبان.', 'البخاري ١٩٥٠ · مسلم ١١٤٦'],
    ['القرآن', 'كبّر وردك شوية كل أسبوع، وشعبان شهر يغفل عنه الناس.', 'النسائي ٢٣٥٧'],
    ['القيام', 'صلّ ركعتين زيادة بالليل، وعوّد نفسك على القيام قبل ما ييجي رمضان.'],
    ['الدعاء', '«اللهم بلّغنا رمضان» — كان السلف بيدعوا بيه قبله بشهور.'],
    ['تقليل الأكل', 'قلّل الأكل شوية بالنهار، عشان جسمك يستقبل الصيام من غير تعب.'],
  ];
  const READY_YEAR = [
    ['ورد قرآن ثابت', 'صفحة كل يوم أو صفحتين، أحسن من ختمة مرة في السنة وبعدها انقطاع.'],
    ['صيام التطوع', 'الاثنين والخميس، والأيام البيض ١٣ و١٤ و١٥.', 'الترمذي ٧٤٧ · النسائي ٢٤٣٣'],
    ['الصلوات في وقتها', '«أحب الأعمال إلى الله الصلاة على وقتها».', 'البخاري ٥٢٧'],
    ['صدقة صغيرة دايمة', 'مبلغ بسيط كل شهر، أحبّ الأعمال إلى الله أدومها.', 'مسلم ٧٨٣'],
    ['صلة الرحم', 'زيارة أو مكالمة أسبوعية، والرحم متعلقة بالعرش.', 'البخاري ٥٩٨٥'],
    ['استغفار دايم', '«كل ابن آدم خطّاء وخير الخطّائين التوابون».', 'الترمذي ٢٤٩٩'],
  ];

  function readyNode() {
    const box = el('div', 'rt-box');
    const block = (title, items) => {
      box.appendChild(el('p', 'rt-h', title));
      const wrap = el('div', 'ram-khayr');
      items.forEach(([t, x, src]) => {
        const row = el('div', 'ram-khayr-row');
        row.appendChild(el('span', 'ram-khayr-t', t));
        row.appendChild(el('span', 'ram-khayr-src', x));
        if (src) row.appendChild(el('span', 'ram-khayr-src', src));
        wrap.appendChild(row);
      });
      box.appendChild(wrap);
    };
    block('شعبان — التهيئة القريبة', READY_SHBAN);
    block('طول السنة — استعداد دايم', READY_YEAR);
    return box;
  }

  function renderRamadanPage() {
    const now = new Date();
    const year = ramadanTargetYear();
    document.title = 'رمضان — مشكاة';
    const page = el('div', 'page ram-page');
    page.appendChild(sectionHead('رمضان', hijriText(now), '#/'));

    const loc = savedLoc();
    if (!loc) {
      locationCard(page, {
        message: 'مواقيت الإمساك والإفطار بتتحسب لمكانك.',
        button: 'استخدم موقعي',
        onLocated: () => renderRamadanPage(),
      });
      app.replaceChildren(page);
      window.scrollTo({ top: 0 });
      return;
    }

    page.appendChild(el('p', 'pt-date',
      `${loc.place || 'موقعك الحالي'} · ${coordsText(loc.lat, loc.lon)} · ${DEVICE_TZ} · ${offsetText()}`));

    /* الإمساك والإفطار النهارده */
    const cache = {};
    const dayTimes = (d) => {
      const k = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
      if (!cache[k]) cache[k] = timesFor(loc.lat, loc.lon, d);
      return cache[k];
    };
    const pt = dayTimes(now);
    const hero = el('div', 'ram-hero');
    [['الإمساك', pt.fajr], ['الإفطار', pt.maghrib]].forEach(([lb, d]) => {
      const cell = el('div', 'ram-hero-cell');
      cell.appendChild(el('span', 'ram-hero-lb', lb));
      cell.appendChild(el('span', 'ram-hero-t', fmtTime(d)));
      hero.appendChild(cell);
    });
    page.appendChild(hero);

    const cd = el('p', 'ram-cd');
    page.appendChild(cd);
    const tick = () => {
      const t = new Date();
      const a = dayTimes(t);
      const tmr = new Date(t.getFullYear(), t.getMonth(), t.getDate() + 1);
      const b = dayTimes(tmr);
      let lb;
      let at;
      if (t < a.fajr) { lb = 'على الإمساك'; at = a.fajr; }
      else if (t < a.maghrib) { lb = 'على الإفطار'; at = a.maghrib; }
      else { lb = 'على إمساك بكرة'; at = b.fajr; }
      const ms = Math.max(0, at - t);
      const hh = Math.floor(ms / 3600000);
      const mm = Math.floor((ms % 3600000) / 60000);
      const ss = Math.floor((ms % 60000) / 1000);
      cd.textContent = `باقي ${ar(hh)}:${ar(String(mm).padStart(2, '0'))}:${ar(String(ss).padStart(2, '0'))} ${lb}`;
    };
    tick();
    const timer = setInterval(() => {
      if (!document.body.contains(cd)) { clearInterval(timer); return; }
      tick();
    }, 1000);

    const todayH = hijri(now);

    /* ---------- كروت رمضان: كل قسم كارت لوحده ببانره ---------- */
    const rows = imsakiyaRows(loc, year);

    const khayrNode = () => {
      const box = el('div', 'ram-khayr');
      RAMADAN_KHAYR.forEach(([t, src]) => {
        const row = el('div', 'ram-khayr-row');
        row.appendChild(el('span', 'ram-khayr-t', t));
        row.appendChild(el('span', 'ram-khayr-src', src));
        box.appendChild(row);
      });
      return box;
    };

    const prevPt = timesFor(loc.lat, loc.lon, new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1));
    const nightLen = pt.fajr.getTime() - prevPt.maghrib.getTime();
    const lastThird = new Date(pt.fajr.getTime() - nightLen / 3);
    /* يوم رمضان كامل من السحور للتهجّد — مواقيت + ورد + أذكار + أدعية */
    const min = (d, m) => new Date(d.getTime() + m * 60000);
    const inRam = todayH.month === 9;
    const wnum = inRam ? todayH.day : 1;
    const pagesPerDay = Math.ceil(604 / (rows.length || 30));   /* ٦٠٤ صفحة ÷ أيام رمضان */
    const p1 = Math.floor(pagesPerDay / 2);
    const p2 = pagesPerDay - p1;
    const daySteps = [
      { type: 'ورد', title: 'السحور', at: min(pt.fajr, -1), t: `قبل ${fmtTime(pt.fajr)}`,
        x: 'تسحّر ولو بلقمات، واستغفر وأنت ساحر.', src: 'البخاري ١٩٢٣ · مسلم ١٠٩٥' },
      { type: 'صلاة', title: 'الفجر', at: pt.fajr, t: fmtTime(pt.fajr),
        x: 'الفجر في وقته، وبعده أذكار الصباح.' },
      { type: 'ورد', title: 'بعد الفجر', at: min(pt.fajr, 25), t: fmtTime(min(pt.fajr, 25)),
        x: `ورد القرآن الأول — ${ar(p1)} صفحات.` },
      { type: 'صلاة', title: 'الشروق', at: pt.sunrise, t: fmtTime(pt.sunrise),
        x: 'ركعتا الضحى بعد الشروق بربع ساعة.' },
      { type: 'ورد', title: 'الضحى', at: min(pt.sunrise, 20), t: fmtTime(min(pt.sunrise, 20)),
        x: `ورد القرآن الثاني — ${ar(p2)} صفحة، وتكمل الجزء ${ar(wnum)}.` },
      { type: 'أذكار', title: 'الظهر', at: pt.dhuhr, t: fmtTime(pt.dhuhr),
        x: 'الظهر، وبعده أذكار ما بعد الصلاة وقيلولة.' },
      { type: 'أذكار', title: 'العصر', at: pt.asr, t: fmtTime(pt.asr),
        x: 'أذكار المساء، و١٠٠ استغفار، وساعة دعاء قبل المغرب.' },
      { type: 'دعاء', title: 'قبل الإفطار', at: min(pt.maghrib, -20), t: fmtTime(min(pt.maghrib, -20)),
        x: 'دعوة الصائم لا تُرد، فأكثر من الدعاء.', src: 'الترمذي ٢٥٢٦' },
      { type: 'دعاء', title: 'الإفطار', at: pt.maghrib, t: fmtTime(pt.maghrib),
        x: 'عجّل الفطر، وادعُ عند فطرك.', src: 'البخاري ١٩٥٧ · مسلم ١٠٩٨' },
      { type: 'صلاة', title: 'العشاء', at: pt.isha, t: fmtTime(pt.isha),
        x: 'العشاء، وبعدها أذكار النوم.' },
      { type: 'صلاة', title: 'التراويح', at: min(pt.isha, 30), t: fmtTime(min(pt.isha, 30)),
        x: 'قيام رمضان إيمانًا واحتسابًا.', src: 'البخاري ٣٧ · مسلم ٧٥٩' },
      { type: 'دعاء', title: 'الثلث الأخير', at: lastThird, t: fmtTime(lastThird),
        x: 'تهجّد واستغفار ودعاء قبل الفجر.', src: 'البخاري ١١٤٥ · مسلم ٧٥٨' },
    ];
    let nextAt = -1;
    daySteps.forEach((st, i) => { if (nextAt < 0 && st.at > now) nextAt = i; });

    const dayNode = () => {
      const box = el('div', 'ram-day');
      box.appendChild(el('p', 'ram-day-sum',
        `القرآن: ${ar(pagesPerDay)} صفحة كل يوم (٦٠٤ ÷ ${ar(rows.length || 30)}) · أذكار الصباح والمساء · ١٠٠ استغفار · دعاء قبل الإفطار وآخر الليل`));
      daySteps.forEach((st, i) => {
        const row = el('div', 'ram-day-row' + (i === nextAt ? ' is-next' : ''));
        const main = el('div', 'ram-day-main');
        main.appendChild(el('span', 'ram-day-chip', st.type));
        main.appendChild(el('span', 'ram-day-lb', st.title));
        row.appendChild(main);
        row.appendChild(el('span', 'ram-day-t', st.t));
        row.appendChild(el('span', 'ram-day-x', st.x));
        if (st.src) row.appendChild(el('span', 'ram-day-src', st.src));
        box.appendChild(row);
      });
      return box;
    };

    const tiles = el('div', 'ram-tiles');
    const mkTile = (title, banner, summary, onClick) => {
      const isBtn = typeof onClick === 'function';
      const c = el(isBtn ? 'button' : 'a', 'ram-tile');
      if (isBtn) c.type = 'button'; else c.href = '#/imsakiya';
      const im = document.createElement('img');
      im.className = 'ram-tile-img';
      im.src = banner;
      im.alt = '';
      im.loading = 'lazy';
      c.appendChild(im);
      c.appendChild(el('span', 'ram-tile-name', title));
      c.appendChild(el('span', 'ram-tile-sub', summary));
      if (isBtn) c.addEventListener('click', onClick);
      tiles.appendChild(c);
    };
    mkTile('خير رمضان', 'assets/banners/subj-ram-khayr.svg', `${ar(RAMADAN_KHAYR.length)} أبواب أجر · ${ar(RAMADAN_CLIPS.length)} مقتطفات`, () => {
      const wrap = el('div', 'ram-khayr-wrap');
      wrap.appendChild(ramadanClipsNode());
      wrap.appendChild(khayrNode());
      ramSheet('خير رمضان', wrap);
    });
    mkTile('يومك في رمضان', 'assets/banners/subj-ram-day.svg', nextAt > -1 ? `${daySteps[nextAt].title} ${daySteps[nextAt].t}` : 'من السحور للتهجّد', () => ramSheet('يومك في رمضان', dayNode()));
    mkTile('استعد لرمضان', 'assets/banners/subj-ram-ready.svg', 'شعبان · وطول السنة', () => ramSheet('استعد لرمضان', readyNode()));
    page.appendChild(tiles);

    /* أدوات رمضان: الختمة · الأحكام · العشر الأواخر · الزكاة · بطاقة المشاركة */
    if (window.RAM_TOOLS && window.RAM_TOOLS.length) {
      page.appendChild(el('h2', 'ram-h2', 'أدوات رمضان'));
      const tools = el('div', 'ram-tools');
      window.RAM_TOOLS.forEach((t) => {
        const isLink = !!t.href;
        const b = el(isLink ? 'a' : 'button', 'ram-tool');
        if (isLink) b.href = t.href; else b.type = 'button';
        const im = document.createElement('img');
        im.className = 'ram-tool-img';
        im.src = t.banner;
        im.alt = '';
        im.loading = 'lazy';
        b.appendChild(im);
        b.appendChild(el('span', 'ram-tool-name', t.title));
        b.appendChild(el('span', 'ram-tool-sub', t.sub));
        if (!isLink) {
          b.addEventListener('click', () => {
            try {
              ramSheet(t.title, t.build());
            } catch (err) {
              ramSheet(t.title, el('p', 'dl-note', 'حصل خطأ في تحميل الأداة.'));
            }
          });
        }
        tools.appendChild(b);
      });
      page.appendChild(tools);
    }

    /* جدول الإمساكية الكامل في صفحة الإمساكية بس، والكارت فوق هو الباب الوحيد */

    const note = el('div', 'pt-method');
    note.appendChild(el('p', 'pt-method-line',
      'الحساب: الهيئة المصرية العامة للمسح (الفجر ١٩٫٥°، العشاء ١٧٫٥°، العصر شافعي)، على إحداثياتك، وبتوقيت جهازك مع التوقيت الصيفي/الشتوي.'));
    page.appendChild(note);

    app.replaceChildren(page);
    window.scrollTo({ top: 0 });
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
    if (path === '/ramadan' || path.startsWith('/ramadan/')) {
      renderRamadanPage();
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
