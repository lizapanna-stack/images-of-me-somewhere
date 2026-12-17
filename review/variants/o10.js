/* 05 · The difference: 13 and 70, never parts of one quantity */
(function () {
  'use strict';
  const RV = window.RV, D = RV.D;
  const recBtn = (parent, x, y, e) => { const g = RV.el('g', { class: 'mark', role: 'button', tabindex: '0', 'data-entry': e.id, 'aria-label': `${e.id}, ${RV.short(e.date)}, ${RV.secById[e.section].name}. Read the record.` }, parent); RV.el('circle', { cx: x, cy: y, r: 11, class: 'hit' }, g); RV.el('circle', { cx: x, cy: y, r: 10, class: 'sel-ring' }, g); RV.ring(g, x, y, e, 6.5); return g; };

  /* ---------- A · two frames, two units ---------- */
  RV.def('o10a', {
    post() {
      const same = RV.route.filter((e) => e.movingCamera).sort((a, b) => a.movingCamera - b.movingCamera), rest = RV.route.filter((e) => !e.movingCamera);
      // 13: three moments joined to one camera, then ten moments not sorted by camera
      const f1 = RV.newBlock('div', 'O10 · A', 'rv-unitframe');
      const nn = RV.narrow(), FW = nn ? 160 : 300;
      const s1 = RV.svg(f1, FW, nn ? 150 : 118); s1.removeAttribute('aria-hidden'); s1.setAttribute('role', 'group'); s1.setAttribute('aria-label', '13 camera records: three about one camera near home, and ten others not sorted by camera.');
      RV.tick(s1, 34, 8, 14); RV.txt(s1, 44, 19, 'one camera', 'rv-lab', 'start');
      same.forEach((e, i) => { const x = 14 + i * 20; RV.el('line', { x1: x, y1: 46, x2: 34, y2: 25, class: 'rv-leader rv-solid' }, s1); recBtn(s1, x, 54, e); });
      rest.forEach((e, i) => recBtn(s1, nn ? 14 + (i % 5) * 26 : 104 + (i % 5) * 22, nn ? 88 + Math.floor(i / 5) * 24 : 40 + Math.floor(i / 5) * 24, e));
      RV.txt(s1, nn ? 4 : 104, nn ? 146 : 102, nn ? '10 others, not sorted' : '10 others · not sorted by camera', 'rv-lab rv-muted', 'start');
      RV.$('.numbers .number:nth-child(1) .unit').after(f1);
      // 70: ticks in rows of ten; the four not placed in one section drawn dashed
      const f2 = RV.newBlock('div', 'O10 · A', 'rv-unitframe');
      const s2 = RV.svg(f2, FW, nn ? 150 : 118, '70 cameras I found by looking, one tick each, in rows of ten. Four, dashed, are not placed in one section.');
      const order = D.audit.slice().sort((a, b) => (a.section === 'S01|S02') - (b.section === 'S01|S02') || a.id.localeCompare(b.id));
      let i = 0;
      for (const g of order) for (let k = 0; k < g.count; k++, i++) RV.tick(s2, 8 + (i % 10) * 9 + (i % 10 >= 5 ? 5 : 0), 6 + Math.floor(i / 10) * 15, 11, 'tick' + (g.section === 'S01|S02' ? ' unresolved' : ''));
      RV.txt(s2, nn ? 4 : 118, nn ? 146 : 102, 'dashed: not placed', 'rv-lab rv-muted', 'start');
      RV.$('.numbers .number:nth-child(2) .unit').after(f2);
    }
  });

  /* ---------- B · blink, don't overlay ---------- */
  RV.def('o10b', {
    post() {
      const box = RV.newBlock('div', 'O10 · B', 'rv-blink');
      box.innerHTML = '<div role="group" aria-label="Show one record at a time"><button type="button" class="rv-btn" data-show="d" aria-pressed="true">the diary · 13</button><button type="button" class="rv-btn" data-show="a" aria-pressed="false">the afternoon · 70</button><button type="button" class="rv-btn rv-blink-btn" aria-pressed="false">Blink</button></div>';
      RV.$('#compare').before(box);
      const cmp = RV.$('#compare'); let timer = 0, cur = 'd';
      function show(k) { cur = k; cmp.classList.toggle('rv-only-d', k === 'd'); cmp.classList.toggle('rv-only-a', k === 'a'); RV.$$('[data-show]', box).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.show === k))); }
      show('d');
      box.addEventListener('click', (ev) => {
        const b = ev.target.closest('[data-show]'); if (b) { stop(); show(b.dataset.show); }
        if (ev.target.closest('.rv-blink-btn')) { if (timer) stop(); else if (!RV.reduce()) { RV.$('.rv-blink-btn', box).setAttribute('aria-pressed', 'true'); timer = setInterval(() => show(cur === 'd' ? 'a' : 'd'), 1400); } }
      });
      function stop() { clearInterval(timer); timer = 0; RV.$('.rv-blink-btn', box).setAttribute('aria-pressed', 'false'); }
      if (RV.reduce()) RV.$('.rv-blink-btn', box).disabled = true;
    }
  });

  /* ---------- C · annotated overlay ---------- */
  RV.def('o10c', {
    post() {
      RV.onRender('#compare', (svg) => {
        const n = svg.classList.contains('compare-v'), len = n ? 620 : 900, sp = RV.spans(len);
        const P = n ? (d, off) => ({ x: 196 - off, y: 78 + d }) : (d, off) => ({ x: 170 + d, y: 196 - off });
        const g = RV.el('g', { class: 'rv-annot' }, svg); svg.classList.add('rv-new-svg');
        const br = (a, b, off, label, below) => {
          const p = P(sp[a].a + 4, off), q = P(sp[b].b - 4, off), k = below ? -6 : 6;
          if (n) { RV.el('path', { d: `M${p.x + k},${p.y} L${p.x},${p.y} L${q.x},${q.y} L${q.x + k},${q.y}`, class: 'bracket' }, g); const t = RV.txt(g, 0, 0, label, 'rv-lab', 'middle'); t.setAttribute('transform', `translate(${p.x - (below ? -10 : 10)} ${(p.y + q.y) / 2}) rotate(${below ? 90 : -90})`); }
          else { RV.el('path', { d: `M${p.x},${p.y + k} L${p.x},${p.y} L${q.x},${q.y} L${q.x},${q.y + k}`, class: 'bracket' }, g); RV.txt(g, (p.x + q.x) / 2, below ? p.y + 16 : p.y - 8, label, 'rv-lab', 'middle'); }
        };
        if (n) { /* phone: the left margin holds the section names, so only the right-hand brackets fit */ br(2, 2, -200, 'found most here', true); br(5, 6, -200, 'found most here', true); }
        else { br(0, 0, 150, 'the diary gathers here'); br(7, 8, 150, 'the diary gathers here'); br(2, 2, -196, 'found most here', true); br(5, 6, -196, 'found most here', true); }
      });
    }
  });
})();
