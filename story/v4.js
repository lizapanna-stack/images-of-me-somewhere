/* The figures around the route chapter, settled in the design review: the opening keys and the one-camera
   drawing (from v3.js), the diary ledger with its editorial pass, and the project’s opening figures.
   Marks keep the site's vocabulary: ring = a diary record, upright tick = a camera found on 16 October and
   sorted by where it was, a tick lying loose = a camera counted but not sorted by place. */
(function () {
  'use strict';
  const RV = window.RV, D = RV.D, V = RV.V3;

  /* a small seeded generator: the loose ticks fall the same way on every load */
  const rng = (seed) => () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
  /* ticks counted but not sorted by place: the same stroke, lying at an angle, spread over the whole extent */
  function loose(parent, x0, x1, y0, y1, n, len, seed) {
    const r = rng(seed), step = (x1 - x0) / n, out = [];
    for (let i = 0; i < n; i++) {
      const cx = x0 + step * (i + 0.5) + (r() - 0.5) * step * 0.7, cy = y0 + (y1 - y0) * (0.2 + r() * 0.6);
      const a = (25 + r() * 50) * (r() < 0.5 ? -1 : 1) * Math.PI / 180, dx = Math.sin(a) * len / 2, dy = Math.cos(a) * len / 2;
      out.push(RV.el('line', { x1: cx - dx, y1: cy - dy, x2: cx + dx, y2: cy + dy, class: 'tick rv4-loose' }, parent));
    }
    return out;
  }

  /* ================= 03 · ledger: the editorial pass ================= */
  /* How I noticed and what happened are already the matrix below; the ledger keeps what only it shows:
     which days, on the route or away, and the two changes of method. */
  function ledgerTrim() {
    V.ledger();
    const fig = RV.$('.rv3-ledger'); if (!fig) return;
    fig.classList.add('rv4-ledger'); fig.dataset.rv = 'O5 · B refined';
    RV.$$('.rv3-m, .rv3-r', fig).forEach((n) => n.remove());
    RV.$$('.rv3-lg-row', fig).forEach((row) => { const w = RV.$('.rv3-w', row); if (w && !RV.$('.rv3-o button', row)) w.textContent = ''; });
    const hw = RV.$('.rv3-head .rv3-w', fig); if (hw) hw.textContent = '';
    const foot = RV.$('.rv3-lg-foot .rv3-t', fig);
    if (foot) foot.textContent = `No record away from my route after ${RV.short(RV.away.map((e) => e.date).sort().pop())}. I narrowed the study to a familiar route.`;
  }

  /* ================= run ================= */
  /* The route chapter (one figure, three states) is drawn by app.js; these are the figures around it. */
  RV.loose = loose;
  RV.def('final', { post() {
    document.documentElement.classList.add('rv-v3', 'rv-v4');
    V.opening(); V.convergence(); ledgerTrim();
  } });
})();
