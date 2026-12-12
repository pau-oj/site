(function () {
  var root = document.documentElement, body = document.body;
  function lang() { return root.getAttribute('data-lang') === 'es' ? 'es' : 'en'; }
  var lb = document.getElementById('langbtn');
  if (lb) lb.addEventListener('click', function () {
    var n = lang() === 'es' ? 'en' : 'es'; root.setAttribute('data-lang', n); root.lang = n;
    try { localStorage.setItem('lang', n); } catch (e) {}
  });

  // cursor
  var cur = document.getElementById('cursor');
  if (cur && matchMedia('(pointer:fine)').matches) {
    addEventListener('pointermove', function (e) { cur.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)'; }, { passive: true });
    document.addEventListener('pointerover', function (e) { cur.classList.toggle('on', !!e.target.closest('a,button,canvas.gen,#net .node')); });
  } else if (cur) cur.remove();

  // readout: zone, altitude, friction
  var rz = document.getElementById('r-zone'), ra = document.getElementById('r-alt'), rf = document.getElementById('r-fric');
  var names = ['PÁRAMO', 'BOGOTÁ', 'MAGDALENA'];
  var secs = [].slice.call(document.querySelectorAll('[data-zone-at]'));
  function onScroll() {
    var max = document.documentElement.scrollHeight - innerHeight, p = max > 0 ? scrollY / max : 0;
    var z = parseFloat(body.getAttribute('data-zone')) || 0;
    if (body.classList.contains('home')) {
      z = 0; var mid = innerHeight * .55;
      secs.forEach(function (s) { if (s.getBoundingClientRect().top < mid) z = parseFloat(s.getAttribute('data-zone-at')); });
      if (window.FIELD) FIELD.setZone(z);
      body.classList.toggle('dark', z >= 1.7);
    }
    if (ra) ra.textContent = Math.round(3200 - p * 3100);
    if (rz) rz.textContent = names[Math.min(2, Math.round(z))];
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  (function tick() { if (rf && window.FIELD) rf.textContent = FIELD.friction().toFixed(2); setTimeout(tick, 120); })();

  // work pages: generative stand-in where there is no cover
  document.querySelectorAll('canvas.strata').forEach(function (c) { if (window.STRATA) STRATA(c, c.getAttribute('data-seed')); });

  // ── works page: facets ──
  var grid = document.getElementById('wk-grid');
  if (grid) {
    var cards = [].slice.call(grid.querySelectorAll('.wk')), sel = { line: [], mat: [], med: [], auth: [] }, q = document.getElementById('q');
    var params = new URLSearchParams(location.search);
    Object.keys(sel).forEach(function (g) { var v = params.get(g); if (v) sel[g] = v.split(','); });
    function sync() {
      document.querySelectorAll('.fg').forEach(function (fg) {
        var g = fg.getAttribute('data-g');
        fg.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', sel[g].indexOf(b.getAttribute('data-v')) > -1); b.setAttribute('aria-pressed', sel[g].indexOf(b.getAttribute('data-v')) > -1); });
      });
      var term = (q && q.value || '').trim().toLowerCase(), n = 0;
      cards.forEach(function (c) {
        var ok = Object.keys(sel).every(function (g) {
          if (!sel[g].length) return true;
          var have = ' ' + c.getAttribute('data-' + g) + ' ';
          return sel[g].some(function (v) { return have.indexOf(' ' + v + ' ') > -1; });
        }) && (!term || c.getAttribute('data-text').indexOf(term) > -1);
        c.hidden = !ok; if (ok) n++;
      });
      var k = 0; cards.forEach(function (c) { if (!c.hidden) { k++; c.setAttribute('data-k', ((k - 1) % 4) + 1); var nn = c.querySelector('.wk-n'); if (nn) nn.textContent = (k < 10 ? '0' : '') + k; } });
      document.getElementById('count').textContent = n;
      document.getElementById('empty').hidden = n > 0;
      var ps = new URLSearchParams(); Object.keys(sel).forEach(function (g) { if (sel[g].length) ps.set(g, sel[g].join(',')); });
      try { history.replaceState(null, '', location.pathname + (ps.toString() ? '?' + ps : '')); } catch (e) {}
    }
    document.querySelectorAll('.fg button').forEach(function (b) {
      b.addEventListener('click', function () {
        var g = b.closest('.fg').getAttribute('data-g'), v = b.getAttribute('data-v'), i = sel[g].indexOf(v);
        if (i > -1) sel[g].splice(i, 1); else sel[g].push(v); sync();
      });
    });
    if (q) { q.addEventListener('input', sync); q.placeholder = q.getAttribute('data-' + lang()); if (lb) lb.addEventListener('click', function () { q.placeholder = q.getAttribute('data-' + lang()); }); }
    document.getElementById('clear').addEventListener('click', function () { Object.keys(sel).forEach(function (g) { sel[g] = []; }); if (q) q.value = ''; sync(); });
    var det = document.querySelector('.fdet'); if (det) det.open = ['mat', 'med', 'auth'].some(function (g) { return sel[g].length; });
    sync();
  }

  // ── home: network of works ↔ matter (stable, zoomable) ──
  var svg = document.getElementById('net'), cd = document.getElementById('c-data');
  if (svg && cd) {
    var D = JSON.parse(cd.textContent), NS = 'http://www.w3.org/2000/svg';
    function U(u) { if (!u || location.protocol !== 'file:') return u; var q = u.split('?'); var p = q[0].replace(/^\//, ''); if (p === '' || p.slice(-1) === '/') p += 'index.html'; return p + (q[1] ? '?' + q[1] : ''); }
    var LC = { tangible: '#cc4422', body: '#111111', systems: '#5b7a00' }, FC = {};
    D.cats.forEach(function (c) { FC[c.id] = c.col; });
    var lines = D.lines.filter(Boolean), view = document.getElementById('net-view'), card = document.getElementById('net-card'), body_ = document.getElementById('cp-body'), reset = document.getElementById('net-reset');
    function L(o) { return o ? (lang() === 'es' ? (o.es || o.en) : o.en) : ''; }
    function wt(w) { return lang() === 'es' ? w.te : w.t; }
    function el(n, a, p) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
    var wrap = document.getElementById('net-wrap'), small = wrap.clientWidth < 700;
    var VW = small ? 520 : 1200, VH = small ? 820 : 720;
    svg.setAttribute('viewBox', '0 0 ' + VW + ' ' + VH); svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');

    // nodes + edges
    var N = [], E = [], by = {}, deg = {};
    D.works.forEach(function (w) { (w.m || []).forEach(function (m) { deg[m] = (deg[m] || 0) + 1; }); });
    D.works.forEach(function (w) { var n = { id: 'w:' + w.id, t: 'w', w: w, r: 6 + (w.m || []).length * 1.2 }; N.push(n); by[n.id] = n; });
    Object.keys(deg).forEach(function (m) { var n = { id: 'm:' + m, t: 'm', m: m, f: D.mats[m] ? D.mats[m].cat : 'found', r: 4 + deg[m] * 2.2 }; N.push(n); by[n.id] = n; });
    D.works.forEach(function (w) { (w.m || []).forEach(function (m) { E.push({ a: by['w:' + w.id], b: by['m:' + m] }); }); });
    N.forEach(function (n) { n.nb = {}; n.nb[n.id] = 1; });
    E.forEach(function (e) { e.a.nb[e.b.id] = 1; e.b.nb[e.a.id] = 1; });

    // anchors: families on an outer ellipse, lines on an inner triangle
    var cx = VW / 2, cy = VH / 2, FA = {}, LA = {};
    D.cats.forEach(function (c, i) { var a = -Math.PI / 2 + i / D.cats.length * Math.PI * 2; FA[c.id] = [cx + Math.cos(a) * VW * .36, cy + Math.sin(a) * VH * .36]; });
    lines.forEach(function (l, i) { var a = Math.PI / 6 + i / lines.length * Math.PI * 2; LA[l.id] = [cx + Math.cos(a) * VW * (small ? .16 : .2), cy + Math.sin(a) * VH * (small ? .16 : .2)]; });
    var seedR = 7; function rnd() { seedR = (seedR * 16807) % 2147483647; return seedR / 2147483647; }
    N.forEach(function (n) { var A = n.t === 'm' ? FA[n.f] : LA[n.w.l[0]]; n.x = A[0] + (rnd() - .5) * 60; n.y = A[1] + (rnd() - .5) * 60; n.vx = n.vy = 0; n.ph = rnd() * 6.28; });
    for (var it = 0; it < 700; it++) {
      var al = 1 - it / 700;
      for (var i = 0; i < N.length; i++) for (var j = i + 1; j < N.length; j++) {
        var A_ = N[i], B_ = N[j], dx = B_.x - A_.x, dy = B_.y - A_.y, d2 = dx * dx + dy * dy + 1, d = Math.sqrt(d2), f = 1800 / d2;
        A_.vx -= dx / d * f; A_.vy -= dy / d * f; B_.vx += dx / d * f; B_.vy += dy / d * f;
      }
      E.forEach(function (e) { var dx = e.b.x - e.a.x, dy = e.b.y - e.a.y, d = Math.sqrt(dx * dx + dy * dy) + .01, f = (d - (small ? 95 : 120)) * .03;
        e.a.vx += dx / d * f; e.a.vy += dy / d * f; e.b.vx -= dx / d * f; e.b.vy -= dy / d * f; });
      N.forEach(function (n) { var A = n.t === 'm' ? FA[n.f] : LA[n.w.l[0]], k = n.t === 'm' ? .035 : .012;
        n.vx += (A[0] - n.x) * k; n.vy += (A[1] - n.y) * k; n.vx *= .6; n.vy *= .6; n.x += n.vx * al; n.y += n.vy * al;
        n.x = Math.max(70, Math.min(VW - 150, n.x)); n.y = Math.max(40, Math.min(VH - 40, n.y)); });
    }
    // label-aware collision pass: no two labels/nodes overlap
    function lw(n) { var a = n.t === 'w' ? Math.max(n.w.t.length, (n.w.te || '').length) * 7.4 : Math.max((D.mats[n.m] || {}).en ? D.mats[n.m].en.length : 4, (D.mats[n.m] || {}).es ? D.mats[n.m].es.length : 4) * 6.4; return a; }
    N.forEach(function (n) { n.lw = lw(n); n.hh = Math.max(n.r, n.t === 'w' ? 11 : 8) + 3; });
    for (var it2 = 0; it2 < 400; it2++) {
      var moved = 0;
      for (var i2 = 0; i2 < N.length; i2++) for (var j2 = i2 + 1; j2 < N.length; j2++) {
        var a = N[i2], b = N[j2];
        var ax0 = a.x - a.r - 4, ax1 = a.x + a.r + 8 + a.lw, bx0 = b.x - b.r - 4, bx1 = b.x + b.r + 8 + b.lw;
        var ox = Math.min(ax1, bx1) - Math.max(ax0, bx0), oy = Math.min(a.y + a.hh, b.y + b.hh) - Math.max(a.y - a.hh, b.y - b.hh);
        if (ox > 0 && oy > 0) {
          moved++;
          if (oy < ox) { var d = (oy / 2 + .5) * (a.y < b.y ? -1 : 1); a.y += d; b.y -= d; }
          else { var d2 = (ox / 2 + .5) * (a.x < b.x ? -1 : 1); a.x += d2; b.x -= d2; }
        }
      }
      N.forEach(function (n) { n.x = Math.max(30 + n.r, Math.min(VW - n.lw - n.r - 14, n.x)); n.y = Math.max(30, Math.min(VH - 30, n.y)); });
      if (!moved) break;
    }

    // draw: family halos, edges, nodes
    var gH = el('g', { 'class': 'halos' }, view), gE = el('g', { 'class': 'edges' }, view), gN = el('g', { 'class': 'nodes' }, view);
    var fams = {};
    D.cats.forEach(function (c) {
      var ms = N.filter(function (n) { return n.t === 'm' && n.f === c.id; }); if (!ms.length) return;
      var mx = 0, my = 0; ms.forEach(function (n) { mx += n.x; my += n.y; }); mx /= ms.length; my /= ms.length;
      var rr = 40; ms.forEach(function (n) { rr = Math.max(rr, Math.hypot(n.x - mx, n.y - my) + 32); });
      var g = el('g', { 'class': 'fam', 'data-f': c.id }, gH);
      // pixel dither instead of a flat disc
      var defs = svg.querySelector('defs') || el('defs', {}, svg), pid = 'dz-' + c.id;
      if (!document.getElementById(pid)) { var pt = el('pattern', { id: pid, width: 6, height: 6, patternUnits: 'userSpaceOnUse' }, defs); el('rect', { x: 0, y: 0, width: 2, height: 2, fill: c.col }, pt); el('rect', { x: 3, y: 3, width: 1, height: 1, fill: c.col }, pt); }
      el('circle', { cx: mx, cy: my, r: rr, fill: 'url(#' + pid + ')', 'class': 'halo' }, g);
      var ang = Math.atan2(my - cy, mx - cx), lx = mx + Math.cos(ang) * (rr - 8), ly = my + Math.sin(ang) * (rr - 8) + (Math.sin(ang) < 0 ? -6 : 14);
      var anc = Math.cos(ang) > .3 ? 'start' : (Math.cos(ang) < -.3 ? 'end' : 'middle'), tw = Math.max(c.en.length, (c.es || '').length) * (small ? 7.5 : 9.6);
      var left = anc === 'start' ? lx : anc === 'end' ? lx - tw : lx - tw / 2;
      if (left < 8) lx += 8 - left; if (left + tw > VW - 8) lx -= left + tw - VW + 8;
      var t = el('text', { x: lx, y: ly, 'text-anchor': anc, fill: c.col, 'class': 'famlab' }, g);
      t.textContent = L(c).toUpperCase();
      fams[c.id] = { c: c, ms: ms, t: t };
    });
    E.forEach(function (e) { e.el = el('path', { 'class': 'edge', stroke: e.a.w ? LC[e.a.w.l[0]] : '#111' }, gE); });
    N.forEach(function (n) {
      var g = el('g', { 'class': 'node n' + n.t, 'data-id': n.id, tabindex: 0, role: 'button' }, gN); n.el = g;
      el('circle', { r: n.r + 12, 'class': 'hit' }, g);
      if (n.t === 'w') {
        // pixel crosshair: a square block with ticks, second line as an outlined square
        var s_ = Math.round(n.r), c0 = LC[n.w.l[0]];
        el('rect', { x: -s_, y: -s_, width: s_ * 2, height: s_ * 2, fill: c0, 'class': 'px' }, g);
        [[-s_ - 7, -1, 4, 2], [s_ + 3, -1, 4, 2], [-1, -s_ - 7, 2, 4], [-1, s_ + 3, 2, 4]].forEach(function (t) { el('rect', { x: t[0], y: t[1], width: t[2], height: t[3], fill: c0, 'class': 'px' }, g); });
        if (n.w.l[1]) el('rect', { x: -s_ - 4, y: -s_ - 4, width: s_ * 2 + 8, height: s_ * 2 + 8, fill: 'none', stroke: LC[n.w.l[1]], 'stroke-width': 1.5, 'stroke-dasharray': '2 2', 'class': 'px' }, g);
        n.lab = el('text', { x: n.r + 12, y: 5, 'class': 'wl' }, g);
      } else {
        var q_ = Math.round(n.r);
        el('rect', { x: -q_, y: -q_, width: q_ * 2, height: q_ * 2, fill: 'none', stroke: FC[n.f], 'stroke-width': 2, 'class': 'px' }, g);
        el('rect', { x: -q_ + 3, y: -q_ + 3, width: Math.max(1, q_ * 2 - 6), height: Math.max(1, q_ * 2 - 6), fill: FC[n.f], 'class': 'px' }, g);
        n.lab = el('text', { x: n.r + 6, y: 4, 'class': 'ml' }, g);
      }
      g.addEventListener('mouseenter', function () { hl(n); });
      g.addEventListener('mouseleave', function () { hl(selN); });
      g.addEventListener('click', function (e) { e.stopPropagation(); pickNode(n); });
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pickNode(n); } });
    });
    function labels() {
      N.forEach(function (n) { n.lab.textContent = n.t === 'w' ? wt(n.w) : L(D.mats[n.m]); });
      Object.keys(fams).forEach(function (k) { fams[k].t.textContent = L(fams[k].c).toUpperCase(); });
    }
    labels();

    // gentle breathing (never runs away)
    var t0 = performance.now();
    function pos() {
      var t = (performance.now() - t0) / 1000;
      N.forEach(function (n) { n.px = n.x + Math.sin(t * .5 + n.ph) * 2.5; n.py = n.y + Math.cos(t * .4 + n.ph) * 2.5; n.el.setAttribute('transform', 'translate(' + n.px.toFixed(1) + ',' + n.py.toFixed(1) + ')'); });
      E.forEach(function (e) { var mx = (e.a.px + e.b.px) / 2, my = (e.a.py + e.b.py) / 2 - 12; e.el.setAttribute('d', 'M' + e.a.px.toFixed(1) + ' ' + e.a.py.toFixed(1) + ' Q' + mx.toFixed(1) + ' ' + my.toFixed(1) + ' ' + e.b.px.toFixed(1) + ' ' + e.b.py.toFixed(1)); });
    }

    // highlight
    var selN = null, selSet = null;
    function hl(n, set) {
      var S = set || (n ? n.nb : selSet);
      svg.classList.toggle('focus', !!S);
      N.forEach(function (x) { x.el.classList.toggle('on', !!(S && S[x.id])); x.el.classList.toggle('cur', x === n || x === selN); });
      E.forEach(function (e) { e.el.classList.toggle('on', !!(S && S[e.a.id] && S[e.b.id] && (!n || e.a === n || e.b === n || set))); });
      Object.keys(fams).forEach(function (k) { fams[k].t.parentNode.classList.toggle('dim', !!S && !fams[k].ms.some(function (m) { return S[m.id]; })); });
    }

    // zoom (animated viewBox)
    var vb = [0, 0, VW, VH], anim = null;
    function zoomTo(nodes, focus) {
      var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      nodes.forEach(function (n) { x0 = Math.min(x0, n.x - n.r); y0 = Math.min(y0, n.y - n.r); x1 = Math.max(x1, n.x + n.r + 10 + n.lw); y1 = Math.max(y1, n.y + n.r); });
      var pad = 40, cw = x1 - x0 + pad * 2, chh = y1 - y0 + pad * 2, ar = VW / VH, w, h, tx, ty;
      if (!small) {
        // content goes in the left 62%, the card covers the rest
        w = Math.max(cw / .62, chh * ar, VW * .5); h = w / ar;
        tx = x0 - pad - (w * .62 - cw) / 2; ty = (y0 + y1) / 2 - h / 2;
      } else {
        // the bottom sheet covers ~62% of the screen: frame the content in the visible top part
        var r = svg.getBoundingClientRect(), fr = Math.max(.3, Math.min(1, (innerHeight * .38 - Math.max(0, r.top)) / r.height));
        h = Math.max(VH * .45, Math.min(chh / fr, VH * .75)); w = h * ar;
        var fx = focus ? focus.x + focus.lw / 2 : (x0 + x1) / 2, fy = focus ? focus.y : (y0 + y1) / 2;
        tx = fx - w / 2; ty = fy - h * fr / 2;
      }
      animate([tx, ty, w, h]);
    }
    function animate(to) {
      var from = vb.slice(), s0 = performance.now(), dur = 750;
      anim = function (now) { var k = Math.min(1, (now - s0) / dur); k = 1 - Math.pow(1 - k, 3); vb = from.map(function (v, i) { return v + (to[i] - v) * k; }); svg.setAttribute('viewBox', vb.join(' ')); if (k >= 1) anim = null; };
    }
    function zoomOut() { animate([0, 0, VW, VH]); }

    // card
    function chip(txt, attr, val, color, sq) { return '<button type="button" class="cp-chip" data-' + attr + '="' + val + '">' + (color ? '<i class="' + (sq ? 'sqr' : 'dot') + '" style="background:' + color + '"></i>' : '') + txt + '</button>'; }
    function showCard(html) { body_.innerHTML = html; card.hidden = false; reset.hidden = false; card.scrollTop = 0; wire(); }
    function wire() {
      body_.querySelectorAll('.cp-chip').forEach(function (b) {
        b.addEventListener('click', function () {
          var w = b.getAttribute('data-w'), m = b.getAttribute('data-m');
          if (w) pickNode(by['w:' + w]); else if (m) pickNode(by['m:' + m]);
        });
      });
    }
    function cardWork(w) {
      var shared = D.works.filter(function (x) { return x !== w && (x.m || []).some(function (k) { return (w.m || []).indexOf(k) > -1; }); });
      var ln = lines.filter(function (l) { return w.l.indexOf(l.id) > -1; }).map(function (l) { return '<span><i class="dot" style="background:' + LC[l.id] + '"></i>' + L(l) + '</span>'; }).join('');
      showCard('<div class="cp-media">' + (w.c ? '<img src="' + U(w.c) + '" alt="">' : '<canvas class="cp-strata"></canvas>') + '</div>' +
        '<p class="cp-lines">' + ln + '</p><h3 class="cp-title">' + wt(w) + '</h3><p class="cp-meta">' + w.y + ' · ' + L(w.solo ? D.T.solo : D.T.team) + '</p><p class="cp-sub">' + ((lang() === 'es' ? w.se : w.s) || '') + '</p>' +
        '<p class="cp-k">' + L(D.T.made) + '</p><div class="cp-chips">' + (w.m || []).map(function (k) { return chip(L(D.mats[k]), 'm', k, FC[D.mats[k].cat], 1); }).join('') + '</div>' +
        (shared.length ? '<p class="cp-k">' + L(D.T.shared) + '</p><div class="cp-chips">' + shared.map(function (x) { return chip(wt(x), 'w', x.id, LC[x.l[0]]); }).join('') + '</div>' : '') +
        '<a class="cp-go" href="' + U(w.u) + '">' + L(D.T.open) + '</a>');
      var cs = body_.querySelector('.cp-strata'); if (cs && window.STRATA) STRATA(cs, w.id);
    }
    function cardMat(m) {
      var c = D.cats.filter(function (x) { return x.id === D.mats[m].cat; })[0];
      var used = D.works.filter(function (x) { return (x.m || []).indexOf(m) > -1; });
      showCard('<p class="cp-k"><i class="sqr" style="background:' + c.col + '"></i>' + L(c) + '</p><h3 class="cp-title">' + L(D.mats[m]) + '</h3><p class="cp-meta">' + L(D.T.used) + ' ' + used.length + ' ' + L(D.T.n) + '</p>' +
        '<div class="cp-chips">' + used.map(function (x) { return chip(wt(x) + ' <small>' + x.y + '</small>', 'w', x.id, LC[x.l[0]]); }).join('') + '</div>' +
        '<a class="cp-go" href="' + U(D.works_url + '?mat=' + m) + '">' + L(D.T.inworks) + '</a>');
    }
    function pickNode(n) {
      if (!n) return; selN = n; selSet = n.nb; hl(n); toTop();
      zoomTo(Object.keys(n.nb).map(function (k) { return by[k]; }), n);
      if (n.t === 'w') cardWork(n.w); else cardMat(n.m);
    }
    function pickFam(id) {
      var f = fams[id]; if (!f) return; var S = {}, nodes = [];
      f.ms.forEach(function (m) { S[m.id] = 1; nodes.push(m); });
      selN = null; selSet = S; hl(null, S); toTop(); zoomTo(nodes);
      showCard('<p class="cp-k">' + L(D.T.fam) + '</p><h3 class="cp-title" style="color:' + f.c.col + '">' + L(f.c) + '</h3><div class="cp-chips">' + f.ms.map(function (m) { return chip(L(D.mats[m.m]) + ' <small>' + deg[m.m] + '</small>', 'm', m.m, f.c.col, 1); }).join('') + '</div>' +
        (function () { var ws = D.works.filter(function (w) { return (w.m || []).some(function (k) { return D.mats[k] && D.mats[k].cat === id; }); }); return ws.length ? '<p class="cp-k">' + L(D.T.used) + ' ' + ws.length + ' ' + L(D.T.n) + '</p><div class="cp-chips">' + ws.map(function (x) { return chip(wt(x) + ' <small>' + x.y + '</small>', 'w', x.id, LC[x.l[0]]); }).join('') + '</div>' : ''; })());
    }
    function pickLine(id) {
      var l = lines.filter(function (x) { return x.id === id; })[0], ws = N.filter(function (n) { return n.t === 'w' && n.w.l.indexOf(id) > -1; }), S = {};
      ws.forEach(function (n) { S[n.id] = 1; }); selN = null; selSet = S; hl(null, S); toTop(); zoomTo(ws);
      showCard('<p class="cp-k">' + L(D.T.line) + '</p><h3 class="cp-title" style="color:' + LC[id] + '">' + L(l) + '</h3><div class="cp-chips">' + ws.map(function (n) { return chip(wt(n.w) + ' <small>' + n.w.y + '</small>', 'w', n.w.id, LC[id]); }).join('') + '</div>' +
        '<a class="cp-go" href="' + U(D.works_url + '?line=' + id) + '">' + L(D.T.inworks) + '</a>');
    }
    function toTop() { if (!small) return; var r = wrap.getBoundingClientRect(); if (Math.abs(r.top - 56) > 30) scrollTo({ top: scrollY + r.top - 56, behavior: 'instant' }); }
    function clearAll() { selN = null; selSet = null; hl(null); card.hidden = true; reset.hidden = true; zoomOut(); }
    svg.addEventListener('click', clearAll);
    reset.addEventListener('click', clearAll);
    document.getElementById('cp-close').addEventListener('click', clearAll);
    document.querySelectorAll('#net-legend [data-zc]').forEach(function (b) { b.addEventListener('click', function () { pickFam(b.getAttribute('data-zc')); }); });
    document.querySelectorAll('#net-legend [data-zl]').forEach(function (b) { b.addEventListener('click', function () { pickLine(b.getAttribute('data-zl')); }); });
    if (lb) lb.addEventListener('click', function () { labels(); if (selN) pickNode(selN); else if (!card.hidden) clearAll(); });

    var vis = true; if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { vis = e[0].isIntersecting; }).observe(svg);
    pos();
    (function loop(now) { if (vis) { pos(); if (anim) anim(now || performance.now()); } requestAnimationFrame(loop); })();
  }

  document.querySelectorAll('.print-btn').forEach(function (b) { b.addEventListener('click', function () { print(); }); });
})();
