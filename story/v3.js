/* V3 · the integrated narrative after the author's selections (O1 A, O2 and O3 current, O4 A corrected,
   O5 B refined, O6 new, O7 A corrected, O8 A, O9 new, O10 A strengthened, O11 new).
   For 6, 9 and 11 the alternative in view is chosen by the catalog entry (RV.alt.choice).
   A chapter in RV.keep stays exactly as on the live site. Marks reuse the site's own vocabulary:
   ring = a diary record (a moment), tick = one camera found on 16 October, box = looked, nothing new,
   dashed = not placed in one section, dotted = nothing recorded, bracket = one count for a stretch. */
(function () {
  'use strict';
  const RV = window.RV, D = RV.D;
  const on = (o) => !RV.keep.has(o);
  const choice = (k, d) => ((RV.alt && RV.alt.choice) || {})[k] || d;
  const CAM = { src: 'assets/ink/sketch-camera.png', w: 536, h: 829, lx: 0.455, ly: 0.368 };   // lx, ly: the front of the lens in the drawing
  const MODE = { 'Accidental': 'it caught my eye', 'Expected / remembered': 'I knew it was there', 'Active scanning': 'I was looking' };
  const REACT = { 'Stopped / inhibited action': 'I stopped or held back', 'Inspected / photographed camera': 'I stopped to look at it', 'Self-conscious / tense': 'self-conscious', 'Amused / curious': 'amused or curious', 'No noticeable reaction': 'no noticeable reaction', 'Unsure / hard to separate': 'couldn’t tell' };
  const label = (e) => `${e.id}, ${RV.short(e.date)}, ${e.part}, ${e.section ? RV.secById[e.section].name : 'away from my route'}. ${e.reaction}. Read the record.`;
  const byDate = (iso) => RV.entries.filter((e) => e.date === iso);
  const near = () => RV.route.filter((e) => e.section === 'S01');
  const three = () => RV.route.filter((e) => e.movingCamera).sort((a, b) => a.movingCamera - b.movingCamera);
  const noticed = (e) => (e.mode === 'Expected / remembered' ? 'remembered' : 'noticed');

  /* shared marks */
  function camera(parent, x, y, w, cls) {
    const h = w * CAM.h / CAM.w;
    RV.el('image', { href: CAM.src, x, y, width: w, height: h, class: `rv3-cam ${cls || ''}`.trim(), preserveAspectRatio: 'xMidYMid meet' }, parent);
    return { lx: x + w * CAM.lx, ly: y + h * CAM.ly, h };
  }
  function recBtn(parent, x, y, e, r = 6.5) {
    const g = RV.el('g', { class: 'mark rv3-rec', role: 'button', tabindex: '0', 'data-entry': e.id, 'aria-label': label(e) }, parent);
    RV.el('circle', { cx: x, cy: y, r: r + 5, class: 'hit' }, g);
    RV.el('circle', { cx: x, cy: y, r: r + 4, class: 'sel-ring' }, g);
    RV.ring(g, x, y, e, r);
    return g;
  }
  /* a curve that leaves the lens level and falls onto a mark: one source, several records */
  const fall = (lx, ly, x, y) => `M${lx},${ly} Q${x},${ly} ${x},${y}`;
  const drawIn = (paths, box) => {
    if (RV.reduce()) return;
    paths.forEach((p) => p.classList.add('rv-draw'));
    RV.inView(box, () => paths.forEach((p, i) => setTimeout(() => p.classList.add('rv-drawn'), 250 + i * 320)));
  };

  /* ================= 01 · opening: thirty days, then one more day ================= */
  function opening() {
    const n = RV.narrow(), cw = n ? 10.4 : 15, slots = 31, W = slots * cw + 2, r = n ? 3.3 : 4.3, pitch = n ? 8.6 : 10.8;
    const maxDay = Math.max(...RV.days.map((d) => byDate(d).length));
    const top = 6, ch = Math.max(maxDay * pitch + 8, n ? 74 : 86), H = top + ch + 22;
    const cx = (i) => 1 + i * cw + cw / 2, base = top + ch;
    const K = RV.$$('.two-keys .key');

    // the diary: thirty day cells; each record sits in the cell of its day; elsewhere = the site's dashed ring
    const a = RV.newBlock('figure', 'O1 · A refined', 'rv3-key');
    const s1 = RV.svg(a, W, H, 'Thirty day cells, 16 September to 15 October 2026. Each of the 21 diary records sits on the day it was made: 13 on my route, 8 elsewhere. Blank cells: nothing recorded that day.');
    const rings = [];
    RV.days.forEach((iso, i) => {
      RV.el('rect', { x: 1 + i * cw + 0.5, y: top, width: cw - 1, height: ch, class: 'rv-cell' }, s1);
      byDate(iso).sort((p, q) => !!q.section - !!p.section).forEach((e, k) => rings.push([i, RV.ring(s1, cx(i), base - 4 - r - k * pitch, e, r)]));
    });
    RV.txt(s1, 1, H - 4, '16 Sep', 'rv-lab', 'start'); RV.txt(s1, 1 + 30 * cw, H - 4, '15 Oct', 'rv-lab', 'end');
    a.appendChild(RV.html('figcaption', { class: 'rv-keyline' }, '<span class="rv-ki"><span class="rv-g rv-g-ring"></span>a moment I noticed or remembered a camera</span><span class="rv-ki"><span class="rv-g rv-g-else"></span>away from my route</span><span class="rv-ki"><span class="rv-g rv-g-action"></span>noticing changed what I did</span>'));

    // the afternoon: the same days, passed; one more cell, and in it the cameras found by looking
    const b = RV.newBlock('figure', 'O1 · A refined', 'rv3-key');
    const s2 = RV.svg(b, W, H, 'The day after the diary ended, 16 October 2026: one afternoon on the same route, there and back. 70 recorded camera observations, including one uncertain identification, one tick each, in rows of ten.');
    RV.el('line', { x1: 1, y1: base, x2: 1 + 30 * cw, y2: base, class: 'rv-hair rv-faint' }, s2);
    const c31 = 1 + 30 * cw;
    RV.el('rect', { x: c31 + 0.5, y: top, width: cw - 1, height: ch, class: 'rv-cell rv-cell-strong' }, s2);
    // Grouped count, not a time series; only the date was recorded.
    const tp = n ? 8 : 10, rh = n ? 9 : 11, th = rh - 3;
    const bx = W * .38, by = base - 7 * rh - 1;
    for (let i = 0; i < 70; i++) { const row = Math.floor(i / 10), col = i % 10; RV.tick(s2, bx + col * tp + (col >= 5 ? tp : 0), by + 3 + row * rh, th); }
    RV.txt(s2, bx - 12, by + 17, '70', 'rv-lab rv-count', 'end');
    RV.el('path', { d: `M${bx + 10 * tp + 8},${base - 12} H${c31 + cw/2}`, class: 'rv-leader rv-solid' }, s2);
    RV.txt(s2, 1, H - 4, '16 Sep', 'rv-lab', 'start');
    RV.txt(s2, 1 + 31 * cw, H - 4, '16 Oct', 'rv-lab', 'end');
    b.appendChild(RV.html('figcaption', { class: 'rv-keyline' }, '<span class="rv-ki"><span class="rv-g rv-g-tick"></span>a camera I hadn’t noticed before, found by looking</span>'));
    b.appendChild(RV.html('p', { class: 'rv3-sub' }, 'all 70 grouped at 16 Oct; no exact times shown'));

    K[0].querySelector('.key-label').after(a); K[1].querySelector('.key-label').after(b);
    // Both counts remain visible independently of scroll position.

  }

  /* ================= 02 · one camera, three records: the drawing is the source ================= */
  function convergence() {
    const n = RV.narrow(), list = near(), linked = three(), others = list.filter((e) => !e.movingCamera);
    const W = n ? 350 : 820, x0 = n ? 26 : 34, x1 = n ? 250 : 640, camW = n ? 70 : 118;
    const X = (iso) => x0 + (x1 - x0) * RV.dayIndex(iso) / 29;
    const camX = W - camW - (n ? 4 : 30), cam0 = { x: camX, y: 4 };
    const ch = camW * CAM.h / CAM.w, yAx = Math.round(cam0.y + ch * (n ? 0.86 : 0.82)), H = yAx + (n ? 72 : 50);
    const box = RV.newBlock('figure', 'O4 · A corrected', 'rv3-converge');
    const s = RV.svg(box, W, H, 'My drawing of the camera near home, with lines from it to three diary records on a line of thirty days: 16 September (noticed), 20 September (remembered) and 30 September (noticed). The records of 7 and 10 October near home have no line: my notes don’t link them to this camera.');
    s.removeAttribute('aria-hidden'); s.setAttribute('role', 'group');
    // thirty days
    RV.el('line', { x1: x0, y1: yAx, x2: x1, y2: yAx, class: 'rv-hair rv-faint' }, s);
    RV.days.forEach((iso, i) => { const x = x0 + (x1 - x0) * i / 29; RV.el('line', { x1: x, y1: yAx - 2, x2: x, y2: yAx + 2, class: 'rv-hair rv-faint' }, s); });
    // the drawing, outside time: it is the camera, not a day
    const L = camera(s, cam0.x, cam0.y, camW);
    const paths = linked.map((e) => RV.el('path', { d: fall(L.lx, L.ly, X(e.date), yAx - 10), class: 'rv-leader rv-solid rv3-line', pathLength: 1 }, s));
    list.forEach((e) => recBtn(s, X(e.date), yAx, e));
    // labels: date, and whether I noticed or remembered; the two others are labelled once, without a line
    linked.forEach((e, k) => {
      const x = X(e.date), dy = n && k === 1 ? 28 : 0;
      RV.txt(s, x, yAx + 22 + dy, RV.short(e.date), 'rv-lab', 'middle');
      RV.txt(s, x, yAx + 36 + dy, noticed(e), 'rv-lab rv-muted', 'middle');
    });
    const om = (X(others[0].date) + X(others[others.length - 1].date)) / 2;
    if (n) {
      RV.txt(s, x1 + 6, yAx + 50, others.map((e) => RV.short(e.date)).join(', '), 'rv-lab', 'end');
      RV.txt(s, x1 + 6, yAx + 64, 'not linked in my notes', 'rv-lab rv-muted', 'end');
    } else {
      others.forEach((e) => RV.txt(s, X(e.date), yAx + 22, RV.short(e.date), 'rv-lab', 'middle'));
      RV.txt(s, om, yAx + 36, 'not linked in my notes', 'rv-lab rv-muted', 'middle');
    }
    if (!n) RV.txt(s, x1 + 6, yAx + 4, '15 Oct', 'rv-lab rv-muted', 'start');
    RV.$('.moving .sketch-camera').classList.add('rv3-moved');
    RV.$('#h-moving').after(box);
    drawIn(paths, box);
  }

  /* ================= 03 · the diary as a ledger: the method develops inside the record ================= */
  function ledger() {
    const lastAway = RV.away.map((e) => e.date).sort().pop();
    const btn = (e) => `<button type="button" class="cal-dot ${RV.dotClass(e).replace('mark-dot ', '')}" data-entry="${e.id}" aria-label="${RV.esc(label(e))}"></button>`;
    let rows = '';
    RV.days.forEach((iso) => {
      const list = byDate(iso), d = RV.parse(iso), after = iso > lastAway;
      if (iso === '2026-09-27') rows += '<li class="rv3-lg-rule"><span>27 Sep</span><span>From this date I also noted the route section and journey at the time of each record.</span></li>';
      const day = `${d.getUTCDate()} ${RV.MONTHS[d.getUTCMonth()]}`, q = after ? ' rv3-quiet' : '';
      if (!list.length) { rows += `<li class="rv3-lg-row rv3-blank${q}"><span class="rv3-d">${day}</span><span class="rv3-a"></span><span class="rv3-o"></span><span class="rv3-t"></span></li>`; return; }
      list.forEach((e, k) => {
        rows += `<li class="rv3-lg-row${q}"><span class="rv3-d">${k ? '' : day}</span><span class="rv3-a">${e.section ? '' : btn(e)}</span><span class="rv3-o">${e.section ? btn(e) : ''}</span>`
          + `<span class="rv3-t"><span class="rv3-w">${RV.esc(e.section ? RV.secById[e.section].short.toLowerCase() : 'elsewhere in Budapest')}</span><span class="rv3-m">${MODE[e.mode]}</span><span class="rv3-r">${REACT[e.reaction]}</span></span></li>`;
      });
    });
    const fig = RV.newBlock('figure', 'O5 · B refined', 'rv3-ledger');
    fig.innerHTML = `<figcaption><span class="eyebrow">Day by day</span> A blank day means I recorded nothing that day. It doesn’t mean I saw no cameras or didn’t travel.</figcaption>
      <ol class="rv3-lg" aria-label="The diary, day by day, 16 September to 15 October">
        <li class="rv3-lg-row rv3-head" aria-hidden="true"><span class="rv3-d"></span><span class="rv3-a">away · ${RV.away.length}</span><span class="rv3-o">route · ${RV.route.length}</span><span class="rv3-t"><span class="rv3-w">where</span><span class="rv3-m">how I noticed</span><span class="rv3-r">what happened</span></span></li>
        ${rows}
        <li class="rv3-lg-foot"><span class="rv3-d"></span><span class="rv3-a"><span class="rv3-brace" aria-hidden="true"></span></span><span class="rv3-o"></span><span class="rv3-t">After ${RV.short(lastAway)}, no record away from my route. When I decided to keep to one route is not in my notes.</span></li>
      </ol>`;
    RV.$('#diary .ledger-slot').replaceWith(fig);
    // the brace beside the elsewhere column: from the first day after the last record away to the end
    const place = () => {
      const ol = RV.$('.rv3-lg', fig), first = RV.$$('.rv3-quiet', ol)[0], foot = RV.$('.rv3-lg-foot', ol), br = RV.$('.rv3-brace', fig);
      if (!first || !br) return;
      const o = ol.getBoundingClientRect(), a = first.getBoundingClientRect(), f = foot.getBoundingClientRect();
      br.style.top = `${a.top - f.top + 4}px`; br.style.height = `${f.top - a.top - 4}px`; void o;
    };
    requestAnimationFrame(place); window.addEventListener('resize', place); if (document.fonts) document.fonts.ready.then(place);
    // the ledger is hidden behind no gate, but its brace needs layout; re-measure once visible
    RV.inView(fig, place, 0.01);
  }

  /* ================= 03 · same elevator: interruption against anticipation ================= */
  /* A · aligned on the moment: the difference lies entirely before it */
  function elevatorA() {
    const n = RV.narrow(), W = n ? 350 : 640, M = n ? 190 : 380, x0 = n ? 6 : 10, r1 = 52, r2 = 128, H = 168;
    const fig = RV.newBlock('figure', 'O6 · A', 'rv3-moment');
    const s = RV.svg(fig, W, H, 'Two moments aligned on the moment the camera came to mind. 1 May (recollection): a line, already under way, ends there: I looked up and stopped. 18 September (E-006): no line before it and none after: I remembered the camera, and the action never began. Order only, no durations.');
    const id = `rv3g${Math.random().toString(36).slice(2, 7)}`;
    const defs = RV.el('defs', {}, s), gr = RV.el('linearGradient', { id, gradientUnits: 'userSpaceOnUse', x1: x0, y1: 0, x2: x0 + (M - x0) * 0.55, y2: 0 }, defs);
    RV.el('stop', { offset: '0', 'stop-color': 'currentColor', 'stop-opacity': '0' }, gr); RV.el('stop', { offset: '1', 'stop-color': 'currentColor', 'stop-opacity': '1' }, gr);
    RV.txt(s, M - 12, 14, 'before', 'rv-lab rv-muted', 'end'); RV.txt(s, M + 12, 14, 'after', 'rv-lab rv-muted', 'start');
    RV.el('line', { x1: M, y1: 24, x2: M, y2: H - 8, class: 'rv3-moment-rule' }, s);
    // 1 May: a line under way, stopped at the moment
    RV.el('line', { x1: x0, y1: r1, x2: M, y2: r1, class: 'rv3-trace', stroke: `url(#${id})` }, s);
    RV.el('line', { x1: M, y1: r1 - 11, x2: M, y2: r1 + 11, class: 'rv3-stop' }, s);
    RV.txt(s, x0 + (n ? 40 : 90), r1 + 22, 'doing something', 'rv-lab', 'start');
    RV.txt(s, M + 12, r1 - 4, 'looked up', 'rv-lab', 'start'); RV.txt(s, M + 12, r1 + 12, 'stopped', 'rv-lab', 'start');
    RV.txt(s, x0, r1 - 18, '1 May · recollection', 'rv-lab rv-muted', 'start');
    // 18 Sep: only the moment
    RV.el('line', { x1: M, y1: r2 - 11, x2: M, y2: r2 + 11, class: 'rv3-stop' }, s);
    RV.txt(s, M + 12, r2 - 4, 'remembered the camera', 'rv-lab', 'start'); RV.txt(s, M + 12, r2 + 12, 'held back before starting', 'rv-lab', 'start');
    RV.txt(s, x0, r2 - 18, '18 Sep · E-006', 'rv-lab rv-muted', 'start');
    fig.appendChild(RV.html('figcaption', { class: 'rv-keyline' }, 'Order only. The line has no beginning because I recorded no durations.'));
    RV.$('.elevator .elevator-lede').after(fig);
  }
  /* B · the only mark: the handwriting sits where an action would have been drawn */
  function elevatorB() {
    const n = RV.narrow(), cols = RV.$$('.elevator-pair .moment');
    const pre = cols[0], e6 = cols[1];
    const track = (cls) => RV.html('div', { class: `rv3-track ${cls}` });
    // 1 May: the action, under way, then stopped (drawn); the account below was written later
    const t1 = track('rv3-track-line'); t1.classList.add('rv-new'); t1.dataset.rv = 'O6 · B';
    const W = n ? 330 : 520, s = RV.svg(t1, W, 44, 'The action on 1 May: under way, then stopped when I looked up.');
    const id = `rv3h${Math.random().toString(36).slice(2, 7)}`, defs = RV.el('defs', {}, s), gr = RV.el('linearGradient', { id, gradientUnits: 'userSpaceOnUse', x1: 0, y1: 0, x2: W * 0.4, y2: 0 }, defs);
    RV.el('stop', { offset: '0', 'stop-color': 'currentColor', 'stop-opacity': '0' }, gr); RV.el('stop', { offset: '1', 'stop-color': 'currentColor', 'stop-opacity': '1' }, gr);
    const M = W * 0.72;
    RV.el('line', { x1: 0, y1: 30, x2: M, y2: 30, class: 'rv3-trace', stroke: `url(#${id})` }, s);
    RV.el('line', { x1: M, y1: 19, x2: M, y2: 41, class: 'rv3-stop' }, s);
    RV.el('line', { x1: M, y1: 30, x2: W, y2: 30, class: 'rv3-track-rest' }, s);
    // 18 Sep: no action; the only thing on the line is what I wrote
    const t2 = track('rv3-track-ink'); t2.classList.add('rv-new'); t2.dataset.rv = 'O6 · B';
    const ink = RV.$('#ink-e006', e6); t2.appendChild(ink);
    t2.setAttribute('aria-label', 'The action on 18 September did not begin. The only mark on its line is my handwritten record.');
    RV.$('.tag', pre).after(t1); RV.$('.tag', e6).after(t2);
    pre.classList.add('rv3-col'); e6.classList.add('rv3-col');
    // the two lines sit at one height when the moments stand side by side
    const sync = () => { t1.style.height = ''; if (!RV.narrow()) t1.style.height = `${t2.offsetHeight}px`; };
    requestAnimationFrame(sync); window.addEventListener('resize', sync); if (document.fonts) document.fonts.ready.then(sync);
    RV.inView(t2, sync, 0.01);
    const key = RV.newBlock('p', 'O6 · B', 'rv-keyline rv3-keyB');
    key.textContent = 'Each line is what I did. On 1 May it was under way when I looked up, and the account was written later from memory. On 18 September nothing began; the only mark is what I wrote that day.';
    RV.$('.elevator .elevator-pair').after(key);
  }
  /* C · words in register: the existing sequences, aligned on the moment; the white space is the action that never began */
  function elevatorC() {
    const fig = RV.newBlock('figure', 'O6 · C', 'rv3-register');
    fig.innerHTML = `<div class="rv3-reg" role="table" aria-label="The two moments, aligned on the moment the camera came to mind">
        <div class="rv3-reg-row rv3-reg-head" role="row"><span role="columnheader"></span><span role="columnheader">before</span><span role="columnheader">the moment</span><span role="columnheader">after</span></div>
        <div class="rv3-reg-row" role="row"><span role="rowheader">1 May · recollection</span><span role="cell" class="rv3-before">I was doing something</span><span role="cell" class="rv3-at">looked up</span><span role="cell"><strong>stopped</strong></span></div>
        <div class="rv3-reg-row" role="row"><span role="rowheader">18 Sep · E-006</span><span role="cell" class="rv3-before rv3-empty" aria-label="nothing: the action had not begun"></span><span role="cell" class="rv3-at">remembered the camera</span><span role="cell"><strong>held back before starting</strong></span></div>
      </div>`;
    RV.$('.elevator .elevator-pair').after(fig);
  }

  /* ================= 04 · the gate: thirty days recede, one more day opens ================= */
  function gate() {
    const n = RV.narrow(), cw = n ? 9.6 : 15, W = 31 * cw + 2, top = 18, ch = 46, H = top + ch + 20;
    const box = RV.newBlock('figure', 'O7 · A corrected', 'rv3-fold');
    const s = RV.svg(box, W, H, 'The thirty days of the diary, with its 21 records, and the day after them, 16 October. When you select Look Again, the diary days recede and 16 October opens: one afternoon, looking on purpose.');
    const days = RV.el('g', { class: 'rv3-fold-days' }, s), cx = (i) => 1 + i * cw + cw / 2;
    RV.days.forEach((iso, i) => {
      RV.el('rect', { x: 1 + i * cw + 0.5, y: top, width: cw - 1, height: ch, class: 'rv-cell' }, days);
      byDate(iso).sort((p, q) => !!q.section - !!p.section).forEach((e, k) => RV.ring(days, cx(i), top + ch - 7 - k * (n ? 7.6 : 8.6), e, n ? 2.7 : 3.3));
    });
    RV.txt(days, 1, H - 3, '16 Sep', 'rv-lab', 'start'); RV.txt(days, 1 + 30 * cw, H - 3, '15 Oct', 'rv-lab', 'end');
    const one = RV.el('g', { class: 'rv3-fold-one' }, s), c31 = 1 + 30 * cw;
    RV.el('rect', { x: c31 + 0.5, y: top, width: cw - 1, height: ch, class: 'rv3-fold-cell' }, one);
    RV.txt(one, c31 + cw, 11, '16 Oct', 'rv-lab rv3-fold-d', 'end');
    const lab = RV.txt(one, c31 + cw - (n ? 46 : 52), 11, 'one afternoon, looking on purpose ·', 'rv-lab rv3-fold-l', 'end');
    if (n) lab.textContent = 'one afternoon ·';
    const btn = RV.$('#look-button');
    btn.before(box);
    const fold = (v) => box.classList.toggle('rv3-folded', v);
    let pass = false;
    btn.addEventListener('click', (ev) => {
      if (pass || document.body.classList.contains('looking')) { pass = false; fold(true); return; }
      fold(true);
      if (RV.reduce()) return;
      ev.preventDefault(); ev.stopImmediatePropagation();
      setTimeout(() => { pass = true; btn.click(); }, 700);
    }, true);
    new MutationObserver(() => { if (!document.body.classList.contains('looking')) fold(false); }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  }

  /* ================= 04 · the audit: a ruler of found cameras, grown by the walk ================= */
  function ruler() {
    const n = RV.narrow(), p = n ? 3.4 : 4.6, gap = n ? 7 : 11, boxW = n ? 10 : 15, x0 = n ? 30 : 40;
    const stepOf = (g) => g.part === 'return' ? 9 : g.section === 'S01|S02' ? 1 : RV.secIndex[g.section];
    const looked = new Set(Object.entries(D.sectionStates || {}).filter(([, v]) => /look/i.test(String(v && v.state || v))).map(([k]) => k));
    if (!looked.size) ['S04', 'S05', 'S09'].forEach((k) => looked.add(k));
    // walking order: each section, with the four not placed between the first two
    const segs = [];
    D.sections.forEach((sec, i) => {
      const gs = D.audit.filter((g) => g.section === sec.id && g.part !== 'return');
      segs.push({ step: i, sec, gs, kind: gs.length ? 'found' : looked.has(sec.id) ? 'looked' : 'none' });
      if (i === 0) segs.push({ step: 1, sec: null, gs: D.audit.filter((g) => g.section === 'S01|S02'), kind: 'unplaced' });
    });
    const back = D.audit.find((g) => g.part === 'return');
    let x = x0; const yO = 16, yB = 44, th = 14;
    const box = RV.newBlock('div', 'O8 · A', 'rv3-ruler');
    // measure first
    const lay = segs.map((sg) => { const c = sg.gs.reduce((a, g) => a + g.count, 0), w = sg.kind === 'found' || sg.kind === 'unplaced' ? Math.max(c * p, p) : sg.kind === 'looked' ? boxW : boxW * 1.4; const o = { ...sg, c, x, w }; x += w + gap; return o; });
    const W = Math.max(x, x0 + 25 * p + (n ? 130 : 260)), H = 66;
    const s = RV.svg(box, W, H, null);
    RV.txt(s, 0, yO + 11, 'out', 'rv-lab rv-muted', 'start'); RV.txt(s, 0, yB + 11, 'back', 'rv-lab rv-muted', 'start');
    const parts = [];
    for (const sg of lay) {
      const g = RV.el('g', { class: 'rv3-seg', 'data-step': sg.step }, s);
      if (sg.kind === 'found' || sg.kind === 'unplaced') {
        let i = 0;
        for (const gr of sg.gs) for (let k = 0; k < gr.count; k++, i++) RV.tick(g, sg.x + i * p + p / 2, yO, th, sg.kind === 'unplaced' ? 'tick unresolved' : 'tick');
      } else if (sg.kind === 'looked') RV.el('rect', { x: sg.x, y: yO + 2, width: sg.w, height: th - 4, class: 'rv3-lookedbox' }, g);
      else RV.el('line', { x1: sg.x, y1: yO + th / 2, x2: sg.x + sg.w, y2: yO + th / 2, class: 'rv3-none' }, g);
      parts.push(g);
    }
    // coming back: one count for the tram stretch, then nothing recorded
    const gb = RV.el('g', { class: 'rv3-seg', 'data-step': 9 }, s);
    for (let k = 0; k < back.count; k++) RV.tick(gb, x0 + k * p + p / 2, yB, th);
    const bx1 = x0 + back.count * p;
    RV.el('path', { d: `M${x0},${yB + th + 4} L${x0},${yB + th + 7} L${bx1},${yB + th + 7} L${bx1},${yB + th + 4}`, class: 'rv-hair' }, gb);
    RV.el('line', { x1: bx1 + gap, y1: yB + th / 2, x2: bx1 + gap + (n ? 40 : 90), y2: yB + th / 2, class: 'rv3-none' }, gb);
    RV.txt(gb, bx1 + gap + (n ? 46 : 98), yB + th / 2 + 4, n ? 'rest: not recorded' : 'rest of the way back: not recorded', 'rv-lab rv-muted', 'start');
    parts.push(gb);
    const num = RV.html('p', { class: 'rv3-count', 'aria-hidden': 'true' });
    box.insertBefore(num, s);
    const sr = RV.html('p', { class: 'sr', 'aria-live': 'polite' });
    box.appendChild(sr);
    box.appendChild(RV.html('p', { class: 'rv-keyline rv3-rulerkey' }, '<span class="rv-ki"><span class="rv-g rv-g-tick"></span>found, in a section</span><span class="rv-ki"><span class="rv3-g-dash"></span>found, not placed</span><span class="rv-ki"><span class="rv-g rv-g-box"></span>looked, nothing new</span><span class="rv-ki"><span class="rv3-g-dot"></span>nothing recorded</span><span class="rv-ki"><span class="rv3-g-br"></span>one count, positions not recorded</span>'));
    RV.$('#journey-look .explorer-nav').after(box);
    RV.onStep('look', (step) => {
      let c = 0;
      parts.forEach((g) => {
        const st = Number(g.dataset.step), shown = step >= st;
        g.classList.toggle('rv-off', !shown); g.classList.toggle('rv3-now', shown && st === step);
      });
      for (const g of D.audit) if (step >= stepOf(g)) c += g.count;
      num.textContent = step < 0 ? '' : `${c} of 70 found`;
      sr.textContent = step < 0 ? '' : `Found so far: ${c} of the 70 cameras I recorded that afternoon.`;
    });
  }

  /* ================= 04 · tram, integrated: the return count drawn on the audit route ================= */
  function auditReturn(svg) {
    RV.$$('.rv3-back', svg).forEach((x) => x.remove());
    const layer = RV.$('.layer-audit', svg); if (!layer) return;
    const o = svg.classList.contains('route-v') ? 'v' : 'h', L = RV.layout(o), sp = RV.spans(L.len), id = (k) => sp.find((q) => q.id === k);
    const s3 = id('S03'), s4 = id('S04'), s9 = id('S09');
    const back = RV.el('g', { class: 'a-sec rv3-back', 'data-step': 9 }, layer);
    const gr = RV.el('g', { class: 'agroup', role: 'button', tabindex: '-1', 'data-group': 'G-010', 'aria-label': 'G-010: 25 cameras counted from the tram coming back, right-hand window. One count for the whole tram stretch; positions not recorded. Open details.' }, back);
    if (o === 'h') {
      const yb = L.A(0, 126).y, yc = L.A(0, L.auditB).y, a = L.A(s3.a + 6).x, b = L.A(s3.b - 6).x, bx = L.A(s4.a).x + 22, bw = 196;
      RV.el('path', { d: `M${a},${yb - 6} L${a},${yb} L${b},${yb} L${b},${yb - 6}`, class: 'bracket' }, back);
      RV.el('path', { d: `M${b},${yb} L${b + 10},${yc} L${bx},${yc}`, class: 'leader' }, back);
      RV.el('rect', { x: bx, y: yc - 15, width: bw, height: 30, class: 'field field-agg' }, gr);
      RV.txt(gr, bx + 10, yc + 6, '25', 'a-count', 'start');
      for (let k = 0; k < 25; k++) { const x = bx + 46 + Math.floor(k / 5) * 29 + (k % 5) * 4; RV.el('line', { x1: x, y1: yc - 8, x2: x, y2: yc + 8, class: 'tick' }, gr); }
      RV.txt(back, bx, yc + 34, 'tram back · one count for the whole stretch', 'a-label', 'start');
      const c = L.A(s9.b).x;
      RV.txt(back, c, yc + 2, 'rest of the way back:', 'a-label', 'end'); RV.txt(back, c, yc + 18, 'not recorded', 'a-label', 'end');
    } else {
      const xb = 352, xt = 378, a = L.A(s3.a + 6).y, b = L.A(s3.b - 6).y;
      RV.el('path', { d: `M${xb + 6},${a} L${xb},${a} L${xb},${b} L${xb + 6},${b}`, class: 'bracket' }, back);
      const h = 5 * 16 + 4 * 10, y0 = (a + b) / 2 - h / 2;
      for (let k = 0; k < 25; k++) { const y = y0 + Math.floor(k / 5) * 26 + (k % 5) * 4; RV.el('line', { x1: xt - 7, y1: y, x2: xt + 7, y2: y, class: 'tick' }, gr); }
      RV.el('rect', { x: xt - 12, y: y0 - 8, width: 24, height: h + 16, class: 'hit' }, gr);
      const t = RV.txt(back, 396, (a + b) / 2, '25 · tram back · one count', 'a-label', 'middle'); t.setAttribute('transform', `rotate(-90 396 ${(a + b) / 2})`);
      const m = (L.A(s4.a).y + L.A(s9.b).y) / 2;
      const u = RV.txt(back, 392, m, 'rest of the way back: not recorded', 'a-label', 'middle'); u.setAttribute('transform', `rotate(-90 392 ${m})`);
    }
    const st = window.IOMS_STATE ? window.IOMS_STATE() : null;
    if (st && RV.$('#journey-look .a-sec.shown')) back.classList.toggle('shown', 9 <= st.lookStep);
  }

  /* ================= 04 · tram, standalone: counted, and knowing where ================= */
  function tramSides() {
    const n = RV.narrow(), W = n ? 400 : 1040, x0 = n ? 16 : 130, x1 = n ? 384 : 790, len = x1 - x0, px = (f) => x0 + len * f;
    const parts = D.sections.find((q) => q.id === 'S03').parts;
    const yT = n ? 150 : 140, gapU = 22, fH = n ? 44 : 50, H = yT + gapU + fH + 22 + 30 + 36;
    const box = RV.newBlock('figure', 'O9 · B', 'rv3-tram');
    const s = RV.svg(box, W, H, null); s.removeAttribute('aria-hidden'); s.setAttribute('role', 'group');
    s.setAttribute('aria-label', 'One tram stretch, Mechwart liget to Nyugati pályaudvar, drawn once. Above it, the side of the street seen from the right-hand window going out, counted by stretch: 7 before Margaret Bridge, 1 on it, 13 on the Pest side. Below it, the other side, seen from the right-hand window coming back: 25, one count for the whole stretch, positions not recorded.');
    // the bridge
    RV.el('rect', { x: px(0.42), y: yT - gapU - fH - 26, width: px(0.58) - px(0.42), height: 2 * (gapU + fH) + 52, class: 'river' }, s);
    RV.txt(s, (px(0.42) + px(0.58)) / 2, yT - gapU - fH - 32, n ? 'bridge' : 'Margaret Bridge', 'stop-name small', 'middle');
    // the track, once, with both directions
    RV.el('line', { x1: x0, y1: yT, x2: x1, y2: yT, class: 'rv3-trackline' }, s);
    RV.el('circle', { cx: x0, cy: yT, r: 5, class: 'stop' }, s); RV.el('circle', { cx: x1, cy: yT, r: 5, class: 'stop' }, s);
    RV.txt(s, x0, yT + 4 + (n ? 0 : 0), '', 'stop-name small', 'start');
    const sideLab = (y, a, b) => { RV.txt(s, x1 + (n ? -2 : 18), y - 4, a, 'rv-lab', n ? 'end' : 'start'); RV.txt(s, x1 + (n ? -2 : 18), y + 11, b, 'rv-lab rv-muted', n ? 'end' : 'start'); };
    // above: going out, right-hand window; a field per stretch: counted and located to the stretch
    const yO = yT - gapU - fH;
    RV.txt(s, x0, yO - 30, 'going out →', 'dir-label', 'start');
    for (const pt of parts) {
      const gr = D.audit.find((q) => q.section === 'S03' && q.part === pt.id), a = px(pt.a) + (pt.a > 0 ? 3 : 0), b = px(pt.b) - (pt.b < 1 ? 3 : 0);
      const g = RV.el('g', { class: 'agroup', role: 'button', tabindex: '0', 'data-group': gr.id, 'aria-label': `${gr.id}: ${gr.count} ${gr.count === 1 ? 'camera' : 'cameras'}, ${pt.name}, going out, right-hand window. Open details.` }, s);
      RV.el('rect', { x: a, y: yO, width: b - a, height: fH, class: 'field' }, g);
      const tp = n ? 4 : 5, cnt = gr.count, tw = (cnt - 1) * tp, cxm = (a + b) / 2;
      for (let k = 0; k < cnt; k++) RV.tick(g, cxm - tw / 2 + k * tp, yO + 9, 14);
      RV.txt(g, cxm, yO + fH - 8, String(cnt), 'field-n', 'middle');
      RV.el('path', { d: `M${a},${yO + fH + 6} L${a},${yO + fH + 10} L${b},${yO + fH + 10} L${b},${yO + fH + 6}`, class: 'rv-hair' }, s);
    }
    if (!n) sideLab(yO + fH / 2, 'one side of the street', 'counted by stretch');
    // below: coming back, right-hand window, the other side; one count, no positions
    const yR = yT + gapU, rg = D.audit.find((q) => q.part === 'return');
    const g = RV.el('g', { class: 'agroup', role: 'button', tabindex: '0', 'data-group': rg.id, 'aria-label': `${rg.id}: 25 cameras counted coming back, right-hand window. One count for the whole stretch; positions not recorded. Open details.` }, s);
    // the field stays empty: where along it the 25 were is not recorded; the count hangs below it
    RV.el('rect', { x: x0, y: yR, width: len, height: fH, class: 'rv3-unplacedfield' }, g);
    RV.el('path', { d: `M${x0},${yR + fH + 6} L${x0},${yR + fH + 10} L${x1},${yR + fH + 10} L${x1},${yR + fH + 6}`, class: 'rv-hair' }, s);
    const tb = n ? 152 : 190, tx = x0, ty = yR + fH + 22, tH = 30;
    RV.el('path', { d: `M${x0 + 24},${yR + fH + 10} L${x0 + 24},${ty}`, class: 'leader' }, s);
    RV.el('rect', { x: tx, y: ty, width: tb, height: tH, class: 'field field-agg' }, g);
    for (let k = 0; k < 25; k++) { const x = tx + (n ? 40 : 48) + Math.floor(k / 5) * (n ? 21 : 27) + (k % 5) * (n ? 3.2 : 4); RV.el('line', { x1: x, y1: ty + 8, x2: x, y2: ty + tH - 8, class: 'tick' }, g); }
    RV.txt(g, tx + 10, ty + tH / 2 + 6, '25', 'a-count', 'start');
    if (!n) sideLab(yR + fH / 2, 'the other side', 'one count, positions not recorded');
    RV.txt(s, tx + tb + 12, ty + tH / 2 + 4, n ? 'no positions' : 'somewhere along the whole stretch', 'rv-lab rv-muted', 'start');
    RV.txt(s, x1, ty + tH + 26, n ? '← coming back · other side' : '← coming back', 'dir-label', 'end');
    if (n) { RV.txt(s, x0, yO - 14, 'one side · by stretch', 'rv-lab rv-muted', 'start'); }
    // stops
    RV.txt(s, x0, yT + (n ? -8 : 4) , '', 'rv-lab', 'start');
    RV.txt(s, x0 - (n ? 0 : 8), yT + (n ? 18 : 4), 'Mechwart liget', 'stop-name small', n ? 'start' : 'end');
    RV.txt(s, x1 + (n ? 0 : 8), yT + (n ? 18 : 4), n ? 'Nyugati' : 'Nyugati pályaudvar', 'stop-name small', n ? 'end' : 'start');
    box.appendChild(RV.html('figcaption', { class: 'rv-keyline rv3-infer' }, 'Both rides were counted from the right-hand window, so going out and coming back faced opposite sides of the street. That is my inference from the notes, not something I recorded. One tick is one camera; a bracket is how precisely I know where.'));
    RV.$('#tram-graphic').after(box);
  }

  /* ================= 05 · the difference ================= */
  /* unit frames: what one mark counts, under each number */
  function unitFrames() {
    const n = RV.narrow(), FW = n ? 170 : 330, FH = n ? 150 : 118, linked = three(), rest = RV.route.filter((e) => !e.movingCamera);
    const f1 = RV.newBlock('div', 'O10 · A', 'rv-unitframe rv3-unit');
    const s1 = RV.svg(f1, FW, FH); s1.removeAttribute('aria-hidden'); s1.setAttribute('role', 'group');
    s1.setAttribute('aria-label', '13 camera records: three are about one camera near home, shown by lines from my drawing of it; ten others are not sorted by camera.');
    const cw = n ? 34 : 40, L = camera(s1, n ? 6 : 8, 2, cw), ry = L.h + 18;
    const xs = linked.map((e, i) => (n ? 40 : 50) + i * 20);
    const paths = linked.map((e, i) => RV.el('path', { d: fall(L.lx, L.ly, xs[i], ry - 9), class: 'rv-leader rv-solid rv3-line', pathLength: 1 }, s1));
    linked.forEach((e, i) => recBtn(s1, xs[i], ry, e, 5.5));
    rest.forEach((e, i) => recBtn(s1, n ? 14 + (i % 5) * 26 : 140 + (i % 5) * 24, n ? ry + 30 + Math.floor(i / 5) * 24 : 30 + Math.floor(i / 5) * 26, e, 5.5));
    RV.txt(s1, n ? 4 : 140, n ? FH - 4 : 96, n ? '10 others, not sorted' : '10 others · not sorted by camera', 'rv-lab rv-muted', 'start');
    RV.$('.numbers .number:nth-child(1) .unit').after(f1);
    drawIn(paths, f1);
    const f2 = RV.newBlock('div', 'O10 · A', 'rv-unitframe rv3-unit');
    const s2 = RV.svg(f2, FW, FH, '70 cameras I found by looking, one tick each, in rows of ten. Four, dashed, are not placed in one section.');
    const order = D.audit.slice().sort((a, b) => (a.section === 'S01|S02') - (b.section === 'S01|S02') || a.id.localeCompare(b.id));
    let i = 0;
    for (const g of order) for (let k = 0; k < g.count; k++, i++) RV.tick(s2, 8 + (i % 10) * 9 + (i % 10 >= 5 ? 5 : 0), 6 + Math.floor(i / 10) * 15, 11, 'tick' + (g.section === 'S01|S02' ? ' unresolved' : ''));
    RV.txt(s2, n ? 4 : 128, n ? FH - 4 : 96, 'dashed: not placed', 'rv-lab rv-muted', 'start');
    RV.$('.numbers .number:nth-child(2) .unit').after(f2);
  }
  /* the route comparison: one frame, two layers, shown by the reader one at a time and then together */
  const LAYER_CAP = {
    d: 'The route I travel. Over thirty days, 13 moments on it when I noticed or remembered a camera. Three were the same camera near home.',
    a: 'On 16 October I went back along the same route to look on purpose. I found 70 cameras I hadn’t noticed before. Not every camera on the route.',
    b: 'The same route, two ways of looking. What changed was how, and why, I looked.'
  };
  function compareLayers() {
    const box = RV.newBlock('div', 'O10 · A', 'rv3-layers');
    box.innerHTML = `<div class="rv3-layer-ctl" role="group" aria-label="Show a layer of the comparison">${[['d', '1 · The diary'], ['a', '2 · Looking again'], ['b', '3 · Both']].map(([k, t]) => `<button type="button" class="rv-btn" data-layer="${k}" aria-pressed="${k === 'b'}">${t}</button>`).join('')}</div><p class="rv3-layer-cap" aria-live="polite">${LAYER_CAP.b}</p>`;
    RV.$('#compare').before(box);
    const cmp = RV.$('#compare');
    let cur = 'b';
    const set = (k) => { cur = k; cmp.dataset.rv3layer = k; RV.$$('[data-layer]', box).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.layer === k))); RV.$('.rv3-layer-cap', box).textContent = LAYER_CAP[k]; };
    box.addEventListener('click', (ev) => { const b = ev.target.closest('[data-layer]'); if (b) set(b.dataset.layer); });
    set('b');
    RV.onRender('#compare', (svg) => { convergeOnRoute(svg); cmp.dataset.rv3layer = cur; });
  }
  /* the O4 graphic, at its place on the route: my drawing, lines to the three records of that camera */
  function convergeOnRoute(svg) {
    RV.$$('.rv3-onroute', svg).forEach((x) => x.remove());
    const pos = (id) => { const c = RV.$(`.c-diary [data-entry="${id}"] circle:not(.hit):not(.sel-ring)`, svg) || RV.$(`[data-entry="${id}"] circle`, svg); return c ? { x: Number(c.getAttribute('cx')), y: Number(c.getAttribute('cy')), r: Number(c.getAttribute('r')) || 6 } : null; };
    const pts = three().map((e) => pos(e.id)); if (pts.some((p) => !p)) return;
    const v = svg.classList.contains('compare-v'), g = RV.el('g', { class: 'rv3-onroute', 'aria-hidden': 'true' }, svg);
    const cw = v ? 34 : 40, ch = cw * CAM.h / CAM.w;
    const xs = pts.map((p) => p.x), ys = pts.map((p) => p.y);
    // horizontal route: the drawing stands over the walk beside the stack; vertical (phone): beside the stack, further out
    const cx = v ? Math.min(...xs) - 22 - cw : Math.max(...xs) + 30, cy = v ? Math.max(...ys) + 16 : Math.min(...ys) - ch * CAM.ly - 6;
    const L = camera(g, cx, cy, cw);
    pts.forEach((p) => RV.el('line', { x1: L.lx, y1: L.ly, x2: p.x + (v ? 0 : p.r + 2), y2: p.y + (v ? p.r + 2 : 0), class: 'rv-leader rv-solid rv3-line' }, g));
  }

  /* ================= 06 · ending: what is out of reach ================= */
  /* A · inside its view: the camera I drew; its field holds only the sentence */
  function endingA() {
    const last = RV.$('.ending-last');
    const wrap = RV.html('div', { class: 'rv-new rv3-view', 'data-rv': 'O11 · A' });
    last.before(wrap); wrap.appendChild(last);
    const s = RV.el('svg', { class: 'rv3-view-svg', 'aria-hidden': 'true', focusable: 'false' }, wrap);
    const draw = () => {
      s.innerHTML = '';
      const n = RV.narrow(), wr = wrap.getBoundingClientRect(), rg = document.createRange(); rg.selectNodeContents(last); const tr = rg.getBoundingClientRect();
      const cw = n ? 44 : 64, ch = cw * CAM.h / CAM.w;
      const W = wr.width, H = Math.max(wr.height, ch + 8);
      s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.setAttribute('width', W); s.setAttribute('height', H);
      const tl = tr.left - wr.left, tt = tr.top - wr.top, tb = tt + tr.height;
      const camX = Math.min(W - cw - 2, tl + tr.width + (n ? 30 : 90)), lensY = (tt + tb) / 2;
      const L = camera(s, camX, lensY - ch * CAM.ly, cw);
      // the field opens towards the sentence and stops at it: the only thing in view is what it says
      const ex = tl + tr.width + (n ? 4 : 10);
      RV.el('line', { x1: L.lx, y1: L.ly, x2: ex, y2: tt - 2, class: 'rv3-fov' }, s);
      RV.el('line', { x1: L.lx, y1: L.ly, x2: ex, y2: tb + 2, class: 'rv3-fov' }, s);
    };
    requestAnimationFrame(draw); window.addEventListener('resize', draw); if (document.fonts) document.fonts.ready.then(draw);
    RV.inView(wrap, draw, 0.01);
  }
  /* B · two directions: one way there is a record, the other way there is none I can reach */
  function endingB() {
    const n = RV.narrow(), W = n ? 340 : 560, H = 132, a = n ? 34 : 60, b = W - (n ? 52 : 92), y1 = 44, y2 = 96;
    const fig = RV.newBlock('figure', 'O11 · B', 'rv3-dirs');
    const s = RV.svg(fig, W, H, 'Two directions of looking. From me to the cameras: a record, 21 diary records and 70 cameras found. From the cameras to me: images, if any, which I cannot see.');
    RV.txt(s, a - 8, (y1 + y2) / 2 + 4, 'me', 'rv-lab', 'end');
    RV.txt(s, b + 8, (y1 + y2) / 2 + 4, n ? 'cameras' : 'the cameras', 'rv-lab', 'start');
    // me → cameras: a line that arrives, and what it carries
    RV.el('line', { x1: a, y1, x2: b - 4, y2: y1, class: 'rv3-dir' }, s);
    RV.el('path', { d: `M${b - 10},${y1 - 5} L${b - 2},${y1} L${b - 10},${y1 + 5}`, class: 'rv3-dir' }, s);
    RV.txt(s, a, y1 - 12, n ? 'what I recorded' : 'what I recorded of them', 'rv-lab', 'start');
    const m = RV.el('g', {}, s), mx = a + (b - a) * 0.5;
    [0, 1, 2].forEach((k) => RV.el('circle', { cx: mx - 30 + k * 11, cy: y1, r: 3.6, class: 'mark-dot on-route rv3-dirmark' }, m));
    [0, 1, 2, 3, 4].forEach((k) => RV.tick(m, mx + 8 + k * 4.5, y1 - 7, 14));
    // cameras → me: a line that leaves, and arrives at nothing I can see
    RV.el('line', { x1: b, y1: y2, x2: a + 70, y2, class: 'rv3-dir rv3-dir-open' }, s);
    RV.txt(s, b, y2 + 22, n ? 'images of me, if any: out of my reach' : 'what they may have recorded of me: out of my reach', 'rv-lab rv-muted', 'end');
    fig.appendChild(RV.html('figcaption', { class: 'sr' }, 'Diary records and cameras found: one direction has a record. Images of me, if any exist: the other direction has none I can reach.'));
    RV.$('.ending-last').after(fig);
  }
  /* C · seventy, and what they hold: the cameras I can count, and a row I cannot fill */
  function endingC() {
    const n = RV.narrow(), p = n ? 4.4 : 6.4, W = 70 * p + 6 * (n ? 4 : 6) + 4, H = 96;
    const fig = RV.newBlock('figure', 'O11 · C', 'rv3-hold');
    const s = RV.svg(fig, W, H, 'Seventy ticks: the cameras I found on 16 October. Below them, a row of the same length that I cannot fill: images of me any of them may have made, if any. Not known to me.');
    let i = 0; const xi = (k) => 2 + k * p + Math.floor(k / 10) * (n ? 4 : 6);
    for (const g of D.audit) for (let k = 0; k < g.count; k++, i++) RV.tick(s, xi(i), 18, 14, 'tick' + (g.section === 'S01|S02' ? ' unresolved' : ''));
    RV.txt(s, 2, 10, 'cameras I found and counted', 'rv-lab', 'start'); RV.txt(s, W - 2, 10, '70', 'rv-lab', 'end');
    RV.el('line', { x1: 2, y1: 66, x2: xi(69), y2: 66, class: 'rv3-none' }, s);
    RV.txt(s, 2, 86, 'images of me any of them may have made', 'rv-lab rv-muted', 'start'); RV.txt(s, W - 2, 86, n ? 'unknown' : 'not known to me', 'rv-lab rv-muted', 'end');
    RV.$('.ending-last').after(fig);
  }

  /* ================= run ================= */
  function run() {
    document.documentElement.classList.add('rv-v3');
    if (on('o1')) opening();
    if (on('o4')) convergence();
    if (on('o5')) ledger();
    if (on('o6')) ({ a: elevatorA, b: elevatorB, c: elevatorC })[choice('o6', 'a')]();
    if (on('o7')) gate();
    if (on('o8')) ruler();
    if (on('o9')) { if (choice('o9', 'a') === 'a') RV.onRender('#route-look', auditReturn); else tramSides(); }
    if (on('o10')) { unitFrames(); compareLayers(); }
    if (on('o11')) ({ a: endingA, b: endingB, c: endingC })[choice('o11', 'a')]();
  }
  /* V4 reuses the settled modules */
  RV.V3 = { CAM, MODE, REACT, label, byDate, near, three, noticed, camera, recBtn, fall, drawIn, opening, convergence, ledger, gate, ruler };
  ['v3', 'v3o6a', 'v3o6b', 'v3o6c', 'v3o9a', 'v3o9b', 'v3o11a', 'v3o11b', 'v3o11c'].forEach((id) => RV.def(id, { post: run }));
})();
