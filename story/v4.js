/* The figures around the route chapter, settled in the design review: the opening keys and the one-camera
   drawing (from v3.js), the diary ledger with its editorial pass, and the two elevator moments.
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

  /* ================= 03 · same elevator: 6 A refined ================= */
  /* One rule for the moment the camera came to mind. Each moment is a row: what I was doing runs up to the rule
     (1 May) or nothing does (18 Sep); after the rule, what happened, and under it the document itself. */
  function elevator() {
    const art = RV.$('.elevator'), pair = RV.$('.elevator-pair', art);
    const [pre, e6] = RV.$$('.moment', pair);
    const fig = RV.newBlock('div', 'O6 · A refined', 'rv4-moments');
    fig.setAttribute('role', 'group'); fig.setAttribute('aria-label', 'Two moments in the same elevator, aligned on the moment the camera came to mind');
    fig.innerHTML = '<p class="rv4-mh" aria-hidden="true"><span>before</span><span>after</span></p>';
    const row = (m, isPre) => {
      const seq = RV.$('.sequence', m), parts = RV.$$(':scope > span, :scope > strong', seq);
      const r = RV.html('div', { class: `rv4-m${isPre ? ' rv4-pre' : ''}` });
      const head = RV.html('div', { class: 'rv4-mhead' }); head.append(RV.$('.moment-date', m), RV.$('.tag', m));
      const before = RV.html('div', { class: 'rv4-before' });
      if (isPre) {
        // the action was under way: a line with no beginning (no duration was recorded), ending at the rule
        before.innerHTML = `<span class="rv4-trace" aria-hidden="true"></span><span class="rv4-doing">${RV.esc(parts[0].textContent)}</span>`;
        parts[0].remove(); parts[1].remove();
      } else before.setAttribute('aria-label', 'Nothing before the moment: the action had not begun');
      const now = RV.html('div', { class: 'rv4-now' }); seq.classList.add('rv4-seq'); now.appendChild(seq);
      const doc = RV.html('div', { class: 'rv4-doc' });
      RV.$$(':scope > blockquote, :scope > .ink, :scope > .ink-cap', m).forEach((n) => doc.appendChild(n));
      r.append(head, before, now, doc);
      return r;
    };
    fig.append(row(pre, true), row(e6, false));
    fig.appendChild(RV.html('p', { class: 'rv-keyline rv4-mkey' }, 'Order only: I recorded no durations.'));
    pair.before(fig); pair.hidden = true;
  }

  /* ================= run ================= */
  /* The route chapter (one figure, three states) is drawn by app.js; these are the figures around it. */
  RV.loose = loose;
  RV.def('final', { post() {
    document.documentElement.classList.add('rv-v3', 'rv-v4');
    V.opening(); V.convergence(); ledgerTrim(); elevator();
  } });
})();
