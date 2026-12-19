/* Shared helpers for the visual essay's figures (developed in the design review, review/). They reuse the site's own data, classes and geometry,
   so every prototype is drawn in the existing graphic vocabulary (rings, ticks, hairlines, boxes). */
(function () {
  'use strict';
  const D = window.IOMS, NS = 'http://www.w3.org/2000/svg';
  const defs = {};
  const RV = window.RV = {
    D, NS, defs,
    def(id, impl) { defs[id] = impl; },
    run(id, phase) { const d = defs[id]; if (d && d[phase]) d[phase](RV); },
    $: (s, el = document) => el.querySelector(s),
    $$: (s, el = document) => Array.from(el.querySelectorAll(s)),
    narrow: () => window.matchMedia('(max-width: 760px)').matches,
    reduce: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  };
  const link = document.createElement('link'); link.rel = 'stylesheet'; link.href = 'story/story.css?v=diary-flow-1'; document.head.appendChild(link);

  /* svg and html */
  RV.el = function (name, attrs, parent) { const n = document.createElementNS(NS, name); for (const k in attrs || {}) if (attrs[k] != null) n.setAttribute(k, attrs[k]); if (parent) parent.appendChild(n); return n; };
  RV.txt = function (parent, x, y, s, cls, anchor) { const t = RV.el('text', { x, y, class: cls, 'text-anchor': anchor || 'start' }, parent); t.textContent = s; return t; };
  RV.html = function (tag, attrs, inner) { const n = document.createElement(tag); for (const k in attrs || {}) if (attrs[k] != null) n.setAttribute(k, attrs[k]); if (inner != null) n.innerHTML = inner; return n; };
  RV.newBlock = function (tag, label, cls) { return RV.html(tag, { class: `rv-new ${cls || ''}`.trim(), 'data-rv': label }); };
  RV.esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* data */
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  RV.MONTHS = MONTHS;
  RV.days = Array.from({ length: 30 }, (_, i) => new Date(Date.UTC(2026, 8, 16 + i)).toISOString().slice(0, 10));
  RV.parse = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)); };
  RV.short = (iso) => { const d = RV.parse(iso); return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`; };
  RV.dayIndex = (iso) => RV.days.indexOf(iso);
  RV.entries = D.entries.slice().sort((a, b) => a.id.localeCompare(b.id));   // ids are chronological
  RV.route = RV.entries.filter((e) => e.section);
  RV.away = RV.entries.filter((e) => !e.section);
  RV.secById = Object.fromEntries(D.sections.map((s) => [s.id, s]));
  RV.secIndex = Object.fromEntries(D.sections.map((s, i) => [s.id, i]));
  RV.isAction = (e) => D.ACTION_REACTIONS.includes(e.reaction);
  RV.dotClass = (e) => ['mark-dot', e.section ? 'on-route' : 'elsewhere', RV.isAction(e) ? 'action' : ''].join(' ').trim();
  RV.ring = (parent, x, y, e, r = 6.5) => RV.el('circle', { cx: x, cy: y, r, class: RV.dotClass(e) }, parent);
  RV.tick = (parent, x, y, h = 14, cls = 'tick') => RV.el('line', { x1: x, y1: y, x2: x, y2: y + h, class: cls }, parent);

  /* the site's route geometry, copied from app.js so overlays line up exactly */
  const totalW = D.sections.reduce((a, s) => a + s.w, 0);
  RV.spans = (len, a0 = 0) => { let acc = a0; return D.sections.map((s) => { const a = acc; acc += (s.w / totalW) * len; return { ...s, a, b: acc }; }); };
  RV.layout = function (o) {
    if (o === 'h') { const x0 = 70, len = 1060, Y = 168; return { o, len, P: (d, off = 0) => ({ x: x0 + d, y: Y - off }), A: (d, off = 0) => ({ x: x0 + d, y: Y + off }), diaryOff: 42, auditA: 74, auditB: 150 }; }
    const y0 = 70, len = 1040, X = 142; return { o, len, P: (d, off = 0) => ({ x: X + off, y: y0 + d }), A: (d, off = 0) => ({ x: X + off, y: y0 + d }), diaryOff: 30, auditA: 92, auditB: 214 };
  };
  /* a bare schematic route drawn with the site's segment classes */
  RV.miniRoute = function (parent, x, y, len, opts = {}) {
    const sp = RV.spans(len, x);
    for (const s of sp) RV.el('line', { x1: s.a, y1: y, x2: s.b, y2: y, class: `seg seg-${s.mode} ${opts.thin ? 'rv-thin' : ''}` }, parent);
    if (opts.ends !== false) { RV.el('circle', { cx: x, cy: y, r: opts.r || 3.5, class: 'start-ring' }, parent); const e = x + len; RV.el('rect', { x: e - 3, y: y - 3, width: 6, height: 6, class: 'end-cap' }, parent); }
    return sp;
  };

  /* when the site re-renders an svg (breakpoint change), redraw an overlay */
  RV.onRender = function (sel, fn) {
    const box = RV.$(sel); if (!box) return;
    let last = null;
    const go = () => { const svg = RV.$('svg', box); if (svg && svg !== last) { last = svg; fn(svg); } };
    new MutationObserver(go).observe(box, { childList: true }); go();
  };
  /* follow the walker: the panels announce the step in text, which is stable and public */
  RV.onStep = function (kind, fn) {
    const sel = kind === 'look' ? '#look-step' : '#sec-index';
    const node = RV.$(sel); let last = null;
    const read = () => {
      const t = node.textContent || '';
      const m = /Section (\d+) of 9/.exec(t);
      const step = m ? Number(m[1]) - 1 : (/Coming back/.test(t) ? 9 : -1);
      if (step !== last) { last = step; fn(step); }
    };
    new MutationObserver(read).observe(node, { childList: true, characterData: true, subtree: true }); read();
  };
  RV.inView = function (node, fn, threshold = 0.35) {
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); fn(); } }, { threshold });
    io.observe(node);
  };
  RV.svg = function (parent, w, h, label, cls) {
    const s = RV.el('svg', { viewBox: `0 0 ${w} ${h}`, class: `rv-svg ${cls || ''}`.trim(), role: label ? 'img' : null, 'aria-label': label || null, focusable: 'false', style: `max-width:${w}px` }, parent);
    if (!label) s.setAttribute('aria-hidden', 'true');
    return s;
  };
})();
