/* ==========================================================================
   صيغ فيزيائية مشتركة — تُستدعى عند العرض فقط
   Shared physics formulas, evaluated at render time only.
   ========================================================================== */
(function () {
  var g0 = 9.80665, Rair = 287.058, gamma = 1.4;
  var F = window.F = {};
  F.g = g0;
  F.T = function (m) { return m * g0; };
  F.isa = function (h) {
    var f = Math.pow(1 - 2.2557e-5 * h, 4.2559);
    return { p: 101325 * Math.pow(1 - 2.2557e-5 * h, 5.2559), rho: 1.225 * f, T: 288.15 - 0.0065 * h };
  };
  F.rho = function (h, dT) {
    var i = F.isa(h), T = i.T + (dT || 0);
    return i.rho * (i.T / T);
  };
  F.A = function (R, n) { return n * Math.PI * R * R; };
  F.vi = function (T, rho, A) { return Math.sqrt(T / (2 * rho * A)); };
  F.Pideal = function (T, rho, A) { return Math.pow(T, 1.5) / Math.sqrt(2 * rho * A); };
  F.Phover = function (m, R, n, rho, fm) { return F.Pideal(F.T(m), rho, F.A(R, n)) / (fm || 0.7); };
  /* قدرة الطيران الأمامي: مستحثة (جلاورت) + طفيلية */
  F.Pfwd = function (m, R, n, rho, fm, f, V) {
    var T = F.T(m), A = F.A(R, n), vh = F.vi(T, rho, A);
    var Pi = T * (V / 2 + Math.sqrt(V * V / 4 + vh * vh));
    return Pi / (fm || 0.7) + 0.5 * rho * f * V * V * V;
  };
  F.mach = function (v, Tc) { return v / Math.sqrt(gamma * Rair * (Tc + 273.15)); };
  F.fspl = function (dkm, MHz) { return 32.44 + 20 * Math.log10(Math.max(dkm, 0.001)) + 20 * Math.log10(MHz); };
  F.hav = function (a1, o1, a2, o2) {
    var r = 6371008.8, p1 = a1 * Math.PI / 180, p2 = a2 * Math.PI / 180;
    var dp = p2 - p1, dl = (o2 - o1) * Math.PI / 180;
    var h = Math.sin(dp / 2) * Math.sin(dp / 2) + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) * Math.sin(dl / 2);
    return 2 * r * Math.asin(Math.min(1, Math.sqrt(h)));
  };
  F.gsd = function (alt, pixPitchMm, focalMm) { return alt * pixPitchMm / focalMm; };
  F.esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
})();
