/* 03 · The diary: same elevator, two moments */
(function () {
  'use strict';
  const RV = window.RV;

  /* ---------- A · two lines, one rest ---------- */
  RV.def('o6a', {
    post() {
      const n = RV.narrow(), W = n ? 340 : 760, x0 = n ? 8 : 200, x1 = W - 10, H = n ? 176 : 140;
      const box = RV.newBlock('div', 'O6 · A', 'rv-score');
      const s = RV.svg(box, W, H, 'Two lines. 1 May, before the diary: doing something, looked up, stopped. 18 September: remembered the camera, then held back before starting; the line is not drawn where the action would have been. Order, not duration.');
      const rows = n ? [50, 136] : [36, 104];
      const lab = (y, t) => n ? RV.txt(s, x0, y - 34, t, 'rv-lab rv-muted', 'start') : RV.txt(s, x0 - 16, y + 4, t, 'rv-lab rv-muted', 'end');
      const L = x1 - x0, at = (f) => x0 + L * f;
      // 1 May: a stretch of doing, a mark for looking up, a double bar for stopping
      let y = rows[0]; lab(y, '1 May · before the diary');
      RV.el('line', { x1: x0, y1: y, x2: at(0.46), y2: y, class: 'rv-stave' }, s);
      RV.el('line', { x1: at(0.46), y1: y - 9, x2: at(0.46), y2: y + 9, class: 'rv-mark' }, s);
      RV.el('line', { x1: at(0.46), y1: y, x2: at(0.62), y2: y, class: 'rv-stave' }, s);
      RV.el('line', { x1: at(0.62), y1: y - 11, x2: at(0.62), y2: y + 11, class: 'rv-mark rv-heavy' }, s); RV.el('line', { x1: at(0.62) + 5, y1: y - 11, x2: at(0.62) + 5, y2: y + 11, class: 'rv-mark' }, s);
      RV.txt(s, x0, y + 24, 'doing something', 'rv-lab', 'start'); RV.txt(s, at(0.46), y + 24, 'looked up', 'rv-lab', 'middle'); RV.txt(s, at(0.62) + 12, y + 4, 'stopped', 'rv-lab', 'start');
      // 18 Sep: remembering, then the line is not drawn: a bracket where the action would have been
      y = rows[1]; lab(y, '18 Sep · E-006');
      RV.el('line', { x1: x0, y1: y - 9, x2: x0, y2: y + 9, class: 'rv-mark' }, s);
      RV.el('path', { d: `M${x0 + 14},${y - 6} L${x0 + 14},${y} L${at(0.62)},${y} L${at(0.62)},${y - 6}`, class: 'rv-rest-bracket' }, s);
      RV.txt(s, x0, y + 24, 'remembered the camera', 'rv-lab', 'start'); RV.txt(s, (x0 + 14 + at(0.62)) / 2, y - 12, 'held back before starting', 'rv-lab', 'middle');
      n ? RV.txt(s, x1, H - 4, 'order, not duration', 'rv-lab rv-muted', 'end') : RV.txt(s, at(0.62) + 12, rows[1] + 4, 'order, not duration', 'rv-lab rv-muted', 'start');
      RV.$('.elevator .elevator-pair').before(box);
    }
  });

  /* ---------- B · the empty frame ---------- */
  RV.def('o6b', {
    post() {
      const box = RV.newBlock('div', 'O6 · B', 'rv-frames');
      const cell = (t, empty) => `<li class="rv-frame${empty ? ' rv-frame-empty' : ''}"><span>${t}</span></li>`;
      box.innerHTML = `<div class="rv-frames-row"><p class="rv-frames-lab">1 May · before the diary</p><ol aria-label="1 May">${cell('doing something')}${cell('looked up')}${cell('stopped')}</ol></div>
        <div class="rv-frames-row"><p class="rv-frames-lab">18 Sep · E-006</p><ol aria-label="18 September">${cell('remembered the camera')}${cell('not done', true)}</ol></div>`;
      RV.$('.elevator .elevator-pair').before(box);
    }
  });
})();
