/* V4 · after the author's V3 decisions. Settled modules come from v3.js (RV.V3): 01 A, 02 A (drawing as source),
   03 ledger, 04 gate and ruler. New or refined here: 6 A refined, the tram (one new figure, or the section removed),
   chapter 05 as one composition, the photographic ending, and an editorial pass over the new labels.
   Marks keep the site's vocabulary: ring = a diary record, upright tick = a camera found on 16 October and
   sorted by where it was, a tick lying loose = a camera counted but not sorted by place. */
(function () {
  'use strict';
  const RV = window.RV, D = RV.D, V = RV.V3;
  const on = (o) => !RV.keep.has(o);
  const choice = (k, d) => ((RV.alt && RV.alt.choice) || {})[k] || d;

  /* a small seeded generator: the loose ticks fall the same way on every load */
  const rng = (seed) => () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
  /* ticks counted but not sorted by place: the same stroke, lying at an angle, spread over the whole extent */
  function loose(parent, x0, x1, y0, y1, n, len, seed) {
    const r = rng(seed), step = (x1 - x0) / n, out = [];
    for (let i = 0; i < n; i++) {
      const cx = x0 + step * (i + 0.5) + (r() - 0.5) * step * 0.7, cy = y0 + (y1 - y0) * (0.2 + r() * 0.6);
      const a = (25 + r() * 50) * (r() < 0.5 ? -1 : 1) * Math.PI / 180, dx = Math.sin(a) * len / 2, dy = Math.cos(a) * len / 2;
      out.push(RV.el('line', { x1: cx - dx, y1: cy - dy, x2: cx + dx, y2: cy + dy, class: 'tick rv4-loose' }, parent));
    }
    return out;
  }
  const groupBtn = (parent, g, label) => RV.el('g', { class: 'agroup rv4-grp', role: 'button', tabindex: '0', 'data-group': g.id, 'aria-label': `${g.id}: ${label} Open details.` }, parent);

  /* ================= 03 · ledger: the editorial pass ================= */
  /* How I noticed and what happened are already the matrix below; the ledger keeps what only it shows:
     which days, on the route or away, and the two changes of method. */
  function ledgerTrim() {
    V.ledger();
    const fig = RV.$('.rv3-ledger'); if (!fig) return;
    fig.classList.add('rv4-ledger'); fig.dataset.rv = 'O5 · B refined';
    RV.$$('.rv3-m, .rv3-r', fig).forEach((n) => n.remove());
    RV.$$('.rv3-lg-row', fig).forEach((row) => { const w = RV.$('.rv3-w', row); if (w && !RV.$('.rv3-o button', row)) w.textContent = ''; });
    const hw = RV.$('.rv3-head .rv3-w', fig); if (hw) hw.textContent = '';
    const foot = RV.$('.rv3-lg-foot .rv3-t', fig);
    if (foot) foot.textContent = `No record away from my route after ${RV.short(RV.away.map((e) => e.date).sort().pop())}. I narrowed the study to a familiar route.`;
  }

  /* ================= 03 · same elevator: 6 A refined ================= */
  /* One rule for the moment the camera came to mind. Each moment is a row: what I was doing runs up to the rule
     (1 May) or nothing does (18 Sep); after the rule, what happened, and under it the document itself. */
  function elevator() {
    const art = RV.$('.elevator'), pair = RV.$('.elevator-pair', art);
    const [pre, e6] = RV.$$('.moment', pair);
    const fig = RV.newBlock('div', 'O6 · A refined', 'rv4-moments');
    fig.setAttribute('role', 'group'); fig.setAttribute('aria-label', 'Two moments in the same elevator, aligned on the moment the camera came to mind');
    fig.innerHTML = '<p class="rv4-mh" aria-hidden="true"><span>before</span><span>after</span></p>';
    const row = (m, isPre) => {
      const seq = RV.$('.sequence', m), parts = RV.$$(':scope > span, :scope > strong', seq);
      const r = RV.html('div', { class: `rv4-m${isPre ? ' rv4-pre' : ''}` });
      const head = RV.html('div', { class: 'rv4-mhead' }); head.append(RV.$('.moment-date', m), RV.$('.tag', m));
      const before = RV.html('div', { class: 'rv4-before' });
      if (isPre) {
        // the action was under way: a line with no beginning (no duration was recorded), ending at the rule
        before.innerHTML = `<span class="rv4-trace" aria-hidden="true"></span><span class="rv4-doing">${RV.esc(parts[0].textContent)}</span>`;
        parts[0].remove(); parts[1].remove();
      } else before.setAttribute('aria-label', 'Nothing before the moment: the action had not begun');
      const now = RV.html('div', { class: 'rv4-now' }); seq.classList.add('rv4-seq'); now.appendChild(seq);
      const doc = RV.html('div', { class: 'rv4-doc' });
      RV.$$(':scope > blockquote, :scope > .ink, :scope > .ink-cap', m).forEach((n) => doc.appendChild(n));
      r.append(head, before, now, doc);
      return r;
    };
    fig.append(row(pre, true), row(e6, false));
    fig.appendChild(RV.html('p', { class: 'rv-keyline rv4-mkey' }, 'Order only: I recorded no durations.'));
    pair.before(fig); pair.hidden = true;
  }

  /* ================= 04 · the tram: counted and sorted, counted and not sorted ================= */
  function tram() {
    const n = RV.narrow(), W = n ? 350 : 720, rA = n ? 150 : 316, rB = n ? 200 : 404, p = n ? 6 : 7.5, th = 15;
    const out = ['G-007', 'G-008', 'G-009'].map((id) => D.audit.find((g) => g.id === id)), back = D.audit.find((g) => g.part === 'return');
    const zones = [[4, rA - 10], [rA, rB], [rB + 10, W - 4]], names = n ? ['Buda side', 'bridge', 'Pest side'] : ['Buda side', 'on the bridge', 'Pest side'];
    const yG = 46, yB = 128, H = 210;
    const fig = RV.newBlock('figure', 'O9 · new', 'rv4-tram');
    const s = RV.svg(fig, W, H, null);
    s.removeAttribute('aria-hidden'); s.setAttribute('role', 'group');
    s.setAttribute('aria-label', 'Tram 4/6 between Mechwart liget and Nyugati pályaudvar, counted from the right-hand window. Going: 21 cameras sorted into three stretches, 7 on the Buda side, 1 on Margaret Bridge, 13 on the Pest side. Coming back: 25 cameras, one total for the whole ride, not sorted by place.');
    // geography, the same in both directions: the two ends and the river
    RV.el('rect', { x: rA, y: 20, width: rB - rA, height: yB + 40, class: 'river rv4-river' }, s);
    RV.txt(s, (rA + rB) / 2, 12, 'Danube', 'river-label', 'middle');
    RV.txt(s, 0, 12, 'Mechwart liget', 'rv-lab', 'start'); RV.txt(s, W, 12, n ? 'Nyugati' : 'Nyugati pályaudvar', 'rv-lab', 'end');
    // going: three bounded groups, upright, in the order the tram passed them
    RV.txt(s, 0, yG - 8, 'going →', 'rv-lab rv-muted', 'start');
    out.forEach((g, i) => {
      const [a, b] = zones[i], gg = groupBtn(s, g, `${g.count} ${g.count === 1 ? 'camera' : 'cameras'} going out, ${g.where}.`);
      const w = (g.count - 1) * p, x = (a + b) / 2 - w / 2;
      for (let k = 0; k < g.count; k++) RV.tick(gg, x + k * p, yG, th);
      RV.el('path', { d: `M${a},${yG + th + 6} L${a},${yG + th + 10} L${b},${yG + th + 10} L${b},${yG + th + 6}`, class: 'rv-hair' }, gg);
      RV.txt(gg, (a + b) / 2, yG + th + 26, `${g.count} · ${names[i]}`, 'rv-lab', 'middle');
      RV.el('rect', { x: a, y: yG - 4, width: b - a, height: th + 34, class: 'hit' }, gg);
    });
    // coming back: the same strokes, loose over the whole ride
    RV.txt(s, 0, yB - 8, '← coming back', 'rv-lab rv-muted', 'start');
    const gb = groupBtn(s, back, '25 cameras coming back, one total for the whole ride, not sorted by place.');
    loose(gb, 8, W - 8, yB, yB + 44, back.count, th, 7);
    RV.el('path', { d: `M4,${yB + 52} L4,${yB + 56} L${W - 4},${yB + 56} L${W - 4},${yB + 52}`, class: 'rv-hair' }, gb);
    RV.txt(gb, W / 2, yB + 72, n ? '25 · the whole ride, not sorted' : '25 · the whole ride, not sorted by place', 'rv-lab', 'middle');
    RV.el('rect', { x: 0, y: yB - 4, width: W, height: 82, class: 'hit' }, gb);
    fig.appendChild(RV.html('figcaption', { class: 'rv-keyline rv4-tramcap' }, 'From the right-hand window both ways. Going, I noted each stretch; coming back, only the total.'));
    RV.$('#tram-graphic').after(fig);
  }

  /* ================= 05 · the difference as one composition ================= */
  /* The two numbers name the units and sit against their layer of the route: 13 above it, with the rings;
     70 below it, with the ticks. Each can be shown alone. The layer keys inside the figure go. */
  function compare() {
    const cmp = RV.$('#compare'), fig = cmp.closest('figure'), [n13, n70] = RV.$$('.numbers .number');
    n13.classList.add('rv4-num', 'rv4-n13'); n70.classList.add('rv4-num', 'rv4-n70');
    fig.classList.add('rv4-compare'); fig.prepend(n13); cmp.after(n70);
    RV.$('.numbers').classList.add('rv4-numbers-empty');
    let cur = 'b';
    const set = (k) => { cur = k; cmp.dataset.rv3layer = k; [[n13, 'd'], [n70, 'a']].forEach(([nn, kk]) => { const b = RV.$('.rv4-solo', nn); b.setAttribute('aria-pressed', String(k === kk)); nn.classList.toggle('rv4-dim', k !== 'b' && k !== kk); }); };
    [[n13, 'd', 'the 13 records'], [n70, 'a', 'the 70 cameras']].forEach(([nn, k, what]) => {
      const b = RV.html('button', { type: 'button', class: 'rv4-solo', 'aria-pressed': 'false', 'aria-label': `Show only ${what} on the route` }, 'show alone');
      RV.$('.unit', nn).appendChild(b);
      b.addEventListener('click', () => set(cur === k ? 'b' : k));
    });
    set('b');
    RV.onRender('#compare', (svg) => { mirrorConverge(svg); returnLoose(svg); cmp.dataset.rv3layer = cur; });
  }
  /* the drawing from chapter 02 again, mirrored for composition only: the same camera, the same three records */
  function mirrorConverge(svg) {
    RV.$$('.rv4-onroute', svg).forEach((x) => x.remove());
    const pos = (id) => { const c = RV.$(`.c-diary [data-entry="${id}"] circle:not(.hit):not(.sel-ring)`, svg); return c ? { x: +c.getAttribute('cx'), y: +c.getAttribute('cy'), r: +c.getAttribute('r') || 6 } : null; };
    const pts = V.three().map((e) => pos(e.id)); if (pts.some((q) => !q)) return;
    const v = svg.classList.contains('compare-v'), g = RV.el('g', { class: 'rv4-onroute', 'aria-hidden': 'true' }, RV.$('.c-diary', svg) || svg);
    const cw = v ? 30 : 38, ch = cw * V.CAM.h / V.CAM.w, xs = pts.map((q) => q.x), ys = pts.map((q) => q.y);
    const midY = (Math.min(...ys) + Math.max(...ys)) / 2;
    // horizontal: to the left of the stack, facing it; vertical (phone): to the left of the stack, above the three
    const x = v ? Math.min(...xs) - 26 - cw : Math.min(...xs) - 34 - cw, y = v ? Math.min(...ys) - ch * V.CAM.ly - 30 : midY - 10 - ch * V.CAM.ly;
    RV.el('image', { href: V.CAM.src, x, y, width: cw, height: ch, class: 'rv3-cam rv4-mirror', transform: `translate(${2 * x + cw},0) scale(-1,1)`, preserveAspectRatio: 'xMidYMid meet' }, g);
    const lx = x + cw * (1 - V.CAM.lx), ly = y + ch * V.CAM.ly;
    pts.forEach((q) => RV.el('line', { x1: lx, y1: ly, x2: v ? q.x : q.x - q.r - 2, y2: v ? q.y - q.r - 2 : q.y, class: 'rv-leader rv-solid rv3-line' }, g));
    if (v) RV.txt(g, x + cw / 2, y - 6, 'one camera', 'rv-lab rv-muted', 'middle');
    else { RV.txt(g, x - 8, ly - 2, 'one camera,', 'rv-lab rv-muted', 'end'); RV.txt(g, x - 8, ly + 12, 'three records', 'rv-lab rv-muted', 'end'); }
  }
  /* the 25 counted coming back: no longer a box beside other sections, but loose over the tram stretch itself */
  function returnLoose(svg) {
    RV.$$('.rv4-back', svg).forEach((x) => x.remove());
    const ret = RV.$('.c-return', svg); if (!ret) return;
    const br = RV.$('.bracket.whole', svg), nums = (br.getAttribute('d').match(/-?[\d.]+/g) || []).map(Number);
    // the live drawing: the group itself, then its bracket, its note and the leader to the box
    let sib = br.nextElementSibling;
    while (sib && (sib.matches('path.leader') || (sib.tagName === 'text' && /whole tram stretch/.test(sib.textContent)))) { const nx = sib.nextElementSibling; sib.remove(); sib = nx; }
    const parent = ret.parentNode, v = svg.classList.contains('compare-v');
    const g = RV.el('g', { class: 'agroup c-return rv4-back', role: 'button', tabindex: '0', 'data-group': 'G-010', 'aria-label': ret.getAttribute('aria-label') }, parent);
    ret.remove(); br.remove();
    if (!v) {
      const a = nums[0], y = nums[3], b = nums[4];
      RV.el('path', { d: `M${a},${y - 7} L${a},${y} L${b},${y} L${b},${y - 7}`, class: 'bracket whole' }, g);
      loose(g, a + 4, b - 4, y + 4, y + 34, 25, 13, 7);
      RV.txt(g, a, y + 52, choice('o9', 'f') === 'b' ? '25 · coming back, locations not recorded' : '25 · coming back, not sorted by place', 'c-note', 'start');
      RV.el('rect', { x: a, y: y - 8, width: b - a, height: 64, class: 'hit' }, g);
      // the figure ends where its content ends: the numbers below stand against the audit layer
      const vb = svg.viewBox.baseVal; svg.setAttribute('viewBox', `0 0 ${vb.width} ${y + 60}`);
    } else {
      const bx = nums[2], top = nums[1], bot = nums[5];
      RV.el('path', { d: `M${bx - 6},${top} L${bx},${top} L${bx},${bot} L${bx - 6},${bot}`, class: 'bracket whole' }, g);
      // vertical route: the loose strokes fill a narrow strip beside the stretch, top to bottom
      const r = rng(11), step = (bot - top) / 25;
      for (let i = 0; i < 25; i++) {
        const cy = top + step * (i + 0.5) + (r() - 0.5) * step * 0.6, cx = bx + 12 + r() * 24, a = (25 + r() * 50) * (r() < 0.5 ? -1 : 1) * Math.PI / 180;
        const dx = Math.cos(a) * 6, dy = Math.sin(a) * 6;
        RV.el('line', { x1: cx - dx, y1: cy - dy, x2: cx + dx, y2: cy + dy, class: 'tick rv4-loose' }, g);
      }
      const W = svg.viewBox.baseVal.width - 2;
      RV.txt(g, W, bot + 16, '25 back,', 'c-note strong', 'end'); RV.txt(g, W, bot + 30, choice('o9', 'f') === 'b' ? 'not located' : 'not sorted', 'c-note', 'end');
      RV.el('rect', { x: bx, y: top, width: 46, height: bot - top + 34, class: 'hit' }, g);
    }
  }

  /* ================= 06 · ending: the photograph ================= */
  function ending() {
    const sec = RV.$('#ending'), last = RV.$('.ending-last', sec);
    const fig = RV.newBlock('figure', 'O11 · photograph', 'rv4-photo');
    fig.innerHTML = '<div class="rv4-ph"><img src="assets/photo/ending-photograph.jpg" srcset="assets/photo/ending-photograph-1000.jpg 1000w, assets/photo/ending-photograph.jpg 2000w" sizes="(max-width: 760px) 92vw, 1120px" width="2000" height="1617" decoding="async" loading="lazy" alt="Black-and-white photograph looking up into the corner of a white room. A small dome camera is mounted high in the corner; below it and to the right, plain walls and the edge of a door."></div><figcaption class="rv4-phcap"></figcaption>';
    // the closing sentence sits on the photograph's open lower-right wall where there is room; otherwise just under it
    const ph = RV.$('.rv4-ph', fig);
    ph.appendChild(last); last.classList.add('rv4-last');
    const t = last.firstChild; const i = t && t.nodeValue.indexOf('camera. '); if (i > 0) { const rest = t.splitText(i + 8); last.insertBefore(document.createElement('br'), rest); }
    RV.$('.rv4-phcap', fig).appendChild(RV.html('p', { class: 'rv4-credit' }, 'Photograph by me'));
    RV.$('.closing-red', sec).after(fig);
  }

  /* 9 B from the review, in the final version: the audit legend above already says what a tick is */
  function tramB(svg) {
    if (!svg.classList.contains('rv-tram')) return;
    const lab = RV.$$('text', svg).find((x) => x.textContent === 'one tick = one camera');
    if (lab) { const tk = lab.previousElementSibling; if (tk && tk.tagName === 'line') tk.remove(); lab.remove(); }
  }

  /* ================= run ================= */
  function run() {
    document.documentElement.classList.add('rv-v3', 'rv-v4');
    if (on('o1')) V.opening();
    if (on('o4')) V.convergence();
    if (on('o5')) ledgerTrim();
    if (on('o6')) elevator();
    if (on('o7')) V.gate();
    if (on('o8')) { V.ruler(); const k = RV.$('.rv3-rulerkey'); if (k) k.remove(); }
    if (on('o2') && choice('o2', '') === 'b') RV.run('o2b', 'post');
    if (on('o9')) {
      const c = choice('o9', 'f');
      if (c === 'f') tram();
      else if (c === 'b') { RV.run('o9b', 'post'); RV.onRender('#tram-graphic', tramB); }
      else RV.$('#tram').hidden = true;
    }
    if (on('o10')) compare();
    if (on('o11')) ending();
  }
  ['v4', 'v4t', 'final'].forEach((id) => RV.def(id, { post: run }));
})();
