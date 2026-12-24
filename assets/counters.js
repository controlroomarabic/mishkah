/* ---------- عدّادان تجميعيان: تحميلات التطبيق + زوار الموقع ----------
   خدمة عدّاد عامة (abacus.jasoncameron.dev): أرقام مجمّعة بس،
   مفيش كوكيز ومفيش بيانات شخصية ومفيش تتبّع. لو الخدمة وقعت العنصر بيختفي. */
(function () {
  'use strict';
  var NS = 'mishkah-mahmoud';
  var KEY_APK = 'app-downloads-1';
  var ADMIN_CODE = 'mk-3f83da8bf3da';
  var ADMIN_FLAG = 'mishkah.admin';
  var KEY_VIS = 'site-visits-1';
  var BASE = 'https://abacus.jasoncameron.dev/';
  var box = null;

  function api(kind, key) {
    return fetch(BASE + kind + '/' + NS + '/' + key, { cache: 'no-store', keepalive: true })
      .then(function (r) { if (!r.ok) throw new Error('counter'); return r.json(); })
      .then(function (d) { return typeof d.value === 'number' ? d.value : null; });
  }

  function arNum(n) {
    try { return toAr(n); } catch (e) { return String(n); }
  }

  function pill(cls, svg, value, label) {
    var el2 = document.createElement('span');
    el2.className = 'hdr-count ' + cls;
    el2.title = label;
    el2.setAttribute('aria-label', label + ': ' + value);
    el2.innerHTML = svg + '<span class="hdr-count-n">' + arNum(value) + '</span>';
    return el2;
  }

  var IC_DL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v10"/><path d="m8 10.5 4 4 4-4"/><path d="M5 19h14"/></svg>';
  var IC_VIS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.6"/></svg>';

  var ownerMode = false;
  var vals = { apk: null, visits: null };

  function detailView(kind) {
    var blk = document.querySelector('.adm-page .counts-block') || document.querySelector('#skin-sheet .counts-block');
    if (!blk) return;
    var isDl = kind === 'apk';
    blk.dataset.done = '1';
    blk.replaceChildren();
    var back = document.createElement('button');
    back.type = 'button'; back.className = 'counts-back'; back.textContent = '→ رجوع';
    back.addEventListener('click', function () { blk.dataset.done = '0'; paintSheetCounts(); });
    var h = document.createElement('p');
    h.className = 'counts-h';
    h.textContent = isDl ? 'تحميلات التطبيق' : 'زوار الموقع';
    var big = document.createElement('div');
    big.className = 'counts-big';
    var v = isDl ? vals.apk : vals.visits;
    big.textContent = typeof v === 'number' ? arNum(v) : '—';
    var note = document.createElement('p');
    note.className = 'counts-note';
    note.textContent = 'البلد والأجهزة: مش متاح من العدّاد الحالي — بيحفظ رقم مجمّع بس، من غير أي بيانات عن الزائر.';
    blk.append(back, h, big, note);
    [['البلد', 'غير متاح'], ['الأجهزة', 'غير متاح']].forEach(function (r) {
      var row = document.createElement('div');
      row.className = 'counts-row';
      row.innerHTML = '<span class="counts-lb">' + r[0] + '</span><span class="counts-n is-na">' + r[1] + '</span>';
      blk.appendChild(row);
    });
  }

  var painting = false;
  function paintSheetCounts() {
    var card = document.querySelector('.adm-page');
    if (!card) return;
    var blk = card.querySelector('.counts-block');
    if (blk && blk.dataset.done === '1') return;   /* مش نعيد الرسم كل مرة (كان بيعمل لوب) */
    if (!blk) {
      blk = document.createElement('div');
      blk.className = 'counts-block adm-counts';
      card.insertBefore(blk, card.firstChild);
    }
    painting = true;
    blk.dataset.done = '1';
    blk.replaceChildren();
    var h = document.createElement('p');
    h.className = 'counts-h';
    h.textContent = 'أرقام الموقع';
    blk.appendChild(h);
    var grid = document.createElement('div');
    grid.className = 'counts-grid';
    var tile = function (kind, icon, label, value) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'counts-tile';
      b.innerHTML = icon + '<span class="counts-tl">' + label + '</span>' +
        '<span class="counts-n">' + (typeof value === 'number' ? arNum(value) : '—') + '</span>';
      b.addEventListener('click', function () {
        if (typeof window.mhkFilter === 'function') { window.mhkFilter(kind); return; }
        detailView(kind);
      });
      grid.appendChild(b);
    };
    tile('visits', IC_VIS, 'زوار الموقع', vals.visits);
    tile('apk', IC_DL, 'تحميلات التطبيق', vals.apk);
    blk.appendChild(grid);
    painting = false;
  }

  /* آخر رقم مقروء بنجاح: العدّاد بيزيد بس، فأي رقم أقل من اللي شفناه قبل كده
     معناه قراءة غلط من الخدمة، مش إن الرقم نزل. بنحتفظ بالأعلى للعرض. */
  var LAST = {};
  try { LAST = JSON.parse(localStorage.getItem('mishkah.counts') || '{}') || {}; } catch (e) { LAST = {}; }
  function saveLast() { try { localStorage.setItem('mishkah.counts', JSON.stringify(LAST)); } catch (e) { } }
  function keep(kind, v) {
    var prev = typeof LAST[kind] === 'number' ? LAST[kind] : null;
    if (typeof v !== 'number') return prev;
    if (prev !== null && v < prev) v = prev;
    LAST[kind] = v;
    saveLast();
    return v;
  }
  function show(downloads, visitors) {
    vals.apk = keep('apk', downloads);
    vals.visits = keep('visits', visitors);
    ownerMode = true;
    setTimeout(paintSheetCounts, 30);
  }

  function bumpDownloads() {
    api('hit', KEY_APK).then(function (v) { if (v !== null) update('apk', v); }).catch(function () {});
  }

  /* قراءة العدّاد مع إعادة محاولة. مفيش «create» هنا:
     إنشاء عدّاد جديد ممكن يصفّر الرقم، فمش بنلمسه لو القراءة فشلت. */
  function retry(fn, n) {
    return fn().catch(function (e) {
      if (n <= 1) throw e;
      return new Promise(function (res) { setTimeout(res, 500); }).then(function () { return retry(fn, n - 1); });
    });
  }
  function ensure(key) {
    return retry(function () { return api('get', key); }, 3).catch(function () { return null; });
  }

  var cache = { apk: null, visits: null };
  function update(kind, value) {
    if (typeof value !== 'number') return;
    cache[kind] = value;
    show(cache.apk, cache.visits);
  }

  /* وضع المالك: ثلاث ضغطات على أيقونة الضبط في الهيدر */
  function isOwner() {
    try { return localStorage.getItem(ADMIN_FLAG) === '1'; } catch (e) { return false; }
  }
  function setOwner() {
    ownerMode = true;
    try { localStorage.setItem(ADMIN_FLAG, '1'); } catch (e) {}
    paintSheetCounts();
  }

  function init() {
    box = document.getElementById('hdr-counts');
    if (!box) return;
    ownerMode = isOwner();
    /* زائر جديد: نزيد مرة واحدة في الجلسة (sessionStorage، مش كوكيز) */
    var seen = false;
    try { seen = sessionStorage.getItem('mishkah.visits') === '1'; } catch (e) {}
    var visitsReq = seen ? ensure(KEY_VIS) : api('hit', KEY_VIS);
    if (!seen) { try { sessionStorage.setItem('mishkah.visits', '1'); } catch (e) {} }

    Promise.all([
      ensure(KEY_APK),
      visitsReq.catch(function () { return null; })
    ]).then(function (vals) { show(vals[0], vals[1]); }).catch(function () { if (box) box.hidden = true; });

    /* صفحة الضبط (#/admin) بتتفتح بـ٣ ضغطات على «مشكاة» — الأرقام تظهر جواها */
    if (window.MutationObserver) {
      var obs = new MutationObserver(function () { if (!painting && document.querySelector('.adm-page')) paintSheetCounts(); });
      obs.observe(document.getElementById('app') || document.body, { childList: true, subtree: true });
      window.addEventListener('hashchange', function () { if (document.querySelector('.adm-page')) setTimeout(paintSheetCounts, 60); });
    }

    /* ثلاث ضغطات سريعة على أيقونة الضبط = وضع المالك */
    var taps = 0, tapT = null;
    function onWord() {
      taps++;
      clearTimeout(tapT);
      tapT = setTimeout(function () { taps = 0; }, 1500);
      if (taps >= 3) { taps = 0; setOwner(); }
    }
    document.querySelectorAll('.mh-name, .mh-mark, .mh-logo, .brand-text').forEach(function (w) {
      w.style.cursor = 'default';
      w.addEventListener('click', onWord, false);
    });

    /* عدّاد التحميلات: أي ضغطة على ملف APK */
    document.addEventListener('click', function (ev) {
      var a = ev.target && ev.target.closest ? ev.target.closest('a[href$=".apk"], a[download$=".apk"]') : null;
      if (a) bumpDownloads();
    }, true);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
