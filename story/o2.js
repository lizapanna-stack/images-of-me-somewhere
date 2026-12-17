/* 02 · First pass: place is not time */
(function () {
  'use strict';
  const RV = window.RV, D = RV.D;

  /* ---------- A · time trace: route order down, days across; one line in walking order ---------- */
  RV.def('o2a', {
    post() {
      const n = RV.narrow(), cw = n ? 9 : 13, rh = n ? 11 : 12, lw = n ? 58 : 74, top = 8;
      const W = lw + 30 * cw + 6, H = top + 9 * rh + 22;
      const box = RV.newBlock('div', 'O2 · A', 'rv-trace');
      const s = RV.svg(box, W, H, 'The 13 records by route section (rows, from home at the top) and by day (columns). A line joins them in walking order and jumps back and forth between days.');
      const X = (i) => lw + i * cw + cw / 2, Y = (k) => top + k * rh + rh / 2;
      D.sections.forEach((sec, k) => { RV.el('line', { x1: lw, y1: Y(k), x2: W - 6, y2: Y(k), class: 'rv-hair rv-faint' }, s); RV.txt(s, lw - 6, Y(k) + 3.5, sec.short.toLowerCase(), 'rv-row', 'end'); });
      RV.txt(s, lw, H - 4, '16 Sep', 'rv-lab', 'start'); RV.txt(s, W - 6, H - 4, '15 Oct', 'rv-lab', 'end');
      const order = RV.route.slice().sort((a, b) => RV.secIndex[a.section] - RV.secIndex[b.section] || a.date.localeCompare(b.date));
      const pts = order.map((e) => [X(RV.dayIndex(e.date)), Y(RV.secIndex[e.section]), e]);
      const segs = [];
      for (let i = 1; i < pts.length; i++) segs.push([RV.el('line', { x1: pts[i - 1][0], y1: pts[i - 1][1], x2: pts[i][0], y2: pts[i][1], class: 'rv-trace-line' }, s), RV.secIndex[pts[i][2].section]]);
      const rings = pts.map(([x, y, e]) => [RV.ring(s, x, y, e, n ? 3.4 : 3.8), RV.secIndex[e.section]]);
      RV.$('#date-strip').after(box);
      RV.onStep('first', (step) => {
        const st = RV.reduce() ? 8 : step;
        segs.forEach(([l, k]) => l.classList.toggle('rv-off', k > st));
        rings.forEach(([r, k]) => { r.classList.toggle('rv-dim', k > st); r.classList.toggle('rv-now', k === step); });
      });
    }
  });

  /* ---------- B · one route per day, after On Kawara's one map per day ---------- */
  RV.def('o2b', {
    post() {
      const days = RV.days.filter((d) => RV.route.some((e) => e.date === d));
      const box = RV.newBlock('div', 'O2 · B', 'rv-days');
      box.innerHTML = `<p class="rv-eyebrow">Days with a record on my route · ${days.length} of 30</p><ol class="rv-days-grid"></ol>`;
      const ol = RV.$('ol', box);
      const len = 128, x0 = 8;
      for (const d of days) {
        const list = RV.route.filter((e) => e.date === d);
        const li = RV.html('li');
        const label = `${RV.short(d)}: ${list.length} ${list.length === 1 ? 'record' : 'records'} on my route (${list.map((e) => RV.secById[e.section].name).join(', ')}). Read.`;
        const b = RV.html('button', { type: 'button', class: 'rv-day', 'data-day': d, 'aria-label': label });
        b.innerHTML = `<span class="rv-day-date">${RV.short(d)}</span>`;
        const s = RV.svg(b, len + 2 * x0, 30);
        const sp = RV.miniRoute(s, x0, 18, len, { thin: true, r: 3 });
        const used = {};
        for (const e of list) {
          const span = sp.find((q) => q.id === e.section);
          const k = used[e.section] = (used[e.section] || 0) + 1;
          const at = e.at !== undefined ? span.a + (span.b - span.a) * e.at - (e.at === 1 ? 4 : 0) : (span.a + span.b) / 2;
          RV.ring(s, at, 18 - 9 - (k - 1) * 9, e, 4);
        }
        b.addEventListener('mouseenter', () => hl(list, true)); b.addEventListener('mouseleave', () => hl(list, false));
        b.addEventListener('focus', () => hl(list, true)); b.addEventListener('blur', () => hl(list, false));
        li.appendChild(b); ol.appendChild(li);
      }
      function hl(list, on) { RV.$$('#route-first .mark').forEach((m) => m.classList.toggle('rv-hl', on && list.some((e) => e.id === m.dataset.entry))); }
      RV.$('#journey-first').before(box);
    }
  });
})();
