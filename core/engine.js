/* ==========================================================================
   مختبر الدرونز — المحرك الأساسي
   Drone Lab — core engine
   كل رقم على الشاشة يُحسب من دالة calc الخاصة بالمحطة عند العرض.
   ========================================================================== */
(function () {
  'use strict';
  var L = (window.LAB = window.LAB || {});
  L.stations = L.stations || [];
  L.errors = [];
  window.S = function (o) { L.stations.push(o); };

  window.addEventListener('error', function (e) { L.errors.push(String(e.message || e)); });
  var _ce = console.error.bind(console);
  console.error = function () { L.errors.push(Array.prototype.join.call(arguments, ' ')); _ce.apply(null, arguments); };

  /* ---- اللغة ---- */
  var qs = new URLSearchParams(location.search);
  var stored = null;
  try { stored = localStorage.getItem('dronelab.lang'); } catch (e) {}
  var lang = qs.get('lang') || stored || 'ar';
  if (lang !== 'ar' && lang !== 'en') lang = 'ar';
  L.lang = function () { return lang; };

  /* ---- تصنيفات ---- */
  var CATS = [
    { k: 'flight',  ar: 'أساسيات الطيران', en: 'Flight foundations' },
    { k: 'thrust',  ar: 'الدفع والمراوح',  en: 'Thrust and propellers' },
    { k: 'energy',  ar: 'الطاقة والبطاريات', en: 'Energy and batteries' },
    { k: 'range',   ar: 'المدى والرياح',   en: 'Range and wind' },
    { k: 'payload', ar: 'الحمولة والأداء',  en: 'Payload and performance' },
    { k: 'control', ar: 'الاستقرار والتحكم', en: 'Stability and control' },
    { k: 'nav',     ar: 'الملاحة وGPS',    en: 'Navigation and GPS' },
    { k: 'link',    ar: 'الاتصال والفيديو', en: 'Link and video' },
    { k: 'sense',   ar: 'الحساسات والتصوير', en: 'Sensors and imaging' },
    { k: 'rules',   ar: 'اللوائح والسلامة', en: 'Regulations and safety' },
    { k: 'ops',     ar: 'التشغيل والصيانة', en: 'Operations and maintenance' }
  ];
  L.CATS = CATS;
  function catOf(k) { for (var i = 0; i < CATS.length; i++) if (CATS[i].k === k) return CATS[i]; return CATS[0]; }

  /* ---- أدوات نص ---- */
  function t(v) {
    if (v == null) return '';
    if (Array.isArray(v)) return lang === 'ar' ? v[0] : v[1];
    return v;
  }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  /* {expr} => عزل ثنائي الاتجاه للنص اللاتيني داخل جملة عربية */
  function rich(v) {
    var s = esc(t(v));
    return s.replace(/\{([^{}]+)\}/g, function (_, x) { return '<bdi class="bdi">' + x + '</bdi>'; });
  }
  function fmtNum(v, d) {
    if (v == null || !isFinite(v)) return '—';
    if (d === undefined) d = Math.abs(v) >= 100 ? 0 : Math.abs(v) >= 10 ? 1 : 2;
    var s = Number(v).toFixed(d);
    var parts = s.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }
  function fmtTime(sec) {
    if (!isFinite(sec) || sec < 0) return '—';
    var m = Math.floor(sec / 60), s = Math.round(sec - m * 60);
    if (s === 60) { m++; s = 0; }
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }
  function fmtTile(tile, v) {
    if (tile.fmt === 'time') return fmtTime(v);
    if (tile.fmt === 'text') return String(v);
    return fmtNum(v, tile.d);
  }
  L.fmtNum = fmtNum; L.fmtTime = fmtTime;

  /* ---- DOM ---- */
  function $(s, r) { return (r || document).querySelector(s); }
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  /* ---- الترويسة ---- */
  function paintChrome() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    $('#brand .bt').textContent = lang === 'ar' ? 'مختبر الدرونز' : 'Drone Lab';
    $('#langbtn').textContent = lang === 'ar' ? 'English' : 'العربية';
    document.title = lang === 'ar' ? 'مختبر الدرونز — 100 محطة تفاعلية' : 'Drone Lab — 100 interactive stations';
  }
  function setLang(l) {
    if (l !== 'ar' && l !== 'en') return;
    lang = l;
    try { localStorage.setItem('dronelab.lang', l); } catch (e) {}
    paintChrome();
    route();
  }
  L.setLang = setLang;

  /* ---- بطاقة المؤشر: التسمية والقيمة من نفس الحقل، فلا يمكن أن تختلفا ---- */
  function metricOf(st) {
    var r = {};
    try { r = st.calc(defaults(st)) || {}; } catch (e) { return null; }
    var tile = (st.tiles || [])[0];
    if (!tile) return null;
    return { label: t(tile.l), value: fmtTile(tile, r[tile.k]) + (tile.u ? ' ' + tile.u : '') };
  }
  function defaults(st) {
    var p = {};
    (st.params || []).forEach(function (q) { p[q.k] = q.def; });
    return p;
  }

  /* ---- الفهرس ---- */
  var filter = 'all', search = '';

  function renderIndex() {
    var v = $('#view');
    v.innerHTML = '';
    var hero = el('section', 'hero');
    hero.appendChild(el('h1', null, lang === 'ar'
      ? 'مختبر الدرونز: مئة محطة تفاعلية'
      : 'Drone Lab: one hundred interactive stations'));
    hero.appendChild(el('p', 'lede', lang === 'ar'
      ? 'كل محطة تجربة صغيرة تعمل بلا إنترنت: تحرّك المتغيّرات، فيُعاد حساب كل رقم على الشاشة من المعادلة نفسها، ويُرسم الشكل من تلك الأرقام. لا شيء محفوظ مسبقًا ولا صورة جاهزة.'
      : 'Each station is a small experiment that runs offline: move the variables and every number on screen is recomputed from the equation itself, and the drawing is made from those numbers. Nothing is pre-drawn or stored.'));
    var stats = el('div', 'stats');
    [lang === 'ar' ? '100 محطة' : '100 stations',
     lang === 'ar' ? '11 تصنيفًا' : '11 groups',
     lang === 'ar' ? 'ملف واحد أوفلاين' : 'one offline file',
     lang === 'ar' ? 'عربي / English' : 'Arabic / English'].forEach(function (s) { stats.appendChild(el('span', 'chip', s)); });
    hero.appendChild(stats);

    var row = el('div', 'searchrow');
    var inp = el('input'); inp.id = 'q'; inp.type = 'search';
    inp.placeholder = lang === 'ar' ? 'ابحث في العناوين والمحتوى…' : 'Search titles and content…';
    inp.value = search;
    inp.addEventListener('input', function () { search = inp.value.trim().toLowerCase(); paintGrid(); });
    row.appendChild(inp);
    hero.appendChild(row);

    var fl = el('div', 'filters'); fl.id = 'filters';
    hero.appendChild(fl);
    v.appendChild(hero);

    var grid = el('div', 'grid'); grid.id = 'grid';
    v.appendChild(grid);
    paintFilters();
    paintGrid();
  }

  function paintFilters() {
    var fl = $('#filters'); if (!fl) return;
    fl.innerHTML = '';
    var all = el('button', 'fbtn' + (filter === 'all' ? ' on' : ''), lang === 'ar' ? 'الكل' : 'All');
    all.addEventListener('click', function () { filter = 'all'; paintFilters(); paintGrid(); });
    fl.appendChild(all);
    CATS.forEach(function (c) {
      var b = el('button', 'fbtn' + (filter === c.k ? ' on' : ''), t([c.ar, c.en]));
      b.addEventListener('click', function () { filter = c.k; paintFilters(); paintGrid(); });
      fl.appendChild(b);
    });
  }

  function paintGrid() {
    var g = $('#grid'); if (!g) return;
    g.innerHTML = '';
    var shown = 0;
    L.stations.slice().sort(function (a, b) { return a.id - b.id; }).forEach(function (st) {
      if (filter !== 'all' && st.cat !== filter) return;
      if (search) {
        var hay = (t(st.t) + ' ' + t(st.idea) + ' ' + t(st.take) + ' ' + st.id).toLowerCase();
        if (hay.indexOf(search) < 0) return;
      }
      shown++;
      var a = el('a', 'card'); a.href = '#s' + st.id;
      a.appendChild(el('div', 'cnum', String(st.id)));
      a.appendChild(el('span', 'pill', t([catOf(st.cat).ar, catOf(st.cat).en])));
      a.appendChild(el('div', 'ctitle', rich(st.t)));
      var m = metricOf(st);
      if (m) {
        var cm = el('div', 'cmetric');
        cm.appendChild(el('span', 'clab', esc(m.label)));
        cm.appendChild(el('span', 'cval', esc(m.value)));
        a.appendChild(cm);
      }
      g.appendChild(a);
    });
    if (!shown) g.appendChild(el('p', 'lede', lang === 'ar' ? 'لا نتائج.' : 'No matches.'));
  }

  /* ---- المحطة ---- */
  var current = null;

  function renderStation(st) {
    current = st;
    var v = $('#view'); v.innerHTML = '';
    var wrap = el('section', 'st');

    var bar = el('div', 'stbar');
    var back = el('a', null, lang === 'ar' ? '→ الفهرس' : '← Index'); back.href = '#';
    bar.appendChild(back);
    bar.appendChild(el('div', 'stid', (lang === 'ar' ? 'محطة ' : 'Station ') + st.id + ' / ' + L.stations.length));
    var nav = el('div', 'stnav');
    if (st.id > 1) { var pv = el('a', null, '‹'); pv.href = '#s' + (st.id - 1); pv.title = lang === 'ar' ? 'السابقة' : 'Previous'; nav.appendChild(pv); }
    if (st.id < L.stations.length) { var nx = el('a', null, '›'); nx.href = '#s' + (st.id + 1); nx.title = lang === 'ar' ? 'التالية' : 'Next'; nav.appendChild(nx); }
    bar.appendChild(nav);
    wrap.appendChild(bar);

    var head = el('div', 'sthead');
    head.appendChild(el('span', 'pill', t([catOf(st.cat).ar, catOf(st.cat).en])));
    head.appendChild(el('h2', null, rich(st.t)));
    wrap.appendChild(head);

    var layout = el('div', 'layout');
    var left = el('div');
    var cw = el('div', 'canvaswrap');
    var cv = el('canvas'); cv.id = 'cv';
    cw.appendChild(cv);
    var cap = el('div', 'cap', rich(st.cap || ['', '']));
    cw.appendChild(cap);
    left.appendChild(cw);

    /* المتحكمات */
    var p = defaults(st);
    var controls = el('div', 'controls');
    (st.params || []).forEach(function (q) {
      var c = el('div', 'ctl');
      c.appendChild(el('label', null, rich(q.l)));
      var vv = el('div', 'v'); vv.dir='ltr'; vv.textContent = fmtNum(p[q.k], q.d === undefined ? (q.step < 0.1 ? 2 : q.step < 1 ? 1 : 0) : q.d) + (q.u ? ' ' + q.u : '');
      c.appendChild(vv);
      var inp = el('input'); inp.type = 'range';
      inp.min = q.min; inp.max = q.max; inp.step = q.step; inp.value = p[q.k];
      inp.setAttribute('aria-label', t(q.l));
      inp.addEventListener('input', function () {
        p[q.k] = parseFloat(inp.value);
        vv.textContent = fmtNum(p[q.k], q.d === undefined ? (q.step < 0.1 ? 2 : q.step < 1 ? 1 : 0) : q.d) + (q.u ? ' ' + q.u : '');
        refresh();
      });
      c.appendChild(inp);
      controls.appendChild(c);
    });
    if ((st.params || []).length) left.appendChild(controls);
    layout.appendChild(left);

    var right = el('div');
    var tiles = el('div', 'tiles'); tiles.id = 'tiles';
    (st.tiles || []).forEach(function (tl) {
      var d = el('div', 'tile');
      d.appendChild(el('div', 'tl', rich(tl.l)));
      var tv = el('span', 'tv'); tv.dir = 'ltr';
      var b = el('b', null, '—'); b.dataset.k = tl.k;
      tv.appendChild(b);
      if (tl.u) tv.appendChild(el('span', 'u', tl.u));
      d.appendChild(tv);
      tiles.appendChild(d);
    });
    right.appendChild(tiles);

    right.appendChild(block('idea', lang === 'ar' ? 'الفكرة' : 'The idea', rich(st.idea)));
    if (st.plain) right.appendChild(plainBlock(st.plain));
    var eqb = el('div', 'block eq');
    eqb.appendChild(el('h3', null, lang === 'ar' ? 'المعادلة' : 'The equation'));
    var f = el('div', 'formula'); f.dir = 'ltr'; f.textContent = st.eq || '';
    eqb.appendChild(f);
    if (st.legend) eqb.appendChild(el('div', 'legend', esc(st.legend)));
    right.appendChild(eqb);
    right.appendChild(block('take', lang === 'ar' ? 'الخلاصة' : 'Takeaway', rich(st.take)));
    right.appendChild(block('simp', lang === 'ar' ? 'ما تم تبسيطه هنا' : 'What is simplified here', rich(st.simp)));
    var srcb = el('div', 'block src');
    srcb.appendChild(el('h3', null, lang === 'ar' ? 'المصدر' : 'Source'));
    srcb.appendChild(el('p', null, st.src));
    right.appendChild(srcb);
    layout.appendChild(right);
    wrap.appendChild(layout);

    var bot = el('div', 'stbar');
    var back2 = el('a', null, lang === 'ar' ? '→ الفهرس' : '← Index'); back2.href = '#';
    bot.appendChild(back2);
    var nav2 = el('div', 'stnav');
    if (st.id > 1) { var pv2 = el('a', null, '‹ ' + (lang === 'ar' ? 'السابقة' : 'Previous')); pv2.href = '#s' + (st.id - 1); nav2.appendChild(pv2); }
    if (st.id < L.stations.length) { var nx2 = el('a', null, (lang === 'ar' ? 'التالية' : 'Next') + ' ›'); nx2.href = '#s' + (st.id + 1); nav2.appendChild(nx2); }
    bot.appendChild(nav2);
    wrap.appendChild(bot);

    v.appendChild(wrap);

    var G = null;
    function sizeCanvas() {
      var host = cv.parentElement;
      var w = Math.max(300, Math.floor(host.clientWidth - 20));
      var h = st.h || 400;
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.floor(w * dpr); cv.height = Math.floor(h * dpr);
      cv.style.height = h + 'px';
      var ctx = cv.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { ctx: ctx, W: w, H: h };
    }
    var lastR = {};
    function refresh() {
      var r = {};
      try { r = st.calc(p) || {}; } catch (e) { L.errors.push('calc ' + st.id + ': ' + e.message); }
      lastR = r;
      Array.prototype.forEach.call(tiles.querySelectorAll('b'), function (b) {
        var k = b.dataset.k;
        var tile = (st.tiles || []).filter(function (x) { return x.k === k; })[0];
        b.textContent = fmtTile(tile, r[k]);
      });
      var s = sizeCanvas();
      var g = new window.Gfx(s.ctx, s.W, s.H, lang);
      try { st.draw(g, p, r); } catch (e) { L.errors.push('draw ' + st.id + ': ' + e.message); }
      return r;
    }
    window.addEventListener('resize', function () { if (current === st) refresh(); });
    refresh();
    st.__refresh = refresh;
    st.__lastR = lastR;
  }

  /* ---- شرح مبسط: قسم مطوي افتراضيًا، بعد سطر الفكرة ---- */
  function plainBlock(v) {
    var d = el('details', 'block plain');
    d.appendChild(el('summary', null, lang === 'ar' ? 'شرح مبسط' : 'Plain explanation'));
    var body = el('div', 'plainbody');
    String(t(v)).split(/\n{2,}/).forEach(function (par) {
      par = par.trim();
      if (par) body.appendChild(el('p', null, rich(par)));
    });
    d.appendChild(body);
    return d;
  }

  function block(cls, title, html) {
    var b = el('div', 'block ' + cls);
    b.appendChild(el('h3', null, title));
    b.appendChild(el('p', null, html));
    return b;
  }

  /* ---- التوجيه ---- */
  function route() {
    var h = location.hash.replace('#', '');
    var m = /^s(\d+)$/.exec(h);
    if (m) {
      var id = parseInt(m[1], 10);
      var st = L.stations.filter(function (x) { return x.id === id; })[0];
      if (st) { renderStation(st); window.scrollTo(0, 0); return; }
    }
    renderIndex();
    window.scrollTo(0, 0);
  }
  L.route = route;

  /* ---- التمهيد ---- */
  function boot() {
    paintChrome();
    L.stations.sort(function (a, b) { return a.id - b.id; });
    $('#langbtn').addEventListener('click', function () { setLang(lang === 'ar' ? 'en' : 'ar'); });
    $('#brand').addEventListener('click', function (e) { e.preventDefault(); location.hash = ''; route(); });
    window.addEventListener('hashchange', route);
    $('#foot').innerHTML = lang === 'ar'
      ? 'مختبر الدرونز — 100 محطة، ملف HTML واحد يعمل بلا إنترنت. الأرقام كلها محسوبة عند العرض، والمصادر مذكورة داخل كل محطة.'
      : 'Drone Lab — 100 stations in one offline HTML file. Every number is computed at render time, and each station names its source.';
    route();
    L.ready = true;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

  /* ---- واجهة الاختبار الذاتي ---- */
  L.api = {
    stations: L.stations,
    show: function (id) {
      var st = L.stations.filter(function (x) { return x.id === id; })[0];
      if (!st) return false;
      renderStation(st); return true;
    },
    refreshCurrent: function () { if (current && current.__refresh) current.__refresh(); },
    setLang: setLang, lang: function () { return lang; },
    route: route
  };
  L.selfcheck = function () {
    var out = [];
    L.stations.forEach(function (st) {
      var ok = L.api.show(st.id);
      var cv = document.getElementById('cv');
      var res = { id: st.id, ok: !!ok, tiles: {}, blank: null, var: 0 };
      if (cv && cv.width > 0) {
        var ctx = cv.getContext('2d');
        var d = ctx.getImageData(0, 0, cv.width, cv.height).data;
        var bg = [d[0], d[1], d[2]];
        var diff = 0, n = 0, sum = 0, sum2 = 0;
        for (var i = 0; i < d.length; i += 4 * 13) {
          var l = d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11;
          sum += l; sum2 += l * l; n++;
          if (Math.abs(d[i] - bg[0]) + Math.abs(d[i + 1] - bg[1]) + Math.abs(d[i + 2] - bg[2]) > 24) diff++;
        }
        var mean = sum / n;
        res.var = Math.round(Math.sqrt(sum2 / n - mean * mean) * 10) / 10;
        res.blank = diff < 400;
        res.diff = diff;
      } else { res.blank = true; }
      Array.prototype.forEach.call(document.querySelectorAll('#tiles b'), function (b) {
        res.tiles[b.dataset.k] = b.textContent;
      });
      out.push(res);
    });
    return out;
  };
})();
