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

  const state = { selected: null, group: null, look: false };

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

  function renderRoute(container, opts) {
    const L = makeLayout(isNarrow() ? 'v' : 'h');
    const spans = sectionSpans(L.len);
    container.dataset.orientation = L.o;
    container.innerHTML = '';
    const svg = el('svg', { viewBox: L.vb.join(' '), class: `route route-${L.o}`, role: opts.decorative ? 'presentation' : 'group', 'aria-label': opts.label || null, focusable: 'false' });
    if (opts.decorative) svg.setAttribute('aria-hidden', 'true');
    container.appendChild(svg);

    const s3 = spans.find((s) => s.id === 'S03');
    const ba = s3.a + (s3.b - s3.a) * 0.42, bb = s3.a + (s3.b - s3.a) * 0.58;
    // Without the audit layer the area below the line is empty, so crop it away.
    const tight = L.o === 'h' && opts.tight;
    if (tight) svg.setAttribute('viewBox', '0 10 1200 252');
    if (L.o === 'h' && opts.lookTight) { svg.setAttribute('viewBox', '0 40 1200 318'); svg.style.overflow = 'hidden'; }
    if (tight) {
      el('rect', { x: L.P(ba).x, y: 18, width: bb - ba, height: 244, class: 'river' }, svg);
      for (let k = 0; k < 6; k++) { const x = L.P(ba).x + 8 + k * ((bb - ba - 16) / 5); el('path', { d: `M${x},${30 + k * 9} q5,14 0,28 t0,28 t0,28`, class: 'river-current' }, svg); }
      txt(svg, L.P((ba + bb) / 2).x, 236, 'Margaret Bridge', 'stop-name small'); txt(svg, L.P((ba + bb) / 2).x, 254, 'Danube', 'river-label');
    } else if (L.o === 'h') {
      el('rect', { x: L.P(ba).x, y: 18, width: bb - ba, height: 330, class: 'river' }, svg);
      // a few current lines give the crossing some texture, without turning it into a map
      for (let k = 0; k < 6; k++) { const x = L.P(ba).x + 8 + k * ((bb - ba - 16) / 5); el('path', { d: `M${x},${30 + k * 9} q5,14 0,28 t0,28 t0,28`, class: 'river-current' }, svg); el('path', { d: `M${x},${236 - k * 7} q5,14 0,28 t0,28`, class: 'river-current' }, svg); }
      txt(svg, L.P((ba + bb) / 2).x, 318, 'Margaret', 'stop-name small'); txt(svg, L.P((ba + bb) / 2).x, 334, 'Bridge', 'stop-name small'); txt(svg, L.P((ba + bb) / 2).x, 352, 'Danube', 'river-label');
    } else {
      el('rect', { x: 0, y: L.P(ba).y, width: 400, height: bb - ba, class: 'river' }, svg);
      for (let k = 0; k < 4; k++) { const y = L.P(ba).y + 7 + k * ((bb - ba - 14) / 3); el('path', { d: `M${200 + k * 12},${y} q14,5 28,0 t28,0 t28,0`, class: 'river-current' }, svg); el('path', { d: `M${16 + k * 8},${y} q14,5 28,0 t28,0`, class: 'river-current' }, svg); }
      txt(svg, 392, L.P((ba + bb) / 2).y + 4, 'Danube', 'river-label', 'end');
    }
    if (L.o === 'h' && !opts.lookTight) { txt(svg, L.P(0).x, 24, 'BUDA', 'bank-label', 'start'); txt(svg, L.P(L.len).x, 24, 'PEST', 'bank-label', 'end'); }

    if (opts.sectionBands) for (const s of spans) {
      const r = L.o === 'h' ? { x: L.P(s.a).x, y: 30, width: s.b - s.a, height: tight ? 228 : 300 } : { x: 0, y: L.P(s.a).y, width: 400, height: s.b - s.a };
      el('rect', { ...r, class: 'sec-band', 'data-section': s.id }, svg);
    }
    for (const s of spans) { const a = L.P(s.a), b = L.P(s.b); el('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, class: `seg seg-${s.mode}` }, svg); }
    for (const k of [-7, 7]) { const a = L.P(ba, k), b = L.P(bb, k); el('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, class: 'deck' }, svg); }
    spans.forEach((s, i) => {
      if (i > 0) { const a = L.P(s.a, -6), b = L.P(s.a, 6); el('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, class: 'boundary' }, svg); }
      const p = L.P((s.a + s.b) / 2, L.labelSecOff);
      if (opts.modes) return;
      if (L.o === 'h') txt(svg, p.x, p.y, s.short.toUpperCase(), 'sec-name').setAttribute('data-section', s.id);
      else txt(svg, p.x, p.y + 4, s.short.toUpperCase(), 'sec-name', 'end').setAttribute('data-section', s.id);
    });
    for (const lm of D.landmarks) {
      if (lm.bridge) { if (L.o === 'v') { const p = L.P(bb + 12, 0); txt(svg, 128, p.y + 2, lm.name, 'stop-name small', 'end'); } continue; }
      const d = landmarkPos(spans, lm); const c = L.P(d);
      el('circle', { cx: c.x, cy: c.y, r: 5, class: 'stop' }, svg);
      if (L.o === 'h') {
        const p = L.P(d, -L.stopOff - (lm.row === 2 ? 20 : 0));
        // Nyugati and Dózsa György út both start at their stop, so the two names never run together
        const anchor = (lm.name === 'Nyugati pályaudvar' || lm.name === 'Dózsa György út' || lm.row === 2) ? 'start' : 'middle';
        txt(svg, p.x + (anchor === 'start' ? -4 : 0), p.y + 4, lm.name, 'stop-name', anchor);
      } else txt(svg, 128, c.y + 16, lm.name, 'stop-name', 'end');
    }
    // how I travel each stretch: only in the opening, where nothing else sits under the line
    if (opts.modes) {
      const groups = []; for (const s of spans) { const last = groups[groups.length - 1]; const m = MODE_LABEL[s.mode]; if (last && last.m === m) last.b = s.b; else groups.push({ m, a: s.a, b: s.b }); }
      for (const g of groups) {
        if (L.o === 'h') { const a = L.P(g.a + 6, 30), b = L.P(g.b - 6, 30); el('path', { d: `M${a.x},${a.y + 5} L${a.x},${a.y} L${b.x},${b.y} L${b.x},${b.y + 5}`, class: 'mode-bracket' }, svg); txt(svg, (a.x + b.x) / 2, a.y - 8, g.m, 'mode-label'); }
        else { const a = L.P(g.a + 5, 26), b = L.P(g.b - 5, 26); el('path', { d: `M${a.x - 5},${a.y} L${a.x},${a.y} L${b.x},${b.y} L${b.x - 5},${b.y}`, class: 'mode-bracket' }, svg); txt(svg, a.x + 10, (a.y + b.y) / 2 + 4, g.m, 'mode-label', 'start'); }
      }
    }
    const start = L.P(0), end = L.P(L.len);
    el('circle', { cx: start.x, cy: start.y, r: 9, class: 'start-ring' }, svg);
    el('circle', { cx: start.x, cy: start.y, r: 4, class: 'end-cap' }, svg);
    el('rect', { x: end.x - 7, y: end.y - 7, width: 14, height: 14, class: 'end-cap' }, svg);
    if (L.o === 'h') { txt(svg, start.x - 22, start.y + 4, 'home', 'end-label', 'end'); txt(svg, end.x + 22, end.y + 4, 'office', 'end-label', 'start'); }
    else { txt(svg, start.x, start.y - 18, 'home', 'end-label'); txt(svg, end.x, end.y + 28, 'office', 'end-label'); }

    if (opts.diary) {
      const g = el('g', { class: 'layer-diary' }, svg);
      const pos = diaryPositions(spans);
      for (const e of routeEntries) {
        const p = L.P(pos[e.id], L.diaryOff);
        const mg = el('g', { class: 'mark', tabindex: opts.decorative ? null : '0', role: opts.decorative ? null : 'button', 'data-entry': e.id, 'data-section': e.section, 'aria-label': opts.decorative ? null : entryLabel(e) + ' Open details.' }, g);
        el('circle', { cx: p.x, cy: p.y, r: 14, class: 'hit' }, mg);
        el('circle', { cx: p.x, cy: p.y, r: 11, class: 'sel-ring' }, mg);
        el('circle', { cx: p.x, cy: p.y, r: 6.5, class: dotClass(e) }, mg);
        el('title', {}, mg).textContent = entryLabel(e);
      }
    }
    if (opts.audit) drawAudit(svg, L, spans);
    if (opts.walker) {
      const w = el('g', { class: 'walker', 'aria-hidden': 'true' }, svg);
      el('circle', { r: 17, class: 'walker-halo' }, w);
      el('circle', { r: 13, class: 'walker-bg' }, w);
      el('circle', { cx: 0.5, cy: -6.5, r: 2.4, class: 'walker-head' }, w);
      el('path', { d: 'M0.5 -3.6 L-0.6 3.2 M-0.6 3.2 L-4.2 9 M-0.6 3.2 L3.4 8.6 M0.2 -2 L-4 1.6 M0.2 -2 L4.6 0.4', class: 'walker-body' }, w);
    }
    return { L, spans, svg };
  }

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
  }

  /* ================= journeys (scroll-driven, with controls) ================= */
  // A journey maps scroll progress through a tall runway to the figure's position on the route.
  function makeJourney(cfg) {
    const wrap = $(cfg.wrap), stage = $('.journey-stage', wrap), runway = $('.journey-runway', wrap);
    const J = { cfg, wrap, stage, runway, step: -1, steps: Number(wrap.dataset.steps), geo: null, enabled: cfg.enabled !== false };
    J.render = () => {
      J.geo = renderRoute($(cfg.route), cfg.routeOpts);
      J.walker = $('.walker', J.geo.svg);
      J.reserve();
    };
    // Reserve the panel height of the busiest step, so the panel never clips and the map
    // (which takes the remaining space) keeps one size while the figure moves.
    J.measure = () => {
      const ex = $('.explorer', stage); if (!ex) return;
      ex.style.minHeight = '';
      let max = 0;
      for (let i = 0; i < J.steps; i++) { cfg.onStep(J, i); max = Math.max(max, ex.offsetHeight); }
      ex.style.minHeight = `${Math.ceil(max)}px`;
    };
    J.reserve = () => {
      stage.classList.remove('compact');
      J.measure(); J.pin();
      J.step = -1; J.update(true);
    };
    // How far the stage may slide up under the masthead: only the legend may go, never the
    // label row at the top of the map (or, on the vertical map, the map window itself).
    J.allowance = () => {
      const st = stage.getBoundingClientRect().top;
      const names = J.geo && J.geo.L.o === 'h' ? $$('.sec-name', J.geo.svg) : [];
      // on the vertical (phone) map, the dot key stays in view: only what sits above it may slide away
      const key = J.geo && J.geo.L.o === 'v' ? $('.lg-key-label', stage) : null;
      const first = names.length ? Math.min(...names.map((n) => n.getBoundingClientRect().top)) : (key ? key.getBoundingClientRect().top : $('.route-window', stage).getBoundingClientRect().top);
      return Math.max(0, first - st - 6);
    };
    // Pin the stage under the masthead. If it is taller than the screen, first tighten its spacing,
    // then let it slide up by at most the allowance. The panel and the label row both stay in view.
    J.pin = () => {
      const mast = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--mast')) || 0;
      const over = () => stage.offsetHeight - (window.innerHeight - mast);
      if (over() > 0 && !stage.classList.contains('compact')) { stage.classList.add('compact'); J.measure(); }
      J.top = mast - Math.max(0, Math.min(over(), J.allowance()));
      stage.style.top = `${J.top}px`;
    };
    J.progress = () => {
      const r = wrap.getBoundingClientRect(); const top = J.top ?? 0;
      const run = wrap.offsetHeight - stage.offsetHeight;
      return run > 0 ? Math.max(0, Math.min(1, (top - r.top) / run)) : 0;
    };
    // distance along the route for a step (and fraction inside it)
    J.distance = (step, frac) => {
      const spans = J.geo.spans;
      if (step >= spans.length) return spans[spans.length - 1].b - 22;  // keep the figure clear of the 'office' label
      const s = spans[step];
      if (reduceMotion()) return (s.a + s.b) / 2;
      return s.a + (s.b - s.a) * frac;
    };
    J.update = (force) => {
      if (!J.geo) return;
      let step = 0, frac = 0;
      if (J.enabled) { const p = J.progress() * J.steps; step = Math.min(J.steps - 1, Math.floor(p)); frac = Math.min(1, Math.max(0, p - step)); }
      const d = J.distance(step, Math.min(1, frac * 1.15));
      const pt = J.geo.L.P(d, 0);
      if (J.walker) { J.walker.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`); J.walker.style.display = J.enabled ? '' : 'none'; }
      follow(J, pt);
      if (step !== J.step || force) { J.step = step; cfg.onStep(J, step); }
    };
    J.goto = (i) => {
      i = Math.max(0, Math.min(J.steps - 1, i));
      const mast = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--mast')) || 0;
      const run = wrap.offsetHeight - stage.offsetHeight;
      const top = wrap.getBoundingClientRect().top + window.scrollY - (J.top ?? mast) + run * ((i + (reduceMotion() ? 0.5 : 0.15)) / J.steps);
      window.scrollTo({ top: Math.ceil(top), behavior: reduceMotion() ? 'instant' : 'smooth' });
    };
    return J;
  }
  // On the vertical (phone) route, slide the map so the figure stays in view.
  function follow(J, pt) {
    const win = J.stage.querySelector('.route-window'); const inner = $(J.cfg.route);
    if (J.geo.L.o !== 'v' || !win) { inner.style.transform = ''; return; }
    const scale = inner.clientWidth / 400, svgH = 1160 * scale, winH = win.clientHeight;
    const off = Math.max(0, Math.min(svgH - winH, pt.y * scale - winH * 0.42));
    inner.style.transform = `translateY(${-off.toFixed(1)}px)`;
  }

  /* ----- first pass ----- */
  function renderPills() {
    $('#section-pills').innerHTML = D.sections.map((s, i) => {
      const n = routeEntries.filter((e) => e.section === s.id).length;
      return `<button type="button" class="pill" data-sec-index="${i}" aria-pressed="false"><span class="pill-n">${i + 1}</span> ${esc(s.short)} <span class="pill-c">${n}</span></button>`;
    }).join('');
  }
  function renderStrip() {
    $('#date-strip').innerHTML = days.map((iso, i) => {
      const list = entries.filter((e) => e.date === iso); const d = parse(iso);
      const month = i === 0 || d.getUTCDate() === 1 ? `<span class="day-month">${MONTHS[d.getUTCMonth()]}</span>` : '';
      if (!list.length) return `<span class="day-cell empty" aria-hidden="true">${month}<span class="day-num">${d.getUTCDate()}</span></span>`;
      const label = `${longDate(iso)}: ${list.length} ${list.length === 1 ? 'camera record' : 'camera records'}. ${list.length === 1 ? 'Read the record.' : 'Read the records.'}`;
      return `<button type="button" class="day-cell has" data-day="${iso}" aria-label="${esc(label)}">${month}<span class="day-num">${d.getUTCDate()}</span><span class="day-dots" aria-hidden="true">${list.map((e) => `<i class="${dotClass(e)}"></i>`).join('')}</span></button>`;
    }).join('');
  }
  function firstStep(J, i) {
    const s = D.sections[i];
    const list = routeEntries.filter((e) => e.section === s.id).sort((a, b) => a.date.localeCompare(b.date));
    $('#sec-index').textContent = `Section ${i + 1} of 9`;
    $('#sec-step').textContent = `${i + 1} / 9`;
    $('#sec-name').textContent = s.name;
    $('#sec-count').textContent = list.length ? `${list.length} camera ${list.length === 1 ? 'record' : 'records'} here` : 'No camera record here. That doesn’t mean there was no camera.';
    $('#sec-entries').innerHTML = list.map((e) => `<li><button type="button" class="entry-btn" data-entry="${e.id}" aria-label="${esc(entryLabel(e))} Read the record."><span class="mark-dot ${dotClass(e)}" aria-hidden="true"></span><span class="eb-date">${shortDate(e.date)}</span> <span class="eb-mode">${esc(REACT_SHORT[e.reaction])}</span><span class="eb-go" aria-hidden="true">→</span></button></li>`).join('');
    const dates = new Set(list.map((e) => e.date));
    $$('#date-strip .day-cell').forEach((c) => c.classList.toggle('lit', dates.has(c.dataset.day)));
    $('#strip-note').textContent = list.length ? `This section’s camera records were made on ${dates.size} different ${dates.size === 1 ? 'day' : 'days'}. Moving along the route is not moving through time.` : 'No camera record in this section.';
    $$('#section-pills .pill').forEach((p, k) => p.setAttribute('aria-pressed', String(k === i)));
    const svg = J.geo.svg;
    $$('.sec-band', svg).forEach((b) => b.classList.toggle('active', b.dataset.section === s.id));
    $$('.sec-name', svg).forEach((b) => b.classList.toggle('active', b.dataset.section === s.id));
    $$('.mark', svg).forEach((m) => { m.classList.toggle('lit', m.dataset.section === s.id); m.classList.toggle('dim', m.dataset.section !== s.id); });
    $('#sec-prev').disabled = i === 0; $('#sec-next').disabled = i === 8;
    markSelected();
  }

  /* ----- look again ----- */
  function lookStep(J, i) {
    const svg = J.geo.svg;
    const looking = state.look;
    $$('.a-sec', svg).forEach((g) => {
      const show = looking && Number(g.dataset.step) <= i;
      g.classList.toggle('shown', show);
      g.classList.toggle('current', looking && Number(g.dataset.step) === i);
      $$('[data-group]', g).forEach((n) => n.setAttribute('tabindex', show ? '0' : '-1'));
    });
    const secIdx = Math.min(i, 8);
    $$('.sec-name', svg).forEach((b) => b.classList.toggle('active', looking && i < 9 && b.dataset.section === D.sections[secIdx].id));
    // running tally of what has been revealed
    const revealed = D.audit.filter((g) => g.part === 'return' ? i >= 9 : (g.section === 'S01|S02' ? i >= 1 : secIndex[g.section] <= i));
    $('#look-tally').textContent = looking ? `Revealed so far: ${revealed.reduce((a, g) => a + g.count, 0)} of 70 cameras · ${revealed.length} of 14 groups` : '';
    $('#look-prev').disabled = !looking || i === 0; $('#look-next').disabled = !looking || i === 9;
    if (!looking) {
      $('#look-step').textContent = '';
      $('#look-name').textContent = 'The same route';
      $('#look-diary').textContent = 'From home to the office, before I look again.';
      $('#look-rec-label').hidden = true; $('#look-recorded').innerHTML = '';
      return;
    }
    $('#look-rec-label').hidden = false;
    if (i >= 9) {
      $('#look-step').textContent = 'Coming back';
      $('#look-name').textContent = 'Then I went back';
      $('#look-diary').textContent = 'On the tram back, I kept one total for the whole stretch, so these aren’t placed on the map.';
      $('#look-recorded').innerHTML = `<p class="rec-line"><span class="rec-ticks" aria-hidden="true">${'<i></i>'.repeat(25)}</span><strong>25</strong> on the tram from Nyugati pályaudvar to Mechwart liget, right-hand window. One total for the whole stretch. <button type="button" class="link-btn" data-group="G-010">G-010 →</button></p><p class="rec-line muted">Apart from the tram, my way back isn’t in my records: it is neither a zero nor part of the 70.</p>`;
      return;
    }
    const s = D.sections[i];
    const nDiary = routeEntries.filter((e) => e.section === s.id).length;
    $('#look-step').textContent = `Section ${i + 1} of 9`;
    $('#look-name').textContent = s.name;
    $('#look-diary').textContent = '';
    const groups = D.audit.filter((g) => (g.section === s.id && g.part !== 'return') || (i === 1 && g.section === 'S01|S02'));
    let html = groups.map((g) => `<p class="rec-line${g.section === 'S01|S02' ? ' unresolved' : ''}"><span class="rec-ticks" aria-hidden="true">${'<i></i>'.repeat(g.count)}</span><strong>${g.count}</strong> ${esc(g.where)}${g.view ? ` <span class="muted">· ${esc(g.view)}</span>` : ''} <button type="button" class="link-btn" data-group="${g.id}">${g.id} →</button></p>`).join('');
    if (i === 1) html += `<p class="rec-line muted">These four were near home or on this walk. I can’t say which, so they sit in their own row.</p>`;
    if (D.sectionStates[s.id] === 'looked') html += `<p class="rec-line"><span class="lg-box" aria-hidden="true"></span> ${s.id === 'S09' ? 'I looked inside the elevator cabin and found nothing new. I already knew that camera.' : s.id === 'S05' ? 'I looked inside the train and found nothing new.' : 'I looked here and found nothing new.'} That doesn’t mean there was no camera.</p>`;
    if (!html) html = '<p class="rec-line muted">Nothing recorded here.</p>';
    $('#look-recorded').innerHTML = html;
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
          <span class="ms-text">${esc(e.summary)}</span>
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
  function renderCalendar() {
    $('#calendar').innerHTML = days.map((iso, i) => {
      const list = entries.filter((e) => e.date === iso); const d = parse(iso);
      const monthStart = i === 0 || d.getUTCDate() === 1;
      return `<div class="cal-day${list.length ? '' : ' blank'}${iso === '2026-09-27' ? ' method-change' : ''}">
        <div class="cal-stack">${list.map((e) => `<button type="button" class="cal-dot ${dotClass(e)}" data-entry="${e.id}" aria-label="${esc(entryLabel(e))} Read the record."></button>`).join('')}</div>
        ${list.length ? `<button type="button" class="cal-date" data-day="${iso}" aria-label="${esc(longDate(iso))}: ${list.length} ${list.length === 1 ? 'camera record' : 'camera records'}. Read.">` : '<span class="cal-date">'}${d.getUTCDate()}${monthStart ? `<span class="cal-month">${MONTHS[d.getUTCMonth()]}</span>` : ''}${list.length ? '</button>' : '</span>'}
      </div>`;
    }).join('');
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

  /* ----- tram: direction of travel and the window I looked from ----- */
  function tickGrid(parent, x, y, w, count, cls, pitch = 7, rowH = 20, h = 14) {
    const per = Math.max(1, Math.floor((w + pitch * 0.4) / pitch)); const rows = Math.ceil(count / per);
    for (let i = 0; i < count; i++) {
      const r = Math.floor(i / per), inRow = r === rows - 1 ? count - r * per : per, rw = (inRow - 1) * pitch;
      const cx = x + (w - rw) / 2 + (i % per) * pitch, cy = y + r * rowH;
      el('line', { x1: cx, y1: cy, x2: cx, y2: cy + h, class: cls }, parent);
    }
    return rows * rowH;
  }
  // Plain ticks, one per camera, in groups of five so they can be counted. Left-aligned at x.
  function tally(parent, x, y, count, cls, h = 16) {
    const pitch = 5, gap = 9;
    for (let i = 0; i < count; i++) { const cx = x + i * pitch + Math.floor(i / 5) * gap; el('line', { x1: cx, y1: y, x2: cx, y2: y + h, class: cls }, parent); }
    return (count - 1) * pitch + Math.floor((count - 1) / 5) * gap;
  }
  function arrowLine(parent, xa, xb, y, dir, cls) {
    el('line', { x1: xa, y1: y, x2: xb, y2: y, class: cls }, parent);
    const tip = dir > 0 ? xb : xa; el('path', { d: `M${tip - dir * 14},${y - 8} L${tip},${y} L${tip - dir * 14},${y + 8}`, class: cls + ' arrow' }, parent);
  }
  // A small tram seen from the side, standing on the track, with its pantograph and windows, and a text label below the track.
  function tramGlyph(parent, cx, y, dir) {
    const g = el('g', { class: 'tram-glyph' }, parent);
    const w = 58, h = 17, top = y - 4 - h;   // body sits just above the rail
    el('path', { d: `M${cx - 6},${top} l6,-7 l6,7 M${cx},${top - 7} h-8`, class: 'tg-pole' }, g);
    // body with a sloped front in the direction of travel
    const back = cx - dir * w / 2, front = cx + dir * w / 2;
    el('path', { d: `M${back},${top} L${front - dir * 6},${top} L${front},${top + 7} L${front},${top + h} L${back},${top + h} Z`, class: 'tg-body' }, g);
    for (const k of [0, 1, 2, 3]) el('rect', { x: cx - w / 2 + 6 + k * 12, y: top + 3, width: 8, height: 6, class: 'tg-win' }, g);
    for (const dx of [-w / 2 + 11, w / 2 - 11]) el('circle', { cx: cx + dx, cy: y - 3, r: 2.6, class: 'tg-wheel' }, g);
    txt(g, cx, y + 17, 'tram 4/6', 'tg-label');
    return g;
  }
  function renderTram() {
    const narrow = isNarrow();
    const W = narrow ? 400 : 960, x0 = narrow ? 16 : 40, x1 = narrow ? 384 : 720, len = x1 - x0;
    const H = narrow ? 482 : 398;
    const px = (f) => x0 + len * f;
    const parts = secById.S03.parts;
    const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'tram-svg', role: 'group', 'aria-label': 'Counting cameras from tram 4/6, one part of the audit. Outbound tram ride, Mechwart liget to Nyugati pályaudvar across Margaret Bridge, counted by stretch: 7 cameras before the bridge, 1 on it, 13 on the Pest side. Return tram ride, Nyugati pályaudvar to Mechwart liget: 25 cameras counted on the return ride. Individual locations not recorded.' });

    // ---- outbound ride: counted by stretch, crossing the bridge
    const yT = 96, fTop = yT + 28, fH = narrow ? 64 : 58;
    txt(svg, x0, 22, 'OUTBOUND TRAM RIDE', 'dir-label', 'start');
    txt(svg, x0, 40, 'Mechwart liget → Nyugati pályaudvar · counted by stretch', 'dir-sub', 'start');
    el('rect', { x: px(0.42), y: yT - 26, width: px(0.58) - px(0.42), height: fTop + fH + 30 - (yT - 26), class: 'river' }, svg);
    arrowLine(svg, x0, x1 + (narrow ? 0 : 14), yT, 1, 'track');
    for (const k of [-7, 7]) el('line', { x1: px(0.42), y1: yT + k, x2: px(0.58), y2: yT + k, class: 'deck' }, svg);
    el('circle', { cx: x0, cy: yT, r: 5, class: 'stop' }, svg); el('circle', { cx: x1, cy: yT, r: 5, class: 'stop' }, svg);
    // on the phone the tram drawing sits close to the start, so the stop names go up to the line of the bridge label
    txt(svg, x0, yT - (narrow ? 30 : 14), 'Mechwart liget', 'stop-name small', 'start');
    txt(svg, x1, yT - (narrow ? 30 : 14), narrow ? 'Nyugati' : 'Nyugati pályaudvar', 'stop-name small', 'end');
    txt(svg, (px(0.42) + px(0.58)) / 2, yT - 30, narrow ? 'bridge' : 'Margaret Bridge', 'stop-name small');
    tramGlyph(svg, px(narrow ? 0.335 : 0.22), yT, 1);
    for (const p of parts) {
      const gr = D.audit.find((q) => q.section === 'S03' && q.part === p.id);
      const a = px(p.a) + (p.a > 0 ? 3 : 0), b = px(p.b) - (p.b < 1 ? 3 : 0);
      const g = el('g', { class: 'agroup', role: 'button', tabindex: '0', 'data-group': gr.id, 'aria-label': `${gr.id}: ${gr.count} ${gr.count === 1 ? 'camera' : 'cameras'}, ${p.name}, going out. Open details.` }, svg);
      el('rect', { x: a, y: fTop, width: b - a, height: fH, class: 'field' }, g);
      tickGrid(g, a + 6, fTop + 10, b - a - 12, gr.count, 'tick', narrow ? 6 : 7, 20, 14);
      txt(g, (a + b) / 2, fTop + fH - 9, String(gr.count), 'field-n');
      const name = narrow ? (p.id === 'before' ? 'before bridge' : p.id === 'bridge' ? 'on it' : 'Pest side') : (p.id === 'before' ? 'before Margaret Bridge' : p.id === 'bridge' ? 'on the bridge' : 'on the Pest side');
      txt(svg, (a + b) / 2, fTop + fH + 18, name, 'part-label');
    }

    // ---- return ride: the same stretch, one total, no stretches and no bridge marked
    const y0 = 238, yR = y0 + 86;
    txt(svg, x0, y0, 'RETURN TRAM RIDE', 'dir-label', 'start');
    txt(svg, x0, y0 + 18, 'Nyugati pályaudvar → Mechwart liget · one total', 'dir-sub', 'start');
    arrowLine(svg, x0 - (narrow ? 0 : 14), x1, yR, -1, 'track track-return');
    el('circle', { cx: x0, cy: yR, r: 5, class: 'stop' }, svg); el('circle', { cx: x1, cy: yR, r: 5, class: 'stop' }, svg);
    txt(svg, x0, yR + 24, 'Mechwart liget', 'stop-name small', 'start');
    txt(svg, x1, yR + 24, narrow ? 'Nyugati' : 'Nyugati pályaudvar', 'stop-name small', 'end');
    tramGlyph(svg, px(0.6), yR, -1);
    // bracket over the whole stretch
    const yb = yR - 36;
    el('path', { d: `M${x0},${yb + 7} L${x0},${yb} L${x1},${yb} L${x1},${yb + 7}`, class: 'bracket whole' }, svg);
    txt(svg, x0 + 4, yb - 7, 'the whole stretch', 'part-label', 'start');
    const g = D.audit.find((q) => q.part === 'return');
    const rg = el('g', { class: 'agroup', role: 'button', tabindex: '0', 'data-group': g.id, 'aria-label': `${g.id}: 25 cameras counted on the return ride. Individual locations not recorded. Open details.` }, svg);
    if (narrow) {
      const bx = x0, by = yR + 40, bw = len, bh = 84;
      el('path', { d: `M${x0 + 130},${yb} L${x0 + 130},${by}`, class: 'leader' }, svg);
      el('rect', { x: bx, y: by, width: bw, height: bh, class: 'field field-agg' }, rg);
      txt(rg, bx + 14, by + 40, '25', 'agg-big', 'start');
      tally(rg, bx + 62, by + 14, 25, 'tick', 16);
      txt(rg, bx + 62, by + 50, 'cameras counted on the return ride', 'part-label strong', 'start');
      txt(rg, bx + 62, by + 68, 'Individual locations not recorded', 'part-label', 'start');
    } else {
      const bx = 752, by = yb - 22, bw = 196, bh = 120;
      el('path', { d: `M${x1},${yb} L${bx},${yb}`, class: 'leader' }, svg);
      el('rect', { x: bx, y: by, width: bw, height: bh, class: 'field field-agg' }, rg);
      txt(rg, bx + 14, by + 36, '25', 'agg-big', 'start');
      txt(rg, bx + 62, by + 20, 'cameras counted', 'part-label strong', 'start'); txt(rg, bx + 62, by + 36, 'on the return ride', 'part-label strong', 'start');
      tally(rg, bx + 14, by + 54, 25, 'tick', 16);
      txt(rg, bx + 14, by + 92, 'Individual locations', 'part-label', 'start'); txt(rg, bx + 14, by + 108, 'not recorded', 'part-label', 'start');
    }
    // key
    const ky = narrow ? H - 14 : 40, kx = narrow ? x0 : 790;
    el('line', { x1: kx, y1: ky - 12, x2: kx, y2: ky + 2, class: 'tick' }, svg);
    txt(svg, kx + 10, ky, 'one tick = one camera', 'part-label', 'start');
    const box = $('#tram-graphic'); box.innerHTML = ''; box.appendChild(svg);
  }

  /* ----- 13 and 70: one route spine, two kinds of record ----- */
  function renderCompare() {
    const narrow = isNarrow();
    const box = $('#compare'); box.innerHTML = '';
    const len = narrow ? 620 : 900, spans = sectionSpans(len);
    // P(d, off): d = distance along the route; off > 0 = the diary side, off < 0 = the afternoon side
    const X = 196, Y = 196;
    const G = narrow
      ? { W: 400, H: len + 130, P: (d, off) => ({ x: X - off, y: 78 + d }) }
      : { W: 1200, H: 430, P: (d, off) => ({ x: 170 + d, y: Y - off }) };
    const svg = el('svg', { viewBox: `0 0 ${G.W} ${G.H}`, class: `compare-svg compare-${narrow ? 'v' : 'h'}`, role: 'group', 'aria-label': 'The route, once. On one side, the 13 camera records by section. On the other, the 70 cameras from 16 October by section, with 4 not placed in one section and 25 from the tram back recorded as one total.' }, box);
    const s3 = spans.find((s) => s.id === 'S03'); const fr = (s, f) => s.a + (s.b - s.a) * f;
    // two lanes, one per kind of record, either side of the shared route
    if (narrow) { el('rect', { x: 66, y: 66, width: X - 14 - 66, height: len + 24, class: 'lane lane-d' }, svg); el('rect', { x: X + 14, y: 66, width: 316 - X - 14, height: len + 24, class: 'lane lane-a' }, svg); }
    else { el('rect', { x: 170, y: Y - 128, width: len, height: 114, class: 'lane lane-d' }, svg); el('rect', { x: 170, y: Y + 30, width: len, height: 58, class: 'lane lane-a' }, svg); }
    // the river, only across the route and its two lanes
    { const a = G.P(fr(s3, 0.42), 0), b = G.P(fr(s3, 0.58), 0);
      if (narrow) { el('rect', { x: 0, y: a.y, width: 318, height: b.y - a.y, class: 'river' }, svg); txt(svg, 312, (a.y + b.y) / 2 + 4, 'Danube', 'river-label', 'end'); }
      else { el('rect', { x: a.x, y: 46, width: b.x - a.x, height: Y + 88 - 46, class: 'river' }, svg); txt(svg, (a.x + b.x) / 2, 38, 'Margaret Bridge · Danube', 'stop-name small'); } }
    for (const s of spans) { const a = G.P(s.a, 0), b = G.P(s.b, 0); el('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, class: `seg seg-${s.mode}` }, svg); }
    // landmarks on the shared route
    for (const lm of D.landmarks) {
      if (lm.bridge || lm.row === 2) continue;
      const d = landmarkPos(spans, lm), p = G.P(d, 0);
      el('circle', { cx: p.x, cy: p.y, r: 4.5, class: 'stop' }, svg);
      if (narrow) txt(svg, p.x + 9, p.y - 4, lm.name, 'c-landmark', 'start');
      else txt(svg, p.x + 6, p.y - 10, lm.name, 'c-landmark', 'start');
    }
    spans.forEach((s, i) => { if (i > 0) { const a = G.P(s.a, 7), b = G.P(s.a, -7); el('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y, class: 'boundary' }, svg); } });
    const st = G.P(0, 0), en = G.P(len, 0);
    el('circle', { cx: st.x, cy: st.y, r: 8, class: 'start-ring' }, svg); el('circle', { cx: st.x, cy: st.y, r: 3.5, class: 'end-cap' }, svg);
    el('rect', { x: en.x - 6, y: en.y - 6, width: 12, height: 12, class: 'end-cap' }, svg);
    if (narrow) { txt(svg, st.x, st.y - 16, 'home', 'end-label'); txt(svg, en.x, en.y + 26, 'office', 'end-label'); }
    else { txt(svg, st.x - 16, st.y + 4, 'home', 'end-label', 'end'); txt(svg, en.x + 16, en.y + 4, 'office', 'end-label', 'start'); }
    for (const s of spans) {
      const m = (s.a + s.b) / 2;
      if (narrow) { const p = G.P(m, 0); txt(svg, 6, p.y + 4, s.short.toUpperCase(), 'sec-name', 'start'); }
      else { const p = G.P(m, -20); txt(svg, p.x, p.y + 4, s.short.toUpperCase(), 'sec-name'); }
    }

    // diary: one dot per entry, stacked away from the spine
    const dg = el('g', { class: 'c-diary' }, svg);
    for (const s of spans) {
      const list = routeEntries.filter((e) => e.section === s.id).sort((a, b) => a.date.localeCompare(b.date));
      if (!list.length) continue;
      if (s.id === 'S03') { list.forEach((e) => cDot(dg, G.P(fr(s, e.at) - (e.at === 1 ? 10 : 0), 26), e)); continue; }
      const m = (s.a + s.b) / 2;
      list.forEach((e, k) => cDot(dg, G.P(m, 26 + k * 17), e));
      const c = G.P(m, 26 + list.length * 17);
      txt(dg, c.x + (narrow ? 4 : 0), c.y + (narrow ? 5 : 4), String(list.length), 'c-count', narrow ? 'end' : 'middle');
    }

    // the afternoon: one tick per camera, in rows on the other side
    const ag = el('g', { class: 'c-audit' }, svg);
    const pitch = 6;
    function tickRow(groups, mid, label, cls) {
      const total = groups.reduce((x, g) => x + g.count, 0);
      let i = 0;
      for (const g of groups) {
        const gg = el('g', { class: 'agroup', role: 'button', tabindex: '0', 'data-group': g.id, 'aria-label': `${g.id}: ${g.count} ${g.count === 1 ? 'camera' : 'cameras'}, ${g.where}. Open details.` }, ag);
        const pts = [];
        for (let k = 0; k < g.count; k++, i++) {
          if (narrow) { const p = G.P(mid, -(26 + i * pitch)); pts.push(p); el('line', { x1: p.x, y1: p.y - 7, x2: p.x, y2: p.y + 7, class: cls }, gg); }
          else { const p = G.P(mid - ((total - 1) * pitch) / 2 + i * pitch, -40); pts.push(p); el('line', { x1: p.x, y1: p.y, x2: p.x, y2: p.y + 14, class: cls }, gg); }
        }
        const xs = pts.map((p) => p.x), ys = pts.map((p) => p.y);
        el('rect', { x: Math.min(...xs) - 4, y: Math.min(...ys) - (narrow ? 11 : 4), width: Math.max(...xs) - Math.min(...xs) + 8, height: narrow ? 22 : 22, class: 'hit' }, gg);
      }
      if (narrow) { const p = G.P(mid, -(26 + (total - 1) * pitch + 10)); txt(ag, p.x, p.y + 5, label, 'c-count', 'start'); }
      else { const p = G.P(mid, -72); txt(ag, p.x, p.y, label, 'c-count'); }
    }
    for (const s of spans) {
      if (s.id === 'S03') { for (const part of s.parts) { const g = D.audit.filter((q) => q.section === 'S03' && q.part === part.id); tickRow(g, fr(s, (part.a + part.b) / 2), String(g[0].count), 'tick'); } continue; }
      const g = D.audit.filter((q) => q.section === s.id);
      if (g.length) tickRow(g, (s.a + s.b) / 2, String(g.reduce((x, q) => x + q.count, 0)), 'tick');
      else if (D.sectionStates[s.id] === 'looked') { const p = G.P((s.a + s.b) / 2, narrow ? -24 : -48); txt(ag, p.x, p.y + 4, 'looked', 'c-looked', narrow ? 'start' : 'middle'); }
    }

    // four I can't place in one section: near home or the walk
    {
      const s1 = spans[0], s2 = spans[1]; const un = D.audit.filter((q) => q.section === 'S01|S02');
      const gg = el('g', { class: 'c-unplaced' }, ag);
      const mid = (s1.a + s2.b) / 2;
      if (narrow) {
        const a = G.P(s1.a + 6, -104), b = G.P(s2.b - 6, -104);
        el('path', { d: `M${a.x + 6},${a.y} L${a.x},${a.y} L${b.x},${b.y} L${b.x + 6},${b.y}`, class: 'bracket dashed' }, gg);
        let i = 0;
        un.forEach((g) => { const sub = el('g', { class: 'agroup', role: 'button', tabindex: '0', 'data-group': g.id, 'aria-label': `${g.id}: ${g.count} ${g.count === 1 ? 'camera' : 'cameras'}, near home or on the walk, not placed. Open details.` }, gg);
          const x0 = G.P(mid, -(116 + i * pitch)).x;
          for (let k = 0; k < g.count; k++, i++) { const p = G.P(mid - 12, -(116 + i * pitch)); el('line', { x1: p.x, y1: p.y - 7, x2: p.x, y2: p.y + 7, class: 'tick unresolved' }, sub); }
          el('rect', { x: x0 - 4, y: G.P(mid - 12, 0).y - 11, width: g.count * pitch + 4, height: 22, class: 'hit' }, sub); });
        const p = G.P(mid, -116); txt(gg, p.x, p.y + 12, '4 not placed:', 'c-note', 'start'); txt(gg, p.x, p.y + 26, 'near home', 'c-note', 'start'); txt(gg, p.x, p.y + 40, 'or the walk', 'c-note', 'start');
      } else {
        const a = G.P(s1.a + 6, -112), b = G.P(s2.b - 6, -112);
        el('path', { d: `M${a.x},${a.y - 6} L${a.x},${a.y} L${b.x},${b.y} L${b.x},${b.y - 6}`, class: 'bracket dashed' }, gg);
        let i = 0;
        un.forEach((g) => { const sub = el('g', { class: 'agroup', role: 'button', tabindex: '0', 'data-group': g.id, 'aria-label': `${g.id}: ${g.count} ${g.count === 1 ? 'camera' : 'cameras'}, near home or on the walk, not placed. Open details.` }, gg);
          const x0 = G.P(mid - 9 + i * pitch, 0).x;
          for (let k = 0; k < g.count; k++, i++) { const p = G.P(mid - 9 + i * pitch, -90); el('line', { x1: p.x, y1: p.y, x2: p.x, y2: p.y + 14, class: 'tick unresolved' }, sub); }
          el('rect', { x: x0 - 4, y: G.P(0, -86).y, width: g.count * pitch + 2, height: 22, class: 'hit' }, sub); });
        const p = G.P(mid, -130); txt(gg, p.x, p.y + 4, '4 near home or the walk,', 'c-note'); txt(gg, p.x, p.y + 18, 'not placed', 'c-note');
      }
    }

    // the way back on the tram: one total, along the whole stretch, not placed
    {
      const g = D.audit.find((q) => q.part === 'return');
      const gg = el('g', { class: 'agroup c-return', role: 'button', tabindex: '0', 'data-group': g.id, 'aria-label': `${g.id}: 25 cameras on the tram coming back, one total for the whole stretch, not placed. Open details.` }, ag);
      // A bracket marks the whole tram stretch; the tally itself sits off to one side, away from the bridge.
      if (narrow) {
        const top = G.P(s3.a + 2, 0).y, bot = G.P(s3.b - 2, 0).y, bx = 352;
        el('path', { d: `M${bx - 6},${top} L${bx},${top} L${bx},${bot} L${bx - 6},${bot}`, class: 'bracket whole' }, ag);
        const s4 = spans.find((s) => s.id === 'S04'); const by = G.P(s4.a, 0).y + 14;
        el('path', { d: `M${bx},${bot} L${bx},${by}`, class: 'leader' }, ag);
        el('rect', { x: 314, y: by, width: 84, height: 122, class: 'field field-agg' }, gg);
        for (let r = 0; r < 5; r++) tally(gg, 324, by + 10 + r * 16, 5, 'tick', 12);
        txt(gg, 352, by + 22, '25', 'c-count c-agg', 'start');
        txt(gg, 322, by + 96, 'tram back:', 'c-note strong', 'start'); txt(gg, 322, by + 110, 'one total', 'c-note', 'start');
      } else {
        const a = G.P(s3.a + 2, -100), b = G.P(s3.b - 2, -100);
        el('path', { d: `M${a.x},${a.y - 7} L${a.x},${a.y} L${b.x},${b.y} L${b.x},${b.y - 7}`, class: 'bracket whole' }, ag);
        txt(ag, a.x + 4, a.y + 16, 'the whole tram stretch, coming back', 'c-note', 'start');
        const bx = b.x + 40, by = a.y - 22;
        el('path', { d: `M${b.x},${a.y} L${bx},${a.y}`, class: 'leader' }, ag);
        el('rect', { x: bx, y: by, width: 260, height: 44, class: 'field field-agg' }, gg);
        txt(gg, bx + 12, by + 30, '25', 'c-count c-agg', 'start');
        tally(gg, bx + 50, by + 14, 25, 'tick', 16);
        txt(gg, bx, by + 62, 'one total, not placed along the stretch', 'c-note strong', 'start');
      }
    }

    // each lane labelled directly: what one mark means
    if (narrow) {
      el('circle', { cx: X - 26, cy: 34, r: 6, class: 'mark-dot on-route' }, svg); txt(svg, X - 38, 30, 'DIARY · 13', 'c-key', 'end'); txt(svg, X - 38, 46, 'one dot =', 'c-key-sub', 'end'); txt(svg, X - 38, 60, 'one camera record', 'c-key-sub', 'end');
      el('line', { x1: X + 26, y1: 27, x2: X + 26, y2: 41, class: 'tick key-tick' }, svg); txt(svg, X + 36, 30, '16 OCT · 70', 'c-key c-key-a', 'start'); txt(svg, X + 36, 46, 'one tick = one camera', 'c-key-sub', 'start');
    } else {
      const k1 = G.P(0, 92); txt(svg, 20, k1.y - 14, 'DIARY · 13', 'c-key', 'start'); txt(svg, 20, k1.y + 4, '30 days, on the route', 'c-key-sub', 'start');
      el('circle', { cx: 26, cy: k1.y + 24, r: 6, class: 'mark-dot on-route' }, svg); txt(svg, 40, k1.y + 28, '= one camera record', 'c-key-sub', 'start');
      const k2 = G.P(0, -50); txt(svg, 20, k2.y - 4, '16 OCTOBER · 70', 'c-key c-key-a', 'start'); txt(svg, 20, k2.y + 14, 'one afternoon', 'c-key-sub', 'start');
      el('line', { x1: 26, y1: k2.y + 26, x2: 26, y2: k2.y + 40, class: 'tick key-tick' }, svg); txt(svg, 40, k2.y + 38, '= one camera', 'c-key-sub', 'start');
    }
    $('#compare-read').textContent = 'My diary gathers at the two ends of the route: near home and at the office. Looking on purpose, I found the most along the tram, in the station underpass and on the walk to the office, where the diary is almost empty.';
  }
  function cDot(parent, p, e) {
    const g = el('g', { class: 'mark', role: 'button', tabindex: '0', 'data-entry': e.id, 'data-section': e.section, 'aria-label': entryLabel(e) + ' Read the record.' }, parent);
    el('circle', { cx: p.x, cy: p.y, r: 11, class: 'hit' }, g);
    el('circle', { cx: p.x, cy: p.y, r: 10, class: 'sel-ring' }, g);
    el('circle', { cx: p.x, cy: p.y, r: 6, class: dotClass(e) }, g);
  }

  function renderAuditList() {
    const secName = (g) => g.section === 'S01|S02' ? 'Near home or the walk to Mechwart liget · not placed in one section' : g.part === 'return' ? 'Tram 4/6, coming back · one total for the whole stretch' : g.part ? 'Tram 4/6, going out · ' + secById.S03.parts.find((p) => p.id === g.part).name : secById[g.section].name;
    $('#audit-list').innerHTML = D.audit.map((g) => `<li><button type="button" class="audit-btn" data-group="${g.id}" aria-label="${g.id}: ${g.count} ${g.count === 1 ? 'camera' : 'cameras'}. ${esc(secName(g))}. Open details."><span class="ab-id">${g.id}</span><span class="ab-n">${g.count} <small>${g.count === 1 ? 'camera' : 'cameras'}</small></span><span class="ab-where">${esc(secName(g))}</span><span class="ab-go" aria-hidden="true">→</span></button></li>`).join('');
  }
  // 13 under the number: the one camera my notes tie to three entries, and the other 10 as a remainder.
  // The 10 are not grouped by camera: the diary does not establish how many cameras they are.
  function renderSplit() {
    const same = routeEntries.filter((e) => e.movingCamera).sort((a, b) => a.movingCamera - b.movingCamera);
    const rest = routeEntries.filter((e) => !e.movingCamera).sort((a, b) => a.id.localeCompare(b.id));
    const noticed = (e) => e.mode === 'Expected / remembered' ? 'remembered it' : 'noticed it';
    const label = (e) => `${longDate(e.date)}, ${secById[e.section].name}. I ${noticed(e)}. Read the record.`;
    const dot = (e) => `<li><button type="button" class="cal-dot ${dotClass(e)}" data-entry="${e.id}" aria-label="${esc(label(e))}"></button></li>`;
    $('#entry-split').innerHTML = `
      <div class="es-row es-camera" role="group" aria-labelledby="es-cam-h">
        <p class="es-head" id="es-cam-h">One camera, three camera records.</p>
        <div class="es-body">
          <ol class="es-dots es-cluster">${same.map((e) => `<li><button type="button" class="cal-dot ${dotClass(e)}" data-entry="${e.id}" aria-label="${esc(label(e))}"></button><span class="es-date" aria-hidden="true">${shortDate(e.date)}</span></li>`).join('')}</ol>
          <p class="es-note">The same camera near home: I noticed it, then remembered it, then noticed something new about it.</p>
        </div>
      </div>
      <div class="es-row es-rest" role="group" aria-labelledby="es-rest-h">
        <p class="es-head" id="es-rest-h">${rest.length} other camera records.</p>
        <div class="es-body">
          <ol class="es-dots">${rest.map(dot).join('')}</ol>
          <p class="es-note">Not sorted by camera. My notes don’t say how many different cameras these are.</p>
        </div>
      </div>
      <p class="es-sum" aria-label="${same.length} plus ${rest.length} equals ${same.length + rest.length} camera records">${same.length} + ${rest.length} = ${same.length + rest.length} records</p>`;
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
  function openDialog(html, returnFocus) {
    $('#detail-body').innerHTML = html;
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

  /* ================= wiring ================= */
  const first = makeJourney({ wrap: '#journey-first', route: '#route-first', routeOpts: { diary: true, sectionBands: true, walker: true, tight: true, label: 'My route with the 13 camera records made along it' }, onStep: firstStep });
  const look = makeJourney({ wrap: '#journey-look', route: '#route-look', routeOpts: { audit: true, walker: true, lookTight: true, label: 'The same route, with only what I found on 16 October, revealed as I reach each section' }, onStep: lookStep, enabled: false });

  // Before Look Again, the story ends at the transition: the audit, the comparison and the ending
  // are hidden (out of view and out of the tab order). Look Again reveals them; the rewind hides them again.
  const LOCKED = ['#audit-story', '#difference', '#ending'];
  function setLook(on) {
    state.look = on; look.enabled = on;
    document.body.classList.toggle('looking', on);
    document.body.classList.toggle('story-locked', !on);
    LOCKED.forEach((s) => { $(s).hidden = !on; });
    look.wrap.classList.toggle('negative', on);
    look.runway.hidden = !on;
    $('#legend-look').classList.toggle('show-audit', on);
    $$('.masthead nav a').forEach((a) => { const locked = !on && isLockedTarget(a.getAttribute('href')); a.classList.toggle('nav-locked', locked); if (locked) a.setAttribute('aria-describedby', 'gate-instruction'); else a.removeAttribute('aria-describedby'); });
    if (on) look.reserve();
  }
  function isLockedTarget(hash) {
    if (!hash || hash.charAt(0) !== '#' || hash.length < 2) return false;
    const t = document.getElementById(hash.slice(1));
    return !!t && LOCKED.some((s) => $(s).contains(t));
  }
  function mastH() { return parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--mast')) || 0; }
  function scrollToEl(node, smooth) {
    const top = node.getBoundingClientRect().top + window.scrollY - mastH() - 16;
    window.scrollTo({ top: Math.max(0, Math.round(top)), behavior: smooth && !reduceMotion() ? 'smooth' : 'instant' });
  }
  // A locked section was asked for: go to the Look Again transition instead.
  function toGate(smooth) {
    scrollToEl($('#look-gate'), smooth);
    $('#h-look').focus({ preventScroll: true });
  }
  function openAudit() {
    if (!state.look) setLook(true);
    $('#look-status').textContent = 'The audit is open below.';
    requestAnimationFrame(() => { scrollToEl($('#audit-story'), true); $('#h-audit').focus({ preventScroll: true }); });
  }
  function rewind() {
    if (dlg.open) dlg.close();
    setLook(false);
    $('#look-status').textContent = '';
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    scrollToEl($('#first-pass'), false);
    $('#h-first').focus({ preventScroll: true });
    first.reserve();
  }

  function activate(target) {
    const open = target.closest('[data-open]'); if (open) { openEntry(open.dataset.open); return true; }
    const ent = target.closest('[data-entry]'); if (ent) { openEntry(ent.dataset.entry); return true; }
    const grp = target.closest('[data-group]'); if (grp) { openGroup(grp.dataset.group); return true; }
    const day = target.closest('[data-day]'); if (day) { openDay(day.dataset.day); return true; }
    const pill = target.closest('[data-sec-index]'); if (pill) { first.goto(Number(pill.dataset.secIndex)); return true; }
    return false;
  }
  document.addEventListener('click', (ev) => {
    const link = ev.target.closest('a[href^="#"]');
    if (link && !state.look && isLockedTarget(link.getAttribute('href'))) { ev.preventDefault(); toGate(true); return; }
    if (ev.target.closest('#detail') && ev.target.closest('[data-open]')) { ev.preventDefault(); const id = ev.target.closest('[data-open]').dataset.open; const rf = dlg._returnFocus; dlg.close(); openEntry(id); dlg._returnFocus = rf; return; }
    activate(ev.target);
  });
  document.addEventListener('keydown', (ev) => {
    const t = ev.target;
    if ((ev.key === 'Enter' || ev.key === ' ') && t instanceof SVGElement && t.getAttribute('role') === 'button') { ev.preventDefault(); activate(t); }
  });
  $('#sec-prev').addEventListener('click', () => first.goto(first.step - 1));
  $('#sec-next').addEventListener('click', () => first.goto(first.step + 1));
  $('#look-prev').addEventListener('click', () => look.goto(look.step - 1));
  $('#look-next').addEventListener('click', () => look.goto(look.step + 1));
  $('#look-button').addEventListener('click', openAudit);
  $('#rewind').addEventListener('click', rewind);
  window.addEventListener('hashchange', () => { if (!state.look && isLockedTarget(location.hash)) toGate(false); });
  $('#essay-link').href = D.essayUrl;

  function legendHTML(kind) {
    const walker = '<span class="lg-walker" aria-hidden="true"></span>';
    const items = [`<li>${walker} <span>me<span class="lg-long">, moving along the route</span></span></li>`, '<li><span class="lg-dot on-route" aria-hidden="true"></span> <span>Camera record<span class="lg-long"> (16 Sep – 15 Oct)</span></span></li>'];
    if (kind === 'diary') items.splice(0, 1, '<li><span class="lg-dot elsewhere" aria-hidden="true"></span> Camera record outside the study route</li>');
    if (kind === 'look') items.splice(1);  // the negative map shows the audit only: no diary items
    else items.push('<li><span class="lg-dot on-route action" aria-hidden="true"></span> noticing changed what I did</li>');
    if (kind === 'first') {
      // First pass: the dot key comes first, in full, with its explanation always visible underneath.
      items.splice(1, 1);
      return `<div class="lg-key"><p class="lg-key-label"><span class="lg-dot on-route" aria-hidden="true"></span> One dot = one camera record</p>
        <p class="lg-key-text">Each record documents a moment when I noticed or remembered a camera. The same camera may appear in multiple records if I noticed or remembered it on different occasions.</p></div><ul>${items.join('')}</ul>`;
    }
    if (kind === 'look') items.push('<li class="audit-only"><span class="lg-tick" aria-hidden="true"><i></i></span> <span>One camera<span class="lg-long"> recorded during the audit, 16 Oct</span></span></li>', '<li class="audit-only"><span class="lg-tick unresolved" aria-hidden="true"><i></i></span> <span>dashed: not placed in one section</span></li>', '<li class="audit-only"><span class="lg-box" aria-hidden="true"></span> looked, nothing new</li>');
    return `<ul>${items.join('')}</ul>`;
  }
  $('#legend-first').innerHTML = legendHTML('first');
  $('#legend-diary').innerHTML = legendHTML('diary');
  $('#legend-look').innerHTML = legendHTML('look');

  function setMast() { document.documentElement.style.setProperty('--mast', `${$('.masthead').offsetHeight}px`); }
  function renderAllRoutes() {
    setMast();
    renderRoute($('#route-opening'), { decorative: true, modes: true });
    first.render(); look.render(); renderTram(); renderCompare(); markSelected();
  }
  renderPills(); renderStrip(); renderMoving(); renderAway(); renderCalendar(); renderMatrix(); renderAuditList(); renderSplit(); renderRecords();
  renderInk('e006', '#ink-e006'); renderInk('e016', '#ink-e016');
  renderAllRoutes(); setLook(false);
  // A direct link into a locked section lands on the Look Again transition instead.
  if (isLockedTarget(location.hash)) requestAnimationFrame(() => toGate(false));

  let raf = 0;
  window.addEventListener('scroll', () => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; first.update(); look.update(); }); }, { passive: true });
  let lastNarrow = isNarrow();
  window.addEventListener('resize', () => { setMast(); const n = isNarrow(); if (n !== lastNarrow) { lastNarrow = n; renderAllRoutes(); lookStep(look, Math.max(0, look.step)); } else { first.reserve(); look.reserve(); } });
  // Test hooks
  window.IOMS_CHECK = () => ({
    entries: entries.length, routeEntries: routeEntries.length, offRoute: entries.filter((e) => !e.section).length,
    routeMarks: $$('#route-first .layer-diary [data-entry]').length, lookMarks: $$('#route-look .layer-diary [data-entry]').length,
    auditGroupsOnRoute: new Set($$('#route-look .layer-audit [data-group]').map((n) => n.dataset.group)).size,
    auditGroupsTotal: D.audit.length, auditObservations: D.audit.reduce((a, g) => a + g.count, 0),
    calendarDots: $$('#calendar .cal-dot').length, matrixDots: $$('#matrix .cal-dot').length,
    recordsDiaryDots: $$('#records .cal-dot').length, recordsGroups: new Set($$('#records [data-group]').map((n) => n.dataset.group)).size,
    compareDots: $$('#compare [data-entry]').length, compareGroups: new Set($$('#compare [data-group]').map((n) => n.dataset.group)).size,
    compareTicks: $$('#compare .c-audit line.tick').length,
    splitSame: $$('#entry-split .es-camera [data-entry]').map((n) => n.dataset.entry).join(','), splitRest: $$('#entry-split .es-rest [data-entry]').map((n) => n.dataset.entry).join(','),
    awayCards: $$('#away-list [data-entry]').length
  });
  window.IOMS_STATE = () => ({
    firstStep: first.step, firstWalker: first.walker && first.walker.getAttribute('transform'),
    litFirst: $$('#route-first .mark.lit').map((m) => m.dataset.entry).join(','),
    lookStep: look.step, lookWalker: look.walker && look.walker.getAttribute('transform'), lookWalkerVisible: !!look.walker && look.walker.style.display !== 'none',
    shownAuditGroups: new Set($$('#route-look .a-sec.shown [data-group]').map((n) => n.dataset.group)).size,
    tally: $('#look-tally').textContent, negative: look.wrap.classList.contains('negative'),
    firstPanel: $('#sec-name').textContent, lookPanel: $('#look-name').textContent
  });
})();
