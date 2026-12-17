/* 06 · Ending */
(function () {
  'use strict';
  const RV = window.RV;

  /* ---------- A · the empty route, handed to the reader ---------- */
  RV.def('o11a', {
    post() {
      const n = RV.narrow(), W = n ? 360 : 760, H = 70, x0 = n ? 28 : 40, len = W - 2 * x0;
      const box = RV.newBlock('div', 'O11 · A', 'rv-emptyroute');
      const s = RV.svg(box, W, H, 'The route from home to the office, with nothing on it yet.');
      RV.miniRoute(s, x0, 36, len, { r: 7 });
      RV.txt(s, x0, 64, 'home', 'end-label', 'middle'); RV.txt(s, x0 + len, 64, 'office', 'end-label', 'middle');
      const w = RV.el('g', { class: 'walker', transform: `translate(${x0} 36)` }, s);
      RV.el('circle', { r: 13, class: 'walker-bg' }, w); RV.el('circle', { cx: 0.5, cy: -6.5, r: 2.4, class: 'walker-head' }, w);
      RV.el('path', { d: 'M0.5 -3.6 L-0.6 3.2 M-0.6 3.2 L-4.2 9 M-0.6 3.2 L3.4 8.6 M0.2 -2 L-4 1.6 M0.2 -2 L4.6 0.4', class: 'walker-body' }, w);
      RV.$('.rewind').prepend(box);
    }
  });

  /* ---------- B · the frame she cannot see ---------- */
  RV.def('o11b', {
    post() {
      const box = RV.newBlock('div', 'O11 · B', 'rv-unseen');
      const s = RV.svg(box, 240, 180);
      RV.el('rect', { x: 1, y: 1, width: 238, height: 178, class: 'rv-unseen-frame' }, s);
      for (const [x, y, dx, dy] of [[12, 12, 1, 1], [228, 12, -1, 1], [12, 168, 1, -1], [228, 168, -1, -1]]) RV.el('path', { d: `M${x},${y + dy * 16} L${x},${y} L${x + dx * 16},${y}`, class: 'rv-corner' }, s);
      RV.$('.ending-last').after(box);
    }
  });
})();
