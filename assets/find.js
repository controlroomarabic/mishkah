/* ---------- البحث الشامل في كل الموقع (مشكاة) ---------- */
(function () {
  'use strict';

  var TYPES = [
    ['ayah', 'قرآن'], ['surah', 'سور'], ['section', 'أقسام'], ['dhikr', 'أذكار'], ['clip', 'صوتيات'],
    ['lesson', 'دروس'], ['nasheed', 'أناشيد'], ['seerah', 'سيرة'], ['nabi', 'أنبياء']
  ];
  var LABEL = {};
  TYPES.forEach(function (t) { LABEL[t[0]] = t[1]; });

  var docs = null, docsPromise = null;
  var ayat = null, ayatPromise = null;

  function norm(s) { return (typeof normalize === 'function' ? normalize(s || '').text : (s || '')); }
  function isEN() { return document.documentElement.getAttribute('data-lang') === 'en'; }
  function placeholder() { return isEN() ? 'Search here' : 'ابحث هنا'; }

  function add(out, type, title, sub, href, text) {
    out.push({ t: type, title: title, sub: sub || '', href: href, n: norm(title + ' ' + (text || '')) });
  }

  async function loadDocs() {
    if (docs) return docs;
    if (docsPromise) return docsPromise;
    docsPromise = (async function () {
      var out = [];
      try {
        ((window.meta && meta.surahs) || []).forEach(function (s, i) {
          add(out, 'surah', 'سورة ' + s.name, 'الترتيب ' + toAr(i + 1), '#/s/' + (i + 1), s.name);
        });
      } catch (e) {}
      try {
        ((window.meta && meta.reciters) || []).forEach(function (r) {
          add(out, 'clip', r.name, 'قارئ · تلاوات', '#/listen?r=' + r.id, r.name);
        });
      } catch (e) {}
      try {
        var a = await getJSON('data/adhkar/all.json');
        (a || []).forEach(function (set) {
          add(out, 'dhikr', set.title, 'أذكار', '#/adhkar/set/' + set.id, set.title);
          (set.items || []).forEach(function (it, ix) {
            add(out, 'dhikr', set.title, 'ذكر ' + toAr(ix + 1), '#/adhkar/set/' + set.id, it.t);
          });
        });
      } catch (e) {}
      try {
        var c = await getJSON('data/clips.json');
        Object.keys(c || {}).forEach(function (k) {
          var sh = c[k];
          (sh.folders || []).forEach(function (f) {
            (f.items || []).forEach(function (it) {
              add(out, 'clip', it.t, (sh.name || '') + ' · ' + (f.label || ''), '#/clips/' + k + '/' + f.key, it.t);
            });
          });
        });
      } catch (e) {}
      try {
        var l = await getJSON('data/lessons.json');
        (l.sheikhs || []).forEach(function (sh) {
          add(out, 'lesson', sh.name, toAr((sh.lessons || []).length) + ' درس', '#/lessons/' + sh.id, sh.name);
          (sh.lessons || []).forEach(function (x) {
            var t = x.t || x.title || '';
            if (t) add(out, 'lesson', t, sh.name, '#/lessons/' + sh.id, t);
          });
        });
      } catch (e) {}
      try {
        var n = await getJSON('data/nasheed.json');
        (n.munshids || []).forEach(function (m) {
          add(out, 'nasheed', m.name, toAr((m.tracks || []).length) + ' نشيد', '#/nasheed/' + m.id, m.name);
          (m.tracks || []).forEach(function (x) {
            var t = x.t || x.title || '';
            if (t) add(out, 'nasheed', t, m.name, '#/nasheed/' + m.id, t);
          });
        });
      } catch (e) {}
      try {
        var s = await getJSON('data/seerah/index.json');
        (s.chapters || []).forEach(function (ch) {
          add(out, 'seerah', ch.title, ch.when || 'السيرة', '#/seerah/read/' + ch.id, (ch.text || '') + ' ' + ch.title);
        });
        (s.stories || []).forEach(function (st) {
          var t = st.title || st.name || '';
          if (t) add(out, 'seerah', t, 'قصص السيرة', '#/seerah/stories', t + ' ' + (st.text || ''));
        });
        (s.lessons || []).forEach(function (ls) {
          var t = ls.title || ls.name || '';
          if (t) add(out, 'seerah', t, 'دروس السيرة', '#/seerah/lessons', t + ' ' + (ls.text || ''));
        });
      } catch (e) {}
      try {
        var an = await getJSON('data/anbiya/index.json');
        (an.items || []).forEach(function (it) {
          add(out, 'nabi', it.name, an.speaker || 'قصص الأنبياء', '#/anbiya', it.name);
        });
      } catch (e) {}
      docs = out;
      return docs;
    })();
    return docsPromise;
  }

  async function loadAyat() {
    if (ayat) return ayat;
    if (!ayatPromise) ayatPromise = getJSON('data/search.json').then(function (d) { ayat = d; return d; });
    return ayatPromise;
  }

  /* بحث واحد بيرجّع مجموعات بالنوع */
  /* أقسام الموقع: تظهر في نتايج الشريط زي السور والآيات */
  var SECTIONS = [
    ['رمضان', '#/ramadan', 'صفحة الشهر · إمساكية وأدوات'],
    ['مواقيت الصلاة', '#/prayer', 'المواقيت · الأذان · السنن'],
    ['القبلة', '#/qibla', 'اتجاه القبلة'],
    ['فهرس السور', '#/quran/read', 'كل سور القرآن'],
    ['القرآن الكريم', '#/quran', 'قراءة واستماع'],
    ['الإمساكية', '#/imsakiya', 'إمساك وإفطار رمضان'],
    ['المسبحة', '#/tasbih', 'عدّاد التسبيح'],
    ['الأذكار', '#/adhkar', 'أذكار الصباح والمساء'],
    ['الأدعية', '#/duas', 'أدعية مأثورة'],
    ['السيرة النبوية', '#/seerah', ''],
    ['قصص الأنبياء', '#/anbiya', ''],
    ['قصص الأنبياء صوتيات', '#/anbiya/audio', ''],
    ['قصص الأنبياء للأطفال', '#/anbiya/kids', 'حلقات كرتون'],
    ['خطب ودروس', '#/lessons', ''],
    ['أناشيد وابتهالات', '#/nasheed', ''],
    ['مقتطفات إيمانية', '#/clips', ''],
  ];

  /* الأرقام: صفحة · جزء · سورة — من SURAH_PLACE (بداية كل سورة) */
  function arDigitsToLatin(t) {
    return String(t).replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); });
  }
  function placeForNumber(n) {
    var place = window.SURAH_PLACE || null;
    if (!place) return null;
    var surahs = (window.meta && meta.surahs) || [];
    var best = null;
    for (var k in place) {
      if (!Object.prototype.hasOwnProperty.call(place, k)) continue;
      var p = place[k];
      if (p[0] <= n && (!best || p[0] > place[best][0])) best = k;
    }
    if (!best) return null;
    var nm = surahs[+best - 1] ? surahs[+best - 1].name : '';
    return { n: +best, name: nm };
  }

  async function find(q) {
    var term = norm(String(q || '').trim());
    if (term.length < 2 && !/^[0-9]+$/.test(arDigitsToLatin(term).trim())) return { term: term, total: 0, groups: {}, order: [] };
    var d = await loadDocs();
    var ay = await loadAyat();
    var groups = {}, order = [], total = 0;

    for (var i = 0; i < d.length; i++) {
      if (d[i].n.indexOf(term) !== -1) {
        if (!groups[d[i].t]) { groups[d[i].t] = []; order.push(d[i].t); }
        groups[d[i].t].push(d[i]);
        total++;
      }
    }
    var hits = [];
    for (var j = 0; j < ay.length; j++) {
      if (ay[j][2].indexOf(term) !== -1) hits.push({ sn: ay[j][0], an: ay[j][1], text: ay[j][2] });
    }
    if (hits.length) { groups.ayah = hits; order.unshift('ayah'); total += hits.length; }

    /* الأقسام */
    var secs = [];
    SECTIONS.forEach(function (x) {
      if (norm(x[0]).indexOf(term) !== -1) secs.push({ t: 'section', title: x[0], sub: x[2], href: x[1], n: norm(x[0]) });
    });
    if (secs.length) { groups.section = secs; order.unshift('section'); total += secs.length; }

    /* أرقام: صفحة أو جزء أو سورة */
    var numTxt = arDigitsToLatin(String(q).trim()).replace(/[^0-9]/g, '');
    if (numTxt && numTxt.length <= 3) {
      var num = parseInt(numTxt, 10);
      var nums = [];
      var ph = placeForNumber(num);
      if (ph && num <= 604) {
        nums.push({ t: 'section', title: 'صفحة ' + toAr(num), sub: 'تبدأ في سورة ' + ph.name, href: '#/s/' + ph.n, n: '' });
      }
      if (num >= 1 && num <= 114 && window.meta && meta.surahs && meta.surahs[num - 1]) {
        nums.push({ t: 'section', title: 'سورة ' + meta.surahs[num - 1].name, sub: 'السورة رقم ' + toAr(num), href: '#/s/' + num, n: '' });
      }
      if (nums.length) {
        groups.section = nums.concat(groups.section || []);
        if (order.indexOf('section') === -1) order.unshift('section');
        total += nums.length;
      }
    }
    return { term: term, total: total, groups: groups, order: order };
  }

  function resultRow(hit, term) {
    var a = document.createElement('a');
    a.className = 'find-row';
    a.href = hit.href || '#/find';
    var h = document.createElement('span'); h.className = 'find-row-h';
    h.textContent = hit.title;
    a.appendChild(h);
    if (hit.sub) {
      var s = document.createElement('span'); s.className = 'find-row-s'; s.textContent = hit.sub; a.appendChild(s);
    }
    return a;
  }

  function ayahRow(h) {
    var a = document.createElement('a');
    a.className = 'find-row';
    a.href = '#/s/' + h.sn + '?a=' + h.an;
    var t = document.createElement('span'); t.className = 'find-row-h';
    var nm = (window.meta && meta.surahs && meta.surahs[h.sn - 1]) ? meta.surahs[h.sn - 1].name : '';
    t.textContent = 'سورة ' + nm + ' · الآية ' + toAr(h.an);
    var x = document.createElement('span'); x.className = 'find-row-x';
    x.textContent = h.text.length > 90 ? h.text.slice(0, 90) + '…' : h.text;
    a.append(t, x);
    return a;
  }

  function rowsFor(kind, list, term, max) {
    var frag = document.createDocumentFragment();
    var shown = 0;
    for (var i = 0; i < list.length && shown < max; i++, shown++) {
      frag.appendChild(kind === 'ayah' ? ayahRow(list[i]) : resultRow(list[i], term));
    }
    return frag;
  }

  /* ---------- الشريط في الهيدر ---------- */
  var bar = null, input = null, panel = null, timer = null, seq = 0;

  function hidePanel() { if (panel) { panel.hidden = true; panel.replaceChildren(); } }

  function renderPanel(res, q) {
    if (!panel) return;
    panel.replaceChildren();
    if (!q || (q.trim().length < 2 && !/^[0-9\u0660-\u0669]+$/.test(q.trim()))) { hidePanel(); return; }
    var box = document.createElement('div');
    box.className = 'find-panel-in';
    if (!res.total) {
      var e = document.createElement('p');
      e.className = 'find-empty';
      e.textContent = 'مفيش نتايج لـ «' + q.trim() + '»';
      box.appendChild(e);
    } else {
      res.order.slice(0, 4).forEach(function (kind) {
        var head = document.createElement('div');
        head.className = 'find-ghead';
        head.textContent = LABEL[kind] || kind;
        box.appendChild(head);
        box.appendChild(rowsFor(kind, res.groups[kind], res.term, 3));
      });
      var all = document.createElement('a');
      all.className = 'find-all';
      all.href = '#/find?q=' + encodeURIComponent(q.trim());
      all.textContent = 'كل النتايج (' + toAr(res.total) + ')';
      box.appendChild(all);
    }
    panel.appendChild(box);
    panel.hidden = false;
  }

  function onType() {
    var q = input.value;
    clearTimeout(timer);
    if (q.trim().length < 2 && !/^[0-9\u0660-\u0669]+$/.test(q.trim())) { hidePanel(); return; }
    var my = ++seq;
    if (panel) {
      panel.replaceChildren();
      var w = document.createElement('p');
      w.className = 'find-empty';
      w.textContent = 'جارٍ البحث…';
      panel.appendChild(w);
      panel.hidden = false;
    }
    timer = setTimeout(async function () {
      try {
        var res = await find(q);
        if (my !== seq) return;
        renderPanel(res, q);
      } catch (e) { hidePanel(); }
    }, 180);
  }

  function init() {
    bar = document.getElementById('hdr-search');
    input = document.getElementById('hdr-search-input');
    panel = document.getElementById('find-panel');
    if (!bar || !input || !panel) return;
    /* اللوحة برّه الهيدر عشان تتثبت على الشاشة ومتتأثرش بالـstacking context بتاعه */
    if (panel.parentElement !== document.body) document.body.appendChild(panel);
    input.placeholder = placeholder();
    input.addEventListener('input', onType);
    input.addEventListener('focus', function () { if (!input.value.trim()) hidePanel(); });
    /* الدوسة على البار بتخلّي الكتابة جوّه البار نفسه — مش بتحوّل لصفحة البحث */
    bar.addEventListener('pointerdown', function (ev) {
      if (ev.target !== input) { ev.preventDefault(); input.focus(); }
    });
    input.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') {
        ev.preventDefault();
        var q = input.value.trim();
        hidePanel();
        location.hash = q ? '#/find?q=' + encodeURIComponent(q) : '#/find';
      }
      if (ev.key === 'Escape') { hidePanel(); input.blur(); }
    });
    document.addEventListener('click', function (ev) {
      if (!panel.hidden && !panel.contains(ev.target) && !bar.contains(ev.target)) hidePanel();
    });
    window.addEventListener('hashchange', function () { hidePanel(); });
    /* ارتفاع الهيدر الفعلي (سطر أو سطرين) عشان اللوحة تبدأ تحته بالظبط */
    function syncTop() {
      var h = document.querySelector('.topbar');
      if (h) document.documentElement.style.setProperty('--topbar-h', Math.round(h.getBoundingClientRect().height) + 'px');
    }
    syncTop();
    window.addEventListener('resize', syncTop);
    setTimeout(syncTop, 400);
    document.addEventListener('click', function (ev) {
      var b = ev.target.closest && ev.target.closest('#lang-toggle');
      if (b) setTimeout(function () { input.placeholder = placeholder(); }, 60);
    });
  }

  /* ---------- صفحة البحث الكاملة ---------- */
  var state = { q: '', kind: 'all' };

  async function renderFind(q) {
    view = { type: 'find' };
    document.title = 'بحث — مشكاة';
    state.q = q || '';
    state.kind = 'all';

    var page = el('div', 'page find-page');
    page.appendChild(sectionHead('بحث', 'في كل الموقع', '#/'));

    var field = el('div', 'search-field');
    field.innerHTML = ICON.search;
    var inp = document.createElement('input');
    inp.type = 'search'; inp.id = 'find-q'; inp.dir = 'rtl';
    inp.placeholder = placeholder(); inp.autocomplete = 'off';
    inp.setAttribute('aria-label', 'ابحث في كل الموقع');
    inp.value = state.q;
    field.appendChild(inp);
    page.appendChild(field);

    var tabs = el('div', 'find-tabs');
    var status = el('p', 'search-status');
    var list = el('div', 'find-list');
    page.append(tabs, status, list);
    app.replaceChildren(page);

    var my = 0;
    async function run(qq) {
      var token = ++my;
      var term = String(qq || '').trim();
      if (term.length < 2) {
        tabs.replaceChildren(); list.replaceChildren();
        status.textContent = term ? 'اكتب حرفين على الأقل.' : 'اكتب كلمة، وهتلاقي الآيات والأذكار والصوتيات والدروس وأي محتوى تاني في الموقع.';
        return;
      }
      status.textContent = 'جارٍ البحث…';
      var res;
      try { res = await find(term); } catch (e) { status.textContent = 'تعذّر تحميل الفهرس. تحقّق من الاتصال.'; return; }
      if (token !== my || view.type !== 'find') return;

      if (!res.total) {
        tabs.replaceChildren(); list.replaceChildren();
        status.textContent = 'مفيش نتايج لـ «' + term + '». جرّب كلمة تانية.';
        return;
      }
      status.textContent = toAr(res.total) + ' نتيجة';

      /* تابات الأنواع الموجودة بس */
      tabs.replaceChildren();
      var mkTab = function (key, label, count) {
        var b = el('button', 'find-tab' + (state.kind === key ? ' is-on' : ''), label + ' ' + toAr(count));
        b.type = 'button';
        b.addEventListener('click', function () { state.kind = key; draw(res); });
        tabs.appendChild(b);
      };
      mkTab('all', 'الكل', res.total);
      res.order.forEach(function (k) { mkTab(k, LABEL[k] || k, res.groups[k].length); });

      draw(res);
    }

    function draw(res) {
      Array.prototype.forEach.call(tabs.children, function (b) { b.classList.remove('is-on'); });
      list.replaceChildren();
      var kinds = state.kind === 'all' ? res.order : [state.kind];
      kinds.forEach(function (k) {
        var arr = res.groups[k] || [];
        if (!arr.length) return;
        var head = el('div', 'find-ghead', LABEL[k] || k);
        list.appendChild(head);
        list.appendChild(rowsFor(k, arr, res.term, state.kind === 'all' ? 6 : 200));
      });
      /* تفعيل التاب المختار */
      Array.prototype.forEach.call(tabs.children, function (b) {
        if (b.textContent.indexOf(state.kind === 'all' ? 'الكل' : (LABEL[state.kind] || '')) === 0) b.classList.add('is-on');
      });
    }

    var t = null;
    inp.addEventListener('input', function () {
      clearTimeout(t);
      t = setTimeout(function () { state.kind = 'all'; run(inp.value); }, 180);
    });
    inp.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') { ev.preventDefault(); state.kind = 'all'; run(inp.value); }
    });

    run(state.q);
  }

  window.renderFind = renderFind;
  window.mishkahFind = find;

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
