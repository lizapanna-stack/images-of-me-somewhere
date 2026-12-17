/* 04 · Look Again: revealing the audit, and its absences */
(function () {
  'use strict';
  const RV = window.RV, D = RV.D;
  // the order in which the walk reveals the groups: step at which each group appears
  const stepOf = (g) => g.part === 'return' ? 9 : g.section === 'S01|S02' ? 1 : RV.secIndex[g.section];
  const revealOrder = () => D.audit.slice().sort((a, b) => stepOf(a) - stepOf(b) || a.id.localeCompare(b.id));

  /* ---------- A · a ruler of found cameras ---------- */
  RV.def('o8a', {
    post() {
      const n = RV.narrow(), p = n ? 4.2 : 5, gap = n ? 4 : 6, W = 70 * p + 6 * gap + (n ? 48 : 70), H = 34;
      const box = RV.newBlock('div', 'O8 · A', 'rv-ruler');
      const s = RV.svg(box, W, H);
      const slots = [];
      let i = 0;
      for (const g of revealOrder()) for (let k = 0; k < g.count; k++, i++) {
        const x = 4 + i * p + Math.floor(i / 10) * gap;
        RV.el('line', { x1: x, y1: 8, x2: x, y2: 24, class: 'rv-slot' }, s);
        slots.push([RV.el('line', { x1: x, y1: 8, x2: x, y2: 24, class: 'tick' + (g.section === 'S01|S02' ? ' unresolved' : '') }, s), stepOf(g)]);
      }
      const back = revealOrder().filter((g) => g.part === 'return')[0];
      const bx0 = 4 + 45 * p + Math.floor(45 / 10) * gap, bx1 = 4 + 69 * p + 6 * gap;
      const br = RV.el('path', { d: `M${bx0},${30} L${bx0},${32} L${bx1},${32} L${bx1},${30}`, class: 'bracket whole' }, s);
      const num = RV.txt(s, W - 2, 21, '', 'rv-lab', 'end');
      const sr = RV.html('span', { class: 'sr' });
      box.appendChild(sr);
      RV.$('#look-tally').after(box);
      RV.onStep('look', (step) => {
        let c = 0;
        slots.forEach(([t, st]) => { const on = step >= st; t.classList.toggle('rv-off', !on); if (on) c++; });
        br.classList.toggle('rv-off', step < 9);
        num.textContent = step < 0 ? '' : `${c} / 70`;
        sr.textContent = step < 0 ? '' : `Revealed so far: ${c} of 70 cameras I found that afternoon.`;
        void back;
      });
    }
  });

  /* ---------- B · section ledger ---------- */
  RV.def('o8b', {
    post() {
      const n = RV.narrow();
      const cols = [...D.sections.slice(0, 2).map((s, i) => ({ key: s.id, lab: String(i + 1), full: s.short, step: i })), { key: 'U', lab: '1/2', full: 'not placed in one section', step: 1, unplaced: true }, ...D.sections.slice(2).map((s, i) => ({ key: s.id, lab: String(i + 3), full: s.short, step: i + 2 })), { key: 'B', lab: 'back', full: 'tram 4/6, coming back', step: 9 }];
      const cw = n ? 31 : 56, p = n ? 2.7 : 4.6, W = cols.length * cw, H = 64;
      const box = RV.newBlock('div', 'O8 · B', 'rv-ledger2');
      const s = RV.svg(box, W, H, 'A ledger of the sections in walking order, filling as I reach each one.');
      const cells = cols.map((c, j) => {
        const g = RV.el('g', { class: 'rv-l2' }, s), x = j * cw + 3;
        RV.txt(g, x, 10, c.lab, 'rv-lab', 'start'); RV.el('title', {}, g).textContent = c.full;
        const groups = c.key === 'U' ? D.audit.filter((q) => q.section === 'S01|S02') : c.key === 'B' ? D.audit.filter((q) => q.part === 'return') : D.audit.filter((q) => q.section === c.key && q.part !== 'return');
        const total = groups.reduce((a, q) => a + q.count, 0);
        for (let k = 0; k < total; k++) RV.tick(g, x + (k % 10) * p, 18 + Math.floor(k / 10) * 15, 11, 'tick' + (c.unplaced ? ' unresolved' : ''));
        if (!total && D.sectionStates[c.key] === 'looked') RV.el('rect', { x, y: 18, width: cw - 12, height: 11, class: 'state-looked' }, g);
        return [g, c.step];
      });
      box.appendChild(RV.html('p', { class: 'rv-keyline' }, '<span class="rv-ki"><span class="rv-g rv-g-tick"></span> found</span><span class="rv-ki"><span class="rv-g rv-g-box"></span> looked, nothing new</span><span class="rv-ki">empty: nothing recorded</span><span class="rv-ki">numbers: sections, as in “Section 1 of 9”</span>'));
      RV.$('#look-tally').after(box);
      RV.onStep('look', (step) => cells.forEach(([g, st]) => g.classList.toggle('rv-off', step < st)));
    }
  });

  /* ---------- C · absences drawn: the way back exists only along the tram ---------- */
  RV.def('o8c', {
    post() {
      let grp = null;
      RV.onRender('#route-look', (svg) => {
        const v = svg.classList.contains('route-v'), L = RV.layout(v ? 'v' : 'h'), sp = RV.spans(L.len), s3 = sp[2];
        grp = RV.el('g', { class: 'rv-backline', role: 'img', 'aria-label': 'The way back: 25 cameras on the tram, one total for the whole stretch. Apart from the tram, my way back isn’t in my records: it is neither a zero nor part of the 70.' }, svg);
        svg.classList.add('rv-new-svg');
        const off = v ? -40 : 46;
        const a = L.P(s3.b, off), b = L.P(s3.a, off);
        RV.el('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, class: 'rv-back' }, grp);
        if (v) RV.el('path', { d: `M${b.x - 6},${b.y + 10} L${b.x},${b.y} L${b.x + 6},${b.y + 10}`, class: 'rv-back' }, grp);
        else RV.el('path', { d: `M${b.x + 10},${b.y - 6} L${b.x},${b.y} L${b.x + 10},${b.y + 6}`, class: 'rv-back' }, grp);
        // the 25: one block, not spread along the stretch
        const mid = (s3.a + s3.b) / 2;
        for (let k = 0; k < 25; k++) { const d = mid - 24 * 2.6 + k * 5.2 + Math.floor(k / 5) * 3 - 6; const p = L.P(d, off + (v ? -14 : 14)); RV.el('line', v ? { x1: p.x - 6, y1: p.y, x2: p.x + 6, y2: p.y, class: 'tick' } : { x1: p.x, y1: p.y - 6, x2: p.x, y2: p.y + 6, class: 'tick' }, grp); }
        const lp = L.P(s3.a + 6, off + (v ? -30 : 30));
        if (v) { const t = RV.txt(grp, 0, 0, 'back: 25, one total', 'rv-lab', 'middle'); t.setAttribute('transform', `translate(${lp.x} ${(L.P(s3.a).y + L.P(s3.b).y) / 2}) rotate(-90)`); }
        else RV.txt(grp, lp.x, lp.y, 'back by tram: 25, one total', 'rv-lab', 'start');
        // where the return line is simply not drawn
        const r0 = L.P(sp[3].a + 8, off), r1 = L.P(sp[8].b, off);
        if (v) { const t = RV.txt(grp, 0, 0, 'rest of the way back: not recorded', 'rv-lab rv-muted', 'middle'); t.setAttribute('transform', `translate(${r0.x} ${(r0.y + r1.y) / 2}) rotate(-90)`); }
        else RV.txt(grp, r0.x, r0.y + 4, 'rest of the way back: not recorded', 'rv-lab rv-muted', 'start');
        const s12 = L.P(sp[0].a + 20, off);
        if (!v) RV.txt(grp, s12.x, s12.y + 4, 'not recorded', 'rv-lab rv-muted', 'start');
        grp.classList.add('rv-off');
      });
      RV.onStep('look', (step) => { if (grp) grp.classList.toggle('rv-off', step < 9); });
    }
  });
})();
