/* 02 · First pass: one camera, three records */
(function () {
  'use strict';
  const RV = window.RV;
  const near = () => RV.route.filter((e) => e.section === 'S01');
  const same = () => near().filter((e) => e.movingCamera).sort((a, b) => a.movingCamera - b.movingCamera);

  /* ---------- A · convergence: three rings, one tick ---------- */
  RV.def('o4a', {
    post() {
      const n = RV.narrow(), W = n ? 340 : 600, x0 = 20, x1 = W - 20, yAx = 96, H = n ? 138 : 126;
      const X = (iso) => x0 + (x1 - x0) * RV.dayIndex(iso) / 29;
      const box = RV.newBlock('div', 'O4 · A', 'rv-converge');
      const s = RV.svg(box, W, H, 'Five records near home on a 30-day line. Three of them, on 16, 20 and 30 September, are joined to one camera. The records of 7 and 10 October are not linked to it in my notes.');
      RV.el('line', { x1: x0, y1: yAx, x2: x1, y2: yAx, class: 'rv-hair' }, s);
      RV.el('line', { x1: x1, y1: yAx - 4, x2: x1, y2: yAx + 4, class: 'rv-hair' }, s); if (!n) RV.txt(s, x1, yAx + 22, '15 Oct', 'rv-lab rv-muted', 'end');
      const three = same(), xs = three.map((e) => X(e.date)), xt = (Math.min(...xs) + Math.max(...xs)) / 2;
      RV.tick(s, xt, 12, 16);
      RV.txt(s, xt + 10, 25, 'one camera', 'rv-lab', 'start');
      const leaders = three.map((e) => RV.el('path', { d: `M${X(e.date)},${yAx - 9} L${xt},${32}`, class: 'rv-leader', pathLength: 1 }, s));
      near().forEach((e, k) => { RV.ring(s, X(e.date), yAx, e, 6.5); RV.txt(s, X(e.date), yAx + 22 + (n ? (k % 2) * 13 : 0), RV.short(e.date), 'rv-lab', 'middle'); });
      const others = near().filter((e) => !e.movingCamera), ox = others.map((e) => X(e.date));
      RV.txt(s, (Math.min(...ox) + Math.max(...ox)) / 2, yAx - 18, 'not linked in my notes', 'rv-lab rv-muted', 'middle');
      RV.$('.moving .moving-lede').after(box);
      if (!RV.reduce()) { leaders.forEach((l) => l.classList.add('rv-draw')); RV.inView(box, () => leaders.forEach((l, i) => setTimeout(() => l.classList.add('rv-drawn'), 250 + i * 450))); }
    }
  });

  /* ---------- B · same place, three returns ---------- */
  RV.def('o4b', {
    post() {
      const box = RV.newBlock('div', 'O4 · B', 'rv-returns');
      const rows = same().map((e) => {
        const s = `<svg viewBox="0 0 132 24" class="rv-svg" aria-hidden="true" focusable="false"><line x1="4" y1="14" x2="128" y2="14" class="seg seg-walk"/><circle cx="82" cy="14" r="6.5" class="${RV.dotClass(e)}"/></svg>`;
        return `<li><span class="rv-r-date">${RV.short(e.date)}</span>${s}<span class="rv-r-note">${RV.esc(e.moveNote)}</span></li>`;
      }).join('');
      box.innerHTML = `<ol class="rv-returns-list" aria-label="The same camera near home, three times">${rows}</ol><p class="rv-keyline">near home, drawn the same each time: same place, three dates</p>`;
      RV.$('.moving .moving-lede').after(box);
    }
  });
})();
