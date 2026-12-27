/* ---------- سجل الزوار والتحميلات (Worker: mishkah-log) ----------
   تسجيل تفصيلي بدون أي حاجة تعرّف شخص بعينه:
   مفيش IP، مفيش اسم، مفيش حساب، ومفيش معرّف ثابت على الجهاز.
   معرّف الجلسة عشوائي وبيتولد في التاب وبيتمسح لما يتقفل. */
(function () {
  'use strict';
  var API = 'https://mishkah-log.mahmoud-raghy.workers.dev';
  /* الواجهة مقفولة بكلمة سر «لوحة مشكاة» نفسها — مفيش كلمة سر تانية.
     كلمة السر بتتحقق على خادم المحتوى (نفس طريقة دخول اللوحة)،
     وبتفضل في ذاكرة التاب بس — مش بتتحفظ على الجهاز. */
  var KEY = '4cbcbcc43b6d0544f3b894756ddd25a8';
  var ADMIN = 'https://mishkah-content.mahmoud-raghy.workers.dev';
  var UNLOCKED = false;
  function unlock(secret) {
    return fetch(ADMIN + '/content', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(new Error('http')); })
      .then(function (doc) {
        return fetch(ADMIN + '/save', {
          method: 'POST',
          headers: { 'content-type': 'application/json', 'x-key': secret },
          body: JSON.stringify(doc)
        });
      })
      .then(function (r) {
        if (r.status === 401 || r.status === 403) throw new Error('bad');
        if (!r.ok) throw new Error('http');
        UNLOCKED = true;
      });
  }
  var CACHE = null;
  var FILTER = 'all';   /* all | visits | apk */

  function ar(n) { try { return toAr(n); } catch (e) { return String(n); } }

  function rnd() {
    var a = new Uint8Array(8), i;
    try { (window.crypto || window.msCrypto).getRandomValues(a); }
    catch (e) { for (i = 0; i < 8; i++) a[i] = Math.floor(Math.random() * 256); }
    var s = '';
    for (i = 0; i < a.length; i++) s += ('0' + a[i].toString(16)).slice(-2);
    return s;
  }
  function sid() {
    try {
      var k = 'mishkah.vlog.sid', v = sessionStorage.getItem(k);
      if (!v) { v = rnd(); sessionStorage.setItem(k, v); }
      return v;
    } catch (e) { return rnd(); }
  }
  function osInfo() {
    var ua = navigator.userAgent || '', m;
    if (/Windows NT 10\.0/.test(ua)) return { dv: 'كمبيوتر', os: 'Windows', osv: '10/11' };
    if ((m = ua.match(/Windows NT ([\d.]+)/))) return { dv: 'كمبيوتر', os: 'Windows', osv: m[1] };
    if (/Android/.test(ua)) { m = ua.match(/Android ([\d.]+)/); return { dv: /Tablet/i.test(ua) ? 'تابلت' : 'موبايل', os: 'Android', osv: m ? m[1] : '' }; }
    if ((m = ua.match(/iPhone OS ([\d_]+)/))) return { dv: 'موبايل', os: 'iOS', osv: m[1].replace(/_/g, '.') };
    if ((m = ua.match(/iPad;.*OS ([\d_]+)/))) return { dv: 'تابلت', os: 'iPadOS', osv: m[1].replace(/_/g, '.') };
    if ((m = ua.match(/Mac OS X ([\d_.]+)/))) return { dv: 'كمبيوتر', os: 'macOS', osv: m[1].replace(/_/g, '.') };
    if (/Linux/.test(ua)) return { dv: 'كمبيوتر', os: 'Linux', osv: '' };
    return { dv: 'غير معروف', os: 'غير معروف', osv: '' };
  }
  function brInfo() {
    var ua = navigator.userAgent || '', m;
    if ((m = ua.match(/Edg\/([\d.]+)/))) return { br: 'Edge', brv: m[1] };
    if ((m = ua.match(/OPR\/([\d.]+)/))) return { br: 'Opera', brv: m[1] };
    if ((m = ua.match(/Firefox\/([\d.]+)/))) return { br: 'Firefox', brv: m[1] };
    if ((m = ua.match(/CriOS\/([\d.]+)/))) return { br: 'Chrome', brv: m[1] };
    if ((m = ua.match(/Chrome\/([\d.]+)/))) return { br: 'Chrome', brv: m[1] };
    if ((m = ua.match(/Version\/([\d.]+).*Safari/))) return { br: 'Safari', brv: m[1] };
    if (/Safari\//.test(ua)) return { br: 'Safari', brv: '' };
    return { br: 'غير معروف', brv: '' };
  }
  function net() {
    var c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (!c) return '';
    var s = c.effectiveType || '';
    if (c.downlink) s += (s ? ' · ' : '') + c.downlink + 'Mbps';
    return s;
  }
  function tz() {
    try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { return ''; }
  }
  function send(kind, path, file) {
    try {
      var o = osInfo(), b = brInfo();
      var body = {
        k: kind,
        sid: sid(),
        p: String(path || (location.pathname + (location.hash || ''))).slice(0, 140),
        r: String(document.referrer || '').slice(0, 180),
        dv: o.dv, os: o.os, osv: o.osv,
        br: b.br, brv: b.brv,
        scr: (window.screen ? screen.width + 'x' + screen.height : ''),
        dpr: String(window.devicePixelRatio || ''),
        vp: window.innerWidth + 'x' + window.innerHeight,
        lang: String(navigator.language || '') + (navigator.languages && navigator.languages.length > 1 ? ' (' + navigator.languages.join(',') + ')' : ''),
        tz: tz(),
        plat: String(navigator.platform || ''),
        touch: String(navigator.maxTouchPoints || 0),
        net: net(),
        f: String(file || ''),
        ua: String(navigator.userAgent || '').slice(0, 220)
      };
      fetch(API + '/hit', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
        keepalive: true,
        mode: 'cors'
      }).catch(function () { });
    } catch (e) { }
  }

  function seen(p) {
    try {
      var k = 'mishkah.vlog.seen';
      var arr = JSON.parse(sessionStorage.getItem(k) || '[]');
      if (arr.indexOf(p) > -1) return true;
      arr.push(p);
      if (arr.length > 40) arr = arr.slice(-40);
      sessionStorage.setItem(k, JSON.stringify(arr));
      return false;
    } catch (e) { return false; }
  }
  function logView() {
    var path = location.pathname + (location.hash || '');
    if (path.toLowerCase().indexOf('admin') > -1) return;
    if (seen(path)) return;
    send('v', path, '');
  }
  setTimeout(logView, 1500);
  window.addEventListener('hashchange', function () { setTimeout(logView, 700); });

  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest('a[href*=".apk"]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '/app/mishkah.apk';
    var f = href.split('/').pop().split('?')[0];
    send('d', location.pathname + (location.hash || ''), f);
  }, true);

  /* ---------- العرض جوه لوحة الإدارة ---------- */
  var MON = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function stamp(t) {
    try {
      var d = new Date(t);
      var p = function (x) { return ar(pad(x)); };
      var h = d.getHours(), ap = h < 12 ? 'ص' : 'م', h12 = h % 12; if (h12 === 0) h12 = 12;
      return p(d.getDate()) + ' ' + MON[d.getMonth()] + ' ' + ar(d.getFullYear()) + ' · ' + p(h12) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds()) + ' ' + ap;
    } catch (e) { return ''; }
  }
  function hostOf(u) {
    if (!u) return 'مباشر';
    try { var h = new URL(u).hostname.replace(/^www\./, ''); return h || 'مباشر'; }
    catch (e) { return 'مباشر'; }
  }
  function el(cls, txt) {
    var d = document.createElement('div');
    if (cls) d.className = cls;
    if (txt !== undefined) d.textContent = txt;
    return d;
  }
  function kv(k, v) {
    var row = el('vlog-kv');
    row.append(el('vlog-k', k), el('vlog-v', v || '—'));
    return row;
  }
  function match(r) {
    if (FILTER === 'apk') return r.k === 'd';
    if (FILTER === 'visits') return r.k !== 'd';
    return true;
  }
  function paint(rows) {
    var box = document.querySelector('.vlog-card');
    if (!box) return;
    var list = box.querySelector('.vlog-rows');
    if (!list) return;
    var all = rows || [];
    rows = all.filter(match);
    var nVisits = all.filter(function (r) { return r.k !== 'd'; }).length;
    var nDl = all.filter(function (r) { return r.k === 'd'; }).length;
    var chips = box.querySelectorAll('.vlog-chip');
    if (chips && chips.length === 3) {
      chips[0].textContent = 'الكل (' + ar(all.length) + ')';
      chips[1].textContent = 'زيارات (' + ar(nVisits) + ')';
      chips[2].textContent = 'تحميلات (' + ar(nDl) + ')';
      Array.prototype.forEach.call(chips, function (c, i) {
        c.classList.toggle('on', (FILTER === 'all' && i === 0) || (FILTER === 'visits' && i === 1) || (FILTER === 'apk' && i === 2));
      });
    }
    var tiles = document.querySelectorAll('.adm-page .counts-tile');
    if (tiles && tiles.length >= 2) {
      tiles[0].classList.toggle('is-on', FILTER === 'visits');
      tiles[1].classList.toggle('is-on', FILTER === 'apk');
    }
    var open = {};
    Array.prototype.forEach.call(list.querySelectorAll('.vlog-row'), function (r) {
      if (r.classList.contains('open')) open[r.getAttribute('data-sid')] = 1;
    });
    list.replaceChildren();
    if (!rows || !rows.length) {
      var msg = 'مفيش سجلات لسه. أول زيارة جديدة للموقع هتظهر هنا بعد لحظات.';
      if (FILTER === 'apk') msg = 'مفيش تحميلات مسجّلة لسه. أي ضغطة على لينك التطبيق على الموقع هتظهر هنا.';
      else if (FILTER === 'visits' && all.length) msg = 'مفيش زيارات في السجل ده، كله تحميلات. اضغط «الكل» تشوف الكل.';
      list.appendChild(el('vlog-empty', msg));
      return;
    }
    rows.slice(0, 60).forEach(function (r) {
      var row = el('vlog-row' + (r.k === 'd' ? ' is-dl' : ''));
      row.setAttribute('data-sid', r.sid || '');
      var sum = el('vlog-sum');
      var badge = el('vlog-badge', r.k === 'd' ? 'تحميل' : 'زيارة');
      var t = el('vlog-t', stamp(r.t0 || r.t));
      var pages = (r.pages || []).length;
      var pth = el('vlog-p', (r.entry || (r.pages && r.pages[0] && r.pages[0].p) || '/') + (pages > 1 ? ' · ' + ar(pages) + ' صفحات' : ''));
      var place = [r.c, r.ci].filter(Boolean).join(' · ');
      var cty = el('vlog-c', place || 'بلد غير معروف');
      var dev = el('vlog-d', [r.dv, (r.os || '') + (r.osv ? ' ' + r.osv : ''), (r.br || '') + (r.brv ? ' ' + String(r.brv).split('.')[0] : '')].filter(Boolean).join(' · '));
      sum.append(badge, t, pth, cty, dev);
      row.appendChild(sum);

      var det = el('vlog-det');
      det.appendChild(kv('الوقت', stamp(r.t0 || r.t)));
      det.appendChild(kv('آخر نشاط', stamp(r.t1 || r.t0 || r.t)));
      det.appendChild(kv('البلد / المنطقة / المدينة', [r.c, r.rg, r.ci].filter(Boolean).join(' · ')));
      det.appendChild(kv('الشبكة', [r.asorg, r.asn ? 'AS' + r.asn : ''].filter(Boolean).join(' · ')));
      det.appendChild(kv('الجهاز', [r.dv, r.plat].filter(Boolean).join(' · ')));
      det.appendChild(kv('النظام', (r.os || '') + (r.osv ? ' ' + r.osv : '')));
      det.appendChild(kv('المتصفح', (r.br || '') + (r.brv ? ' ' + r.brv : '')));
      det.appendChild(kv('الشاشة', (r.scr || '') + (r.dpr ? ' · كثافة ' + r.dpr + 'x' : '')));
      det.appendChild(kv('مقاس النافذة', r.vp || ''));
      det.appendChild(kv('اللغة', r.lang || ''));
      det.appendChild(kv('المنطقة الزمنية', r.tz || ''));
      det.appendChild(kv('نوع الاتصال', r.net || ''));
      det.appendChild(kv('اللمس', r.touch && r.touch !== '0' ? 'شاشة لمس (' + r.touch + ' نقطة)' : 'من غير لمس'));
      det.appendChild(kv('المصدر', hostOf(r.r)));
      if (r.dls && r.dls.length) det.appendChild(kv('الملف المنزّل', r.dls.join(', ')));
      det.appendChild(kv('معرّف الزيارة', r.sid || ''));
      var pgs = el('vlog-pages');
      pgs.appendChild(el('vlog-k', 'الصفحات بالترتيب'));
      (r.pages || []).forEach(function (p, i) {
        pgs.appendChild(el('vlog-pg', ar(i + 1) + '. ' + (p.p || '/') + '  —  ' + stamp(p.ts)));
      });
      det.appendChild(pgs);
      row.appendChild(det);
      if (open[r.sid]) row.classList.add('open');
      sum.addEventListener('click', function () { row.classList.toggle('open'); });
      list.appendChild(row);
    });
  }
  var tries = 0;
  var lockBox = null, listBox = null;
  function paintLock() {
    if (listBox) listBox.hidden = true;
    if (lockBox) lockBox.hidden = false;
  }
  function load(force) {
    if (!UNLOCKED) { paintLock(); return; }
    if (lockBox) lockBox.hidden = true;
    if (listBox) listBox.hidden = false;
    if (CACHE && !force) { paint(CACHE); return; }
    fetch(API + '/log?k=' + encodeURIComponent(KEY), { cache: 'no-store' })
      .then(function (r) {
        if (r.status === 403) { UNLOCKED = false; CACHE = null; paintLock(); return null; }
        return r.ok ? r.json() : null;
      })
      .then(function (d) {
        if (!d) return;
        CACHE = (d && d.rows) || [];
        paint(CACHE);
        if (!CACHE.length && tries < 4) { tries++; setTimeout(function () { load(true); }, 4000 * tries); }
      })
      .catch(function () { paint([]); });
  }
  function setFilter(f, scroll) {
    FILTER = (f === 'apk' || f === 'visits') ? f : 'all';
    paint(CACHE || []);
    if (scroll) {
      var card = document.querySelector('.vlog-card');
      if (card && card.scrollIntoView) { try { card.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { } }
    }
  }
  /* الضغط على «زوار الموقع» أو «تحميلات التطبيق» بيفلتر السجل */
  window.mhkFilter = function (kind) {
    var want = kind === 'apk' ? 'apk' : 'visits';
    setFilter(FILTER === want ? 'all' : want, true);
  };

  function mount() {
    var page = document.querySelector('.adm-page');
    if (!page || document.querySelector('.vlog-card')) return;
    var card = el('vlog-card');
    var head = el('vlog-head');
    var h = el('vlog-h', 'سجل الزوار والتحميلات');
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'vlog-refresh';
    btn.textContent = 'تحديث';
    btn.addEventListener('click', function () { load(true); });
    head.append(h, btn);
    var note = el('vlog-note', 'البلد والمدينة والشبكة جاية من بيانات Cloudflare نفسها، من غير تخزين عنوان IP ولا اسم ولا حساب. السجل بيتمسح بعد ١٥٠ يوم وبحد أقصى ٣٠٠ زيارة. اضغط على أي صف تشوف باقي التفاصيل.');
    var chipsBox = el('vlog-chips');
    [['all', 'الكل'], ['visits', 'زيارات'], ['apk', 'تحميلات']].forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'vlog-chip' + (FILTER === c[0] ? ' on' : '');
      b.textContent = c[1];
      b.setAttribute('data-f', c[0]);
      b.addEventListener('click', function () { setFilter(c[0]); });
      chipsBox.appendChild(b);
    });
    var list = el('vlog-rows');
    listBox = list;
    var lock = el('vlog-lock');
    lock.hidden = true;
    lock.appendChild(el('vlog-lock-t', 'السجل مقفول'));
    lock.appendChild(el('vlog-lock-s', 'بكلمة سر لوحة مشكاة بس'));
    var pin = document.createElement('input');
    pin.type = 'password';
    pin.className = 'vlog-pin';
    pin.setAttribute('placeholder', 'كلمة سر لوحة مشكاة');
    pin.setAttribute('autocomplete', 'current-password');
    var go = document.createElement('button');
    go.type = 'button';
    go.className = 'vlog-open';
    go.textContent = 'افتح';
    var msg = el('vlog-lock-m', '');
    function tryOpen() {
      var v = (pin.value || '').trim();
      if (!v) return;
      go.disabled = true;
      msg.textContent = 'بنتأكد…';
      unlock(v).then(function () {
        pin.value = '';
        msg.textContent = '';
        go.disabled = false;
        lock.hidden = true;
        list.hidden = false;
        load(true);
      }).catch(function (e) {
        go.disabled = false;
        msg.textContent = e.message === 'bad'
          ? 'كلمة السر غلط — اكتب نفس كلمة سر لوحة مشكاة'
          : 'مش قادر أوصل للخادم — جرّب تاني';
      });
    }
    go.addEventListener('click', tryOpen);
    pin.addEventListener('keydown', function (e) { if (e.key === 'Enter') tryOpen(); });
    lock.append(pin, go, msg);
    lockBox = lock;
    card.append(head, note, chipsBox, lock, list);
    var counts = page.querySelector('.counts-block');
    if (counts && counts.nextSibling) page.insertBefore(card, counts.nextSibling);
    else if (counts) page.appendChild(card);
    else page.insertBefore(card, page.firstChild);
    load(false);
  }
  if (window.MutationObserver) {
    var obs = new MutationObserver(function () { mount(); });
    obs.observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
  }
  window.addEventListener('hashchange', function () { setTimeout(mount, 120); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(mount, 400); });
  else setTimeout(mount, 400);
})();
