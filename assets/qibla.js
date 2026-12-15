/* بوصلة القبلة: حسّاس اتجاه الموبايل + رسم البوصلة.
   بيتشارك بين كارت «البوصلة» في الواجهة وصفحة البوصلة. */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const KAABA = { lat: 21.422487, lon: 39.826206 };

  const S = {
    state: 'idle',     /* idle | need | live | denied | nope */
    heading: null,
    rel: false,        /* الحسّاس بيقرأ حركة بس من غير اتجاه شمال */
    got: false,
    started: false,
    subs: []
  };
  let smooth = null;
  let startedAt = 0;

  const norm = (a) => ((a % 360) + 360) % 360;

  function emit() {
    S.subs.slice().forEach((fn) => { try { fn(S); } catch (e) { /* مفيش */ } });
  }
  function setState(s) { if (S.state !== s) { S.state = s; emit(); } }

  function smoothTo(h) {
    if (smooth === null) smooth = h;
    else {
      const d = ((h - smooth + 540) % 360) - 180;
      smooth = norm(smooth + d * (Math.abs(d) > 60 ? 0.8 : 0.45));
    }
    return smooth;
  }

  function handle(e, fromAbs) {
    let hd = null;
    if (typeof e.webkitCompassHeading === 'number' && isFinite(e.webkitCompassHeading)) {
      hd = e.webkitCompassHeading;
    } else if ((fromAbs || e.absolute === true) && typeof e.alpha === 'number' && isFinite(e.alpha)) {
      hd = 360 - e.alpha;
    } else if (typeof e.alpha === 'number' && isFinite(e.alpha)) {
      S.rel = true;
    }
    if (hd === null) {
      if (!S.got && S.rel) setState('nope');
      return;
    }
    S.heading = smoothTo(norm(hd));
    S.got = true;
    setState('live');
    emit();
  }

  function start() {
    if (S.started) return;
    S.started = true;
    startedAt = Date.now();
    window.addEventListener('deviceorientationabsolute', (e) => handle(e, true), true);
    window.addEventListener('deviceorientation', (e) => handle(e, false), true);
    if (!S.got) setState('starting');
    setTimeout(() => {
      if (S.got) return;
      if (deniedStored()) { setState('denied'); return; }
      /* سفاري: محتاج ضغطة واحدة بس، مش رسالة «الموبايل مفيهوش بوصلة» */
      setState(needsPermission() ? 'need' : 'nope');
    }, 1900);
  }

  const needsPermission = () => typeof window.DeviceOrientationEvent !== 'undefined'
    && typeof window.DeviceOrientationEvent.requestPermission === 'function';

  /* بنفتكر نتيجة الإذن: 1 = اتسمح، 0 = اترفض. لو اترفض ما بنطلبش تاني لوحدنا خالص. */
  const LS = 'qibla.perm.v1';
  function permStored() { try { return localStorage.getItem(LS); } catch (e) { return null; } }
  function storePerm(v) { try { localStorage.setItem(LS, v); } catch (e) { /* مفيش */ } }
  const grantedStored = () => permStored() === '1';
  const deniedStored = () => permStored() === '0';

  /* البوصلة بتبدأ تسمع على طول من غير أي طلب.
     لو الموبايل محتاج تصريح (سفاري) بنسأل مرة واحدة بس في العمر، وجوه صفحة القبلة. */
  let askedThisLoad = false;

  function ask(force) {
    if (!needsPermission()) { start(); return Promise.resolve('granted'); }
    if (askedThisLoad && !force) return Promise.resolve(S.state);
    askedThisLoad = true;
    let p;
    try { p = window.DeviceOrientationEvent.requestPermission(); } catch (e) { p = Promise.reject(e); }
    return Promise.resolve(p).then((r) => {
      if (r === 'granted') {
        storePerm('1');
        start();
        /* لو اتسمح ومفيش أي قراءة، يبقى الجهاز نفسه مفيهوش بوصلة */
        setTimeout(() => { if (!S.got && S.state !== 'live') setState('nope'); }, 2600);
        return 'granted';
      }
      storePerm('0');
      setState('denied');
      return 'denied';
    }).catch(() => {
      /* سفاري بيرفض الطلب من غير ضغطة: بنستنى أول لمسة جوه صفحة القبلة */
      if (!S.got && S.state !== 'denied') setState('need');
      return 'need';
    });
  }

  /* أول لمسة جوه صفحة القبلة بس هي اللي بتطلب الإذن. كارت الرئيسية وأي صفحة تانية ما بيطلبوش حاجة. */
  let armed = false;
  const onQiblaPage = () => !!document.querySelector('.qb-card');

  function offGesture() {
    if (!armed) return;
    window.removeEventListener('pointerdown', go, true);
    window.removeEventListener('touchstart', go, true);
    window.removeEventListener('click', go, true);
    armed = false;
  }

  function go(e) {
    /* الزرار ليه طلبه الخاص */
    if (e && e.target && e.target.closest && e.target.closest('.qb-act')) return;
    offGesture();
    if (!onQiblaPage()) return;
    if (S.got || deniedStored()) return;
    ask();
  }

  function armGesture() {
    if (armed) return;
    armed = true;
    window.addEventListener('pointerdown', go, true);
    window.addEventListener('touchstart', go, true);
    window.addEventListener('click', go, true);
  }

  /* الصفحة بتقولنا إحنا جواها ولا لأ */
  function pageIn(on) {
    if (on) {
      if (needsPermission() && !S.got && !deniedStored()) armGesture();
    } else {
      offGesture();
    }
  }

  function auto() {
    if (S.started) return;
    start();   /* بنسمع على طول: لو الجهاز فاكر التصريح البوصلة بتشتغل لوحدها */
    if (needsPermission() && !S.got && deniedStored()) setState('denied');
  }

  function sub(fn) {
    S.subs.push(fn);
    auto();
    try { fn(S); } catch (e) { /* مفيش */ }
    return function () {
      const i = S.subs.indexOf(fn);
      if (i >= 0) S.subs.splice(i, 1);
    };
  }

  /* ---------- رسم كارت البوصلة العريض (زي بنر الواجهة) ---------- */
  function buildTile() {
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 640 200');
    svg.setAttribute('aria-hidden', 'true');
    let h = '<defs>'
      + '<linearGradient id="qbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#152238"/><stop offset="1" stop-color="#0b1220"/></linearGradient>'
      + '<linearGradient id="qfl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1f6f5c" stop-opacity="0"/><stop offset="1" stop-color="#1f6f5c" stop-opacity=".65"/></linearGradient>'
      + '<linearGradient id="qfr" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#1f6f5c" stop-opacity="0"/><stop offset="1" stop-color="#1f6f5c" stop-opacity=".65"/></linearGradient>'
      + '</defs>';
    h += '<rect width="640" height="200" fill="url(#qbg)"/>';
    h += '<g fill="#e6c07a" opacity=".55"><circle cx="60" cy="46" r="1.6"/><circle cx="132" cy="150" r="1.3"/><circle cx="196" cy="36" r="1.2"/>'
      + '<circle cx="444" cy="34" r="1.2"/><circle cx="508" cy="152" r="1.6"/><circle cx="584" cy="54" r="1.3"/></g>';
    h += '<g stroke-width="1.6" opacity=".6"><line x1="30" y1="100" x2="205" y2="100" stroke="url(#qfl)"/>'
      + '<line x1="435" y1="100" x2="610" y2="100" stroke="url(#qfr)"/></g>';
    h += '<g transform="translate(320,100)">'
      + '<circle r="84" fill="none" stroke="#d4a24c" stroke-width="2.4" opacity=".9"/>'
      + '<circle r="69" fill="none" stroke="#1f6f5c" stroke-width="1.8" opacity=".8"/>'
      + '<g stroke="#d4a24c" stroke-width="1.5" opacity=".6">'
      + '<line x1="0" y1="-84" x2="0" y2="-70"/><line x1="0" y1="84" x2="0" y2="70"/>'
      + '<line x1="-84" y1="0" x2="-70" y2="0"/><line x1="84" y1="0" x2="70" y2="0"/>'
      + '<line x1="-59" y1="-59" x2="-49" y2="-49"/><line x1="59" y1="59" x2="49" y2="49"/>'
      + '<line x1="59" y1="-59" x2="49" y2="-49"/><line x1="-59" y1="59" x2="-49" y2="49"/>'
      + '</g></g>';
    svg.innerHTML = h;
    const needle = document.createElementNS(NS, 'g');
    needle.innerHTML = '<g transform="translate(320,100)">'
      + '<line x1="0" y1="0" x2="0" y2="-54" stroke="#e6c07a" stroke-width="3.4" stroke-linecap="round"/>'
      + '<line x1="0" y1="0" x2="0" y2="36" stroke="#d4a24c" stroke-width="2.4" stroke-linecap="round" opacity=".35"/>'
      + '<rect x="-9" y="-74" width="18" height="18" rx="2.5" fill="#1f6f5c" stroke="#e6c07a" stroke-width="1.8"/>'
      + '<circle r="6.5" fill="#0b1220" stroke="#d4a24c" stroke-width="2.2"/>'
      + '</g>';
    svg.appendChild(needle);
    svg.__needle = needle;
    return svg;
  }

  /* الدوسة اللي بتفتح صفحة القبلة هي نفسها الضغطة اللي بناخد بيها التصريح مرة واحدة.
     لو الجهاز فاكر التصريح، الطلب بيرجع «مسموح» على طول من غير أي رسالة. */
  document.addEventListener('click', (e) => {
    const t = e.target;
    if (!t || !t.closest) return;
    if (!t.closest('a[href="#/qibla"], a[href^="#/qibla?"]')) return;
    if (S.got || deniedStored()) return;
    ask();
  }, true);

  window.Qibla = {
    sub: sub,
    ask: ask,
    request: ask,
    auto: auto,
    pageIn: pageIn,
    buildTile: buildTile,
    state: () => S.state,
    heading: () => S.heading,
    kaaba: KAABA
  };
})();
