'use strict';

/* =========================================================================
   صفحة «أقرب مسجد»
   بتقرا موقعك من المتصفح، وبتدور على المساجد حواليك على خريطة OpenStreetMap
   (بيانات مساهمين متطوعين)، وبتعرض المسافة والاتجاه، وبتفتح المسجد في الخرائط.
   المواقيت بتتحسب بنفس طريقة الموقع (adhan / الهيئة المصرية) على إحداثيات المسجد.
   لو الموقع أو الخريطة فشلوا، بنقولها بصراحة في الصفحة — من غير أي تخمين.
   ========================================================================= */

(function () {
  const AR = '٠١٢٣٤٥٦٧٨٩';
  const ar = (v) => String(v).replace(/[0-9]/g, (d) => AR[+d]);
  const isEn = () => !!(window.LANG && window.LANG.isEn && window.LANG.isEn());
  const timeFmt = new Intl.DateTimeFormat('ar-EG', { hour: 'numeric', minute: '2-digit', hour12: true });

  /* خدمات الخريطة: الأساسي، وبعده بديل لو مش راضي يرد */
  const OVERPASS = [
    'https://overpass-api.de/api/interpreter',
    'https://overpass.kumi.systems/api/interpreter'
  ];
  const CACHE_KEY = 'mishkah.mosques.v1';
  const CACHE_MS = 10 * 60 * 1000;   /* نفس المكان: بنستخدم النتيجة ١٠ دقايق بدل ما نزن على الخدمة */

  /* ---------- حسابات ---------- */

  const RAD = Math.PI / 180;

  function distanceM(lat1, lon1, lat2, lon2) {
    const R = 6371000;
    const dLat = (lat2 - lat1) * RAD;
    const dLon = (lon2 - lon1) * RAD;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2)
      + Math.cos(lat1 * RAD) * Math.cos(lat2 * RAD) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(a)));
  }

  function bearingDeg(lat1, lon1, lat2, lon2) {
    const dLon = (lon2 - lon1) * RAD;
    const y = Math.sin(dLon) * Math.cos(lat2 * RAD);
    const x = Math.cos(lat1 * RAD) * Math.sin(lat2 * RAD) - Math.sin(lat1 * RAD) * Math.cos(lat2 * RAD) * Math.cos(dLon);
    return (Math.atan2(y, x) / RAD + 360) % 360;
  }

  function dirWord(b) {
    const names = ['شمال', 'شمال شرق', 'شرق', 'جنوب شرق', 'جنوب', 'جنوب غرب', 'غرب', 'شمال غرب'];
    return names[Math.round(((b % 360) + 360) % 360 / 45) % 8];
  }

  function distText(m) {
    if (m < 950) {
      const r = Math.max(10, Math.round(m / 10) * 10);
      return ar(r) + ' متر';
    }
    const km = m / 1000;
    return ar(km.toFixed(km < 10 ? 1 : 0)).replace('.', '٫') + ' كم';
  }

  function radiusText(m) {
    return m >= 1000 ? ar(m / 1000) + ' كم' : ar(m) + ' متر';
  }

  function timeText(d) {
    if (!d) return '—';
    return timeFmt.format(d);
  }

  /* ---------- مصدر المساجد ---------- */

  function query(radius, lat, lon) {
    return '[out:json][timeout:25];('
      + 'node["amenity"="place_of_worship"]["religion"="muslim"](around:' + radius + ',' + lat + ',' + lon + ');'
      + 'way["amenity"="place_of_worship"]["religion"="muslim"](around:' + radius + ',' + lat + ',' + lon + ');'
      + ');out center 80;';
  }

  async function askOverpass(radius, lat, lon) {
    const body = new URLSearchParams({ data: query(radius, lat, lon) });
    let lastErr = null;
    for (let i = 0; i < OVERPASS.length; i++) {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 28000);
      try {
        const res = await fetch(OVERPASS[i], {
          method: 'POST',
          body: body,
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          signal: ctrl.signal
        });
        clearTimeout(timer);
        if (!res.ok) { lastErr = new Error('http ' + res.status); continue; }
        const data = await res.json();
        return data.elements || [];
      } catch (e) {
        clearTimeout(timer);
        lastErr = e;
      }
    }
    throw lastErr || new Error('source');
  }

  /* أقرب ١٠ مساجد بس: بنبدأ في نطاق ٢ كم (كل اللي فيه بنشوفه)، ولو أقل من ١٠ بنوسّع ٥ ثم ١٠ كم،
     وبعدها بنرتّب بالمسافة وناخد أول ١٠ — كده أول واحد هو الأقرب فعلاً */
  const NEAREST_N = 10;
  const SCAN_STEPS = [2000, 5000, 10000];
  async function findMosques(lat, lon) {
    let list = [];
    let used = SCAN_STEPS[0];
    for (let i = 0; i < SCAN_STEPS.length; i++) {
      used = SCAN_STEPS[i];
      const els = await askOverpass(used, lat, lon);
      list = clean(els, lat, lon);
      if (list.length >= NEAREST_N) break;
    }
    list.sort((a, b) => a.d - b.d);
    return { radius: used, list: list.slice(0, NEAREST_N), found: list.length };
  }

  function clean(els, lat, lon) {
    const out = [];
    els.forEach((e) => {
      const t = e.tags || {};
      const la = typeof e.lat === 'number' ? e.lat : (e.center && e.center.lat);
      const lo = typeof e.lon === 'number' ? e.lon : (e.center && e.center.lon);
      if (typeof la !== 'number' || typeof lo !== 'number') return;
      let name = t['name:ar'] || t.name || t['name:en'] || '';
      name = String(name).replace(/\s+/g, ' ').trim();
      out.push({
        id: e.type + '/' + e.id,
        name: name,
        lat: la,
        lon: lo,
        d: distanceM(lat, lon, la, lo),
        b: bearingDeg(lat, lon, la, lo),
        addr: addrFromTags(t)
      });
    });
    /* نفس المسجد ممكن يكون مسجّل نقطة ومبنى: بنشيل التكرار بالاسم + القرب */
    out.sort((a, b) => a.d - b.d);
    const keep = [];
    out.forEach((m) => {
      const dup = keep.some((k) => k.name && m.name && k.name === m.name && Math.abs(k.d - m.d) < 80);
      if (!dup) keep.push(m);
    });
    return keep;
  }

  /* ---------- خدمة العناوين (Nominatim) — طلب واحد كل ثانية على الأقل ---------- */
  const NOMI = 'https://nominatim.openstreetmap.org/reverse';
  let nomiChain = Promise.resolve();
  let nomiLast = 0;
  function nomi(lat, lon, zoom) {
    const job = nomiChain.then(async () => {
      const gap = 1100 - (Date.now() - nomiLast);
      if (gap > 0) await new Promise((r) => setTimeout(r, gap));
      nomiLast = Date.now();
      const url = NOMI + '?format=jsonv2&lat=' + lat + '&lon=' + lon
        + '&zoom=' + (zoom || 18) + '&addressdetails=1&accept-language=ar';
      try {
        const res = await fetch(url, { headers: { Accept: 'application/json' } });
        if (!res.ok) return null;
        return await res.json();
      } catch (e) { return null; }
    });
    nomiChain = job.then(() => null, () => null);
    return job;
  }

  /* اسم المكان اللي إنت فيه (اختياري — لو الخدمة رفضت بنكمل من غيرها) */
  async function placeName(lat, lon) {
    const d = await nomi(lat, lon, 16);
    if (!d) return '';
    const a = d.address || {};
    const bits = [a.suburb || a.neighbourhood || a.road, a.city || a.town || a.village || a.state]
      .filter(Boolean);
    return bits.join('، ');
  }

  /* العنوان اللي مكتوب على المسجد نفسه في الخريطة */
  function addrFromTags(t) {
    const pick = (...keys) => {
      for (let i = 0; i < keys.length; i++) {
        const v = t[keys[i]];
        if (v && String(v).trim()) return String(v).replace(/\s+/g, ' ').trim();
      }
      return '';
    };
    const full = pick('addr:full:ar', 'addr:full');
    if (full) return full;
    const street = pick('addr:street:ar', 'addr:street');
    const hn = pick('addr:housenumber');
    const area = pick('addr:neighbourhood:ar', 'addr:neighbourhood', 'addr:quarter:ar', 'addr:quarter',
      'addr:suburb:ar', 'addr:suburb', 'addr:district:ar', 'addr:district');
    const city = pick('addr:city:ar', 'addr:city', 'addr:town', 'addr:village');
    const parts = [];
    if (street) parts.push(hn ? hn + ' ' + street : street);
    if (area) parts.push(area);
    if (city) parts.push(city);
    return parts.join('، ');
  }

  /* أقرب عنوان متسجل على الخريطة لحد المسجد (شارع، حي، مدينة) */
  function addrFromNomi(d) {
    const a = (d && d.address) || {};
    const road = a.road || a.pedestrian || a.footway || a.path || a.square || '';
    const hn = a.house_number || '';
    const area = a.neighbourhood || a.quarter || a.suburb || a.city_district || a.district || a.hamlet || '';
    const city = a.city || a.town || a.village || a.municipality || a.county || a.state || '';
    const parts = [];
    if (road) parts.push(hn ? hn + ' ' + road : road);
    if (area && area !== city) parts.push(area);
    if (city) parts.push(city);
    return parts.join('، ');
  }

  const NO_ADDR = 'مفيش عنوان مسجّل للمسجد ده على الخريطة';

  function cacheGet(id) {
    try {
      const raw = localStorage.getItem('mishkah.ms.addr.' + id);
      if (!raw) return null;
      const v = JSON.parse(raw);
      if (!v || typeof v.a !== 'string') return null;
      if (Date.now() - (v.t || 0) > 60 * 24 * 3600 * 1000) return null;
      return v.a;
    } catch (e) { return null; }
  }
  function cacheSet(id, a) {
    try { localStorage.setItem('mishkah.ms.addr.' + id, JSON.stringify({ a: a, t: Date.now() })); } catch (e) {}
  }

  /* بيكمّل العناوين واحدة واحدة من غير ما يعلّق الصفحة */
  async function fillAddresses(items, myRun) {
    let asked = 0;
    for (let i = 0; i < items.length; i++) {
      if (myRun !== running) return;
      const m = items[i];
      if (!m.addrEl) continue;
      if (m.addr) { m.addrEl.textContent = m.addr; continue; }
      const cached = cacheGet(m.id);
      if (cached !== null) {
        m.addrEl.textContent = cached || NO_ADDR;
        continue;
      }
      if (asked >= 14) { m.addrEl.textContent = 'العنوان مش متاح دلوقتي'; continue; }
      asked++;
      const d = await nomi(m.lat, m.lon, 18);
      if (myRun !== running) return;
      const a = addrFromNomi(d);
      cacheSet(m.id, a);
      m.addrEl.textContent = a || NO_ADDR;
      m.addrEl.classList.toggle('is-none', !a);
    }
  }

  function mapsLink(m) {
    const label = encodeURIComponent(m.name || 'مسجد');
    const ios = /iPad|iPhone|iPod/.test(navigator.userAgent || '');
    if (ios) return 'https://maps.apple.com/?daddr=' + m.lat + ',' + m.lon + '&q=' + label;
    return 'https://www.google.com/maps/dir/?api=1&destination=' + m.lat + ',' + m.lon;
  }

  /* ---------- رسم الصفحة ---------- */

  function pinSvg() {
    const ns = 'http://www.w3.org/2000/svg';
    const s = document.createElementNS(ns, 'svg');
    s.setAttribute('viewBox', '0 0 24 24');
    s.setAttribute('aria-hidden', 'true');
    s.setAttribute('class', 'ms-start-i');
    const p = document.createElementNS(ns, 'path');
    p.setAttribute('fill-rule', 'evenodd');
    p.setAttribute('d', 'M12 2.6c-3.5 0-6.3 2.8-6.3 6.3 0 4.5 6.3 11.5 6.3 11.5s6.3-7 6.3-11.5c0-3.5-2.8-6.3-6.3-6.3Zm0 8.7a2.4 2.4 0 1 1 0-4.9 2.4 2.4 0 0 1 0 4.9Z');
    p.setAttribute('fill', 'currentColor');
    s.appendChild(p);
    return s;
  }

  function arrowSvg(b) {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 24 24');
    s.setAttribute('class', 'ms-arrow');
    s.setAttribute('aria-hidden', 'true');
    s.style.transform = 'rotate(' + b.toFixed(0) + 'deg)';
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', 'M12 3.2 18.4 20 12 16.4 5.6 20Z');
    p.setAttribute('fill', 'currentColor');
    s.appendChild(p);
    return s;
  }

  function nearestCard(m) {
    const card = el('div', 'ms-nearest');
    card.appendChild(el('span', 'ms-tag', 'الأقرب'));
    card.appendChild(el('h2', 'ms-name', m.name || 'مسجد من غير اسم مسجّل'));
    const meta = el('div', 'ms-meta');
    const dot = el('span', 'ms-dot');
    dot.appendChild(arrowSvg(m.b));
    meta.appendChild(dot);
    meta.appendChild(el('span', 'ms-dist', distText(m.d)));
    meta.appendChild(el('span', 'ms-sep', '·'));
    meta.appendChild(el('span', 'ms-dir', dirWord(m.b)));
    card.appendChild(meta);
    m.addrEl = el('p', 'ms-addr', m.addr || 'بندوّر على العنوان…');
    card.appendChild(m.addrEl);

    const go = el('a', 'ms-go', 'افتح في الخرائط');
    go.href = mapsLink(m);
    go.target = '_blank';
    go.rel = 'noopener';
    card.appendChild(go);

    /* المواقيت على إحداثيات المسجد نفسه، بنفس حساب الموقع */
    if (typeof window.__prayerTimesFor === 'function') {
      try {
        const t = window.__prayerTimesFor(m.lat, m.lon, new Date());
        const rows = [
          ['الفجر', t.fajr], ['الشروق', t.sunrise], ['الظهر', t.dhuhr],
          ['العصر', t.asr], ['المغرب', t.maghrib], ['العشاء', t.isha]
        ];
        const box = el('div', 'ms-times');
        box.appendChild(el('h3', 'ms-times-h', 'مواقيت الصلاة في المسجد ده النهارده'));
        const grid = el('div', 'ms-times-grid');
        rows.forEach(([k, v]) => {
          const cell = el('div', 'ms-t');
          cell.appendChild(el('span', 'ms-t-k', k));
          cell.appendChild(el('span', 'ms-t-v', timeText(v)));
          grid.appendChild(cell);
        });
        box.appendChild(grid);
        box.appendChild(el('p', 'ms-times-n', 'محسوبة على إحداثيات المسجد، بنفس طريقة الموقع (الهيئة المصرية العامة للمسح) وبتوقيت جهازك.'));
        card.appendChild(box);
      } catch (e) { /* لو الحساب فشل: منعرضش مواقيت غلط */ }
    }
    return card;
  }

  function rowItem(m) {
    const row = el('div', 'ms-row');
    const main = el('div', 'ms-row-main');
    main.appendChild(el('span', 'ms-row-name', m.name || 'مسجد من غير اسم مسجّل'));
    const meta = el('div', 'ms-meta ms-meta-sm');
    const dot = el('span', 'ms-dot');
    dot.appendChild(arrowSvg(m.b));
    meta.appendChild(dot);
    meta.appendChild(el('span', 'ms-dist', distText(m.d)));
    meta.appendChild(el('span', 'ms-sep', '·'));
    meta.appendChild(el('span', 'ms-dir', dirWord(m.b)));
    main.appendChild(meta);
    m.addrEl = el('p', 'ms-addr ms-addr-sm', m.addr || 'بندوّر على العنوان…');
    main.appendChild(m.addrEl);
    row.appendChild(main);
    const go = el('a', 'ms-row-go', 'الخرائط');
    go.href = mapsLink(m);
    go.target = '_blank';
    go.rel = 'noopener';
    row.appendChild(go);
    return row;
  }

  let running = 0;

  async function renderMosquePage() {
    const myRun = ++running;
    view = { type: 'mosque' };
    document.title = 'أقرب مسجد — مشكاة';
    /* نفس اللي بيحصل في باقي الصفحات: علامة مشكاة فوق */
    document.body.dataset.route = '/mosque';
    document.body.classList.remove('is-home');
    const mh = document.getElementById('masthead');
    if (mh) mh.hidden = false;

    const page = el('div', 'page');
    page.appendChild(sectionHead('أقرب مسجد', '', '#/'));

    const state = el('div', 'ms-box');
    state.appendChild(el('p', 'ms-state', 'ابحث عن موقعك عشان نلاقي المساجد حواليك.'));
    page.appendChild(state);

    app.replaceChildren(page);
    window.scrollTo({ top: 0 });

    const paint = (node) => {
      if (myRun !== running) return;
      state.replaceChildren(node);
    };

    /* الشاشة الأولى: زرار بحث — مفيش سؤال عن الموقع غير لما هو يدوس */
    const intro = el('div', 'ms-intro');
    const startBtn = el('button', 'ms-start');
    startBtn.type = 'button';
    startBtn.appendChild(pinSvg());
    startBtn.appendChild(el('span', 'ms-start-l', 'ابحث عن أقرب مسجد'));
    intro.appendChild(startBtn);
    intro.appendChild(el('p', 'ms-intro-n', 'لما تدوس الزرار، بنقرا موقعك وندوّر على المساجد القريبة منك، ونعرض المسافة والاتجاه والعنوان. مش بنحفظ مكانك.'));
    paint(intro);
    startBtn.addEventListener('click', () => { run(); });

    /* ٢) البحث نفسه — بيبدأ لما يدوس على الزرار */
    const run = async () => {
      /* ١) الموقع */
      let pos = null;
      try {
        if (!navigator.geolocation) throw { code: 1, message: 'nogeo' };
        /* محاولة سريعة بطريقة الموقع (٤ ثواني)، وبعدها قراءة عادية بمهلة أطول:
           أول قراية GPS على موبايل ممكن تاخد وقت أطول من كده. */
        try {
          if (typeof window.__askPosition === 'function') pos = await window.__askPosition();
        } catch (e1) {
          if (e1 && e1.code === 1) throw e1;
        }
        if (!pos) {
          pos = await new Promise((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(
              (p) => resolve({ lat: p.coords.latitude, lon: p.coords.longitude, acc: p.coords.accuracy || 0 }),
              reject,
              { enableHighAccuracy: true, timeout: 15000, maximumAge: 30000 }
            );
          });
        }
      } catch (err) {
        if (myRun !== running) return;
        const denied = !navigator.geolocation || (err && (err.code === 1 || err.message === 'nogeo'));
        const box = el('div', 'ms-warn');
        box.appendChild(el('p', 'ms-warn-h', denied ? 'المتصفح مش سامح بالموقع' : 'مش قادرين نحدد مكانك دلوقتي'));
        box.appendChild(el('p', 'ms-warn-p', denied
          ? 'عشان نلاقي المساجد حواليك لازم تسمح بالموقع: من سفاري دوس زر «أ» جنب العنوان ← إعدادات الموقع ← اسمح، وبعدها دوس جرّب تاني.'
          : 'جرّب في مكان مكشوف شوية، وتأكد إن خدمة الموقع شغالة في الجهاز. مش بنخمّن مكانك أبداً.'));
        const again = el('button', 'btn small', 'جرّب تاني');
        again.type = 'button';
        again.addEventListener('click', () => run());
        box.appendChild(again);
        paint(box);
        return;
      }

      if (myRun !== running) return;

      /* ٢) المساجد */
      const loading = el('div', 'ms-warn');
      loading.appendChild(el('p', 'ms-warn-h', 'مكانك اتحدد — بندوّر على المساجد حواليه…'));
      paint(loading);

      let found;
      try {
        found = await findMosques(pos.lat, pos.lon);
      } catch (e) {
        if (myRun !== running) return;
        const box = el('div', 'ms-warn');
        box.appendChild(el('p', 'ms-warn-h', 'خريطة المساجد مش راضية ترد دلوقتي'));
        box.appendChild(el('p', 'ms-warn-p', 'مكانك اتقرا تمام، بس خدمة OpenStreetMap اللي فيها بيانات المساجد ماردّتش. جرّب تاني بعد شوية.'));
        const again = el('button', 'btn small', 'جرّب تاني');
        again.type = 'button';
        again.addEventListener('click', () => run());
        box.appendChild(again);
        paint(box);
        return;
      }

      if (myRun !== running) return;

      const wrap = el('div', 'ms-wrap');

      /* سطر المكان — بيتكمّل بعدين من غير ما يعطّل الصفحة */
      const where = el('p', 'ms-where');
      const accText = 'دقة الموقع ' + ar(Math.round(pos.acc || 0)) + ' متر';
      where.textContent = accText;
      const fillPlace = () => placeName(pos.lat, pos.lon).then((place) => {
        if (myRun === running && place) where.textContent = place + ' · ' + accText;
      }).catch(() => {});

      if (!found.list.length) {
        const box = el('div', 'ms-warn');
        box.appendChild(el('p', 'ms-warn-h', 'مفيش مساجد مسجّلة حواليك على الخريطة'));
        box.appendChild(el('p', 'ms-warn-p', 'دوّرنا في محيط ' + radiusText(found.radius) + ' من مكانك على OpenStreetMap ومفيش ولا مسجد مسجّل. الخريطة دي بيانات مساهمين متطوعين، فممكن يكون مسجد موجود فعلاً ومش مسجّل عليها.'));
        box.appendChild(where);
        fillPlace();
        const again = el('button', 'btn small', 'جرّب تاني');
        again.type = 'button';
        again.addEventListener('click', () => run());
        box.appendChild(again);
        paint(box);
        return;
      }

      wrap.appendChild(where);
      wrap.appendChild(nearestCard(found.list[0]));

      const rest = found.list.slice(1);
      if (rest.length) {
        wrap.appendChild(el('h2', 'ms-list-h', 'مساجد تانية قريبة'));
        const list = el('div', 'ms-list');
        rest.forEach((m) => list.appendChild(rowItem(m)));
        wrap.appendChild(list);
      }

      const note = el('p', 'ms-note');
      note.textContent = 'أقرب ' + ar(found.list.length) + ' مسجد ليك، مرتبين بالمسافة من مكانك. '
        + 'المساجد والمسافات من خريطة OpenStreetMap (بيانات مساهمين متطوعين) — ممكن يكون مسجد ناقص أو اسمه قديم. '
        + 'موقعك بيتبعت لخدمة الخريطة عشان تدور على المساجد حواليك، ومش بيتسجل عندنا.';
      wrap.appendChild(note);

      const again = el('button', 'btn small ms-again', 'حدّث موقعي');
      again.type = 'button';
      again.addEventListener('click', () => run());
      wrap.appendChild(again);

      paint(wrap);

      /* العناوين: مكانك الأول، وبعدها عنوان كل مسجد ورا التاني */
      fillPlace();
      fillAddresses([found.list[0]].concat(rest), myRun);
    };

  }

  window.renderMosquePage = renderMosquePage;

  /* ---------- وصل الصفحة بالراوتر ---------- */
  const baseRoute = typeof routeExtra === 'function' ? routeExtra : function () { return false; };
  window.routeExtra = function (path, p) {
    if (path === '/mosque' || path.indexOf('/mosque/') === 0) { renderMosquePage(); return true; }
    return baseRoute(path, p);
  };
})();
