/* ---------- راديو: إذاعات القرآن الكريم والقرّاء والبث الديني ----------
   كل الروابط اتفحصت واحد واحد قبل النشر: https + بترجّع صوت فعلي.
   مفيش أي تشغيل تلقائي: الصوت بيبدأ بضغطة من المستخدم بس. */
(function () {
  'use strict';
  var DATA = {"official": [{"n": "إذاعة القرآن الكريم من القاهرة", "c": "مصر", "u": "https://radio.xecod.com/station/quran-cairo"}, {"n": "إذاعة القرآن الكريم — الكويت", "c": "الكويت", "u": "https://radio.mp3islam.com/listen/quran_radio/radio.mp3"}, {"n": "إذاعة القرآن الكريم — الشارقة", "c": "الإمارات", "u": "https://l3.itworkscdn.net/smcquranlive/quranradiolive/icecast.audio"}, {"n": "إذاعة ترتيل", "c": "السعودية", "u": "https://radio.trtel.vip/"}, {"n": "إذاعة القرآن الكريم — مكة المكرمة", "c": "السعودية", "u": "https://stream.radiojar.com/0tpy1h0kxtzuv"}, {"n": "قرآن راديو ٩٣.٣", "c": "لبنان", "u": "https://audio.osina.cloud:7987/stream"}, {"n": "آيات القرآن", "c": "لبنان", "u": "https://stream.zeno.fm/1fatuk10fkhvv"}, {"n": "إذاعة طريق الارتقاء", "c": "لبنان", "u": "https://streams.radio.co/s8c9468a81/listen"}, {"n": "إذاعة المنير ٩٤.٥ — طرابلس", "c": "ليبيا", "u": "https://live.munir.ly/proxy/almunirtip/stream"}, {"n": "إذاعة المنير — بنغازي", "c": "ليبيا", "u": "https://live.munir.ly/proxy/almunir/stream"}, {"n": "الحسنى قرآن راديو", "c": "جنوب أفريقيا", "u": "https://stream.zeno.fm/pyc8kax6f2zuv"}, {"n": "نور القرآن", "c": "نيوزيلندا", "u": "https://nooralquran.org.nz/noor.aac"}, {"n": "تعليم القرآن", "c": "أفغانستان", "u": "https://radio.hewadict.com/proxy/quranradio?mp=/stream"}, {"n": "تعليم الإسلام", "c": "أفغانستان", "u": "https://radio.hewadict.com/proxy/tislamradio?mp=/stream"}, {"n": "Quran for the Soul", "c": "أمريكا", "u": "https://islamicbulletin.site:8102/stream"}, {"n": "Radio Dawn 107.6", "c": "بريطانيا", "u": "https://radiodawn.radioca.st/stream"}, {"n": "Inspire FM", "c": "بريطانيا", "u": "https://listen-inspirefm.sharp-stream.com/inspirefm.mp3"}, {"n": "Radio Imaan", "c": "بريطانيا", "u": "https://streaming.radio.co/sdc1941ff2/low"}, {"n": "Taiyabah Masjid", "c": "بريطانيا", "u": "https://taiyabahmbolton.radioca.st/stream"}, {"n": "Radio Al Ansaar", "c": "جنوب أفريقيا", "u": "https://edge.iono.fm/xice/467_high.aac"}, {"n": "Salaam Media", "c": "جنوب أفريقيا", "u": "https://iceant.antfarm.co.za/Salaam"}, {"n": "Radio Islam Malawi", "c": "مالاوي", "u": "https://s5.radio.co/s7b138c0fa/listen"}, {"n": "إذاعة البيان", "c": "ساحل العاج", "u": "https://stream.zeno.fm/0t1c5kna90duv"}, {"n": "Pendimi", "c": "ألبانيا", "u": "https://www.rtvpendimi.com:8020/stream"}, {"n": "Turath Mazloum", "c": "أستراليا", "u": "https://stream.tafaseer.net/english.mp3"}, {"n": "دامو لوماجانج", "c": "إندونيسيا", "u": "https://stream.radiodakwahmustofa.com:8724/damu"}, {"n": "Mekke FM", "c": "تركيا", "u": "https://radyodinle.cansuyufm.com/17175/stream;"}, {"n": "İhya FM", "c": "تركيا", "u": "https://radyo.yayin.com.tr:2727/stream"}], "reciters": [], "more": [{"n": "الأربعون النووية", "c": "الكويت", "u": "https://serverkw.quran-uni.com:8302/;"}, {"n": "الأدب المفرد", "c": "الكويت", "u": "https://serverkw.quran-uni.com:8366/;"}, {"n": "المصحف المعلّم — المنشاوي", "c": "الكويت", "u": "https://serverkw.quran-uni.com:8242/;"}, {"n": "الرقية الشرعية", "c": "مصر", "u": "https://radio.xecod.com/station/roqya"}]};

  var audio = null;
  var current = null;   /* {n, c, u, el} */
  var bar = null;

  function el2(tag, cls, txt) {
    var d = document.createElement(tag);
    if (cls) d.className = cls;
    if (txt !== undefined) d.textContent = txt;
    return d;
  }
  function norm(s) {
    return String(s || '')
      .replace(/[\u064B-\u0652\u0670]/g, '')
      .replace(/[\u0622\u0623\u0625\u0627]/g, 'ا')
      .replace(/\u0649/g, 'ي').replace(/\u0629/g, 'ه')
      .toLowerCase();
  }

  var ICON_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5-11-6.5Z"/></svg>';
  var ICON_PAUSE = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="7" y="5" width="3.6" height="14" rx="1.2"/><rect x="13.4" y="5" width="3.6" height="14" rx="1.2"/></svg>';
  var ICON_STOP = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6.5" y="6.5" width="11" height="11" rx="2"/></svg>';
  var ICON_CLOSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  function ensureAudio() {
    if (audio) return audio;
    audio = document.createElement('audio');
    audio.id = 'radio-audio';
    audio.preload = 'none';
    audio.setAttribute('playsinline', '');
    audio.addEventListener('playing', function () {
      setState('playing');
      if ('mediaSession' in navigator && current) {
        try {
          navigator.mediaSession.metadata = new window.MediaMetadata({
            title: current.n,
            artist: 'مشكاة · راديو',
            album: current.c || 'بث مباشر'
          });
          navigator.mediaSession.playbackState = 'playing';
        } catch (e) {}
      }
    });
    audio.addEventListener('pause', function () { setState('paused'); });
    audio.addEventListener('waiting', function () { setState('loading'); });
    audio.addEventListener('error', function () { setState('error'); });
    document.body.appendChild(audio);
    return audio;
  }

  function stopOthers() {
    document.querySelectorAll('audio').forEach(function (a) {
      if (a !== audio && !a.paused) { try { a.pause(); } catch (e) {} }
    });
    var pb = document.getElementById('p-toggle');
    if (pb && pb.getAttribute('aria-label') === 'إيقاف') { try { pb.click(); } catch (e) {} }
  }

  function setState(state) {
    if (!bar) return;
    bar.classList.toggle('is-playing', state === 'playing');
    bar.classList.toggle('is-loading', state === 'loading');
    bar.classList.toggle('is-error', state === 'error');
    var btn = bar.querySelector('.rd-bar-btn');
    if (btn) btn.innerHTML = state === 'playing' ? ICON_PAUSE : ICON_PLAY;
    var st = bar.querySelector('.rd-bar-state');
    if (st) st.textContent = state === 'playing' ? 'شغّال' : (state === 'loading' ? 'بيحمّل' : (state === 'error' ? 'مش شغّال' : 'موقوف'));
    document.querySelectorAll('.rd-card').forEach(function (c) {
      c.classList.toggle('is-on', state === 'playing' && current && c.getAttribute('data-u') === current.u);
    });
  }

  function showBar(st) {
    if (!bar) {
      bar = el2('div', 'rd-bar');
      bar.id = 'radio-bar';
      var btn = el2('button', 'rd-bar-btn');
      btn.type = 'button';
      btn.setAttribute('aria-label', 'تشغيل / إيقاف');
      btn.innerHTML = ICON_PLAY;
      btn.addEventListener('click', toggle);
      var mid = el2('div', 'rd-bar-mid');
      var nm = el2('span', 'rd-bar-name');
      var stt = el2('span', 'rd-bar-state', 'موقوف');
      mid.append(nm, stt);
      var live = el2('span', 'rd-bar-live', 'بث مباشر');
      var close = el2('button', 'rd-bar-close');
      close.type = 'button';
      close.setAttribute('aria-label', 'إغلاق الراديو');
      close.innerHTML = ICON_CLOSE;
      close.addEventListener('click', closeRadio);
      bar.append(btn, mid, live, close);
      document.body.appendChild(bar);
    }
    bar.querySelector('.rd-bar-name').textContent = st.n + (st.c ? ' · ' + st.c : '');
    bar.hidden = false;
    document.body.classList.add('has-radio');
  }

  function toggle() {
    if (!audio || !current) return;
    if (audio.paused) { audio.play().catch(function () { setState('error'); }); setState('loading'); }
    else audio.pause();
  }

  function closeRadio() {
    if (audio) { try { audio.pause(); audio.removeAttribute('src'); audio.load(); } catch (e) {} }
    current = null;
    if (bar) bar.hidden = true;
    document.body.classList.remove('has-radio');
    document.querySelectorAll('.rd-card.is-on').forEach(function (c) { c.classList.remove('is-on'); });
    if ('mediaSession' in navigator) { try { navigator.mediaSession.playbackState = 'none'; } catch (e) {} }
  }

  function play(st, cardEl) {
    ensureAudio();
    if (current && current.u === st.u && audio && !audio.paused) { audio.pause(); return; }
    if (current && current.u === st.u && audio && audio.paused && audio.src) { toggle(); return; }
    current = { n: st.n, c: st.c, u: st.u, el: cardEl };
    stopOthers();
    audio.src = st.u;
    audio.load();
    setState('loading');
    showBar(st);
    audio.play().then(function () { setState('playing'); }).catch(function () { setState('error'); });
  }

  var RB = (function () {
    var m = {}, i = 0;
    [].concat(DATA.official || [], DATA.reciters || [], DATA.more || []).forEach(function (s) {
      i += 1;
      m[s.u] = 'assets/banners/radio/rd-' + (i < 10 ? '0' + i : i) + '.png';
    });
    return m;
  })();

  function card(st) {
    var b = el2('button', 'rd-card');
    b.type = 'button';
    b.setAttribute('data-u', st.u);
    var label = st.n + (st.c ? ' — ' + st.c : '');
    b.setAttribute('aria-label', label);
    b.title = label;
    var bg = RB[st.u];
    if (bg) b.style.backgroundImage = 'url("' + bg + '")';
    b.appendChild(el2('span', 'rd-card-name', st.n));
    b.addEventListener('click', function () { play(st, b); });
    return b;
  }

  function group(title, list, host) {
    if (!list || !list.length) return;
    var box = el2('section', 'rd-group');
    var h = el2('h2', 'rd-h', title);
    var n = el2('span', 'rd-count', String(list.length).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.charAt(+d); }));
    h.appendChild(n);
    box.appendChild(h);
    var g = el2('div', 'rd-grid');
    list.forEach(function (st) { g.appendChild(card(st)); });
    box.appendChild(g);
    host.appendChild(box);
  }

  function renderRadio() {
    document.title = 'راديو — مشكاة';
    var app = document.getElementById('app');
    var page = el2('div', 'page radio-page');
    var back = el2('a', 'back', '→ الرئيسية');
    back.href = '#/';
    page.appendChild(back);

    var head = el2('div', 'rd-head');
    head.appendChild(el2('h1', null, 'راديو'));
    var total = (DATA.official || []).length + (DATA.reciters || []).length + (DATA.more || []).length;
    head.appendChild(el2('p', 'sec-sub', 'إذاعات القرآن الكريم والبث الديني — ' + total + ' إذاعة'));
    page.appendChild(head);

    var search = el2('div', 'rd-search');
    var inp = el2('input', 'rd-input');
    inp.type = 'search';
    inp.placeholder = 'دوّر على إذاعة…';
    inp.setAttribute('aria-label', 'بحث في الإذاعات');
    search.appendChild(inp);
    page.appendChild(search);

    var host = el2('div', 'rd-groups');
    page.appendChild(host);

    var all = [].concat(DATA.official || [], DATA.reciters || [], DATA.more || []);
    function draw(q) {
      host.replaceChildren();
      var nq = norm(q);
      var f = function (arr) {
        if (!nq) return arr;
        return (arr || []).filter(function (s) { return norm(s.n).indexOf(nq) > -1 || norm(s.c).indexOf(nq) > -1; });
      };
      var o = f(DATA.official), r = f(DATA.reciters), m = f(DATA.more);
      group('إذاعات قرآنية من العالم', o, host);
      group('متون وبرامج دينية', m, host);
      if (!o.length && !r.length && !m.length) host.appendChild(el2('p', 'notice', 'مفيش إذاعة بالاسم ده. جرّب اسم تاني.'));
    }
    inp.addEventListener('input', function () { draw(inp.value); });
    draw('');

    if (current) showBar(current);
    app.replaceChildren(page);
    window.scrollTo({ top: 0 });
  }

  window.renderRadio = renderRadio;
})();
