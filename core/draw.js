/* ==========================================================================
   مكتبة الرسم — كل شكل يُبنى من أرقام المحطة، بلا صور محفوظة.
   Drawing library: every shape is built from the station's own numbers.
   ========================================================================== */
(function () {
  'use strict';
  var C = {
    bg: '#0d1522', grid: '#1b2739', axis: '#33445c', txt: '#dbe6f5', dim: '#8fa3bd',
    acc: '#3fd0c4', warm: '#f6ad55', red: '#f56565', ok: '#68d391', blue: '#63b3ed',
    purple: '#b794f4', pink: '#f687b3', white: '#ffffff'
  };

  function Gfx(ctx, W, H, lang) {
    this.ctx = ctx; this.W = W; this.H = H; this.lang = lang || 'ar'; this.c = C;
  }
  Gfx.prototype.t = function (v) {
    if (v == null) return '';
    if (Array.isArray(v)) return this.lang === 'ar' ? v[0] : v[1];
    return v;
  };
  Gfx.prototype.font = function (size, mono, weight) {
    return (weight || 600) + ' ' + size + 'px ' + (mono ? 'ui-monospace,SFMono-Regular,Menlo,monospace'
      : '"Segoe UI",system-ui,"Noto Kufi Arabic",Tahoma,sans-serif');
  };
  Gfx.prototype.clear = function (grid) {
    var x = this.ctx;
    x.save();
    x.fillStyle = C.bg; x.fillRect(0, 0, this.W, this.H);
    if (grid !== false) {
      x.strokeStyle = '#141e2e'; x.lineWidth = 1;
      for (var gx = 0; gx < this.W; gx += 32) { x.beginPath(); x.moveTo(gx + .5, 0); x.lineTo(gx + .5, this.H); x.stroke(); }
      for (var gy = 0; gy < this.H; gy += 32) { x.beginPath(); x.moveTo(0, gy + .5); x.lineTo(this.W, gy + .5); x.stroke(); }
    }
    x.restore();
  };
  Gfx.prototype.map = function (v, a, b, c, d) { return c + (v - a) / (b - a) * (d - c); };
  Gfx.prototype.text = function (x, y, s, o) {
    o = o || {};
    var ctx = this.ctx; ctx.save();
    ctx.fillStyle = o.color || C.txt;
    ctx.font = this.font(o.size || 13, o.mono, o.weight);
    ctx.textAlign = o.align || 'center';
    ctx.textBaseline = o.base || 'middle';
    if (o.alpha != null) ctx.globalAlpha = o.alpha;
    ctx.fillText(s, x, y);
    ctx.restore();
  };
  /* رقم لاتيني معزول، وحدة أصغر بجانبه */
  Gfx.prototype.num = function (x, y, v, unit, o) {
    o = o || {};
    var dd = (o.d === undefined) ? (Math.abs(v) >= 100 ? 0 : Math.abs(v) >= 10 ? 1 : 2) : o.d;
    var s = (typeof v === 'number') ? Number(v).toFixed(dd) : String(v);
    var ctx = this.ctx; ctx.save();
    ctx.fillStyle = o.color || C.txt;
    ctx.font = this.font(o.size || 13, true, 700);
    ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle';
    var w = ctx.measureText(s).width;
    var ux = x;
    if ((o.align || 'center') === 'center') { ctx.fillText(s, x - (unit ? 0 : 0), y); }
    else ctx.fillText(s, x, y);
    if (unit) {
      ctx.font = this.font((o.size || 13) - 2, false, 500);
      ctx.fillStyle = o.unitColor || C.dim;
      var uAlign = o.align || 'center';
      if (uAlign === 'center') ctx.fillText(unit, x + w / 2 + 4, y + 1);
      else if (uAlign === 'right') ctx.fillText(unit, x - w - 4, y + 1);
      else ctx.fillText(unit, x + w + 4, y + 1);
    }
    ctx.restore();
  };
  Gfx.prototype.line = function (pts, color, w, dash) {
    if (!pts || pts.length < 2) return;
    var x = this.ctx; x.save();
    x.strokeStyle = color || C.acc; x.lineWidth = w || 2;
    x.lineJoin = 'round'; x.lineCap = 'round';
    if (dash) x.setLineDash(dash);
    x.beginPath(); x.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) x.lineTo(pts[i][0], pts[i][1]);
    x.stroke(); x.restore();
  };
  Gfx.prototype.area = function (pts, base, color) {
    if (!pts || pts.length < 2) return;
    var x = this.ctx; x.save();
    x.beginPath(); x.moveTo(pts[0][0], base);
    for (var i = 0; i < pts.length; i++) x.lineTo(pts[i][0], pts[i][1]);
    x.lineTo(pts[pts.length - 1][0], base); x.closePath();
    x.fillStyle = color || 'rgba(63,208,196,.16)'; x.fill(); x.restore();
  };
  Gfx.prototype.dot = function (x, y, r, color) {
    var c = this.ctx; c.save(); c.beginPath(); c.arc(x, y, r || 3.5, 0, 7);
    c.fillStyle = color || C.warm; c.fill(); c.restore();
  };
  Gfx.prototype.hline = function (x0, x1, y, color, dash) {
    this.line([[x0, y], [x1, y]], color, 1, dash || [4, 4]);
  };
  Gfx.prototype.vline = function (x, y0, y1, color, dash) {
    this.line([[x, y0], [x, y1]], color, 1, dash || [4, 4]);
  };
  Gfx.prototype.arrow = function (x1, y1, x2, y2, o) {
    o = o || {};
    var c = this.ctx, ang = Math.atan2(y2 - y1, x2 - x1), h = o.head || 8;
    c.save();
    c.strokeStyle = o.color || C.acc; c.fillStyle = o.color || C.acc;
    c.lineWidth = o.w || 2.2; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2 - Math.cos(ang) * h * .7, y2 - Math.sin(ang) * h * .7); c.stroke();
    c.beginPath(); c.moveTo(x2, y2);
    c.lineTo(x2 - h * Math.cos(ang - .38), y2 - h * Math.sin(ang - .38));
    c.lineTo(x2 - h * Math.cos(ang + .38), y2 - h * Math.sin(ang + .38));
    c.closePath(); c.fill(); c.restore();
    if (o.label) {
      var lx = (x1 + x2) / 2 + (o.lx || 0), ly = (y1 + y2) / 2 + (o.ly || -10);
      this.text(lx, ly, o.label, { size: o.lsize || 12, color: o.color || C.acc, align: o.lalign || 'center' });
    }
  };
  Gfx.prototype.roundRect = function (x, y, w, h, r) {
    var c = this.ctx; r = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    c.lineTo(x + r, y + h); c.quadraticCurveTo(x, y + h, x, y + h - r);
    c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); c.closePath();
  };
  Gfx.prototype.box = function (x, y, w, h, o) {
    o = o || {};
    var c = this.ctx; c.save();
    this.roundRect(x, y, w, h, o.r == null ? 8 : o.r);
    if (o.fill) { c.fillStyle = o.fill; c.fill(); }
    if (o.stroke !== false) { c.strokeStyle = o.stroke || '#2b3c55'; c.lineWidth = o.w || 1.2; c.stroke(); }
    c.restore();
  };
  Gfx.prototype.tag = function (x, y, label, o) {
    o = o || {};
    var c = this.ctx; c.save();
    c.font = this.font(o.size || 11.5, o.mono, 700);
    var w = c.measureText(label).width + 14, h = (o.size || 11.5) + 10;
    var bx = (o.align === 'left') ? x : (o.align === 'right' ? x - w : x - w / 2);
    this.roundRect(bx, y - h / 2, w, h, h / 2);
    c.fillStyle = o.fill || 'rgba(63,208,196,.14)'; c.fill();
    c.strokeStyle = o.stroke || 'rgba(63,208,196,.45)'; c.lineWidth = 1; c.stroke();
    c.fillStyle = o.color || C.acc; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(label, bx + w / 2, y + .5);
    c.restore();
  };
  /* منحنى دالة: fn(x)->y */
  Gfx.prototype.curve = function (fn, x0, x1, n, color, w, dash) {
    var pts = [], i, x, y;
    for (i = 0; i <= n; i++) { x = x0 + (x1 - x0) * i / n; y = fn(x); if (isFinite(y)) pts.push([x, y]); }
    this.line(pts, color, w, dash);
    return pts;
  };
  /* محاور ورسم بياني */
  Gfx.prototype.chart = function (o) {
    var m = { l: 58, r: 16, t: 16, b: 42 };
    var W = this.W, H = this.H;
    var px0 = m.l, px1 = W - m.r, py0 = m.t, py1 = H - m.b;
    var xr = o.x, yr = o.y;
    var sx = function (v) { return px0 + (v - xr.min) / (xr.max - xr.min) * (px1 - px0); };
    var sy = function (v) { return py1 - (v - yr.min) / (yr.max - yr.min) * (py1 - py0); };
    this.sx = sx; this.sy = sy; this.plot = { x0: px0, x1: px1, y0: py0, y1: py1 };
    var ctx = this.ctx;
    ctx.save();
    ctx.strokeStyle = '#1e2b3d'; ctx.lineWidth = 1;
    ctx.strokeRect(px0, py0, px1 - px0, py1 - py0);
    ctx.restore();
    var xt = o.xticks || 6, yt = o.yticks || 5, i, v;
    var ystep = (yr.max - yr.min) / yt, xstep = (xr.max - xr.min) / xt;
    function dec(st){ return st >= 100 ? 0 : st >= 10 ? 0 : st >= 1 ? 0 : st >= 0.1 ? 1 : st >= 0.01 ? 2 : 3; }
    var yd = o.yd === undefined ? dec(ystep) : o.yd, xd = o.xd === undefined ? dec(xstep) : o.xd;
    for (i = 0; i <= yt; i++) {
      v = yr.min + (yr.max - yr.min) * i / yt;
      var yy = sy(v);
      if (i > 0 && i < yt) this.hline(px0, px1, yy, '#182435');
      this.num(px0 - 8, yy, v, '', { align: 'right', size: 11, color: C.dim, d: yd });
    }
    for (i = 0; i <= xt; i++) {
      v = xr.min + (xr.max - xr.min) * i / xt;
      var xx = sx(v);
      if (i > 0 && i < xt) this.vline(xx, py0, py1, '#182435');
      this.num(xx, py1 + 15, v, '', { align: 'center', size: 11, color: C.dim, d: xd });
    }
    if (xr.label) this.text((px0 + px1) / 2, H - 10, this.t(xr.label), { size: 12, color: C.dim });
    if (yr.label) {
      ctx.save(); ctx.translate(13, (py0 + py1) / 2); ctx.rotate(-Math.PI / 2);
      this.text(0, 0, this.t(yr.label), { size: 12, color: C.dim });
      ctx.restore();
    }
    var self = this;
    (o.series || []).forEach(function (s) {
      var pts = [];
      (s.pts || []).forEach(function (p) { pts.push([sx(p[0]), sy(p[1])]); });
      if (s.fill) self.area(pts, py1, s.fill);
      self.line(pts, s.color || C.acc, s.w || 2.2, s.dash);
      if (s.dots) pts.forEach(function (p) { self.dot(p[0], p[1], 3, s.color || C.acc); });
    });
    (o.marks || []).forEach(function (k) {
      if (k.x != null) self.vline(sx(k.x), py0, py1, k.color || C.warm, [3, 3]);
      if (k.y != null) self.hline(px0, px1, sy(k.y), k.color || C.warm, [3, 3]);
      if (k.x != null && k.y != null) self.dot(sx(k.x), sy(k.y), 4, k.color || C.warm);
      if (k.label) {
        var lx = k.x != null ? sx(k.x) : px0 + 6;
        var ly = k.y != null ? sy(k.y) - 12 : py0 + 12;
        self.text(lx + (k.dx || 0), ly + (k.dy || 0), k.label, { size: 11.5, color: k.color || C.warm, align: k.align || 'center' });
      }
    });
    if (o.legend) {
      var lx2 = px0 + 10, ly2 = py0 + 12;
      o.legend.forEach(function (it) {
        self.line([[lx2, ly2], [lx2 + 16, ly2]], it.color || C.acc, 2.4, it.dash);
        self.text(lx2 + 22, ly2, self.t(it.label), { size: 11.5, color: C.dim, align: 'left' });
        ly2 += 16;
      });
    }
    return { sx: sx, sy: sy };
  };
  /* قرص مروحة */
  Gfx.prototype.rotor = function (cx, cy, r, o) {
    o = o || {};
    var ctx = this.ctx, a = o.angle == null ? -0.5 : o.angle;
    ctx.save();
    if (o.disk !== false) {
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7);
      ctx.fillStyle = o.fill || 'rgba(99,179,237,.10)'; ctx.fill();
      ctx.strokeStyle = o.stroke || 'rgba(99,179,237,.45)'; ctx.lineWidth = 1.2;
      if (o.dash) ctx.setLineDash(o.dash);
      ctx.stroke();
    }
    ctx.restore();
    var nb = o.blades || 2;
    for (var i = 0; i < nb; i++) {
      var an = a + i * 2 * Math.PI / nb;
      this.line([[cx, cy], [cx + Math.cos(an) * r, cy + Math.sin(an) * r]], o.blade || C.blue, o.bw || 2.2);
    }
    this.dot(cx, cy, Math.max(3, r * .12), o.hub || C.txt);
    if (o.spin) {
      ctx.save(); ctx.strokeStyle = o.spinColor || 'rgba(246,173,85,.8)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(cx, cy, r * .55, a + 1, a + 2.1); ctx.stroke(); ctx.restore();
    }
  };
  /* طائرة رباعية من أعلى */
  Gfx.prototype.quad = function (cx, cy, arm, o) {
    o = o || {};
    var rot = o.rot || 0, ctx = this.ctx;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot);
    ctx.strokeStyle = o.color || '#7c93b3'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
    var pts = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    ctx.beginPath();
    pts.forEach(function (p, i) { i ? ctx.lineTo(p[0] * arm, p[1] * arm) : ctx.moveTo(p[0] * arm, p[1] * arm); });
    ctx.stroke();
    ctx.fillStyle = o.body || '#22344d'; ctx.strokeStyle = o.edge || '#4c6a90'; ctx.lineWidth = 1.4;
    this.roundRect(-arm * .34, -arm * .3, arm * .68, arm * .6, 7); ctx.fill(); ctx.stroke();
    ctx.restore();
    pts.forEach(function (p) {
      var x = cx + Math.cos(rot) * p[0] * arm - Math.sin(rot) * p[1] * arm;
      var y = cy + Math.sin(rot) * p[0] * arm + Math.cos(rot) * p[1] * arm;
      this.rotor(x, y, o.rr || arm * .5, { blades: 2, angle: -0.6, fill: o.diskFill || 'rgba(99,179,237,.09)', stroke: o.diskStroke || 'rgba(99,179,237,.4)' });
    }, this);
    if (o.heading !== false) {
      var hx = cx + Math.sin(rot) * arm * 1.15, hy = cy - Math.cos(rot) * arm * 1.15;
      this.arrow(cx, cy, hx, hy, { color: o.headColor || C.warm, w: 2, head: 9 });
    }
  };
  /* رسم رمز بطارية */
  Gfx.prototype.battery = function (x, y, w, h, frac, o) {
    o = o || {};
    var ctx = this.ctx;
    this.box(x, y, w, h, { r: 5, stroke: '#3b506e' });
    ctx.save(); ctx.fillStyle = o.color || (frac > .5 ? C.ok : frac > .2 ? C.warm : C.red);
    var ww = Math.max(0, (w - 4) * Math.max(0, Math.min(1, frac)));
    ctx.fillRect(x + 2, y + 2, ww, h - 4);
    ctx.fillStyle = '#3b506e'; ctx.fillRect(x + w, y + h * .3, 3, h * .4);
    ctx.restore();
  };
  /* سهم أفقي مزدوج للمدى */
  Gfx.prototype.dimline = function (x1, x2, y, label, color) {
    this.line([[x1, y], [x2, y]], color || C.dim, 1.2);
    this.line([[x1, y - 5], [x1, y + 5]], color || C.dim, 1.2);
    this.line([[x2, y - 5], [x2, y + 5]], color || C.dim, 1.2);
    if (label) this.text((x1 + x2) / 2, y - 11, label, { size: 11.5, color: color || C.dim, align: 'center' });
  };
  Gfx.prototype.msg = function (msg) {
    this.text(this.W / 2, this.H / 2, msg, { size: 14, color: C.dim });
  };
  /* رسم سريع: دالة واحدة على محاور، مع علامة عند نقطة التشغيل */
  Gfx.prototype.plot = function (fn, x0, x1, y0, y1, o) {
    o = o || {};
    var n = 140, i, x, y, ys = [];
    for (i = 0; i <= n; i++) { x = x0 + (x1 - x0) * i / n; y = fn(x); if (isFinite(y)) ys.push(y); }
    if (y0 == null) y0 = Math.min.apply(null, ys);
    if (y1 == null) y1 = Math.max.apply(null, ys);
    if (y1 <= y0) y1 = y0 + 1;
    var pad = (y1 - y0) * (o.pad == null ? 0.08 : o.pad);
    y0 = o.y0fix != null ? y0 : y0 - pad; y1 = o.y1fix != null ? y1 : y1 + pad;
    if (o.zero) y0 = Math.min(0, y0);
    var series = [{ pts: Array.from({ length: n + 1 }, function (_, k) { var xx = x0 + (x1 - x0) * k / n; return [xx, fn(xx)]; }), color: o.color || C.acc, fill: o.fill === false ? null : (o.fill || 'rgba(63,208,196,.12)') }];
    if (o.extra) series = series.concat(o.extra);
    var marks = (o.marks || []).slice();
    if (o.mark != null) marks.push({ x: o.mark, y: fn(o.mark), color: o.mcolor || C.warm, label: o.mlabel, dy: -14 });
    this.chart({ x: { min: x0, max: x1, label: o.xl }, y: { min: y0, max: y1, label: o.yl }, series: series, marks: marks, legend: o.legend });
    return { y0: y0, y1: y1 };
  };
  window.Gfx = Gfx;
})();
