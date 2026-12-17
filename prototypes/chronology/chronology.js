/* Review prototype: the same 21 records in four arrangements. No dependencies. */
(function () {
  'use strict';
  const D = window.IOMS, NS = 'http://www.w3.org/2000/svg';
  const $ = (s) => document.querySelector(s);
  const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const narrow = () => window.matchMedia('(max-width: 700px)').matches;
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const days = Array.from({ length: 30 }, (_, i) => new Date(Date.UTC(2026, 8, 16 + i)).toISOString().slice(0, 10));
  const pd = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)); };
  const short = (iso) => { const d = pd(iso); return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`; };
  const entries = D.entries.slice().sort((a, b) => a.id.localeCompare(b.id));   // ids are chronological
  const di = (e) => days.indexOf(e.date);
  const isAction = (e) => D.ACTION_REACTIONS.includes(e.reaction);
  const secById = Object.fromEntries(D.sections.map((s) => [s.id, s]));
  const lastElsewhere = entries.filter((e) => !e.section).map((e) => e.date).sort().pop();

  const CAPTIONS = [
    'Twenty-one moments, by the day I recorded them.',
    `The same moments, by where they happened. After ${short(lastElsewhere)}, every one is on my route.`,
    'The study changed while I was keeping it.',
    'The same moments, on the route the study came to follow.'
  ];
  const LAYERS = { days: [0, 1, 2], lanes: [1, 2], last: [1, 2], method: [2], route: [3] };

  function el(name, attrs, parent) { const n = document.createElementNS(NS, name); for (const k in attrs) if (attrs[k] != null) n.setAttribute(k, attrs[k]); if (parent) parent.appendChild(n); return n; }
  function txt(parent, x, y, s, cls, anchor) { const t = el('text', { x, y, class: cls, 'text-anchor': anchor || 'start' }, parent); t.textContent = s; return t; }

  // Stack index of each record within its day, optionally within its scope.
  function stackIndex(e, byScope) {
    return entries.filter((o) => o.date === e.date && (!byScope || !!o.section === !!e.section) && o.id < e.id).length;
  }

  /* ---------- geometry: one function per orientation, returning positions for every state ---------- */
  function geometry(v) {
    const total = D.sections.reduce((a, s) => a + s.w, 0);
    const spans = (a0, len) => { let acc = a0; return D.sections.map((s) => { const a = acc; acc += (s.w / total) * len; return { ...s, a, b: acc }; }); };
    if (!v) {
      const col = (i) => 150 + i * 31, yR = 440, yE = 250, route = spans(320, 800), rY = 400;
      return {
        v, W: 1200, H: 520, col, yR, yE, route, rY, endCol: col(29) + 81,
        pos(e, s) {
          const i = di(e);
          if (s === 0) return [col(i), yR - stackIndex(e, false) * 17];
          if (s === 1 || s === 2) return [col(i), (e.section ? yR : yE) - stackIndex(e, true) * 17];
          if (!e.section) { const k = entries.filter((o) => !o.section && o.id < e.id).length; return [62 + (k % 4) * 52, 360 + Math.floor(k / 4) * 40]; }
          const sp = route.find((q) => q.id === e.section);
          if (e.at !== undefined) return [sp.a + (sp.b - sp.a) * e.at - (e.at === 1 ? 8 : 0), rY - 34];
          const k = entries.filter((o) => o.section === e.section && o.at === undefined && o.id < e.id).length;
          return [(sp.a + sp.b) / 2, rY - 34 - k * 17];
        }
      };
    }
    const row = (i) => 124 + i * 27, xR = 216, xE = 86, route = spans(124, 740), rX = 230;
    return {
      v, W: 400, H: 1010, row, xR, xE, route, rX, endRow: row(29) + 63,
      pos(e, s) {
        const i = di(e);
        if (s === 0) return [xR + stackIndex(e, false) * 17, row(i)];
        if (s === 1 || s === 2) return [(e.section ? xR : xE) + stackIndex(e, true) * 17, row(i)];
        if (!e.section) { const k = entries.filter((o) => !o.section && o.id < e.id).length; return [56 + k * 40, 962]; }
        const sp = route.find((q) => q.id === e.section);
        if (e.at !== undefined) return [rX + 32, sp.a + (sp.b - sp.a) * e.at - (e.at === 1 ? 8 : 0)];
        const k = entries.filter((o) => o.section === e.section && o.at === undefined && o.id < e.id).length;
        return [rX + 32 + k * 17, (sp.a + sp.b) / 2];
      }
    };
  }

  /* ---------- drawing ---------- */
  let G, svg, state = 0, playing = 0;
  function layer(name) { return el('g', { class: 'layer', 'data-layer': name }, svg); }

  function drawHorizontal() {
    const { col, yR, yE, route, rY, endCol } = G;
    // date axis
    const L = layer('days');
    days.forEach((iso, i) => {
      const d = pd(iso), has = entries.some((e) => e.date === iso);
      txt(L, col(i), 488, String(d.getUTCDate()), 'day' + (has ? '' : ' blank'), 'middle');
      if (i === 0 || d.getUTCDate() === 1) txt(L, col(i), 506, MONTHS[d.getUTCMonth()].toUpperCase(), 'month', 'middle');
    });
    // lanes
    const N = layer('lanes');
    el('rect', { x: col(0) - 18, y: 186, width: col(29) - col(0) + 36, height: 76, class: 'lane' }, N);
    el('rect', { x: col(0) - 18, y: 376, width: col(29) - col(0) + 36, height: 76, class: 'lane' }, N);
    txt(N, 16, 218, 'AWAY FROM', 'lane-label'); txt(N, 16, 233, 'MY ROUTE', 'lane-label');
    txt(N, 16, 408, 'ON MY', 'lane-label'); txt(N, 16, 423, 'ROUTE', 'lane-label');
    // the last record away from the route: a fact, not a decision date
    const T = layer('last');
    const li = days.indexOf(lastElsewhere);
    txt(T, col(li) + 16, yE + 4, `${short(lastElsewhere)} · last record away from my route`, 'note muted');
    // dated traces of the method
    const M = layer('method');
    const x27 = col(days.indexOf('2026-09-27')) - 15.5;
    el('line', { x1: x27, y1: 160, x2: x27, y2: 458, class: 'rule' }, M);
    txt(M, x27 + 6, 152, '27 Sep · from here I also noted the route section and journey', 'note');
    const i16 = days.indexOf('2026-10-01'), hw = D.handwriting.e016, iw = 236, ih = iw * hw.h / hw.w;
    el('image', { href: '../../' + hw.src, x: col(i16) + 28, y: 176, width: iw, height: ih, 'aria-label': 'Handwritten: Is that still noticing by chance?' }, M);
    el('path', { d: `M${col(i16) + 28},${176 + ih - 6} L${col(i16) + 8},${yR - 12}`, class: 'leader' }, M);
    txt(M, col(i16) + 28, 176 + ih + 14, 'E-016 · 1 Oct, in my diary', 'note muted');
    const xg = col(29) + 40;
    el('line', { x1: xg, y1: 160, x2: xg, y2: 458, class: 'rule dash' }, M);
    txt(M, endCol, 488, '16', 'day', 'middle'); txt(M, endCol, 506, 'OCT', 'month', 'middle');
    txt(M, endCol, 404, 'I went back', 'note', 'middle'); txt(M, endCol, 420, 'to look →', 'note', 'middle');
    // the route
    const R = layer('route');
    for (const s of route) el('line', { x1: s.a, y1: rY, x2: s.b, y2: rY, class: `seg seg-${s.mode}` }, R);
    route.forEach((s) => txt(R, (s.a + s.b) / 2, rY + 28, s.short.toUpperCase(), 'sec-name', 'middle'));
    el('circle', { cx: route[0].a, cy: rY, r: 9, class: 'stop' }, R); el('circle', { cx: route[0].a, cy: rY, r: 4, class: 'end-cap' }, R);
    const e = route[route.length - 1].b; el('rect', { x: e - 7, y: rY - 7, width: 14, height: 14, class: 'end-cap' }, R);
    txt(R, route[0].a - 16, rY + 4, 'home', 'end-label', 'end'); txt(R, e + 14, rY + 4, 'office', 'end-label');
    el('rect', { x: 30, y: 320, width: 220, height: 104, class: 'field' }, R);
    txt(R, 30, 308, 'AWAY FROM MY ROUTE', 'lane-label');
  }

  function drawVertical() {
    const { row, xR, xE, route, rX, endRow } = G;
    const L = layer('days');
    days.forEach((iso, i) => {
      const d = pd(iso), has = entries.some((e) => e.date === iso);
      txt(L, 52, row(i) + 4, String(d.getUTCDate()), 'day' + (has ? '' : ' blank'), 'end');
      if (i === 0 || d.getUTCDate() === 1) txt(L, 4, row(i) + 4, MONTHS[d.getUTCMonth()].toUpperCase(), 'month');
    });
    const N = layer('lanes');
    el('rect', { x: 68, y: 104, width: 104, height: row(29) - 104 + 16, class: 'lane' }, N);
    el('rect', { x: 198, y: 104, width: 104, height: row(29) - 104 + 16, class: 'lane' }, N);
    txt(N, 72, 84, 'AWAY FROM', 'lane-label'); txt(N, 72, 98, 'MY ROUTE', 'lane-label');
    txt(N, 202, 98, 'ON MY ROUTE', 'lane-label');
    const T = layer('last');
    const li = days.indexOf(lastElsewhere);
    txt(T, 76, row(li) + 24, `${short(lastElsewhere)}: last`, 'note muted'); txt(T, 76, row(li) + 38, 'record away', 'note muted');
    const M = layer('method');
    const y27 = row(days.indexOf('2026-09-27')) - 13.5;
    el('line', { x1: 58, y1: y27, x2: 396, y2: y27, class: 'rule' }, M);
    txt(M, 396, y27 - 6, '27 Sep · also noting section, journey', 'note', 'end');
    const i16 = days.indexOf('2026-10-01'), hw = D.handwriting.e016, iw = 150, ih = iw * hw.h / hw.w;
    el('image', { href: '../../' + hw.src, x: 244, y: row(i16) + 10, width: iw, height: ih, 'aria-label': 'Handwritten: Is that still noticing by chance?' }, M);
    el('path', { d: `M${244},${row(i16) + 14} L${xR + 8},${row(i16) + 4}`, class: 'leader' }, M);
    const yg = row(29) + 30;
    el('line', { x1: 58, y1: yg, x2: 396, y2: yg, class: 'rule dash' }, M);
    txt(M, 52, endRow + 4, '16', 'day', 'end'); txt(M, 4, endRow + 4, 'OCT', 'month');
    txt(M, xR - 8, endRow + 4, 'I went back to look →', 'note');
    const R = layer('route');
    for (const s of route) el('line', { x1: rX, y1: s.a, x2: rX, y2: s.b, class: `seg seg-${s.mode}` }, R);
    route.forEach((s) => txt(R, rX - 16, (s.a + s.b) / 2 + 4, s.short.toUpperCase(), 'sec-name', 'end'));
    el('circle', { cx: rX, cy: route[0].a, r: 9, class: 'stop' }, R); el('circle', { cx: rX, cy: route[0].a, r: 4, class: 'end-cap' }, R);
    const e = route[route.length - 1].b; el('rect', { x: rX - 7, y: e - 7, width: 14, height: 14, class: 'end-cap' }, R);
    txt(R, rX, route[0].a - 18, 'home', 'end-label', 'middle'); txt(R, rX, e + 26, 'office', 'end-label', 'middle');
    el('rect', { x: 30, y: 938, width: 340, height: 48, class: 'field' }, R);
    txt(R, 30, 928, 'AWAY FROM MY ROUTE', 'lane-label');
  }

  function render() {
    G = geometry(narrow());
    const stage = $('#stage'); stage.innerHTML = '';
    svg = el('svg', { viewBox: `0 0 ${G.W} ${G.H}`, role: 'group', 'aria-label': 'The 21 camera records of the diary' }, stage);
    (G.v ? drawVertical : drawHorizontal)();
    const dots = el('g', { class: 'dots' }, svg);
    for (const e of entries) {
      const g = el('g', { class: 'rec', tabindex: '0', role: 'button', 'data-id': e.id, 'aria-label': label(e) }, dots);
      el('circle', { r: 11, class: 'hit' }, g);
      el('circle', { r: 10.5, class: 'ring' }, g);
      el('circle', { r: 6.5, class: ['mark-dot', e.section ? 'on-route' : 'elsewhere', isAction(e) ? 'action' : ''].join(' ').trim() }, g);
    }
    setState(state, true);
  }
  function label(e) {
    const d = pd(e.date);
    return `${e.id} · ${WD[d.getUTCDay()]} ${short(e.date)} · ${e.part} · ${e.section ? secById[e.section].name : 'away from my route'} · ${e.reaction}`;
  }

  function setState(s, instant) {
    state = s;
    document.querySelectorAll('.state-btn').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.state) === s)));
    $('#caption').textContent = CAPTIONS[s];
    svg.querySelectorAll('.layer').forEach((l) => l.classList.toggle('on', LAYERS[l.dataset.layer].includes(s)));
    svg.querySelectorAll('.rec').forEach((g) => {
      const e = entries.find((x) => x.id === g.dataset.id), [x, y] = G.pos(e, s);
      // records move in the order they were made
      g.style.transitionDelay = instant || reduce() ? '0ms' : `${di(e) * 18}ms, 0ms`;
      if (instant) { g.style.transition = 'none'; g.getBoundingClientRect(); }
      g.style.transform = `translate(${x}px, ${y}px)`;
      if (instant) requestAnimationFrame(() => { g.style.transition = ''; });
    });
  }

  // Bring the records in day by day, in the current arrangement.
  function play() {
    const id = ++playing, recs = Array.from(svg.querySelectorAll('.rec'));
    if (reduce()) { recs.forEach((g) => g.classList.remove('hidden')); return; }
    $('#play').disabled = true;
    recs.forEach((g) => g.classList.add('hidden'));
    days.forEach((iso, i) => setTimeout(() => {
      if (id !== playing) return;
      recs.filter((g) => entries.find((e) => e.id === g.dataset.id).date === iso).forEach((g) => g.classList.remove('hidden'));
      $('#readout').textContent = `${short(iso)} · day ${i + 1} of 30`;
      if (i === days.length - 1) { $('#play').disabled = false; }
    }, 300 + i * 160));
  }

  function select(g) {
    svg.querySelectorAll('.rec.sel').forEach((n) => n.classList.remove('sel'));
    g.classList.add('sel');
    $('#readout').textContent = g.getAttribute('aria-label');
  }

  document.addEventListener('click', (ev) => {
    const b = ev.target.closest('.state-btn'); if (b) { setState(Number(b.dataset.state)); return; }
    const r = ev.target.closest('.rec'); if (r) select(r);
  });
  document.addEventListener('keydown', (ev) => {
    const r = ev.target.closest && ev.target.closest('.rec');
    if (r && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); select(r); }
  });
  document.addEventListener('focusin', (ev) => { const r = ev.target.closest && ev.target.closest('.rec'); if (r) select(r); });
  $('#play').addEventListener('click', play);
  let wasNarrow = narrow();
  window.addEventListener('resize', () => { if (narrow() !== wasNarrow) { wasNarrow = narrow(); render(); } });
  render();
  // review hook
  window.CHRONO_CHECK = () => ({ dots: svg.querySelectorAll('.rec').length, state, lastElsewhere });
})();
