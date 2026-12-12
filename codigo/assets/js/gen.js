/* Three small generative systems, one per line of practice.
   tangible — Friction: a brick dragged across a surface leaves a trail of wear.
   body     — Influence: bodies drift on their own until the cursor (an influencer) pulls them.
   systems  — Growth: a plant grows, decays and grows again from what is left. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var TERRA = '#cc4422', INK = 'rgba(17,17,17,', LIME = '#d4e035';
  function rnd(a, b) { return a + Math.random() * (b - a); }

  function setup(c) {
    var dpr = Math.min(devicePixelRatio || 1, 2), r = c.getBoundingClientRect();
    c.width = r.width * dpr; c.height = r.height * dpr;
    var x = c.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { x: x, w: r.width, h: r.height };
  }
  function pointer(c) {
    var p = { x: null, y: null };
    c.addEventListener('pointermove', function (e) { var r = c.getBoundingClientRect(); p.x = e.clientX - r.left; p.y = e.clientY - r.top; });
    c.addEventListener('pointerleave', function () { p.x = null; });
    return p;
  }

  var G = {
    tangible: function (c) {
      var s = setup(c), x = s.x, p = pointer(c), t = 0, bx = s.w * .2, by = s.h * .5, wear = [];
      var L = document.createElement('canvas'), dpr = Math.min(devicePixelRatio || 1, 2);
      L.width = s.w * dpr; L.height = s.h * dpr; var y = L.getContext('2d'); y.setTransform(dpr, 0, 0, dpr, 0, 0);
      y.fillStyle = '#f4f5f7'; y.fillRect(0, 0, s.w, s.h);
      return function () {
        t += .012;
        var tx = p.x != null ? p.x : s.w * (.5 + .38 * Math.sin(t * .9)), ty = p.y != null ? p.y : s.h * (.5 + .28 * Math.sin(t * 1.7));
        var vx = (tx - bx) * .06, vy = (ty - by) * .06; bx += vx; by += vy;
        var sp = Math.hypot(vx, vy), ang = Math.atan2(vy, vx) * .3;
        y.fillStyle = 'rgba(244,245,247,.012)'; y.fillRect(0, 0, s.w, s.h);
        for (var i = 0; i < 1 + sp * 2.5; i++) {
          y.fillStyle = Math.random() < .2 ? TERRA : INK + (.2 + Math.random() * .45) + ')';
          y.fillRect(bx + rnd(-15, 15), by + rnd(-6, 6), rnd(.5, 1.6), rnd(.5, 1.6));
        }
        if (sp > 2.2 && Math.random() < .25) wear.push({ x: bx, y: by, r: 0, a: 1 });
        x.drawImage(L, 0, 0, s.w, s.h);
        wear = wear.filter(function (w) { w.r += .6; w.a *= .96; x.strokeStyle = 'rgba(204,68,34,' + w.a * .5 + ')'; x.beginPath(); x.arc(w.x, w.y, w.r, 0, 7); x.stroke(); return w.a > .05; });
        x.save(); x.translate(bx, by); x.rotate(ang);
        x.fillStyle = TERRA; x.fillRect(-16, -7, 32, 14);
        x.fillStyle = '#f4f5f7'; x.fillRect(-9, -2, 3, 4); x.fillRect(-1, -2, 3, 4); x.fillRect(7, -2, 3, 4);
        x.restore();
      };
    },
    body: function (c) {
      var s = setup(c), x = s.x, p = pointer(c), t = 0, A = [];
      for (var i = 0; i < 42; i++) A.push({ x: rnd(0, s.w), y: rnd(0, s.h), a: rnd(0, 6.28), v: rnd(.4, 1) });
      return function () {
        t += .01;
        x.fillStyle = 'rgba(244,245,247,.18)'; x.fillRect(0, 0, s.w, s.h);
        var ix = p.x != null ? p.x : s.w * (.5 + .3 * Math.cos(t * .7)), iy = p.y != null ? p.y : s.h * (.5 + .3 * Math.sin(t * 1.1));
        var pull = p.x != null ? 1 : .35;
        A.forEach(function (b, k) {
          var da = Math.atan2(iy - b.y, ix - b.x) - b.a; da = Math.atan2(Math.sin(da), Math.cos(da));
          b.a += da * .04 * pull + rnd(-.25, .25) * (1 - pull * .6);
          b.x += Math.cos(b.a) * b.v * 1.4; b.y += Math.sin(b.a) * b.v * 1.4;
          if (b.x < 0) b.x += s.w; if (b.x > s.w) b.x -= s.w; if (b.y < 0) b.y += s.h; if (b.y > s.h) b.y -= s.h;
          var d = Math.hypot(ix - b.x, iy - b.y);
          x.fillStyle = d < 40 ? TERRA : INK + '.7)';
          x.beginPath(); x.arc(b.x, b.y, 1.6, 0, 7); x.fill();
        });
        x.strokeStyle = TERRA; x.lineWidth = 1; x.beginPath(); x.arc(ix, iy, 6 + Math.sin(t * 6) * 2, 0, 7); x.stroke();
        var face = 1 + Math.floor((Math.sin(t * .6) * .5 + .5) * 5.99);
        x.fillStyle = INK + '.5)'; x.font = '10px "Space Mono", monospace'; x.fillText('⚀⚁⚂⚃⚄⚅'[face - 1] + ' ' + face, 8, s.h - 8);
      };
    },
    systems: function (c) {
      var s = setup(c), x = s.x, p = pointer(c), B = [], age = 0;
      function seed() { B = [{ x: s.w / 2, y: s.h - 6, a: -Math.PI / 2, l: 0, d: 0, alive: true }]; age = 0; x.fillStyle = '#f4f5f7'; x.fillRect(0, 0, s.w, s.h); }
      seed();
      return function () {
        age++;
        var grown = 0;
        B.forEach(function (b) {
          if (!b.alive) return; grown++;
          var nx = b.x + Math.cos(b.a) * 1.8, ny = b.y + Math.sin(b.a) * 1.8;
          if (p.x != null) { var da = Math.atan2(p.y - b.y, p.x - b.x) - b.a; b.a += Math.atan2(Math.sin(da), Math.cos(da)) * .015; }
          b.a += rnd(-.06, .06);
          x.strokeStyle = INK + (.75 - b.d * .08) + ')'; x.lineWidth = Math.max(.4, 2 - b.d * .3);
          x.beginPath(); x.moveTo(b.x, b.y); x.lineTo(nx, ny); x.stroke();
          b.x = nx; b.y = ny; b.l++;
          if (b.l > rnd(18, 40) && b.d < 6 && B.length < 260) {
            b.alive = false;
            var k = Math.random() < .3 ? 3 : 2;
            for (var i = 0; i < k; i++) B.push({ x: b.x, y: b.y, a: b.a + rnd(-.7, .7), l: 0, d: b.d + 1, alive: true });
          }
          if (b.d >= 6 || b.x < 0 || b.x > s.w || b.y < 0) {
            b.alive = false; x.fillStyle = Math.random() < .5 ? TERRA : LIME;
            x.beginPath(); x.arc(b.x, b.y, rnd(1.5, 3.5), 0, 7); x.fill();
          }
        });
        if (grown === 0) { x.fillStyle = 'rgba(244,245,247,.06)'; x.fillRect(0, 0, s.w, s.h); if (age > 600) seed(); }
      };
    }
  };

  var runs = [];
  document.querySelectorAll('canvas.gen').forEach(function (c) {
    var k = c.getAttribute('data-gen'); if (!G[k]) return;
    var r = { c: c, f: G[k](c), vis: false }; runs.push(r);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { r.vis = e[0].isIntersecting; }).observe(c); else r.vis = true;
    for (var i = 0; i < 160; i++) r.f();
  });
  function loop() { runs.forEach(function (r) { if (r.vis) r.f(); }); if (!reduce) requestAnimationFrame(loop); }
  if (runs.length) loop();

  /* Generative stand-in for works without a photo: strata drawn from the work's seed. */
  window.STRATA = function (c, seed) {
    var dpr = Math.min(devicePixelRatio || 1, 2), w = c.clientWidth || 320, h = c.clientHeight || 220;
    c.width = w * dpr; c.height = h * dpr; var x = c.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0);
    var s = 2166136261; for (var i = 0; i < seed.length; i++) { s ^= seed.charCodeAt(i); s = Math.imul(s, 16777619) >>> 0; }
    function r() { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }
    for (var k0 = 0; k0 < 8; k0++) r();
    x.fillStyle = '#f4f5f7'; x.fillRect(0, 0, w, h);
    var n = 9 + Math.floor(r() * 14), f1 = .5 + r() * 3, f2 = 2 + r() * 9, amp = 4 + r() * 12, ph = r() * 6.28;
    var fault = r() < .6 ? w * (.2 + r() * .6) : -1, throwv = (r() - .5) * h * .25, tilt = (r() - .5) * .6;
    var hot = Math.floor(r() * n), dense = r() < .4;
    for (var j = 0; j < n; j++) {
      var y0 = h * (j + .5) / n, jit = r() * 2;
      x.strokeStyle = j === hot ? '#cc4422' : 'rgba(17,17,17,' + (.25 + r() * .5) + ')';
      x.lineWidth = j === hot ? 1.8 : (dense ? .6 : .9);
      x.beginPath();
      for (var k = 0; k <= w; k += 3) {
        var yy = y0 + (k - w / 2) * tilt + Math.sin(k / w * f1 * 6.28 + ph + j * .25) * amp + Math.sin(k / w * f2 * 6.28 + j * jit) * amp * .25;
        if (fault > 0 && k > fault) yy += throwv;
        if (k === 0 || (fault > 0 && Math.abs(k - fault) < 3)) x.moveTo(k, yy); else x.lineTo(k, yy);
      }
      x.stroke();
    }
  };
})();
