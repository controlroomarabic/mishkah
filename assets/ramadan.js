/* ---------- كارت رمضان: عدّاد الأيام من تقويم أم القرى (Hijri) ---------- */
(function () {
  'use strict';

  var HIJRI_FMT = null;
  try {
    HIJRI_FMT = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { day: 'numeric', month: 'numeric', year: 'numeric' });
  } catch (e) { HIJRI_FMT = null; }

  /* بيرجّع {y,m,d} هجري من تقويم أم القرى */
  function hijriOf(date) {
    if (!HIJRI_FMT) return null;
    var parts = HIJRI_FMT.formatToParts(date);
    var out = {};
    parts.forEach(function (p) {
      if (p.type === 'day') out.d = parseInt(p.value, 10);
      if (p.type === 'month') out.m = parseInt(p.value, 10);
      if (p.type === 'year') out.y = parseInt(p.value, 10);
    });
    return (out.d && out.m && out.y) ? out : null;
  }

  function midnight(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }

  function daysBetween(a, b) {
    return Math.round((midnight(b) - midnight(a)) / 86400000);
  }

  /* أول يوم رمضان الجاي (أو النهاردة لو إحنا في رمضان) */
  function ramadanStart(today) {
    for (var i = 0; i < 400; i++) {
      var d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
      var h = hijriOf(d);
      if (h && h.m === 9 && h.d === 1) return d;
    }
    return null;
  }

  function arNum(n) {
    try { return toAr(n); } catch (e) { return String(n); }
  }

  window.ramadanInfo = function () {
    var today = midnight(new Date());
    var h = hijriOf(today);
    var start = ramadanStart(today);
    if (!start) return null;
    var inRamadan = !!(h && h.m === 9);
    var left = daysBetween(today, start);
    return {
      hijriToday: h,
      start: start,
      startHijriYear: (hijriOf(start) || {}).y || null,
      inRamadan: inRamadan,
      dayOfRamadan: inRamadan ? h.d : 0,
      daysLeft: left,
    };
  };

  /* الكارت: نفس شكل كروت الأقسام، وعنوانه بياخد لون التباين بتاع الثيم */
  window.ramadanCard = function () {
    var info = window.ramadanInfo();
    var card = document.createElement('a');
    card.className = 'subj-card ramadan-card';
    card.href = '#/ramadan';
    card.setAttribute('aria-label', 'رمضان');
    /* بانر رمضان بنفس ستايل بانرات الأقسام */
    var img = document.createElement('img');
    img.className = 'subj-img';
    img.src = 'assets/banners/subj-ramadan.png';
    img.alt = '';
    img.loading = 'lazy';
    img.decoding = 'async';
    card.appendChild(img);
    var head = document.createElement('div');
    head.className = 'rm-head';
    var title = document.createElement('span');
    title.className = 'subj-name rm-title';
    title.textContent = 'رمضان';
    head.appendChild(title);
    card.appendChild(head);
    var body = document.createElement('div');
    body.className = 'rm-body subj-body';
    card.appendChild(body);
    if (!info) {
      var err = document.createElement('span');
      err.className = 'rm-sub';
      err.textContent = 'مش قادر أحسب التاريخ الهجري على الجهاز ده.';
      body.appendChild(err);
      return card;
    }
    var num = document.createElement('span');
    num.className = 'rm-num';
    num.textContent = arNum(info.inRamadan ? info.dayOfRamadan : info.daysLeft);
    var lb = document.createElement('span');
    lb.className = 'rm-lb';
    lb.textContent = info.inRamadan ? 'يوم من رمضان' : 'يوم باقي على رمضان';
    var sub = document.createElement('span');
    sub.className = 'rm-sub';
    if (info.inRamadan) {
      sub.textContent = 'ربنا يتقبّل منك';
    } else {
      var dd = info.start;
      var months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
      sub.textContent = '١ رمضان ' + arNum(info.startHijriYear) + ' · ' + arNum(dd.getDate()) + ' ' + months[dd.getMonth()] + ' ' + arNum(dd.getFullYear());
    }
    /* الاسم فوق الرسمة، والعدّ والتاريخ تحت الرسمة */
    var cnt = document.createElement('span');
    cnt.className = 'rm-count';
    cnt.append(num, lb);
    body.append(cnt, sub);
    return card;
  };
})();
