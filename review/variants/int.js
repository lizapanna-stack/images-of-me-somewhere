/* Integrated narrative: one review version of the whole page.
   Every module reuses the site's own marks (rings, ticks, hairlines, dashed boxes, the schematic route).
   A chapter in RV.keep stays exactly as on the live site.
   Marks, and what each one means, are listed in review/INTEGRATED.md ("Notation"). */
(function () {
  'use strict';
  const RV = window.RV, D = RV.D;
  const on = (o) => !RV.keep.has(o);
  const ending = () => (RV.alt && RV.alt.ending) || 1;
  const byDate = (iso) => D.entries.filter((e) => e.date === iso);           // same order as the site's strip
  const label = (e) => `${e.id}, ${RV.short(e.date)}, ${e.part}, ${e.section ? RV.secById[e.section].name : 'away from my route'}. ${e.reaction}. Read the record.`;
  const CAMERA = { src: 'assets/ink/sketch-camera.png', w: 536, h: 829 };

  /* ---------- identity: one record lights up wherever it is drawn (hover or keyboard focus) ---------- */
  function identity() {
    const clear = () => RV.$$('.rv-hl').forEach((n) => n.classList.remove('rv-hl'));
    const light = (ids) => { clear(); ids.forEach((id) => RV.$$(`[data-entry="${id}"]`).forEach((n) => n.classList.add('rv-hl'))); };
    const from = (t) => {
      if (!t || !t.closest) return null;
      const r = t.closest('[data-entry]'); if (r) return [r.dataset.entry];
      const d = t.closest('#date-strip [data-day]'); if (d) return byDate(d.dataset.day).map((e) => e.id);
      return null;
    };
    document.addEventListener('mouseover', (ev) => { const ids = from(ev.target); ids ? light(ids) : clear(); });
    document.addEventListener('focusin', (ev) => { const ids = from(ev.target); ids ? light(ids) : clear(); });
  }

  /* ---------- 01 · opening: the two keys get the same cell, once for 30 days and once for one afternoon ---------- */
  function opening() {
    const K = RV.$$('.two-keys .key');
    const n = RV.narrow(), cw = n ? 9.6 : 12, ch = 22;
    // 30 days: thirty empty cells. They are days, not journeys, and carry no data yet.
    const a = RV.newBlock('div', 'O1 · time', 'rv-keytime');
    const W1 = 30 * cw + 2;
    const s1 = RV.svg(a, W1, 44, '30 day cells, 16 September to 15 October 2026.');
    RV.days.forEach((iso, i) => RV.el('rect', { x: 1 + i * cw, y: 1, width: cw - 2, height: ch, class: 'rv-cell' }, s1));
    RV.txt(s1, 1, 40, '16 Sep', 'rv-lab', 'start'); RV.txt(s1, W1 - 1, 40, '15 Oct', 'rv-lab', 'end');
    // 1 afternoon: the same cell, with only its afternoon drawn
    const b = RV.newBlock('div', 'O1 · time', 'rv-keytime');
    const s2 = RV.svg(b, 150, 44, 'One day cell, 16 October 2026, with its afternoon marked.');
    RV.el('rect', { x: 1, y: 1, width: cw - 2, height: ch, class: 'rv-cell rv-cell-strong' }, s2);
    RV.el('rect', { x: 1, y: 1 + ch * 0.5, width: cw - 2, height: ch * 0.3, class: 'rv-afternoon' }, s2);
    RV.txt(s2, 1, 40, '16 Oct', 'rv-lab', 'start'); RV.el('line', { x1: cw + 2, y1: 1 + ch * 0.65, x2: cw + 14, y2: 1 + ch * 0.65, class: 'rv-hair' }, s2); RV.txt(s2, cw + 18, 1 + ch * 0.65 + 4, 'afternoon', 'rv-lab rv-muted', 'start');
    // the unit each method makes: named once, here
    a.appendChild(RV.html('p', { class: 'rv-keyunit' }, '<span class="unit-mark dot" aria-hidden="true"></span> a moment I noticed or remembered a camera'));
    b.appendChild(RV.html('p', { class: 'rv-keyunit' }, '<span class="unit-mark tick" aria-hidden="true"></span> a camera I found by looking'));
    K[0].querySelector('.key-label').after(a); K[1].querySelector('.key-label').after(b);
  }

  /* ---------- 02 · first pass: the strip's dots are the same records as the route's dots ---------- */
  function firstPass() {
    const tag = () => RV.$$('#date-strip .day-cell.has').forEach((c) => {
      const list = byDate(c.dataset.day);
      RV.$$('.day-dots i', c).forEach((i, k) => { if (list[k]) i.dataset.entry = list[k].id; });
    });
    tag();
    RV.onStep('first', (step) => {
      const sec = step >= 0 && D.sections[step] ? D.sections[step].id : null;
      RV.$$('#date-strip .day-dots i[data-entry]').forEach((i) => {
        const e = D.entries.find((x) => x.id === i.dataset.entry);
        i.classList.toggle('rv-here', !!sec && e.section === sec);
        i.classList.toggle('rv-else', !!sec && e.section !== sec);
      });
    });
  }

  /* ---------- notation 1 · no diary record: an open dashed band on the diary row, labelled where it first appears ---------- */
  function noRecordBands(svg) {
    RV.$$('.rv-nr', svg).forEach((n) => n.remove());
    const o = svg.classList.contains('route-v') ? 'v' : 'h', L = RV.layout(o), sp = RV.spans(L.len);
    const g = RV.el('g', { class: 'rv-nr', 'aria-hidden': 'true' }, svg);
    let first = true;
    for (const s of sp) {
      if (RV.route.some((e) => e.section === s.id)) continue;
      if (o === 'h') {
        const p = L.P(s.a + 5, L.diaryOff);
        RV.el('rect', { x: p.x, y: p.y - 9, width: s.b - s.a - 10, height: 18, class: 'rv-openband' }, g);
        if (first) RV.txt(g, (L.P(s.a).x + L.P(s.b).x) / 2, p.y - 15, 'no record', 'rv-lab rv-muted', 'middle');
      } else {
        const p = L.P(s.a + 5, L.diaryOff);
        RV.el('rect', { x: p.x - 9, y: p.y, width: 18, height: s.b - s.a - 10, class: 'rv-openband' }, g);
        if (first) RV.txt(g, p.x + 16, (L.P(s.a).y + L.P(s.b).y) / 2 + 4, 'no record', 'rv-lab rv-muted', 'start');
      }
      first = false;
    }
  }

  /* ---------- 02 · one camera, three records: the drawing is the common referent ---------- */
  function convergence() {
    const n = RV.narrow(), W = n ? 340 : 620, x0 = 24, x1 = W - 24, yAx = n ? 156 : 140, H = yAx + (n ? 44 : 34);
    const X = (iso) => x0 + (x1 - x0) * RV.dayIndex(iso) / 29;
    const near = RV.route.filter((e) => e.section === 'S01');
    const three = near.filter((e) => e.movingCamera).sort((a, b) => a.movingCamera - b.movingCamera);
    const others = near.filter((e) => !e.movingCamera);
    const box = RV.newBlock('figure', 'O4 · one camera', 'rv-converge');
    const s = RV.svg(box, W, H, 'Five camera records near home on a 30-day line. Lines join the records of 16, 20 and 30 September to one camera. The records of 7 and 10 October have no line: my notes do not establish which camera they were.');
    RV.el('line', { x1: x0, y1: yAx, x2: x1, y2: yAx, class: 'rv-hair rv-faint' }, s);
    const xt = (X(three[0].date) + X(three[2].date)) / 2, iw = n ? 34 : 40, ih = iw * CAMERA.h / CAMERA.w;
    RV.el('image', { href: CAMERA.src, x: xt - iw / 2, y: 4, width: iw, height: ih }, s);
    RV.txt(s, xt + iw / 2 + 8, 22, 'one camera', 'rv-lab', 'start');
    const leaders = three.map((e) => RV.el('path', { d: `M${X(e.date)},${yAx - 9} L${xt},${ih + 8}`, class: 'rv-leader rv-solid', pathLength: 1 }, s));
    near.forEach((e, k) => {
      const g = RV.el('g', { class: 'mark rv-cmark', 'data-entry': e.id, role: 'button', tabindex: '0', 'aria-label': label(e) }, s);
      RV.el('circle', { cx: X(e.date), cy: yAx, r: 12, class: 'hit' }, g);
      RV.el('circle', { cx: X(e.date), cy: yAx, r: 10.5, class: 'sel-ring' }, g);
      RV.ring(g, X(e.date), yAx, e, 6.5);
      RV.txt(s, X(e.date), yAx + 24 + (n && k % 2 ? 13 : 0), RV.short(e.date), 'rv-lab', 'middle');
    });
    const ox = others.map((e) => X(e.date)), mid = (Math.min(...ox) + Math.max(...ox)) / 2;
    const lx = n ? x1 : mid, la = n ? 'end' : 'middle';
    RV.txt(s, lx, yAx - 40, 'which camera:', 'rv-lab rv-muted', la);
    RV.txt(s, lx, yAx - 26, 'not established in my notes', 'rv-lab rv-muted', la);
    RV.$('.moving .moving-lede').after(box);
    if (!RV.reduce()) { leaders.forEach((l) => l.classList.add('rv-draw')); RV.inView(box, () => leaders.forEach((l, i) => setTimeout(() => l.classList.add('rv-drawn'), 200 + i * 350))); }
  }

  /* ---------- 03 · the diary: the 21 records keep their identity through three arrangements ---------- */
  function diary() {
    const LAST = RV.away.map((e) => e.date).sort().pop();                    // 19 Sep: the last record away from the route
    const CAP = [
      'By date: all 21 camera records, 16 Sep – 15 Oct.',
      `By where: 13 on my route, 8 elsewhere. After ${RV.short(LAST)}, every record is on my route. When I narrowed the project is not recorded.`,
      'On my route: the 13 records the comparison uses, placed by section. The other 8 stay where they were, by date.'
    ];
    const fig = RV.newBlock('figure', 'O5 · the diary in three steps', 'rv-arr rv-diary3');
    fig.innerHTML = `<div class="rv-arr-ctl" role="group" aria-label="Arrange the 21 camera records">${['1 · By date', '2 · By where', '3 · On my route'].map((t, i) => `<button type="button" class="rv-btn" data-s="${i}" aria-pressed="false">${t}</button>`).join('')}</div>
      <p class="rv-cap" aria-live="polite"></p><div class="rv-arr-stage"></div>
      <figcaption class="rv-diary-notes"><span>A blank day means I recorded nothing that day. It doesn’t mean I saw no cameras or didn’t travel.</span><span>27 September: from this date I also noted the route section and journey at the time of each record.</span></figcaption>`;
    RV.$('#diary .calendar-fig').before(fig);
    const stage = RV.$('.rv-arr-stage', fig), cap = RV.$('.rv-cap', fig);
    let G, svg, state = 0;
    const LAYERS = { days: [0, 1, 2], m27: [0, 1], lanes: [1], away: [1, 2], last: [1, 2], route: [2] };
    const stack = (e, scoped) => RV.entries.filter((o) => o.date === e.date && (!scoped || !!o.section === !!e.section) && o.id < e.id).length;
    function geo(v) {
      if (!v) {
        const col = (i) => 300 + i * 27.5, yA = 112, yR = 202, rY = 372, route = RV.spans(800, 300);
        return { v, W: 1200, H: 424, col, pos(e, s) {
          const i = RV.dayIndex(e.date);
          if (s === 0) return [col(i), yR - stack(e, false) * 17];
          if (!e.section) return [col(i), yA - stack(e, true) * 17];
          if (s === 1) return [col(i), yR - stack(e, true) * 17];
          const sp = route.find((q) => q.id === e.section);
          if (e.at !== undefined) return [sp.a + (sp.b - sp.a) * e.at - (e.at === 1 ? 8 : 0), rY - 26];
          const k = RV.route.filter((o) => o.section === e.section && o.at === undefined && o.id < e.id).length;
          return [(sp.a + sp.b) / 2, rY - 26 - k * 17];
        }, yA, yR, rY, route };
      }
      const row = (i) => 112 + i * 24, xA = 112, xR = 200, rX = 318, route = RV.spans(row(29) - row(0), row(0));
      return { v, W: 400, H: row(29) + 40, row, pos(e, s) {
        const i = RV.dayIndex(e.date);
        if (s === 0) return [xR + stack(e, false) * 17, row(i)];
        if (!e.section) return [xA + stack(e, true) * 17, row(i)];
        if (s === 1) return [xR + stack(e, true) * 17, row(i)];
        const sp = route.find((q) => q.id === e.section);
        if (e.at !== undefined) return [rX + 26, sp.a + (sp.b - sp.a) * e.at - (e.at === 1 ? 8 : 0)];
        const k = RV.route.filter((o) => o.section === e.section && o.at === undefined && o.id < e.id).length;
        return [rX + 26 + k * 17, (sp.a + sp.b) / 2];
      }, xA, xR, rX, route };
    }
    const layer = (name) => RV.el('g', { class: 'rv-layer', 'data-layer': name }, svg);
    const routeLine = (R, horizontal, at, route) => {
      for (const s of route) { const c = horizontal ? { x1: s.a, y1: at, x2: s.b, y2: at } : { x1: at, y1: s.a, x2: at, y2: s.b }; RV.el('line', { ...c, class: `seg seg-${s.mode}` }, R); }
      const a = route[0].a, b = route[route.length - 1].b;
      const p0 = horizontal ? [a, at] : [at, a], p1 = horizontal ? [b, at] : [at, b];
      RV.el('circle', { cx: p0[0], cy: p0[1], r: 7, class: 'start-ring' }, R); RV.el('circle', { cx: p0[0], cy: p0[1], r: 3, class: 'end-cap' }, R);
      RV.el('rect', { x: p1[0] - 6, y: p1[1] - 6, width: 12, height: 12, class: 'end-cap' }, R);
    };
    function drawH() {
      const { col, yA, yR, rY, route } = G;
      const Ld = layer('days');
      RV.days.forEach((iso, i) => { const d = RV.parse(iso), has = RV.entries.some((e) => e.date === iso);
        RV.txt(Ld, col(i), 232, String(d.getUTCDate()), 'rv-dnum' + (has ? '' : ' rv-blank'), 'middle');
        if (i === 0 || d.getUTCDate() === 1) RV.txt(Ld, col(i), 248, RV.MONTHS[d.getUTCMonth()].toLowerCase(), 'rv-lab', 'middle'); });
      const M = layer('m27'), x27 = col(RV.dayIndex('2026-09-27')) - 13.75;
      RV.el('line', { x1: x27, y1: 34, x2: x27, y2: 218, class: 'rv-rule rv-faintrule' }, M);
      RV.txt(M, x27 + 6, 30, '27 Sep · I begin noting section and journey', 'rv-lab', 'start');
      const N = layer('lanes');
      RV.el('rect', { x: col(0) - 16, y: yR - 52, width: col(29) - col(0) + 32, height: 66, class: 'rv-lane' }, N);
      RV.txt(N, col(0) - 28, yR + 4, 'on my route · 13', 'rv-lab', 'end');
      const A = layer('away');
      RV.el('rect', { x: col(0) - 16, y: yA - 76, width: col(29) - col(0) + 32, height: 90, class: 'rv-lane' }, A);
      RV.txt(A, col(0) - 28, yA + 4, 'away from my route · 8', 'rv-lab', 'end');
      const T = layer('last'), li = RV.dayIndex(LAST);
      RV.txt(T, col(li) + 16, yA + 4, `${RV.short(LAST)} · last away record`, 'rv-lab rv-muted', 'start');
      const R = layer('route');
      routeLine(R, true, rY, route);
      route.forEach((s, k) => RV.txt(R, (s.a + s.b) / 2, rY + 24 + (k % 2) * 14, s.short.toLowerCase(), 'sec-name', 'middle'));
      RV.txt(R, route[0].a - 14, rY + 4, 'home', 'end-label', 'end'); RV.txt(R, route[route.length - 1].b + 14, rY + 4, 'office', 'end-label', 'start');
      RV.txt(R, col(0) - 28, rY - 52, 'on my route · 13', 'rv-lab', 'end');
    }
    function drawV() {
      const { row, xA, xR, rX, route } = G;
      const Ld = layer('days');
      RV.days.forEach((iso, i) => { const d = RV.parse(iso), has = RV.entries.some((e) => e.date === iso);
        RV.txt(Ld, 58, row(i) + 4, String(d.getUTCDate()), 'rv-dnum' + (has ? '' : ' rv-blank'), 'end');
        if (i === 0 || d.getUTCDate() === 1) RV.txt(Ld, 6, row(i) + 4, RV.MONTHS[d.getUTCMonth()].toLowerCase(), 'rv-lab', 'start'); });
      const M = layer('m27'), y27 = row(RV.dayIndex('2026-09-27')) - 12;
      RV.el('line', { x1: 64, y1: y27, x2: 396, y2: y27, class: 'rv-rule rv-faintrule' }, M);
      RV.txt(M, 396, y27 - 6, '27 Sep · I begin noting section and journey', 'rv-lab', 'end');
      const N = layer('lanes');
      RV.el('rect', { x: xR - 16, y: row(0) - 16, width: 120, height: row(29) - row(0) + 32, class: 'rv-lane' }, N);
      RV.txt(N, xR - 12, 92, 'on my route', 'rv-lab', 'start');
      const A = layer('away');
      RV.el('rect', { x: xA - 16, y: row(0) - 16, width: 80, height: row(29) - row(0) + 32, class: 'rv-lane' }, A);
      RV.txt(A, xA - 12, 78, 'away from', 'rv-lab', 'start'); RV.txt(A, xA - 12, 92, 'my route', 'rv-lab', 'start');
      const T = layer('last'), li = RV.dayIndex(LAST);
      RV.txt(T, xA - 12, row(li) + 26, `${RV.short(LAST)}: last`, 'rv-lab rv-muted', 'start'); RV.txt(T, xA - 12, row(li) + 40, 'away record', 'rv-lab rv-muted', 'start');
      const R = layer('route');
      routeLine(R, false, rX, route);
      route.forEach((s) => RV.txt(R, rX - 14, (s.a + s.b) / 2 + 4, s.short.toLowerCase(), 'sec-name', 'end'));
      RV.txt(R, rX - 12, 78, 'my route,', 'rv-lab', 'start'); RV.txt(R, rX - 12, 92, 'by section', 'rv-lab', 'start');
    }
    function render() {
      G = geo(RV.narrow()); stage.innerHTML = '';
      svg = RV.svg(stage, G.W, G.H); svg.removeAttribute('aria-hidden'); svg.setAttribute('role', 'group'); svg.setAttribute('aria-label', 'The 21 camera records of the diary');
      (G.v ? drawV : drawH)();
      const dots = RV.el('g', {}, svg);
      for (const e of RV.entries) {
        const g = RV.el('g', { class: 'rv-rec mark', tabindex: '0', role: 'button', 'data-entry': e.id, 'aria-label': label(e) }, dots);
        RV.el('circle', { r: 11, class: 'hit' }, g); RV.el('circle', { r: 10.5, class: 'sel-ring' }, g); RV.el('circle', { r: 6.5, class: RV.dotClass(e) }, g);
      }
      set(state, true);
    }
    function set(s, instant) {
      state = s; cap.textContent = CAP[s];
      RV.$$('[data-s]', fig).forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.s) === s)));
      RV.$$('.rv-layer', svg).forEach((l) => l.classList.toggle('on', LAYERS[l.dataset.layer].includes(s)));
      RV.$$('.rv-rec', svg).forEach((g) => {
        const e = RV.entries.find((x) => x.id === g.dataset.entry), [x, y] = G.pos(e, s);
        g.style.transitionDelay = instant || RV.reduce() || !e.section ? '0ms' : `${RV.dayIndex(e.date) * 14}ms`;
        if (instant) { g.style.transition = 'none'; g.getBoundingClientRect(); }
        g.style.transform = `translate(${x}px, ${y}px)`;
        if (instant) requestAnimationFrame(() => { g.style.transition = ''; });
      });
    }
    fig.addEventListener('click', (ev) => { const b = ev.target.closest('[data-s]'); if (b) set(Number(b.dataset.s)); });
    let was = RV.narrow(); window.addEventListener('resize', () => { if (RV.narrow() !== was) { was = RV.narrow(); render(); } });
    render();
  }

  /* ---------- 03 · elevator: a line that stops, and a line that never begins ---------- */
  function elevator() {
    const n = RV.narrow(), W = n ? 300 : 340, xs = [8, W / 2, W - 8], y = 18;
    const pre = RV.newBlock('div', 'O6 · notation', 'rv-seq');
    let s = RV.svg(pre, W, 50, 'In order: I was doing something, looked up, stopped.');
    RV.el('line', { x1: xs[0], y1: y, x2: xs[2], y2: y, class: 'rv-stave' }, s);
    RV.el('line', { x1: xs[0], y1: y - 7, x2: xs[0], y2: y + 7, class: 'rv-mark' }, s);
    RV.el('line', { x1: xs[1], y1: y - 9, x2: xs[1], y2: y + 9, class: 'rv-mark' }, s);
    RV.el('line', { x1: xs[2], y1: y - 11, x2: xs[2], y2: y + 11, class: 'rv-mark rv-heavy' }, s);
    RV.txt(s, xs[0], y + 26, 'doing something', 'rv-lab', 'start'); RV.txt(s, xs[1], y + 26, 'looked up', 'rv-lab', 'middle'); RV.txt(s, xs[2], y + 26, 'stopped', 'rv-lab', 'end');
    const now = RV.newBlock('div', 'O6 · notation', 'rv-seq');
    s = RV.svg(now, W, 50, 'In order: remembered the camera, then held back. The action did not begin, so no line is drawn.');
    RV.el('line', { x1: xs[0], y1: y - 9, x2: xs[0], y2: y + 9, class: 'rv-mark' }, s);
    RV.txt(s, xs[0], y + 26, 'remembered the camera', 'rv-lab', 'start');
    RV.txt(s, xs[2], y + 4, 'held back: did not begin', 'rv-lab', 'end');
    RV.$('.moment-recollection .sequence').after(pre);
    RV.$('.elevator-pair .moment:nth-child(2) .sequence').after(now);
    const key = RV.html('p', { class: 'rv-keyline rv-new', 'data-rv': 'O6 · key' }, 'Left to right: order only, not duration.');
    RV.$('.elevator .elevator-pair').after(key);
  }

  /* ---------- 04 · the gate: her question is the hinge ---------- */
  function gate() {
    const g = RV.$('#look-gate'), h = RV.$('#h-look', g), fig = RV.$('#look-again .reflection'), body = RV.$('.gate-body', g);
    fig.classList.add('rv-new', 'rv-moved'); fig.dataset.rv = 'O7 · moved into the gate';
    g.insertBefore(fig, h); g.insertBefore(body, h);
  }

  /* ---------- 04 · the audit: the way back drawn as recorded, with each absence named ---------- */
  function auditRoute(svg) {
    RV.$$('.rv-back', svg).forEach((n) => n.remove());
    const layer = RV.$('.layer-audit', svg); if (!layer) return;
    const o = svg.classList.contains('route-v') ? 'v' : 'h', L = RV.layout(o), sp = RV.spans(L.len), id = (k) => sp.find((s) => s.id === k);
    const s2 = id('S02'), s3 = id('S03'), s4 = id('S04'), s9 = id('S09');
    // S02, at the walk: nothing placed in this section (the 4 in the row below may belong here)
    const n2 = RV.el('g', { class: 'a-sec rv-back', 'data-step': 1, 'aria-hidden': 'true' }, layer);
    if (o === 'h') { const p = L.A((s2.a + s2.b) / 2, L.auditA + 4); RV.txt(n2, p.x, p.y, 'none placed', 'state-text', 'middle'); }
    else { const p = L.A((s2.a + s2.b) / 2, L.auditA - 8); RV.txt(n2, p.x, p.y + 4, 'none placed', 'state-text', 'start'); }
    // coming back: 25 from the tram as one undivided group beside the tram stretch, never under a stretch
    const back = RV.el('g', { class: 'a-sec rv-back', 'data-step': 9 }, layer);
    const gr = RV.el('g', { class: 'agroup', role: 'button', tabindex: '-1', 'data-group': 'G-010', 'aria-label': 'G-010: 25 cameras counted on the tram coming back. One count for the whole stretch; positions not recorded. Open details.' }, back);
    const tick = (x1, y1, x2, y2) => RV.el('line', { x1, y1, x2, y2, class: 'tick' }, gr);
    if (o === 'h') {
      // as in the tram diagram and chapter 05: a bracket for the whole stretch, a dotted leader, one boxed total off the line
      const yb = L.A(0, 126).y, yc = L.A(0, L.auditB).y, a = L.A(s3.a + 6).x, b = L.A(s3.b - 6).x, bx = L.A(s4.a).x + 22, bw = 196;
      RV.el('path', { d: `M${a},${yb - 6} L${a},${yb} L${b},${yb} L${b},${yb - 6}`, class: 'bracket' }, back);
      RV.el('path', { d: `M${b},${yb} L${b + 10},${yc} L${bx},${yc}`, class: 'leader' }, back);
      RV.el('rect', { x: bx, y: yc - 15, width: bw, height: 30, class: 'field field-agg' }, gr);
      RV.txt(gr, bx + 10, yc + 6, '25', 'a-count', 'start');
      for (let k = 0; k < 25; k++) { const x = bx + 46 + Math.floor(k / 5) * 29 + (k % 5) * 4; tick(x, yc - 8, x, yc + 8); }
      RV.txt(back, bx, yc + 34, 'coming back · one count for the whole stretch', 'a-label', 'start');
      const c = L.A(s9.b).x;
      RV.txt(back, c, yc + 2, 'rest of the way back:', 'a-label', 'end'); RV.txt(back, c, yc + 18, 'not documented', 'a-label', 'end');
    } else {
      const xb = 352, xt = 378, a = L.A(s3.a + 6).y, b = L.A(s3.b - 6).y;
      RV.el('path', { d: `M${xb + 6},${a} L${xb},${a} L${xb},${b} L${xb + 6},${b}`, class: 'bracket' }, back);
      const h = 5 * 16 + 4 * 10, y0 = (a + b) / 2 - h / 2;
      for (let k = 0; k < 25; k++) { const y = y0 + Math.floor(k / 5) * 26 + (k % 5) * 4; tick(xt - 7, y, xt + 7, y); }
      RV.el('rect', { x: xt - 12, y: y0 - 8, width: 24, height: h + 16, class: 'hit' }, gr);
      const t = RV.txt(back, 396, (a + b) / 2, '25 coming back · one count', 'a-label', 'middle'); t.setAttribute('transform', `rotate(-90 396 ${(a + b) / 2})`);
      const m = (L.A(s4.a).y + L.A(s9.b).y) / 2;
      const u = RV.txt(back, 392, m, 'rest of the way back: not documented', 'a-label', 'middle'); u.setAttribute('transform', `rotate(-90 392 ${m})`);
    }
    const st = window.IOMS_STATE ? window.IOMS_STATE() : null, open = document.querySelector('#journey-look .a-sec.shown');
    if (st && open) [n2, back].forEach((g) => g.classList.toggle('shown', Number(g.dataset.step) <= st.lookStep));
  }

  /* ---------- 05 · the difference: where each record gathers, said on the figure (desktop) ---------- */
  function compareMarks(svg) {
    RV.$$('.rv-where', svg).forEach((n) => n.remove());
    if (svg.classList.contains('compare-v')) return;                       // phone: the two sentences stay under the figure
    const sp = RV.spans(900), X = (d) => 170 + d, sec = (k) => sp.find((s) => s.id === k);
    // read the drawn coordinates (the chapter can still be hidden behind Look Again, so no layout measures)
    const ys = (sel) => RV.$$(sel, svg).flatMap((n) => ['y', 'y1', 'y2', 'cy'].filter((k) => n.hasAttribute(k)).map((k) => Number(n.getAttribute(k)) + (k === 'y' && n.hasAttribute('height') ? Number(n.getAttribute('height')) : 0) - (k === 'cy' ? Number(n.getAttribute('r')) : 0)));
    const dy = { y0: Math.min(...ys('[data-entry] circle')) }, ay = { y1: Math.max(...ys('[data-group] line, [data-group] rect'), ...RV.$$('text', svg).filter((t) => /not placed/.test(t.textContent)).map((t) => Number(t.getAttribute('y')))) };
    const g = RV.el('g', { class: 'rv-where', 'aria-hidden': 'true' }, svg);
    const br = (a, b, y, up) => RV.el('path', { d: `M${X(a)},${y + (up ? 6 : -6)} L${X(a)},${y} L${X(b)},${y} L${X(b)},${y + (up ? 6 : -6)}`, class: 'rv-hair' }, g);
    const yt = dy.y0 - 30;
    br(sec('S01').a + 4, sec('S01').b - 4, yt, true); br(sec('S08').a + 4, sec('S09').b - 4, yt, true);
    RV.txt(g, X(sec('S01').a + 4), yt - 6, 'my diary: near home', 'rv-lab', 'start');
    RV.txt(g, X(sec('S09').b - 4), yt - 6, 'and at the office', 'rv-lab', 'end');
    const yb = ay.y1 + 16;
    br(sec('S03').a + 4, sec('S07').b - 4, yb, false);
    RV.txt(g, (X(sec('S03').a) + X(sec('S07').b)) / 2, yb + 16, 'looking on purpose: most of the placed cameras', 'rv-lab', 'middle');
    const vb = svg.getAttribute('viewBox').split(' ').map(Number);
    if (yt - 20 < vb[1] || yb + 24 > vb[1] + vb[3]) { const top = Math.min(vb[1], yt - 22), bot = Math.max(vb[1] + vb[3], yb + 26); svg.setAttribute('viewBox', `${vb[0]} ${top} ${vb[2]} ${bot - top}`); }
  }

  /* ---------- 06 · ending: an image she made, beside a frame for images she cannot see ---------- */
  function endingFigure() {
    const box = RV.newBlock('div', `O11 · ending ${ending()}`, 'rv-pair');
    const iw = 96, ih = iw * CAMERA.h / CAMERA.w;
    box.innerHTML = `<figure class="rv-pair-a"><div class="rv-pair-frame"><img src="${CAMERA.src}" width="${CAMERA.w}" height="${CAMERA.h}" alt="My ink drawing of a security camera." style="width:${iw}px;height:${ih}px"></div><figcaption>a camera · my drawing</figcaption></figure>
      <figure class="rv-pair-b" aria-label="An empty frame. Any image the camera may have made of me is not visible to me; whether one exists is not known."><svg viewBox="0 0 160 160" class="rv-svg" aria-hidden="true" focusable="false">${[[6, 6, 1, 1], [154, 6, -1, 1], [6, 154, 1, -1], [154, 154, -1, -1]].map(([x, y, dx, dy]) => `<path d="M${x},${y + dy * 18} L${x},${y} L${x + dx * 18},${y}" class="rv-corner"/>`).join('')}</svg><figcaption>of me, if any · unseen</figcaption></figure>`;
    RV.$('.ending-last').before(box);
  }

  /* ---------- run ---------- */
  RV.def('inta', { post: run }); RV.def('intb', { post: run }); RV.def('intc', { post: run });
  function run() {
    document.documentElement.classList.add('rv-int', `rv-int-e${ending()}`);
    if (on('o2') || on('o5')) identity();
    if (on('o1')) opening();
    if (on('o2')) firstPass();
    if (on('o3')) RV.onRender('#route-first', noRecordBands);
    if (on('o4')) convergence();
    if (on('o5')) diary();
    if (on('o6')) elevator();
    if (on('o7')) gate();
    if (on('o8')) RV.onRender('#route-look', auditRoute);
    if (on('o10')) RV.onRender('#compare', compareMarks);
    if (on('o11')) endingFigure();
  }
})();
