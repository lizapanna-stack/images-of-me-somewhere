/* 01 · Opening: the two methods */
(function () {
  'use strict';
  const RV = window.RV, D = RV.D;

  /* ---------- A · two strips ---------- */
  RV.def('o1a', {
    post() {
      const n = RV.narrow(), cw = n ? 10.6 : 14, x0 = 4, W = x0 * 2 + 30 * cw, yLine = 40, r = n ? 3.8 : 4.6, pitch = n ? 9.5 : 11.5;
      const away = RV.away, route = RV.route;
      const maxAway = Math.max(...RV.days.map((d) => away.filter((e) => e.date === d).length));
      const H = yLine + 26 + maxAway * pitch + 8;
      const box1 = RV.newBlock('div', 'O1 · A', 'rv-keystrip');
      const s = RV.svg(box1, W, H, 'Thirty day cells from 16 September to 15 October 2026. 13 camera records on my route and 8 away from it, each on the day it was made. Blank days: nothing recorded.');
      const cx = (i) => x0 + cw * i + cw / 2;
      RV.txt(s, x0, 12, '16 Sep', 'rv-lab', 'start'); RV.txt(s, W - x0, 12, '15 Oct', 'rv-lab', 'end');
      RV.el('line', { x1: x0, y1: yLine, x2: W - x0, y2: yLine, class: 'rv-hair' }, s);
      RV.days.forEach((d, i) => RV.el('line', { x1: cx(i), y1: yLine + 4, x2: cx(i), y2: yLine + 8, class: 'rv-hair' }, s));
      const marks = [];
      RV.days.forEach((d, i) => {
        route.filter((e) => e.date === d).forEach((e, k) => marks.push([i, RV.ring(s, cx(i), yLine - 2 - r - k * pitch, e, r)]));
        away.filter((e) => e.date === d).forEach((e, k) => marks.push([i, RV.ring(s, cx(i), yLine + 18 + r + k * pitch, e, r)]));
      });
      const k1 = RV.html('p', { class: 'rv-keyline' }, '<span class="rv-ki"><span class="rv-g rv-g-ring"></span> on my route</span><span class="rv-ki"><span class="rv-g rv-g-else"></span> elsewhere</span><span class="rv-ki"><span class="rv-g rv-g-blank"></span> nothing recorded</span>');
      box1.appendChild(k1);
      RV.$('.two-keys .key:nth-child(1) .key-label').after(box1);
      // the afternoon: one cell, 70 ticks in rows of ten
      const box2 = RV.newBlock('div', 'O1 · A', 'rv-keystrip');
      const t = RV.svg(box2, 150, H, 'One afternoon, 16 October 2026, there and back: 70 cameras I found by looking, one tick each.');
      RV.txt(t, 4, 12, '16 Oct · there and back', 'rv-lab', 'start');
      RV.el('rect', { x: 4, y: 22, width: 92, height: H - 26, class: 'rv-cell' }, t);
      const tp = 7.6, th = n ? 7 : 8, rows = 7, rh = (H - 40) / rows;
      const ticks = [];
      for (let i = 0; i < 70; i++) { const row = Math.floor(i / 10), col = i % 10; ticks.push(RV.tick(t, 13 + col * tp, 30 + row * rh, th)); }
      box2.appendChild(RV.html('p', { class: 'rv-keyline' }, '<span class="rv-ki"><span class="rv-g rv-g-tick"></span> a camera I found by looking</span>'));
      RV.$('.two-keys .key:nth-child(2) .key-label').after(box2);
      // the diary arrives day by day, once
      if (!RV.reduce()) {
        marks.forEach(([, m]) => m.classList.add('rv-pre')); ticks.forEach((m) => m.classList.add('rv-pre'));
        RV.inView(box1, () => {
          marks.forEach(([i, m]) => setTimeout(() => m.classList.remove('rv-pre'), 200 + i * 70));
          ticks.forEach((m, i) => setTimeout(() => m.classList.remove('rv-pre'), 2500 + i * 14));
        });
      }
    }
  });

  /* ---------- B · the route assembles itself ---------- */
  function diaryPos(spans) {
    const pos = {};
    for (const s of spans) {
      const list = RV.route.filter((e) => e.section === s.id).sort((a, b) => a.date.localeCompare(b.date));
      const free = list.filter((e) => e.at === undefined), pad = Math.min(14, (s.b - s.a) * 0.18);
      free.forEach((e, i) => { const k = free.length; pos[e.id] = k === 1 ? (s.a + s.b) / 2 : s.a + pad + ((s.b - s.a - 2 * pad) * i) / (k - 1); });
      list.filter((e) => e.at !== undefined).forEach((e) => { pos[e.id] = s.a + (s.b - s.a) * e.at - (e.at === 1 ? 8 : 0); });
    }
    return pos;
  }
  RV.def('o1b', {
    post() {
      let timers = [];
      const ctl = RV.newBlock('div', 'O1 · B', 'rv-ctl');
      ctl.innerHTML = '<span class="rv-readout" aria-live="off"></span><button type="button" class="rv-btn">Replay ↺</button>';
      RV.$('#route-opening').after(ctl);
      const readout = RV.$('.rv-readout', ctl);
      RV.onRender('#route-opening', (svg) => {
        timers.forEach(clearTimeout); timers = [];
        const n = svg.classList.contains('route-v'), L = RV.layout(n ? 'v' : 'h'), sp = RV.spans(L.len);
        svg.classList.add('rv-new-svg');
        const g = RV.el('g', { class: 'rv-assemble' }, svg);
        const pos = diaryPos(sp);
        const items = [];
        // the diary, on its days
        const ringOff = n ? 116 : 72;
        const stack = {};
        RV.route.forEach((e) => { const k = stack[e.section] = (stack[e.section] || 0); stack[e.section]++; const p = L.P(pos[e.id], ringOff + (n ? 0 : 0)); const c = RV.ring(g, p.x + (n ? k * 0 : 0), p.y - (n ? 0 : 0), e, 6); items.push({ at: RV.dayIndex(e.date), node: c }); });
        // records away from the route, in their own field
        const af = n ? { x: 8, y: 84, w: 100, h: 58, cols: 4 } : { x: 880, y: 36, w: 228, h: 32, cols: 8 };
        RV.el('rect', { x: af.x, y: af.y, width: af.w, height: af.h, class: 'rv-field-dash' }, g);
        RV.txt(g, af.x, af.y - 6, 'away from my route', 'rv-lab', 'start');
        RV.away.forEach((e, k) => { const c = RV.ring(g, af.x + 16 + (k % af.cols) * 26, af.y + 16 + Math.floor(k / af.cols) * 26, e, 6); items.push({ at: RV.dayIndex(e.date), node: c }); });
        // the afternoon: ticks under each section
        const tg = RV.el('g', {}, g), gap = 6, tOff = n ? 200 : 74;
        const tickAt = (d, cls) => { const a = L.A(d, tOff - 9), b = L.A(d, tOff + 9); return RV.el('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, class: cls }, tg); };
        const after = [];
        sp.forEach((s, i) => {
          const groups = D.audit.filter((q) => q.section === s.id && q.part !== 'return');
          if (s.id === 'S03') { for (const part of s.parts) { const gr = groups.find((q) => q.part === part.id), mid = s.a + (s.b - s.a) * (part.a + part.b) / 2; for (let k = 0; k < gr.count; k++) after.push({ at: i, node: tickAt(mid - (gr.count - 1) * gap / 2 + k * gap, 'tick') }); } return; }
          const total = groups.reduce((a, q) => a + q.count, 0), mid = (s.a + s.b) / 2;
          for (let k = 0; k < total; k++) after.push({ at: i, node: tickAt(mid - (total - 1) * gap / 2 + k * gap, 'tick') });
          if (D.sectionStates[s.id] === 'looked') { const a = L.A(s.a + 4, tOff - 10), b = L.A(s.b - 4, tOff + 10); const r = RV.el('rect', { x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), width: Math.abs(b.x - a.x), height: Math.abs(b.y - a.y), class: 'state-looked' }, tg); after.push({ at: i, node: r }); }
        });
        const un = D.audit.filter((q) => q.section === 'S01|S02').reduce((a, q) => a + q.count, 0), mid12 = (sp[0].a + sp[1].b) / 2, uOff = n ? 244 : 112;
        for (let k = 0; k < un; k++) { const d = mid12 - (un - 1) * gap / 2 + k * gap, a = L.A(d, uOff - 9), b = L.A(d, uOff + 9); after.push({ at: 1, node: RV.el('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, class: 'tick unresolved' }, tg) }); }
        // the way back: one total, bracketed along the tram stretch
        const s3 = sp[2], bOff = n ? 236 : 128;
        const ba = L.A(s3.a + 4, bOff), bb = L.A(s3.b - 4, bOff);
        const back = RV.el('g', {}, tg);
        RV.el('path', { d: n ? `M${ba.x - 6},${ba.y} L${ba.x},${ba.y} L${bb.x},${bb.y} L${bb.x - 6},${bb.y}` : `M${ba.x},${ba.y - 6} L${ba.x},${ba.y} L${bb.x},${bb.y} L${bb.x},${bb.y - 6}`, class: 'bracket whole' }, back);
        if (n) { const lab = RV.txt(back, 0, 0, 'back: 25, one total', 'rv-lab', 'middle'); lab.setAttribute('transform', `translate(${ba.x + 14} ${(ba.y + bb.y) / 2}) rotate(90)`); }
        else RV.txt(back, ba.x + 2, ba.y + 16, 'back: 25, one total', 'rv-lab', 'start');
        after.push({ at: 9, node: back });
        const all = items.concat(after);
        function show(final) {
          timers.forEach(clearTimeout); timers = [];
          if (final || RV.reduce()) { all.forEach((it) => it.node.classList.remove('rv-pre')); readout.textContent = '16 Sep – 15 Oct · then 16 Oct'; return; }
          all.forEach((it) => it.node.classList.add('rv-pre'));
          RV.days.forEach((d, i) => timers.push(setTimeout(() => { readout.textContent = `${RV.short(d)} · the diary`; items.filter((it) => it.at === i).forEach((it) => it.node.classList.remove('rv-pre')); }, 300 + i * 150)));
          const t0 = 300 + 30 * 150 + 700;
          for (let i = 0; i <= 9; i++) timers.push(setTimeout(() => { readout.textContent = i < 9 ? '16 Oct · looking on purpose' : '16 Oct · and back'; after.filter((it) => it.at === i).forEach((it) => it.node.classList.remove('rv-pre')); }, t0 + i * 420));
          timers.push(setTimeout(() => { readout.textContent = '16 Sep – 15 Oct · then 16 Oct'; }, t0 + 10 * 420 + 600));
        }
        RV.$('.rv-btn', ctl).onclick = () => show(false);
        all.forEach((it) => it.node.classList.add('rv-pre'));
        if (RV.reduce()) show(true); else RV.inView(svg, () => show(false), 0.5);
      });
    }
  });

  /* ---------- C · glyph key only: the replacement lines get the glyph (see variants.css) ---------- */
  RV.def('o1c', {});
})();
