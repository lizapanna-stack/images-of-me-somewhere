/* 04 · Look Again: the gate */
(function () {
  'use strict';
  const RV = window.RV;

  /* ---------- A · thirty days fold into one afternoon ---------- */
  RV.def('o7a', {
    post() {
      const n = RV.narrow(), cw = n ? 10.4 : 16, W = 30 * cw + 8, H = 72;
      const box = RV.newBlock('div', 'O7 · A', 'rv-fold');
      const s = RV.svg(box, W, H, 'The thirty days of the diary, which fold into one afternoon when you select Look Again.');
      const g = RV.el('g', { class: 'rv-fold-days' }, s);
      const cx = (i) => 4 + i * cw + cw / 2;
      RV.days.forEach((iso, i) => {
        const cg = RV.el('g', { class: 'rv-fold-cell', style: `--dx:${(4 + cw / 2 - cx(i)).toFixed(1)}px` }, g);
        RV.el('rect', { x: cx(i) - cw / 2 + 1, y: 18, width: cw - 2, height: 44, class: 'rv-cell' }, cg);
        RV.entries.filter((e) => e.date === iso).forEach((e, k) => RV.ring(cg, cx(i), 55 - k * 8, e, n ? 2.6 : 3.2));
      });
      RV.txt(s, 4, 10, '16 Sep', 'rv-lab', 'start'); RV.txt(s, W - 4, 10, '15 Oct', 'rv-lab rv-fold-end', 'end');
      const one = RV.el('g', { class: 'rv-fold-one' }, s);
      RV.el('rect', { x: 4, y: 18, width: cw * 2.2, height: 44, class: 'rv-cell rv-cell-strong' }, one);
      RV.txt(one, 4 + cw * 2.2 + 8, 44, '16 Oct · one afternoon', 'rv-lab', 'start');
      RV.$('#look-button').before(box);
      const btn = RV.$('#look-button');
      let folded = false;
      btn.addEventListener('click', (ev) => {
        if (folded || RV.reduce()) { box.classList.add('rv-folded'); return; }
        ev.preventDefault(); ev.stopImmediatePropagation();
        folded = true; box.classList.add('rv-folded');
        setTimeout(() => btn.click(), 900);
      }, true);
    }
  });

  /* ---------- B · her question is the hinge: the E-016 scan sits right above the button ---------- */
  RV.def('o7b', {
    post() {
      const fig = RV.$('#look-again .reflection');
      fig.classList.add('rv-new', 'rv-moved'); fig.dataset.rv = 'O7 · B · moved';
      RV.$('#look-button').before(fig);
    }
  });

  RV.def('o7c', {});
})();
