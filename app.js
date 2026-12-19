/* Images of Me, Somewhere · web essay. No dependencies. Works from file://. */
(function () {
  'use strict';
  const D = window.IOMS;
  const NS = 'http://www.w3.org/2000/svg';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isNarrow = () => window.matchMedia('(max-width: 760px)').matches;

  const entries = D.entries;
  const byId = Object.fromEntries(entries.map((e) => [e.id, e]));
  const auditById = Object.fromEntries(D.audit.map((g) => [g.id, g]));
  const secById = Object.fromEntries(D.sections.map((s) => [s.id, s]));
  const secIndex = Object.fromEntries(D.sections.map((s, i) => [s.id, i]));
  const routeEntries = entries.filter((e) => e.section);
  const isAction = (e) => D.ACTION_REACTIONS.includes(e.reaction);

  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const LONG_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const parse = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)); };
  const shortDate = (iso) => { const d = parse(iso); return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`; };
  const longDate = (iso) => { const d = parse(iso); return `${WEEKDAYS[d.getUTCDay()]} ${d.getUTCDate()} ${LONG_MONTHS[d.getUTCMonth()]} 2026`; };
  const days = Array.from({ length: 30 }, (_, i) => new Date(Date.UTC(2026, 8, 16 + i)).toISOString().slice(0, 10));

  const modeText = { 'Accidental': 'Accidental: it caught my eye', 'Expected / remembered': 'Expected / remembered: I knew it was there', 'Active scanning': 'Active scanning: I was looking for one' };
  const journeyText = (e) => e.journey === 'out' ? 'On my way to work (standard commute)' : e.journey === 'home' ? 'On my way home from work (standard commute)' : (e.section ? 'At a place on my route, not on a commute' : 'Away from my route');

  const state = { selected: null, group: null, date: null, layer: 'b' };

  function dotClass(e) { return ['mark-dot', e.section ? 'on-route' : 'elsewhere', isAction(e) ? 'action' : ''].join(' ').trim(); }
  function entryLabel(e) {
    const where = e.section ? secById[e.section].name : `elsewhere, ${e.place}`;
    return `${e.id}, ${shortDate(e.date)}, ${where}. ${e.mode}. ${e.reaction}.`;
  }

  const MODE_LABEL = { walk: 'on foot', tram: 'tram 4/6', transfer: 'change', metro: 'metro M3', inside: 'inside' };

  /* ================= route geometry ================= */
  const totalW = D.sections.reduce((a, s) => a + s.w, 0);
  function sectionSpans(len) { let acc = 0; return D.sections.map((s) => { const a = acc; acc += (s.w / totalW) * len; return { ...s, a, b: acc }; }); }
  function makeLayout(orientation) {
    if (orientation === 'h') {
      const x0 = 70, len = 1060, Y = 168;
      return { o: 'h', vb: [0, 0, 1200, 360], len, P: (d, off = 0) => ({ x: x0 + d, y: Y - off }), A: (d, off = 0) => ({ x: x0 + d, y: Y + off }), diaryOff: 42, labelSecOff: 116, stopOff: 28, auditA: 74, auditB: 150 };
    }
    const y0 = 70, len = 1040, X = 142;
    return { o: 'v', vb: [0, 0, 400, 1160], len, P: (d, off = 0) => ({ x: X + off, y: y0 + d }), A: (d, off = 0) => ({ x: X + off, y: y0 + d }), diaryOff: 30, labelSecOff: -16, stopOff: -16, auditA: 92, auditB: 214 };
  }
  function el(name, attrs = {}, parent) { const n = document.createElementNS(NS, name); for (const [k, v] of Object.entries(attrs)) if (v !== null && v !== undefined) n.setAttribute(k, v); if (parent) parent.appendChild(n); return n; }
  function txt(parent, x, y, s, cls, anchor) { const t = el('text', { x, y, class: cls, 'text-anchor': anchor || 'middle' }, parent); t.textContent = s; return t; }
  function landmarkPos(spans, lm) { const s = spans.find((q) => q.id === lm.section); return s.a + (s.b - s.a) * lm.t; }
  function diaryPositions(spans) {
    const pos = {};
    for (const s of spans) {
      const list = routeEntries.filter((e) => e.section === s.id).sort((a, b) => a.date.localeCompare(b.date));
      const free = list.filter((e) => e.at === undefined);
      const pad = Math.min(14, (s.b - s.a) * 0.18);
      free.forEach((e, i) => { const n = free.length; pos[e.id] = n === 1 ? (s.a + s.b) / 2 : s.a + pad + ((s.b - s.a - 2 * pad) * i) / (n - 1); });
      list.filter((e) => e.at !== undefined).forEach((e) => { pos[e.id] = s.a + (s.b - s.a) * e.at - (e.at === 1 ? 8 : 0); });
    }
    return pos;
  }

  // The one route figure. Both layers are drawn once; the state of the chapter decides what is in view.
  function renderRoute(container, opts) {
    const L = makeLayout(isNarrow() ? 'v' : 'h');
    const spans = sectionSpans(L.len);
    container.dataset.orientation = L.o;
    container.innerHTML = '';
    if (L.o === 'h') L.vb = [0, 0, 1200, 362];
    const svg = el('svg', { viewBox: L.vb.join(' '), class: `route route-${L.o}`, role: 'group', 'aria-label': opts.label || null, focusable: 'false' });
    container.appendChild(svg);

    const s3 = spans.find((s) => s.id === 'S03');
    const ba = s3.a + (s3.b - s3.a) * 0.42, bb = s3.a + (s3.b - s3.a) * 0.58;
    if (L.o === 'h') {
      el('rect', { x: L.P(ba).x, y: 18, width: bb - ba, height: 330, class: 'river' }, svg);
      for (let k = 0; k < 6; k++) { const x = L.P(ba).x + 8 + k * ((bb - ba - 16) / 5); el('path', { d: `M${x},${84 + k * 7} q5,14 0,28 t0,28`, class: 'river-current' }, svg); el('path', { d: `M${x},${250 - k * 7} q5,14 0,28 t0,28`, class: 'river-current' }, svg); }
      txt(svg, L.P((ba + bb) / 2).x, 26, 'Danube', 'river-label'); txt(svg, L.P((ba + bb) / 2).x, 42, 'Margaret Bridge', 'stop-name small');
      txt(svg, L.P(0).x, 24, 'BUDA', 'bank-label', 'start'); txt(svg, L.P(L.len).x, 24, 'PEST', 'bank-label', 'end');
    } else {
      el('rect', { x: 0, y: L.P(ba).y, width: 400, height: bb - ba, class: 'river' }, svg);
      for (let k = 0; k < 4; k++) { const y = L.P(ba).y + 7 + k * ((bb - ba - 14) / 3); el('path', { d: `M${176 + k * 10},${y} q14,5 28,0 t28,0`, class: 'river-current' }, svg); }
      txt(svg, 8, L.P((ba + bb) / 2).y + 18, 'Danube', 'river-label', 'start');
    }
    for (const s of spans) {
      const r = L.o === 'h' ? { x: L.P(s.a).x, y: 30, width: s.b - s.a, height: 318 } : { x: 0, y: L.P(s.a).y, width: 400, height: s.b - s.a };
      el('rect', { ...r, class: 'sec-band', 'data-section': s.id }, svg);
    }
    for (const s of spans) { const a = L.P(s.a), b = L.P(s.b); el('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, class: `seg seg-${s.mode}` }, svg); }
    for (const k of [-7, 7]) { const a = L.P(ba, k), b = L.P(bb, k); el('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, class: 'deck' }, svg); }
    spans.forEach((s, i) => {
      if (i > 0) { const a = L.P(s.a, -6), b = L.P(s.a, 6); el('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, class: 'boundary' }, svg); }
      // the tram label sits before the bridge, so the river keeps its own names
      const at = s.id === 'S03' && L.o === 'h' ? s.a + (s.b - s.a) * 0.2 : (s.a + s.b) / 2;
      const p = L.P(at, L.labelSecOff);
      if (L.o === 'h') txt(svg, p.x, p.y, s.short.toUpperCase(), 'sec-name').setAttribute('data-section', s.id);
      else txt(svg, p.x, p.y + 4, s.short.toUpperCase(), 'sec-name', 'end').setAttribute('data-section', s.id);
    });
    for (const lm of D.landmarks) {
      if (lm.bridge) { if (L.o === 'v') { const p = L.P(bb + 12, 0); txt(svg, 128, p.y + 2, lm.name, 'stop-name small', 'end'); } continue; }
      const d = landmarkPos(spans, lm); const c = L.P(d);
      el('circle', { cx: c.x, cy: c.y, r: 5, class: 'stop' }, svg);
      if (L.o === 'h') {
        const p = L.P(d, -L.stopOff - (lm.row === 2 ? 20 : 0));
        const anchor = (lm.name === 'Nyugati pályaudvar' || lm.name === 'Dózsa György út' || lm.row === 2) ? 'start' : 'middle';
        txt(svg, p.x + (anchor === 'start' ? -4 : 0), p.y + 4, lm.name, 'stop-name', anchor);
      } else txt(svg, 128, c.y + 16, lm.name, 'stop-name', 'end');
    }
    const start = L.P(0), end = L.P(L.len);
    el('circle', { cx: start.x, cy: start.y, r: 9, class: 'start-ring' }, svg);
    el('circle', { cx: start.x, cy: start.y, r: 4, class: 'end-cap' }, svg);
    el('rect', { x: end.x - 7, y: end.y - 7, width: 14, height: 14, class: 'end-cap' }, svg);
    if (L.o === 'h') { txt(svg, start.x - 22, start.y + 4, 'home', 'end-label', 'end'); txt(svg, end.x + 22, end.y + 4, 'office', 'end-label', 'start'); }
    else { txt(svg, start.x, start.y - 18, 'home', 'end-label'); txt(svg, end.x, end.y + 28, 'office', 'end-label'); }

    // the diary layer: one ring per camera record, above the line
    const g = el('g', { class: 'layer-diary' }, svg);
    const pos = diaryPositions(spans);
    for (const e of routeEntries) {
      const p = L.P(pos[e.id], L.diaryOff);
      const mg = el('g', { class: 'mark', tabindex: '0', role: 'button', 'data-entry': e.id, 'data-section': e.section, 'data-date': e.date, 'aria-label': entryLabel(e) + ' Open details.' }, g);
      el('circle', { cx: p.x, cy: p.y, r: 14, class: 'hit' }, mg);
      el('circle', { cx: p.x, cy: p.y, r: 11, class: 'sel-ring' }, mg);
      el('circle', { cx: p.x, cy: p.y, r: 6.5, class: dotClass(e) }, mg);
      el('title', {}, mg).textContent = entryLabel(e);
    }
    drawAudit(svg, L, spans);
    // the tram detail opens from the tram segment itself, once there is something to detail
    {
      const tg = el('g', { class: 'tram-open', role: 'button', tabindex: '-1', 'data-tram': '1', 'aria-label': 'Tram 4/6 in both directions: open the detail' }, svg);
      const p = L.o === 'h' ? L.P(s3.a + (s3.b - s3.a) * 0.2, L.labelSecOff - 18) : L.P((s3.a + s3.b) / 2, L.labelSecOff);
      const w = 84; el('rect', L.o === 'h' ? { x: p.x - w / 2, y: p.y - 15, width: w, height: 22, class: 'hit' } : { x: p.x - w, y: p.y + 8, width: w, height: 22, class: 'hit' }, tg);
      if (L.o === 'h') txt(tg, p.x, p.y, 'both ways +', 'tram-open-label'); else txt(tg, p.x, p.y + 23, 'both ways +', 'tram-open-label', 'end');
    }
    const w = el('g', { class: 'walker', 'aria-hidden': 'true' }, svg);
    el('circle', { r: 17, class: 'walker-halo' }, w);
    el('circle', { r: 13, class: 'walker-bg' }, w);
    el('circle', { cx: 0.5, cy: -6.5, r: 2.4, class: 'walker-head' }, w);
    el('path', { d: 'M0.5 -3.6 L-0.6 3.2 M-0.6 3.2 L-4.2 9 M-0.6 3.2 L3.4 8.6 M0.2 -2 L-4 1.6 M0.2 -2 L4.6 0.4', class: 'walker-body' }, w);
    return { L, spans, svg };
  }

  // A seeded generator: ticks counted but not sorted by place fall the same way on every load.
  const rng = (seed) => () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };

  // Audit layer: one group per section so it can be revealed as the figure reaches it.
  function drawAudit(svg, L, spans) {
    const layer = el('g', { class: 'layer-audit' }, svg);
    const gap = 6;
    const groupG = (gr, parent) => el('g', { class: 'agroup', tabindex: '-1', role: 'button', 'data-group': gr.id, 'aria-label': `${gr.id}: ${gr.count} ${gr.count === 1 ? 'camera' : 'cameras'}, ${gr.where}. Open details.` }, parent);
    const ticks = (parent, d0, count, off, cls) => { for (let i = 0; i < count; i++) { const d = d0 + i * gap, a = L.A(d, off - 9), b = L.A(d, off + 9); el('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, class: cls }, parent); } };
    const hit = (parent, d0, w, off) => el('rect', Object.assign(L.o === 'h' ? { x: L.A(d0 - 6).x, y: L.A(0, off - 14).y, width: w + 12, height: 28 } : { x: L.A(0, off - 14).x, y: L.A(d0 - 6).y, width: 28, height: w + 12 }, { class: 'hit' }), parent);
    const bracket = (parent, d1, d2, off, dashed) => { const a = L.A(d1, off), b = L.A(d2, off), a2 = L.A(d1, off - 6), b2 = L.A(d2, off - 6); el('path', { d: `M${a2.x},${a2.y} L${a.x},${a.y} L${b.x},${b.y} L${b2.x},${b2.y}`, class: 'bracket' + (dashed ? ' dashed' : '') }, parent); };
    const width = (counts) => counts.reduce((a, c) => a + (c - 1) * gap, 0) + (counts.length - 1) * 12;
    spans.forEach((s, i) => {
      const sg = el('g', { class: 'a-sec', 'data-step': i }, layer);
      const groups = D.audit.filter((q) => q.section === s.id && q.part !== 'return');
      if (s.id === 'S03') {
        for (const part of s.parts) {
          const gr = groups.find((q) => q.part === part.id);
          const pa = s.a + (s.b - s.a) * part.a, pb = s.a + (s.b - s.a) * part.b, w = (gr.count - 1) * gap, d0 = (pa + pb) / 2 - w / 2;
          const gg = groupG(gr, sg); ticks(gg, d0, gr.count, L.auditA, 'tick'); hit(gg, d0, w, L.auditA);
          bracket(sg, pa + 4, pb - 4, L.auditA + 16, false);
          const name = part.id === 'pest' ? 'Pest side' : part.id === 'bridge' ? (L.o === 'h' ? 'bridge' : 'on bridge') : 'before bridge';
          if (L.o === 'h') { const p = L.A((pa + pb) / 2, L.auditA + 32); txt(sg, p.x, p.y, `${gr.count} · ${name}`, 'a-label'); }
          else { const p = L.A(pa + 4, L.auditA + 28); txt(sg, p.x, p.y + 10, `${gr.count} ${name}`, 'a-label', 'start'); }
        }
        return;
      }
      if (groups.length) {
        let d = (s.a + s.b) / 2 - width(groups.map((q) => q.count)) / 2;
        for (const gr of groups) { const gg = groupG(gr, sg); const w = (gr.count - 1) * gap; ticks(gg, d, gr.count, L.auditA, 'tick'); hit(gg, d, w, L.auditA); d += w + 12; }
        const total = groups.reduce((a, g) => a + g.count, 0);
        const p = L.o === 'h' ? L.A((s.a + s.b) / 2, L.auditA + 30) : L.A((s.a + s.b) / 2, L.auditA + 22);
        txt(sg, p.x, p.y + (L.o === 'h' ? 0 : 4), String(total), 'a-count', L.o === 'h' ? 'middle' : 'start');
      }
      if (D.sectionStates[s.id] === 'looked') {
        const a = s.a + 4, b = s.b - 4;
        const r = L.o === 'h' ? { x: L.A(a).x, y: L.A(0, L.auditA - 13).y, width: b - a, height: 26 } : { x: L.A(0, L.auditA - 12).x, y: L.A(a).y, width: 96, height: b - a };
        const st = el('g', { class: 'state', role: 'img', 'aria-label': `${s.name}: looked, no new cameras` }, sg);
        el('rect', { ...r, class: 'state-looked' }, st);
        if (L.o === 'h') txt(st, r.x + r.width / 2, r.y + 17, r.width > 160 ? 'looked · nothing new' : 'looked', 'state-text');
        else txt(st, r.x + 10, r.y + r.height / 2 + 4, 'looked', 'state-text', 'start');
      }
    });
    // Groups that can't be placed in S01 or S02: own row, revealed when I reach the walk (step 1).
    const s1 = spans[0], s2 = spans[1];
    const ug = el('g', { class: 'a-sec a-unresolved', 'data-step': 1 }, layer);
    const un = D.audit.filter((q) => q.section === 'S01|S02');
    let d = (s1.a + s2.b) / 2 - width(un.map((q) => q.count)) / 2;
    for (const gr of un) { const gg = groupG(gr, ug); const w = (gr.count - 1) * gap; ticks(gg, d, gr.count, L.auditB, 'tick unresolved'); hit(gg, d, w, L.auditB); d += w + 12; }
    if (L.o === 'h') { bracket(ug, s1.a + 6, s2.b - 6, L.auditB + 16, true); const p = L.A((s1.a + s2.b) / 2, L.auditB + 34); txt(ug, p.x, p.y, '4 · near home or the walk, not placed', 'a-label'); }
    else { bracket(ug, s1.a + 6, s2.b - 6, L.auditB - 26, true); const p = L.A(s1.a, 0); txt(ug, 392, p.y - 36, '4 not placed:', 'a-label', 'end'); txt(ug, 392, p.y - 20, 'near home or the walk', 'a-label', 'end'); }
    // 25 counted coming back on the tram: one total for the whole stretch, so the ticks lie loose along it, not sorted by place
    const s3 = spans.find((s) => s.id === 'S03'), back = D.audit.find((q) => q.part === 'return');
    const rg = el('g', { class: 'a-sec a-return', 'data-step': 9 }, layer);
    const gg = groupG(back, rg); gg.setAttribute('aria-label', `${back.id}: 25 cameras counted from the tram coming back, one total for the whole stretch, locations not recorded. Open details.`);
    const r = rng(7);
    if (L.o === 'h') {
      const a = L.A(s3.a + 4).x, b = L.A(s3.b - 4).x, y = L.A(0, 122).y, step = (b - a - 8) / 25;
      el('path', { d: `M${a},${y - 6} L${a},${y} L${b},${y} L${b},${y - 6}`, class: 'bracket whole' }, gg);
      for (let i = 0; i < 25; i++) {
        const cx = a + 4 + step * (i + 0.5) + (r() - 0.5) * step * 0.7, cy = y + 10 + r() * 14, an = (25 + r() * 50) * (r() < 0.5 ? -1 : 1) * Math.PI / 180;
        el('line', { x1: cx - Math.sin(an) * 7, y1: cy - Math.cos(an) * 7, x2: cx + Math.sin(an) * 7, y2: cy + Math.cos(an) * 7, class: 'tick loose' }, gg);
      }
      el('rect', { x: a, y: y - 8, width: b - a, height: 44, class: 'hit' }, gg);
      txt(rg, b, y + 50, '25 · coming back, locations not recorded', 'a-label', 'end');
    } else {
      const top = L.A(s3.a + 4).y, bot = L.A(s3.b - 4).y, bx = 352, step = (bot - top) / 25;
      el('path', { d: `M${bx - 6},${top} L${bx},${top} L${bx},${bot} L${bx - 6},${bot}`, class: 'bracket whole' }, gg);
      for (let i = 0; i < 25; i++) {
        const cy = top + step * (i + 0.5) + (r() - 0.5) * step * 0.6, cx = bx + 12 + r() * 24, an = (25 + r() * 50) * (r() < 0.5 ? -1 : 1) * Math.PI / 180;
        el('line', { x1: cx - Math.cos(an) * 6, y1: cy - Math.sin(an) * 6, x2: cx + Math.cos(an) * 6, y2: cy + Math.sin(an) * 6, class: 'tick loose' }, gg);
      }
      el('rect', { x: bx, y: top, width: 46, height: bot - top, class: 'hit' }, gg);
      txt(rg, 398, bot + 16, '25 back,', 'a-label', 'end'); txt(rg, 398, bot + 30, 'not located', 'a-label', 'end');
    }
  }

  /* ================= the route: one scroll-driven figure, three states ================= */
  // Steps along the runway. 0–8: first pass, one per section. 9: the turn to Look Again.
  // 10–19: Look Again (10–18 the sections, 19 coming back). 20–21: the difference.
  const GATE = 9, LOOK0 = 10, DIFF0 = 20, STEPS_OPEN = 22;
  const stateOf = (step) => step < GATE ? 'first' : step === GATE ? 'gate' : step < DIFF0 ? 'look' : 'diff';
  function makeJourney(cfg) {
    const wrap = $(cfg.wrap), stage = $('.journey-stage', wrap), runway = $('.journey-runway', wrap);
    const J = { cfg, wrap, stage, runway, step: -1, steps: STEPS_OPEN, geo: null };
    J.setSteps = (n) => { J.steps = n; runway.style.setProperty('--steps', n); };
    J.render = () => { J.geo = renderRoute($(cfg.route), cfg.routeOpts); J.walker = $('.walker', J.geo.svg); J.reserve(); };
    // Reserve the panel height of the busiest step, so the panel never clips and the map
    // (which takes the remaining space) keeps one size through all three states.
    J.measure = () => {
      const ex = $('.explorer', stage); if (!ex) return;
      // the legend changes its items between states: keep the height of its fullest state, so the map never moves
      const lg = $('.legend', stage), note = $('.route-state-note', stage); if (lg) lg.style.height = ''; if (note) note.style.minHeight = '';
      ex.style.minHeight = '';
      let max = 0, lmax = 0, nmax = 0;
      for (let i = 0; i < STEPS_OPEN; i++) { cfg.onStep(J, i, true); max = Math.max(max, ex.offsetHeight); if (lg) lmax = Math.max(lmax, lg.getBoundingClientRect().height); if (note) nmax = Math.max(nmax, note.getBoundingClientRect().height); }
      if (lg && lmax) lg.style.height = `${Math.ceil(lmax)}px`;
      if (note && nmax) note.style.minHeight = `${Math.ceil(nmax)}px`;
      // the busiest date in the filter (16 September, five records) needs its room too
      const keep = state.date; state.date = null; cfg.onStep(J, 0, true); setDate('2026-09-16'); max = Math.max(max, ex.offsetHeight); state.date = keep; $$('#date-strip [data-filter-day]').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filterDay === keep)));
      ex.style.minHeight = `${Math.ceil(max)}px`;
    };
    J.reserve = () => { stage.classList.remove('compact'); J.measure(); J.pin(); J.step = -1; J.update(true); };
    J.allowance = () => {
      const st = stage.getBoundingClientRect().top;
      const names = J.geo && J.geo.L.o === 'h' ? $$('.sec-name', J.geo.svg) : [];
      const first = names.length ? Math.min(...names.map((n) => n.getBoundingClientRect().top)) : $('.route-window', stage).getBoundingClientRect().top;
      return Math.max(0, first - st - 6);
    };
    J.pin = () => {
      const over = () => stage.offsetHeight - (window.innerHeight - mastH());
      if (over() > 0 && !stage.classList.contains('compact')) { stage.classList.add('compact'); J.measure(); }
      J.top = mastH() - Math.max(0, Math.min(over(), J.allowance()));
      stage.style.top = `${J.top}px`;
    };
    J.progress = () => {
      const r = wrap.getBoundingClientRect(); const top = J.top ?? 0;
      const run = wrap.offsetHeight - stage.offsetHeight;
      return run > 0 ? Math.max(0, Math.min(1, (top - r.top) / run)) : 0;
    };
    // where the walker stands: the first pass and Look Again each walk the route once
    J.distance = (step, frac) => {
      const spans = J.geo.spans, local = step >= LOOK0 ? step - LOOK0 : step;
      if (step === GATE || local >= spans.length) return spans[spans.length - 1].b - 22;
      const s = spans[local];
      if (reduceMotion()) return (s.a + s.b) / 2;
      return s.a + (s.b - s.a) * frac;
    };
    J.update = (force) => {
      if (!J.geo) return;
      const p = J.progress() * J.steps; const step = Math.min(J.steps - 1, Math.floor(p)); const frac = Math.min(1, Math.max(0, p - step));
      const st = stateOf(step);
      let d;
      if (st === 'diff') d = J.geo.L.len * Math.min(1, ((step - DIFF0) + frac) / 2);   // on the phone the window pans over the whole route
      else d = J.distance(step, Math.min(1, frac * 1.15));
      const pt = J.geo.L.P(d, 0);
      if (J.walker) { J.walker.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`); J.walker.style.display = st === 'diff' ? 'none' : ''; }
      follow(J, pt);
      if (step !== J.step || force) { const prev = J.step; J.step = step; cfg.onStep(J, step, false, prev); }
    };
    J.goto = (i) => {
      i = Math.max(0, Math.min(J.steps - 1, i));
      const run = wrap.offsetHeight - stage.offsetHeight;
      const top = wrap.getBoundingClientRect().top + window.scrollY - (J.top ?? mastH()) + run * ((i + (reduceMotion() ? 0.5 : 0.15)) / J.steps);
      window.scrollTo({ top: Math.ceil(top), behavior: reduceMotion() ? 'instant' : 'smooth' });
    };
    return J;
  }
  // On the vertical (phone) route, slide the map so the walker stays in view.
  function follow(J, pt) {
    const win = J.stage.querySelector('.route-window'); const inner = $(J.cfg.route);
    if (J.geo.L.o !== 'v' || !win) { inner.style.transform = ''; return; }
    const scale = inner.clientWidth / 400, svgH = 1160 * scale, winH = win.clientHeight;
    const off = Math.max(0, Math.min(svgH - winH, pt.y * scale - winH * 0.42));
    inner.style.transform = `translateY(${-off.toFixed(1)}px)`;
  }

  /* ----- one step of the route ----- */
  function routeStep(J, step, measuring, prev) {
    const st = stateOf(step), svg = J.geo.svg;
    if (!measuring && prev !== undefined && prev !== step) clearDate(true);
    J.wrap.dataset.state = st;
    const descriptions = {
      first: '<strong>Diary only.</strong> 16 Sep – 15 Oct · Rings: recorded moments. The current section is emphasised.',
      gate: '<strong>End of the diary.</strong> Next: a deliberate search on 16 October.',
      look: '<strong>Audit only.</strong> 16 Oct · Ticks accumulate on the outward route and return tram (one uncertain identification).',
      diff: '<strong>Comparison.</strong> Diary rings and audit ticks share a route, not a unit of measurement.'
    };
    const note = $('#route-state-note');
    if (note.dataset.view !== st) {
      note.dataset.view = st;
      note.innerHTML = descriptions[st];
    }
    const enteringDiff = st === 'diff' && !measuring && (prev < DIFF0 || prev === undefined);
    if (enteringDiff) setLayer('b');
    const neg = st === 'look';
    J.wrap.classList.toggle('journey-look', neg); J.wrap.classList.toggle('negative', neg);
    $$('[data-panel]', J.wrap).forEach((p) => { p.hidden = p.dataset.panel !== st; });
    $$('.rs-btn').forEach((b) => { const k = b.dataset.stateGo; const cur = k === st || (k === 'first' && st === 'gate'); if (cur) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
    // what can be reached from the keyboard follows what is in view
    $('.layer-diary', svg).setAttribute('aria-hidden', String(st === 'look'));
    $('.layer-audit', svg).setAttribute('aria-hidden', String(st === 'first' || st === 'gate'));
    $$('.layer-diary .mark', svg).forEach((m) => m.setAttribute('tabindex', st === 'look' ? '-1' : '0'));
    svg.setAttribute('aria-label', st === 'first' || st === 'gate' ? 'My route: diary camera records only.' : st === 'look' ? 'My route: observations from the deliberate search on 16 October only.' : 'My route: comparison of diary records (rings) and audit observations (ticks).');
    const tram = $('.tram-open', svg); if (tram) tram.setAttribute('tabindex', st === 'look' || st === 'diff' ? '0' : '-1');
    if (st === 'first' || st === 'gate') {
      $$('.a-sec', svg).forEach((g) => { g.classList.remove('shown', 'current'); $$('[data-group]', g).forEach((n) => n.setAttribute('tabindex', '-1')); });
      if (st === 'first') firstStep(J, step); else gateStep(J);
    } else if (st === 'look') lookStep(J, step - LOOK0);
    else { diffStep(J); setLayer(state.layer); }
    if (!measuring) markSelected();
  }

  /* ----- first pass ----- */
  function renderPills() {
    $('#section-pills').innerHTML = D.sections.map((s, i) => {
      const n = routeEntries.filter((e) => e.section === s.id).length;
      return `<button type="button" class="pill" data-sec-index="${i}" aria-pressed="false"><span class="pill-n">${i + 1}</span> ${esc(s.short)} <span class="pill-c">${n}</span></button>`;
    }).join('');
  }
  // The date filter: the thirty days of the diary. A date shows its records on the route itself.
  function renderStrip() {
    $('#date-strip').innerHTML = days.map((iso, i) => {
      const list = entries.filter((e) => e.date === iso); const d = parse(iso);
      const month = i === 0 || d.getUTCDate() === 1 ? `<span class="day-month">${MONTHS[d.getUTCMonth()]}</span>` : '';
      if (!list.length) return `<span class="day-cell empty" aria-hidden="true">${month}<span class="day-num">${d.getUTCDate()}</span></span>`;
      const on = list.filter((e) => e.section).length, off = list.length - on;
      const label = `${longDate(iso)}: ${on ? `${on} on my route` : 'none on my route'}${off ? `, ${off} away from it` : ''}. Show on the route.`;
      return `<button type="button" class="day-cell has" data-filter-day="${iso}" aria-pressed="false" aria-label="${esc(label)}">${month}<span class="day-num">${d.getUTCDate()}</span><span class="day-dots" aria-hidden="true">${list.map((e) => `<i class="${dotClass(e)}"></i>`).join('')}</span></button>`;
    }).join('');
    $$('#date-strip [data-filter-day]').forEach((b) => {
      const on = (v) => { if (!state.date) highlight(v ? b.dataset.filterDay : null); };
      b.addEventListener('mouseenter', () => on(true)); b.addEventListener('mouseleave', () => on(false));
      b.addEventListener('focus', () => on(true)); b.addEventListener('blur', () => on(false));
    });
  }
  function highlight(iso) { $$('#route-main .layer-diary .mark').forEach((m) => m.classList.toggle('hl', !!iso && m.dataset.date === iso)); }
  function entryButton(e) {
    const where = e.section ? secById[e.section].short : 'away from my route';
    return `<li><button type="button" class="entry-btn" data-entry="${e.id}" aria-label="${esc(entryLabel(e))} Read the record."><span class="mark-dot ${dotClass(e)}" aria-hidden="true"></span><span class="eb-date">${e.date === state.date ? esc(where) : shortDate(e.date)}</span> <span class="eb-mode">${esc(REACT_SHORT[e.reaction])}</span><span class="eb-go" aria-hidden="true">→</span></button></li>`;
  }
  function setDate(iso) {
    if (state.date === iso) { clearDate(); return; }
    state.date = iso; highlight(null);
    const list = entries.filter((e) => e.date === iso).sort((a, b) => a.id.localeCompare(b.id));
    const on = list.filter((e) => e.section), off = list.filter((e) => !e.section);
    $('#sec-index').textContent = `Day ${days.indexOf(iso) + 1} of 30`;
    $('#sec-name').textContent = longDate(iso);
    $('#sec-count').innerHTML = `${on.length ? `${on.length} camera ${on.length === 1 ? 'record' : 'records'} on my route` : 'No camera record on my route'}${off.length ? ` · ${off.length} away from it, not on the map` : ''} <button type="button" class="link-btn" data-clear-date>Show all dates</button>`;
    $('#sec-entries').innerHTML = list.map(entryButton).join('');
    $$('#date-strip [data-filter-day]').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filterDay === iso)));
    $$('#date-strip .day-cell').forEach((c) => c.classList.remove('lit'));
    const svg = $('#route-main svg');
    $$('.sec-band, .sec-name', svg).forEach((b) => b.classList.remove('active'));
    $$('.layer-diary .mark', svg).forEach((m) => { const hit = m.dataset.date === iso; m.classList.toggle('lit', hit); m.classList.toggle('dim', !hit); });
    $$('#section-pills .pill').forEach((p) => p.setAttribute('aria-pressed', 'false'));
  }
  function clearDate(silent) {
    if (!state.date) return;
    state.date = null;
    $$('#date-strip [data-filter-day]').forEach((c) => c.setAttribute('aria-pressed', 'false'));
    if (!silent && route.step >= 0) routeStep(route, route.step);
  }
  function firstStep(J, i) {
    const s = D.sections[i];
    const list = routeEntries.filter((e) => e.section === s.id).sort((a, b) => a.date.localeCompare(b.date));
    $('#sec-index').textContent = `Section ${i + 1} of 9`;
    $('#sec-step').textContent = `${i + 1} / 9`;
    $('#sec-name').textContent = s.name;
    $('#sec-count').textContent = list.length ? `${list.length} camera ${list.length === 1 ? 'record' : 'records'} here` : 'No camera record here.';
    $('#sec-entries').innerHTML = list.map(entryButton).join('');
    const dates = new Set(list.map((e) => e.date));
    $$('#date-strip .day-cell').forEach((c) => c.classList.toggle('lit', dates.has(c.dataset.filterDay)));
    $$('#section-pills .pill').forEach((p, k) => p.setAttribute('aria-pressed', String(k === i)));
    const svg = J.geo.svg;
    $$('.sec-band', svg).forEach((b) => b.classList.toggle('active', b.dataset.section === s.id));
    $$('.sec-name', svg).forEach((b) => b.classList.toggle('active', b.dataset.section === s.id));
    $$('.layer-diary .mark', svg).forEach((m) => { m.classList.toggle('lit', m.dataset.section === s.id); m.classList.toggle('dim', m.dataset.section !== s.id); });
    $('#sec-prev').disabled = i === 0; $('#sec-next').disabled = false;
    if (state.date) { const d = state.date; state.date = null; setDate(d); }
  }
  // the turn: the end of the route, everything recorded, and the way into Look Again
  function gateStep(J) {
    const svg = J.geo.svg;
    $$('.sec-band, .sec-name', svg).forEach((b) => b.classList.remove('active'));
    $$('.layer-diary .mark', svg).forEach((m) => m.classList.remove('lit', 'dim'));
  }

  /* ----- look again: the same route, what I found by looking ----- */
  const foundBy = (i) => D.audit.filter((g) => g.part === 'return' ? i >= 9 : (g.section === 'S01|S02' ? i >= 1 : secIndex[g.section] <= i)).reduce((a, g) => a + g.count, 0);
  function lookStep(J, i) {
    const svg = J.geo.svg;
    $$('.a-sec', svg).forEach((g) => {
      const show = Number(g.dataset.step) <= i;
      g.classList.toggle('shown', show);
      g.classList.toggle('current', Number(g.dataset.step) === i);
      $$('[data-group]', g).forEach((n) => n.setAttribute('tabindex', show ? '0' : '-1'));
    });
    $$('.sec-band', svg).forEach((b) => b.classList.remove('active'));
    $$('.sec-name', svg).forEach((b) => b.classList.toggle('active', i < 9 && b.dataset.section === D.sections[i].id));
    $$('.layer-diary .mark', svg).forEach((m) => m.classList.remove('lit', 'dim'));
    $('#look-prev').disabled = false; $('#look-next').disabled = false;
    $('#look-count').textContent = `${foundBy(i)} / 70 audit observations`;
    const tramBtn = '<button type="button" class="link-btn tram-link" data-tram="1">Tram 4/6, both directions: the detail →</button>';
    if (i >= 9) {
      $('#look-step').textContent = 'Coming back';
      $('#look-name').textContent = 'Then I went back';
      $('#look-diary').textContent = 'On the tram back, I kept one total for the whole stretch, so these ticks lie loose along it.';
      $('#look-recorded').innerHTML = `<p class="rec-line"><span class="rec-ticks loose" aria-hidden="true">${'<i></i>'.repeat(25)}</span><strong>25</strong> on the tram from Nyugati pályaudvar to Mechwart liget, right-hand window. One total for the whole stretch. <button type="button" class="link-btn" data-group="G-010">G-010 →</button></p><p class="rec-line muted">Apart from the tram, my way back isn’t in my records: it is neither a zero nor part of the 70.</p><p class="rec-line">${tramBtn}</p>`;
      return;
    }
    const s = D.sections[i];
    $('#look-step').textContent = `Section ${i + 1} of 9`;
    $('#look-name').textContent = s.name;
    $('#look-diary').textContent = '';
    const groups = D.audit.filter((g) => (g.section === s.id && g.part !== 'return') || (i === 1 && g.section === 'S01|S02'));
    let html = groups.map((g) => `<p class="rec-line${g.section === 'S01|S02' ? ' unresolved' : ''}"><span class="rec-ticks" aria-hidden="true">${'<i></i>'.repeat(g.count)}</span><strong>${g.count}</strong> ${esc(g.where)}${g.view ? ` <span class="muted">· ${esc(g.view)}</span>` : ''} <button type="button" class="link-btn" data-group="${g.id}">${g.id} →</button></p>`).join('');
    if (i === 1) html += `<p class="rec-line muted">These four were near home or on this walk. I can’t say which, so they sit in their own row.</p>`;
    if (D.sectionStates[s.id] === 'looked') html += `<p class="rec-line"><span class="lg-box" aria-hidden="true"></span> ${s.id === 'S09' ? 'I looked inside the elevator cabin and found nothing new. I already knew that camera.' : s.id === 'S05' ? 'I looked inside the train and found nothing new.' : 'I looked here and found nothing new.'}</p>`;
    if (s.id === 'S03') html += `<p class="rec-line">${tramBtn}</p>`;
    if (!html) html = '<p class="rec-line muted">Nothing recorded here.</p>';
    $('#look-recorded').innerHTML = html;
  }

  /* ----- the difference: both layers on the same route ----- */
  function diffStep(J) {
    const svg = J.geo.svg;
    $$('.a-sec', svg).forEach((g) => { g.classList.add('shown'); g.classList.remove('current'); $$('[data-group]', g).forEach((n) => n.setAttribute('tabindex', '0')); });
    $$('.sec-band, .sec-name', svg).forEach((b) => b.classList.remove('active'));
    $$('.layer-diary .mark', svg).forEach((m) => m.classList.remove('lit', 'dim'));
  }
  function setLayer(k) {
    state.layer = k;
    $('#route-main').dataset.layer = k;
    $$('.diff-panel [data-layer]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.layer === k)));
    const svg = $('#route-main svg');
    if (svg && $('#journey-route').dataset.state === 'diff') {
      $('.layer-diary', svg).setAttribute('aria-hidden', String(k === 'a'));
      $('.layer-audit', svg).setAttribute('aria-hidden', String(k === 'd'));
      $$('.layer-diary .mark', svg).forEach(m => m.setAttribute('tabindex', k === 'a' ? '-1' : '0'));
      $$('.layer-audit [data-group]', svg).forEach(m => m.setAttribute('tabindex', k === 'd' ? '-1' : '0'));
      const tram = $('.tram-open', svg); if (tram) tram.setAttribute('tabindex', k === 'd' ? '-1' : '0');
      svg.setAttribute('aria-label', k === 'd' ? 'Comparison view: diary rings only.' : k === 'a' ? 'Comparison view: audit ticks only.' : 'Comparison view: both datasets, diary rings and audit ticks.');
      const note = $('#route-state-note');
      const line = k === 'd' ? '<strong>Comparison · diary only.</strong> Audit ticks hidden. Select Both to compare.' : k === 'a' ? '<strong>Comparison · audit only.</strong> Diary rings hidden. Select Both to compare.' : '<strong>Comparison · both datasets.</strong> Rings and ticks share a route, not a unit of measurement.';
      if (note.innerHTML !== line) note.innerHTML = line;

    }
  }

  /* ================= other views ================= */
  const REACT_TEXT = {
    'Stopped / inhibited action': 'I stopped, or held back from what I was doing',
    'Inspected / photographed camera': 'I stopped to look at the camera closely',
    'Self-conscious / tense': 'I felt self-conscious or tense',
    'Amused / curious': 'I was amused or curious',
    'No noticeable reaction': 'No reaction I could notice',
    'Unsure / hard to separate': 'I couldn’t tell how I reacted'
  };
  const REACT_SHORT = { 'Stopped / inhibited action': 'I stopped or held back', 'Inspected / photographed camera': 'I stopped to look at it', 'Self-conscious / tense': 'I felt self-conscious', 'Amused / curious': 'I was amused or curious', 'No noticeable reaction': 'No noticeable reaction', 'Unsure / hard to separate': 'I couldn’t tell' };
  function renderMoving() {
    const seq = entries.filter((e) => e.movingCamera).sort((a, b) => a.movingCamera - b.movingCamera);
    $('#moving-steps').innerHTML = seq.map((e) => `
      <li class="moving-step">
        <button type="button" class="moving-card card-link" data-entry="${e.id}" aria-label="${esc(entryLabel(e))} Read the record.">
          <span class="ms-top"><span class="ms-n">${e.movingCamera}</span><span class="mark-dot ${dotClass(e)}" aria-hidden="true"></span><span class="ms-date">${shortDate(e.date)}</span><span class="ms-id">${e.id}</span></span>
          <span class="ms-note">${esc(e.moveNote)}</span>
          <img class="ms-handwriting" src="${D.handwriting[e.handwritten].src}" width="${D.handwriting[e.handwritten].w}" height="${D.handwriting[e.handwritten].h}" alt="${esc(e.summary)}" loading="lazy" decoding="async">
          <span class="ms-meta">${esc(e.mode)} · ${esc(e.reaction)}</span>
          <span class="card-go" aria-hidden="true">Read the record →</span>
        </button>
      </li>`).join('');
  }
  function renderAway() {
    const list = entries.filter((e) => e.away).sort((a, b) => a.away - b.away);
    $('#away-list').innerHTML = list.map((e) => `
      <li>
        <button type="button" class="away-card card-link" data-entry="${e.id}" aria-label="${esc(entryLabel(e))} Read the record.">
          <span class="away-tag"><span class="mark-dot ${dotClass(e)}" aria-hidden="true"></span>Away from my route</span>
          <span class="away-title">${esc(e.awayTitle)}</span>
          <span class="ms-text">${esc(e.summary)}</span>
          <span class="ms-meta">${esc(shortDate(e.date))} · ${esc(e.place)} · ${esc(e.reaction)}</span>
          <span class="card-go" aria-hidden="true">Read the record →</span>
        </button>
      </li>`).join('');
  }
  const MODES = ['Accidental', 'Expected / remembered', 'Active scanning'];
  const BANDS = [
    { label: 'What I did', red: true, rows: ['Stopped / inhibited action', 'Inspected / photographed camera'] },
    { label: 'What I felt', rows: ['Self-conscious / tense', 'Amused / curious'] },
    { label: 'No reaction, or I couldn’t tell', rows: ['No noticeable reaction', 'Unsure / hard to separate'] }
  ];
  function renderMatrix() {
    const head = `<div class="mx-row mx-head" role="row"><div class="mx-cat" role="columnheader"><span class="eyebrow">What happened next ↓ · How I noticed →</span></div>${MODES.map((m) => `<div class="mx-col-h" role="columnheader"><span class="mx-mode">${esc(m)}</span><span class="mx-n">${entries.filter((e) => e.mode === m).length}</span></div>`).join('')}</div>`;
    const body = BANDS.map((b) => `<div class="mx-band${b.red ? ' red' : ''}" role="rowgroup" aria-label="${esc(b.label)}"><p class="mx-band-label" aria-hidden="true">${esc(b.label)}</p>${b.rows.map((r) => `<div class="mx-row" role="row"><div class="mx-cat" role="rowheader">${esc(r)}</div>${MODES.map((m) => {
      const list = entries.filter((e) => e.mode === m && e.reaction === r).sort((a, z) => a.date.localeCompare(z.date));
      return `<div class="mx-cell" role="cell" aria-label="${esc(m)}, ${esc(r)}: ${list.length}">${list.map((e) => `<button type="button" class="cal-dot ${dotClass(e)}" data-entry="${e.id}" aria-label="${esc(entryLabel(e))} Read the record."></button>`).join('')}${list.length ? `<span class="mx-count">${list.length}</span>` : ''}</div>`;
    }).join('')}</div>`).join('')}</div>`).join('');
    const mx = $('#matrix'); mx.setAttribute('role', 'table'); mx.setAttribute('aria-label', 'Camera records by how I noticed the camera and what happened next');
    mx.innerHTML = head + body;
  }
  function markSelected() {
    $$('[data-entry]').forEach((n) => n.classList.toggle('is-selected', n.dataset.entry === state.selected));
    $$('[data-group]').forEach((n) => n.classList.toggle('is-selected', n.dataset.group === state.group));
  }
  // Handwriting: the ink is the content. The visible caption next to each image gives its words, so the image itself is not announced twice.
  function renderInk(key, holder) {
    const h = D.handwriting[key];
    $(holder).innerHTML = `<img src="${h.src}" width="${h.w}" height="${h.h}" alt="">`;
  }

  function renderAuditList() {
    const secName = (g) => g.section === 'S01|S02' ? 'Near home or the walk to Mechwart liget · not placed in one section' : g.part === 'return' ? 'Tram 4/6, coming back · one total for the whole stretch' : g.part ? 'Tram 4/6, going out · ' + secById.S03.parts.find((p) => p.id === g.part).name : secById[g.section].name;
    $('#audit-list').innerHTML = D.audit.map((g) => `<li><button type="button" class="audit-btn" data-group="${g.id}" aria-label="${g.id}: ${g.count} ${g.count === 1 ? 'camera' : 'cameras'}. ${esc(secName(g))}. Open details."><span class="ab-id">${g.id}</span><span class="ab-n">${g.count} <small>${g.count === 1 ? 'camera' : 'cameras'}</small></span><span class="ab-where">${esc(secName(g))}</span><span class="ab-go" aria-hidden="true">→</span></button></li>`).join('');
  }
  function renderRecords() {
    const rows = [{ s: D.sections[0] }, { unresolved: true }, ...D.sections.slice(1).map((s) => ({ s }))];
    const ticks = (groups) => { const total = groups.reduce((a, g) => a + g.count, 0); const s3 = groups.length && groups[0].section === 'S03';
      return groups.map((g) => `<button type="button" class="rt-group" data-group="${g.id}" aria-label="${g.id}: ${g.count} ${g.count === 1 ? 'camera' : 'cameras'}, ${esc(g.where)}">${'<i></i>'.repeat(g.count)}</button>`).join('') + `<span class="rt-n">${total}${s3 ? ' going out' : ''}</span>`; };
    const head = `<div class="rt-row rt-head" role="row"><div role="columnheader">Route section</div><div role="columnheader">Camera records<span>moments I noticed or remembered a camera, 30 days</span></div><div role="columnheader">Audit cameras<span>cameras I noticed for the first time, 16 Oct</span></div></div>`;
    const body = rows.map((r) => {
      if (r.unresolved) return `<div class="rt-row rt-unresolved" role="row"><div role="rowheader">Near home or the walk<span>not placed in one section</span></div><div role="cell" class="rt-empty">–</div><div role="cell">${ticks(D.audit.filter((q) => q.section === 'S01|S02'))}</div></div>`;
      const s = r.s; const list = routeEntries.filter((e) => e.section === s.id).sort((a, b) => a.date.localeCompare(b.date));
      const groups = D.audit.filter((q) => q.section === s.id && q.part !== 'return');
      let auditCell = groups.length ? ticks(groups) : '';
      if (s.id === 'S03') auditCell += `<span class="rt-sub">+ <button type="button" class="link-btn" data-group="G-010">25 coming back</button>, one total, not placed by stretch</span>`;
      if (D.sectionStates[s.id] === 'looked') auditCell = `<span class="rt-state">${s.id === 'S09' ? 'looked inside the cabin, no new cameras · I already knew this camera' : 'looked, no new cameras'}</span>`;
      if (s.id === 'S02') auditCell = `<span class="rt-state muted">walked it · anything new may be in the row above</span>`;
      const diaryCell = list.length ? list.map((e) => `<button type="button" class="cal-dot ${dotClass(e)}" data-entry="${e.id}" aria-label="${esc(entryLabel(e))} Read the record."></button>`).join('') + `<span class="rt-n">${list.length}</span>` : '<span class="rt-state muted">no record</span>';
      return `<div class="rt-row" role="row"><div role="rowheader">${esc(s.name)}</div><div role="cell">${diaryCell}</div><div role="cell">${auditCell}</div></div>`;
    }).join('');
    $('#records').innerHTML = head + body;
  }

  /* ================= detail dialog ================= */
  const dlg = $('#detail');
  function openDialog(html, returnFocus, wide) {
    $('#detail-body').innerHTML = html;
    dlg.classList.toggle('wide', !!wide);
    dlg._returnFocus = returnFocus || document.activeElement;
    if (typeof dlg.showModal === 'function') { if (dlg.open) dlg.close(); dlg.showModal(); } else dlg.setAttribute('open', '');
    dlg.scrollTop = 0;
  }
  dlg.addEventListener('close', () => { const f = dlg._returnFocus; if (f && document.contains(f)) f.focus({ preventScroll: true }); });
  dlg.addEventListener('click', (ev) => { if (ev.target === dlg) dlg.close(); });
  const placeLabel = (e) => e.section ? `${secById[e.section].name}${e.place && !['Near home', 'Office elevator', 'Office elevator area', 'Office lobby'].includes(e.place) ? ' · ' + e.place : ''}` : `Away from my route · ${e.place}`;
  // Times are public only as a part of the day (privacy). Ids are chronological.
  const whenLabel = (e) => `${longDate(e.date)}, ${e.part}`;
  // The essentials, always visible. Missing details are left out rather than marked as missing.
  function essentials(e) {
    const rows = [['When', whenLabel(e)], ['Where', placeLabel(e)]];
    if (e.doing) rows.push(['What I was doing', e.doing]);
    rows.push(['How I noticed', modeText[e.mode]]);
    rows.push(['What I felt or did', REACT_TEXT[e.reaction], e.reaction]);
    return `<dl class="d-grid">${rows.map(([k, v, cat]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}${cat ? `<span class="d-cat">My category: ${esc(cat)}</span>` : ''}</dd></div>`).join('')}</dl>`;
  }
  function words(e) {
    const hw = e.handwritten ? D.handwriting[e.handwritten] : null;
    if (hw && e.id === 'E-006') return `<blockquote class="d-quote"><p>“${esc(hw.lines.join(' '))}”</p><footer>From my original diary</footer></blockquote>`;
    if (hw && e.id === 'E-016') return `<p class="d-note">A photographed excerpt from my original diary about this moment appears just before Look Again.</p>`;
    if (hw && e.movingCamera) return `<p class="d-para">${esc(hw.lines.join(' '))}</p><p class="d-note">Transcription of my revised handwritten diary entry.</p>`;
    if (e.summary) return `<p class="d-para">${esc(e.summary)}</p><p class="d-note">Paraphrased from my diary.</p>`;
    return '';
  }
  function openEntry(id) {
    const e = byId[id]; if (!e) return;
    state.selected = id; markSelected();
    openDialog(`<p class="eyebrow">Camera record · ${e.id} · day ${days.indexOf(e.date) + 1} of 30${e.section ? '' : ' · away from my route'}</p>
      <h2 id="detail-title">${esc(e.section ? secById[e.section].name : e.place)}</h2>
      ${essentials(e)}${words(e)}
      <details class="d-more"><summary>More about this record</summary>
        <p class="d-note">Was I in frame? ${esc(e.frame)}: my own guess at the time, not a measurement.</p>
        ${e.journey ? `<p class="d-note">${esc(journeyText(e))}.</p>` : ''}
        ${e.reviewNote ? `<p class="d-note">${esc(e.reviewNote)}</p>` : ''}
        <p class="d-note">One camera record is one moment of noticing, not one camera.</p>
      </details>`);
  }
  function openGroup(id) {
    const g = auditById[id]; if (!g) return;
    state.group = id; markSelected();
    const where = g.section === 'S01|S02' ? 'Near home or the walk to Mechwart liget. Not placed in one section.' : g.part === 'return' ? 'Tram 4/6, the whole stretch, coming back' : secById[g.section].name;
    openDialog(`<p class="eyebrow">Audit · 16 October 2026 · ${g.id}</p>
      <h2 id="detail-title">${g.count} ${g.count === 1 ? 'camera' : 'cameras'}</h2>
      <dl class="d-grid"><div><dt>Section</dt><dd>${esc(where)}</dd></div><div><dt>What I recorded</dt><dd>${esc(g.where)}</dd></div><div><dt>Where I was looking from</dt><dd>${esc(g.view)}</dd></div></dl>
      ${g.note ? `<p class="d-para">${esc(g.note)}</p>` : ''}
      <p class="d-note">Cameras I noticed for the first time that afternoon, one tick each. No exact positions were recorded.</p>`);
  }
  // One entry on a date: open it. Several: show them all with their essentials.
  function openDay(iso) {
    const list = entries.filter((e) => e.date === iso).sort((a, b) => a.id.localeCompare(b.id));
    if (list.length === 1) { openEntry(list[0].id); return; }
    if (!list.length) return;
    openDialog(`<p class="eyebrow">Day ${days.indexOf(iso) + 1} of 30 · ${list.length} camera records</p><h2 id="detail-title">${esc(longDate(iso))}</h2>
      <ol class="day-cards">${list.map((e) => `<li class="day-card">
        <p class="dc-head"><span class="mark-dot ${dotClass(e)}" aria-hidden="true"></span><strong>${esc(e.part)}</strong> · ${esc(e.section ? secById[e.section].name : 'Away from my route · ' + e.place)} <span class="dc-id">${e.id}</span></p>
        <dl class="dc-grid">${e.doing ? `<div><dt>Doing</dt><dd>${esc(e.doing)}</dd></div>` : ''}<div><dt>Noticed</dt><dd>${esc(e.mode)}</dd></div><div><dt>Felt or did</dt><dd>${esc(REACT_TEXT[e.reaction])}</dd></div></dl>
        <button type="button" class="link-btn" data-open="${e.id}">Full record →</button>
      </li>`).join('')}</ol>`);
  }

  /* ----- the tram in both directions: a detail of the tram segment ----- */
  function openTram() {
    const narrow = window.innerWidth < 760;
    openDialog(`<p class="eyebrow">Tram 4/6 · both directions · 16 October 2026</p>
      <h2 id="detail-title">Counting cameras from the tram</h2>
      <p class="d-para">Counted from inside tram 4/6: going out above the track, coming back below.</p>
      <div class="tram-graphic" id="tram-graphic"></div>
      <p class="d-note">Both rides were counted from the right-hand window. Going out, I noted each stretch; coming back, only the total, so where along the stretch the 25 were is not recorded.</p>
      <p class="tram-groups">${['G-007', 'G-008', 'G-009', 'G-010'].map((id) => `<button type="button" class="link-btn" data-group="${id}">${id} · ${auditById[id].count} →</button>`).join(' ')}</p>`, null, true);
    $('#tram-graphic').appendChild(window.RV.tramFigure(narrow));
  }

  /* ================= wiring ================= */
  const route = makeJourney({ wrap: '#journey-route', route: '#route-main', routeOpts: { label: 'My route from home to the office, drawn once, with the camera records from my diary above the line and the cameras I found on 16 October below it' }, onStep: routeStep });

  // Look Again is a shortcut, not a gate.
  route.setSteps(STEPS_OPEN);
  function mastH() { return parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--mast')) || 0; }
  function scrollToEl(node, smooth) {
    const top = node.getBoundingClientRect().top + window.scrollY - mastH() - 16;
    window.scrollTo({ top: Math.max(0, Math.round(top)), behavior: smooth && !reduceMotion() ? 'smooth' : 'instant' });
  }
  function openAudit() {
    $('#look-status').textContent = 'Look Again: the same route, with what I found.';
    route.goto(LOOK0);
    $('.rs-btn[data-state-go="look"]').focus({ preventScroll: true });
  }
  function goState(k) { route.goto(k === 'first' ? 0 : k === 'look' ? LOOK0 : DIFF0); }
  function rewind() {
    if (dlg.open) dlg.close();
    clearDate(true); setLayer('b');
    $('#look-status').textContent = '';
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    scrollToEl($('#route'), false);
    $('#h-route').focus({ preventScroll: true });
  }

  function activate(target) {
    const open = target.closest('[data-open]'); if (open) { openEntry(open.dataset.open); return true; }
    const ent = target.closest('[data-entry]'); if (ent) { openEntry(ent.dataset.entry); return true; }
    const grp = target.closest('[data-group]'); if (grp) { openGroup(grp.dataset.group); return true; }
    const tram = target.closest('[data-tram]'); if (tram) { openTram(); return true; }
    const fd = target.closest('[data-filter-day]'); if (fd) { setDate(fd.dataset.filterDay); return true; }
    if (target.closest('[data-clear-date]')) { clearDate(); return true; }
    const day = target.closest('[data-day]'); if (day) { openDay(day.dataset.day); return true; }
    const pill = target.closest('[data-sec-index]'); if (pill) { route.goto(Number(pill.dataset.secIndex)); return true; }
    const sg = target.closest('[data-state-go]'); if (sg) { goState(sg.dataset.stateGo); return true; }
    const ly = target.closest('.diff-panel [data-layer]'); if (ly) { setLayer(ly.dataset.layer); return true; }
    return false;
  }
  document.addEventListener('click', (ev) => {
    if (ev.target.closest('#detail') && ev.target.closest('[data-open]')) { ev.preventDefault(); const id = ev.target.closest('[data-open]').dataset.open; const rf = dlg._returnFocus; dlg.close(); openEntry(id); dlg._returnFocus = rf; return; }
    if (ev.target.closest('#detail') && ev.target.closest('[data-group]')) { ev.preventDefault(); const id = ev.target.closest('[data-group]').dataset.group; const rf = dlg._returnFocus; dlg.close(); openGroup(id); dlg._returnFocus = rf; return; }
    activate(ev.target);
  });
  document.addEventListener('keydown', (ev) => {
    const t = ev.target;
    if ((ev.key === 'Enter' || ev.key === ' ') && t instanceof SVGElement && t.getAttribute('role') === 'button') { ev.preventDefault(); activate(t); }
    if (ev.key === 'Escape' && state.date && !dlg.open) clearDate();
  });
  $('#sec-prev').addEventListener('click', () => route.goto(route.step - 1));
  $('#sec-next').addEventListener('click', () => route.goto(route.step + 1));
  $('#look-prev').addEventListener('click', () => route.goto(route.step - 1));
  $('#look-next').addEventListener('click', () => route.goto(route.step + 1));
  $('#look-button').addEventListener('click', openAudit);
  $('#rewind').addEventListener('click', rewind);
  $('#essay-link').href = D.essayUrl;

  // One key for the figure. Each state shows the marks it uses; once explained, a mark keeps its meaning.
  function routeLegend() {
    const it = (states, glyph, text, cls) => `<li data-in="${states}"${cls ? ` class="${cls}"` : ''}>${glyph} <span>${text}</span></li>`;
    return `<ul>${[
      it('first gate look', '<span class="lg-walker" aria-hidden="true"></span>', 'me<span class="lg-long">, moving along the route</span>'),
      it('first gate diff', '<span class="lg-dot on-route" aria-hidden="true"></span>', 'ring = one diary record'),
      it('first gate diff', '<span class="lg-dot on-route action" aria-hidden="true"></span>', 'noticing changed what I did'),
      it('look diff', '<span class="lg-tick" aria-hidden="true"><i></i></span>', 'tick = one audit observation'),
      it('look diff', '<span class="lg-tick unresolved" aria-hidden="true"><i></i></span>', 'dashed: not placed'),
      it('look diff', '<span class="lg-tick loose" aria-hidden="true"><i></i></span>', 'loose: location not recorded'),
      it('look diff', '<span class="lg-box" aria-hidden="true"></span>', 'looked, nothing new')
    ].join('')}</ul>`;
  }
  $('#legend-route').innerHTML = routeLegend();
  $('#legend-diary').innerHTML = '<ul><li><span class="lg-dot on-route" aria-hidden="true"></span> <span>Camera record on my route</span></li><li><span class="lg-dot elsewhere" aria-hidden="true"></span> Camera record outside the study route</li><li><span class="lg-dot on-route action" aria-hidden="true"></span> noticing changed what I did</li></ul>';

  function setMast() { document.documentElement.style.setProperty('--mast', `${$('.masthead').getBoundingClientRect().height}px`); }
  function renderAll() { setMast(); route.render(); setLayer(state.layer || 'b'); markSelected(); }
  renderPills(); renderStrip(); renderMoving(); renderAway(); renderMatrix(); renderAuditList(); renderRecords();
  renderInk('e006', '#ink-e006'); renderInk('e016', '#ink-e016');
  renderAll();

  /* ----- the ending: the photograph opens around the opening's circle ----- */
  // The circle and the lens keep one position and one size; only the visible area around them grows.
  const lens = { wrap: $('#lens-reveal'), lx: 0.5188, ly: 0.5022, ld: 0.0311 };
  lens.frame = $('.lens-frame', lens.wrap); lens.stage = $('.lens-stage', lens.wrap);
  lens.wrap.classList.add('lens-on');
  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const smooth = (v) => v * v * (3 - 2 * v);
  function lensUpdate() {
    if (lens.wrap.closest('[hidden]')) return;
    const run = lens.wrap.offsetHeight - lens.stage.offsetHeight;
    const p = run > 0 ? clamp01((mastH() - lens.wrap.getBoundingClientRect().top) / run) : 1;
    const w = lens.frame.clientWidth, h = lens.frame.clientHeight, rl = lens.ld * w / 2;
    const cx = lens.lx * w, cy = lens.ly * h, far = Math.max(Math.hypot(cx, cy), Math.hypot(w - cx, cy), Math.hypot(cx, h - cy), Math.hypot(w - cx, h - cy));
    // hold the circle alone, then open: the radius grows geometrically, so each stretch of scroll adds a similar amount of the room
    const a = reduceMotion() ? 1 : smooth(clamp01((p - 0.14) / 0.6));
    const end = far * 1.25, r = rl * Math.pow(end / rl, a), soft = (r - rl) * 0.55;
    const st = lens.wrap.style;
    st.setProperty('--r', `${r.toFixed(2)}px`); st.setProperty('--r2', `${(r + soft).toFixed(2)}px`);
    // the circle drawn by the page gives way to the lens in the photograph, in the same place, once the room around it is visible
    st.setProperty('--dot', String(reduceMotion() ? (a ? 0 : 1) : 1 - clamp01((r / rl - 3) / 4)));
    const words = reduceMotion() ? 1 : clamp01((p - 0.8) / 0.12);
    st.setProperty('--words', words.toFixed(3)); st.setProperty('--words-vis', words > 0 ? 'visible' : 'hidden');
  }
  lensUpdate();

  let raf = 0;
  window.addEventListener('scroll', () => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; route.update(); lensUpdate(); }); }, { passive: true });
  window.addEventListener('resize', lensUpdate);
  let lastNarrow = isNarrow();
  window.addEventListener('resize', () => { setMast(); const n = isNarrow(); if (n !== lastNarrow) { lastNarrow = n; renderAll(); } else route.reserve(); });
  // Test hooks
  window.IOMS_CHECK = () => ({
    entries: entries.length, routeEntries: routeEntries.length, offRoute: entries.filter((e) => !e.section).length,
    routeMarks: $$('#route-main .layer-diary [data-entry]').length,
    auditGroupsOnRoute: new Set($$('#route-main .layer-audit [data-group]').map((n) => n.dataset.group)).size,
    auditTicksOnRoute: $$('#route-main .layer-audit line.tick').length,
    auditGroupsTotal: D.audit.length, auditObservations: D.audit.reduce((a, g) => a + g.count, 0),
    matrixDots: $$('#matrix .cal-dot').length,
    recordsDiaryDots: $$('#records .cal-dot').length, recordsGroups: new Set($$('#records [data-group]').map((n) => n.dataset.group)).size,
    listGroups: $$('#audit-list [data-group]').length, awayCards: $$('#away-list [data-entry]').length,
    stripDays: $$('#date-strip [data-filter-day]').length
  });
  window.IOMS_STATE = () => ({
    step: route.step, state: route.wrap.dataset.state, steps: route.steps, walker: route.walker && route.walker.getAttribute('transform'),
    lit: $$('#route-main .mark.lit').map((m) => m.dataset.entry).join(','),
    shownAuditGroups: new Set($$('#route-main .a-sec.shown [data-group]').map((n) => n.dataset.group)).size,
    negative: route.wrap.classList.contains('negative'), date: state.date, layer: state.layer,
    firstPanel: $('#sec-name').textContent, lookPanel: $('#look-name').textContent, count: $('#look-count').textContent
  });
  window.IOMS_GO = (i) => route.goto(i);
  window.IOMS_LENS = () => { lensUpdate(); return { r: lens.wrap.style.getPropertyValue('--r'), dot: lens.wrap.style.getPropertyValue('--dot'), words: lens.wrap.style.getPropertyValue('--words') }; };
})();
