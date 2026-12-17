/* 03 · The diary: the 21 records and the narrowing to one route. No decision date is drawn. */
(function () {
  'use strict';
  const RV = window.RV, D = RV.D;
  const E = () => RV.entries;
  const lastAway = () => RV.away.map((e) => e.date).sort().pop();
  const label = (e) => `${e.id}, ${RV.short(e.date)}, ${e.part}, ${e.section ? RV.secById[e.section].name : 'away from my route'}. ${e.reaction}. Read the record.`;

  /* ---------- A · four arrangements of the same 21 rings ---------- */
  RV.def('o5a', {
    post() {
      const box = RV.newBlock('figure', 'O5 · A', 'rv-arr');
      const CAP = [
        'By day: 21 records, 16 Sep – 15 Oct.',
        `By where: after ${RV.short(lastAway())}, every record is on my route.`,
        'How I worked: what I noted changed during the 30 days.',
        'On the route: the 13 records the comparison uses.'
      ];
      box.innerHTML = `<div class="rv-arr-ctl" role="group" aria-label="Arrange the 21 records">${['By day', 'By where', 'How I worked', 'On the route'].map((t, i) => `<button type="button" class="rv-btn" data-s="${i}" aria-pressed="false">${t}</button>`).join('')}<button type="button" class="rv-btn rv-play">Replay the 30 days</button></div><p class="rv-cap" aria-live="polite"></p><div class="rv-arr-stage"></div>`;
      RV.$('#legend-diary').after(box);
      const stage = RV.$('.rv-arr-stage', box), cap = RV.$('.rv-cap', box);
      let G, svg, state = 1, timers = [];
      const LAYERS = { days: [0, 1, 2], lanes: [1, 2], last: [1, 2], method: [2], route: [3] };
      const stackIn = (e, scoped) => E().filter((o) => o.date === e.date && (!scoped || !!o.section === !!e.section) && o.id < e.id).length;
      function geo(v) {
        if (!v) {
          const col = (i) => 300 + i * 27.5, yR = 300, yE = 168, route = RV.spans(800, 330), rY = 300;
          return { v, W: 1200, H: 364, col, yR, yE, route, rY, pos(e, s) {
            const i = RV.dayIndex(e.date);
            if (s === 0) return [col(i), yR - stackIn(e, false) * 17];
            if (s < 3) return [col(i), (e.section ? yR : yE) - stackIn(e, true) * 17];
            if (!e.section) { const k = RV.away.indexOf(e); return [52 + (k % 4) * 50, 238 + Math.floor(k / 4) * 36]; }
            const sp = route.find((q) => q.id === e.section);
            if (e.at !== undefined) return [sp.a + (sp.b - sp.a) * e.at - (e.at === 1 ? 8 : 0), rY - 34];
            const k = RV.route.filter((o) => o.section === e.section && o.at === undefined && o.id < e.id).length;
            return [(sp.a + sp.b) / 2, rY - 34 - k * 17];
          } };
        }
        const row = (i) => 118 + i * 27, xR = 216, xE = 86, route = RV.spans(740, 124), rX = 230;
        return { v, W: 400, H: 1000, row, xR, xE, route, rX, pos(e, s) {
          const i = RV.dayIndex(e.date);
          if (s === 0) return [xR + stackIn(e, false) * 17, row(i)];
          if (s < 3) return [(e.section ? xR : xE) + stackIn(e, true) * 17, row(i)];
          if (!e.section) { const k = RV.away.indexOf(e); return [52 + k * 40, 954]; }
          const sp = route.find((q) => q.id === e.section);
          if (e.at !== undefined) return [rX + 32, sp.a + (sp.b - sp.a) * e.at - (e.at === 1 ? 8 : 0)];
          const k = RV.route.filter((o) => o.section === e.section && o.at === undefined && o.id < e.id).length;
          return [rX + 32 + k * 17, (sp.a + sp.b) / 2];
        } };
      }
      const layer = (name) => RV.el('g', { class: 'rv-layer', 'data-layer': name }, svg);
      function drawH() {
        const { col, yR, yE, route, rY } = G;
        const Ld = layer('days');
        RV.days.forEach((iso, i) => { const d = RV.parse(iso), has = E().some((e) => e.date === iso);
          RV.txt(Ld, col(i), 330, String(d.getUTCDate()), 'rv-dnum' + (has ? '' : ' rv-blank'), 'middle');
          if (i === 0 || d.getUTCDate() === 1) RV.txt(Ld, col(i), 347, RV.MONTHS[d.getUTCMonth()].toLowerCase(), 'rv-lab', 'middle'); });
        const N = layer('lanes');
        RV.el('rect', { x: col(0) - 16, y: yE - 72, width: col(29) - col(0) + 32, height: 86, class: 'rv-lane' }, N);
        RV.el('rect', { x: col(0) - 16, y: yR - 50, width: col(29) - col(0) + 32, height: 64, class: 'rv-lane' }, N);
        RV.txt(N, col(0) - 28, yE - 2, 'away from my route', 'rv-lab', 'end'); RV.txt(N, col(0) - 28, yR + 4, 'on my route', 'rv-lab', 'end');
        const T = layer('last'); const li = RV.dayIndex(lastAway());
        RV.txt(T, col(li) + 16, yE + 4, `${RV.short(lastAway())} · last record away from my route`, 'rv-lab rv-muted', 'start');
        const M = layer('method');
        const x27 = col(RV.dayIndex('2026-09-27')) - 13.75;
        RV.el('line', { x1: x27, y1: 30, x2: x27, y2: 318, class: 'rv-rule' }, M);
        RV.txt(M, x27 + 6, 24, '27 Sep · from this date I also noted the route section and journey', 'rv-lab', 'start');
        const i16 = RV.dayIndex('2026-10-01'), hw = D.handwriting.e016, iw = 230, ih = iw * hw.h / hw.w, ix = col(i16) + 30, iy = 56;
        RV.txt(M, ix, iy - 8, 'E-016 · 1 Oct, in my diary', 'rv-lab rv-muted', 'start');
        RV.el('image', { href: hw.src, x: ix, y: iy, width: iw, height: ih, role: 'img', 'aria-label': 'Handwritten diary excerpt, 1 October: ' + hw.lines.join(' ') }, M);
        RV.el('path', { d: `M${ix},${iy + ih * 0.8} L${col(i16) + 9},${yR - 10}`, class: 'rv-leader' }, M);
        const xg = col(29) + 44;
        RV.el('line', { x1: xg, y1: 60, x2: xg, y2: 318, class: 'rv-rule rv-dash' }, M);
        RV.txt(M, xg + 8, 330, '16 Oct', 'rv-lab', 'start'); RV.txt(M, xg + 8, yR - 30, 'I went back', 'rv-lab', 'start'); RV.txt(M, xg + 8, yR - 15, 'to look →', 'rv-lab', 'start');
        const R = layer('route');
        for (const s of route) RV.el('line', { x1: s.a, y1: rY, x2: s.b, y2: rY, class: `seg seg-${s.mode}` }, R);
        route.forEach((s, k) => RV.txt(R, (s.a + s.b) / 2, rY + 26 + (k % 2) * 14, s.short.toLowerCase(), 'sec-name', 'middle'));
        RV.el('circle', { cx: route[0].a, cy: rY, r: 9, class: 'start-ring' }, R); RV.el('circle', { cx: route[0].a, cy: rY, r: 4, class: 'end-cap' }, R);
        const e = route[route.length - 1].b; RV.el('rect', { x: e - 7, y: rY - 7, width: 14, height: 14, class: 'end-cap' }, R);
        RV.txt(R, route[0].a - 16, rY + 4, 'home', 'end-label', 'end'); RV.txt(R, e + 14, rY + 4, 'office', 'end-label', 'start');
        RV.el('rect', { x: 30, y: 220, width: 200, height: 84, class: 'rv-field-dash' }, R); RV.txt(R, 30, 212, 'away from my route · 8', 'rv-lab', 'start');
      }
      function drawV() {
        const { row, xR, xE, route, rX } = G;
        const Ld = layer('days');
        RV.days.forEach((iso, i) => { const d = RV.parse(iso), has = E().some((e) => e.date === iso);
          RV.txt(Ld, 52, row(i) + 4, String(d.getUTCDate()), 'rv-dnum' + (has ? '' : ' rv-blank'), 'end');
          if (i === 0 || d.getUTCDate() === 1) RV.txt(Ld, 6, row(i) + 4, RV.MONTHS[d.getUTCMonth()].toLowerCase(), 'rv-lab', 'start'); });
        const N = layer('lanes');
        RV.el('rect', { x: 66, y: 98, width: 108, height: row(29) - 98 + 16, class: 'rv-lane' }, N);
        RV.el('rect', { x: 198, y: 98, width: 108, height: row(29) - 98 + 16, class: 'rv-lane' }, N);
        RV.txt(N, 70, 78, 'away from', 'rv-lab', 'start'); RV.txt(N, 70, 92, 'my route', 'rv-lab', 'start'); RV.txt(N, 202, 92, 'on my route', 'rv-lab', 'start');
        const T = layer('last'); const li = RV.dayIndex(lastAway());
        RV.txt(T, 74, row(li) + 24, `${RV.short(lastAway())}: last`, 'rv-lab rv-muted', 'start'); RV.txt(T, 74, row(li) + 38, 'away record', 'rv-lab rv-muted', 'start');
        const M = layer('method');
        const y27 = row(RV.dayIndex('2026-09-27')) - 13.5;
        RV.el('line', { x1: 58, y1: y27, x2: 396, y2: y27, class: 'rv-rule' }, M);
        RV.txt(M, 396, y27 - 6, '27 Sep · also noting section and journey', 'rv-lab', 'end');
        const i16 = RV.dayIndex('2026-10-01'), hw = D.handwriting.e016, iw = 150, ih = iw * hw.h / hw.w;
        RV.el('image', { href: hw.src, x: 244, y: row(i16) + 12, width: iw, height: ih, role: 'img', 'aria-label': 'Handwritten diary excerpt, 1 October: ' + hw.lines.join(' ') }, M);
        RV.el('path', { d: `M244,${row(i16) + 16} L${xR + 9},${row(i16) + 4}`, class: 'rv-leader' }, M);
        const yg = row(29) + 30;
        RV.el('line', { x1: 58, y1: yg, x2: 396, y2: yg, class: 'rv-rule rv-dash' }, M);
        RV.txt(M, 52, yg + 22, '16 Oct', 'rv-lab', 'end'); RV.txt(M, xR - 8, yg + 22, 'I went back to look →', 'rv-lab', 'start');
        const R = layer('route');
        for (const s of route) RV.el('line', { x1: rX, y1: s.a, x2: rX, y2: s.b, class: `seg seg-${s.mode}` }, R);
        route.forEach((s) => RV.txt(R, rX - 16, (s.a + s.b) / 2 + 4, s.short.toLowerCase(), 'sec-name', 'end'));
        RV.el('circle', { cx: rX, cy: route[0].a, r: 9, class: 'start-ring' }, R); RV.el('circle', { cx: rX, cy: route[0].a, r: 4, class: 'end-cap' }, R);
        const e = route[route.length - 1].b; RV.el('rect', { x: rX - 7, y: e - 7, width: 14, height: 14, class: 'end-cap' }, R);
        RV.txt(R, rX, route[0].a - 18, 'home', 'end-label', 'middle'); RV.txt(R, rX, e + 26, 'office', 'end-label', 'middle');
        RV.el('rect', { x: 30, y: 930, width: 340, height: 48, class: 'rv-field-dash' }, R); RV.txt(R, 30, 922, 'away from my route · 8', 'rv-lab', 'start');
      }
      function render() {
        G = geo(RV.narrow()); stage.innerHTML = '';
        svg = RV.svg(stage, G.W, G.H); svg.removeAttribute('aria-hidden'); svg.setAttribute('role', 'group'); svg.setAttribute('aria-label', 'The 21 camera records of the diary');
        (G.v ? drawV : drawH)();
        const dots = RV.el('g', {}, svg);
        for (const e of E()) {
          const g = RV.el('g', { class: 'rv-rec mark', tabindex: '0', role: 'button', 'data-entry': e.id, 'aria-label': label(e) }, dots);
          RV.el('circle', { r: 11, class: 'hit' }, g); RV.el('circle', { r: 10.5, class: 'sel-ring' }, g); RV.el('circle', { r: 6.5, class: RV.dotClass(e) }, g);
        }
        set(state, true);
      }
      function set(s, instant) {
        state = s; cap.textContent = CAP[s];
        RV.$$('[data-s]', box).forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.s) === s)));
        RV.$$('.rv-layer', svg).forEach((l) => l.classList.toggle('on', LAYERS[l.dataset.layer].includes(s)));
        RV.$$('.rv-rec', svg).forEach((g) => {
          const e = E().find((x) => x.id === g.dataset.entry), [x, y] = G.pos(e, s);
          g.style.transitionDelay = instant || RV.reduce() ? '0ms' : `${RV.dayIndex(e.date) * 16}ms`;
          if (instant) { g.style.transition = 'none'; g.getBoundingClientRect(); }
          g.style.transform = `translate(${x}px, ${y}px)`;
          if (instant) requestAnimationFrame(() => { g.style.transition = ''; });
        });
      }
      function play() {
        timers.forEach(clearTimeout); timers = [];
        const recs = RV.$$('.rv-rec', svg); if (RV.reduce()) return;
        recs.forEach((g) => g.classList.add('rv-pre'));
        RV.days.forEach((iso, i) => timers.push(setTimeout(() => { cap.textContent = `${RV.short(iso)} · day ${i + 1} of 30`; recs.filter((g) => E().find((e) => e.id === g.dataset.entry).date === iso).forEach((g) => g.classList.remove('rv-pre')); if (i === 29) timers.push(setTimeout(() => { cap.textContent = CAP[state]; }, 900)); }, 250 + i * 150)));
      }
      box.addEventListener('click', (ev) => { const b = ev.target.closest('[data-s]'); if (b) set(Number(b.dataset.s)); if (ev.target.closest('.rv-play')) play(); });
      let was = RV.narrow(); window.addEventListener('resize', () => { if (RV.narrow() !== was) { was = RV.narrow(); render(); } });
      render();
    }
  });

  /* ---------- B · the ledger: one row per day, a row per record ---------- */
  const MODE = { 'Accidental': 'it caught my eye', 'Expected / remembered': 'I knew it was there', 'Active scanning': 'I was looking' };
  const REACT = { 'Stopped / inhibited action': 'I stopped or held back', 'Inspected / photographed camera': 'I stopped to look at it', 'Self-conscious / tense': 'self-conscious', 'Amused / curious': 'amused or curious', 'No noticeable reaction': 'no noticeable reaction', 'Unsure / hard to separate': 'couldn’t tell' };
  RV.def('o5b', {
    post() {
      const box = RV.newBlock('figure', 'O5 · B', 'rv-ledger');
      const ring = (e) => `<button type="button" class="cal-dot ${RV.dotClass(e).replace('mark-dot ', '')}" data-entry="${e.id}" aria-label="${RV.esc(label(e))}"></button>`;
      let rows = '';
      RV.days.forEach((iso, i) => {
        const list = E().filter((e) => e.date === iso), d = RV.parse(iso);
        if (iso === '2026-09-27') rows += `<li class="rv-lg-rule" role="presentation"><span>27 Sep · from this date I also noted the route section and journey</span></li>`;
        const date = `<span class="rv-lg-d">${d.getUTCDate()} ${RV.MONTHS[d.getUTCMonth()]}</span>`;
        if (!list.length) { rows += `<li class="rv-lg-row rv-lg-blank">${date}<span></span><span></span><span class="rv-lg-w"></span><span class="rv-lg-m"></span><span class="rv-lg-r"></span></li>`; return; }
        list.forEach((e, k) => { rows += `<li class="rv-lg-row">${k ? '<span class="rv-lg-d"></span>' : date}<span class="rv-lg-a">${e.section ? '' : ring(e)}</span><span class="rv-lg-o">${e.section ? ring(e) : ''}</span><span class="rv-lg-w">${RV.esc(e.section ? RV.secById[e.section].short.toLowerCase() : 'elsewhere')}</span><span class="rv-lg-m">${MODE[e.mode]}</span><span class="rv-lg-r">${REACT[e.reaction]}</span></li>`; });
      });
      box.innerHTML = `<ol class="rv-lg" aria-label="The diary, day by day"><li class="rv-lg-row rv-lg-head" aria-hidden="true"><span class="rv-lg-d">day</span><span class="rv-lg-a">away</span><span class="rv-lg-o">route</span><span class="rv-lg-w">where</span><span class="rv-lg-m">how I noticed</span><span class="rv-lg-r">what happened</span></li>${rows}</ol>`;
      RV.$('#legend-diary').after(box);
    }
  });

  /* ---------- C · thirty days, replayed in the existing calendar ---------- */
  RV.def('o5c', {
    post() {
      const fig = RV.$('#diary .calendar-fig');
      const box = RV.newBlock('div', 'O5 · C', 'rv-replay');
      box.innerHTML = `<button type="button" class="rv-btn rv-play">Play the 30 days</button><span class="rv-readout"></span>
        <div class="rv-tallies"><p><span class="rv-t-lab">on my route</span><span class="rv-t-row" data-k="route"></span><span class="rv-t-n" data-n="route"></span></p><p><span class="rv-t-lab">away</span><span class="rv-t-row" data-k="away"></span><span class="rv-t-n" data-n="away"></span></p></div>`;
      RV.$('.calendar', fig).after(box);
      const out = RV.$('.rv-readout', box);
      let timers = [];
      function fill(upto) {
        const done = E().filter((e) => RV.dayIndex(e.date) <= upto);
        for (const k of ['route', 'away']) {
          const list = done.filter((e) => (k === 'route') === !!e.section);
          RV.$(`[data-k="${k}"]`, box).innerHTML = list.map((e) => `<i class="rv-t-dot ${RV.dotClass(e).replace('mark-dot ', '')}"></i>`).join('');
          RV.$(`[data-n="${k}"]`, box).textContent = String(list.length);
        }
        RV.$$('.cal-day', fig).forEach((c, i) => c.classList.toggle('rv-future', i > upto));
      }
      fill(29);
      RV.$('.rv-play', box).addEventListener('click', () => {
        timers.forEach(clearTimeout); timers = [];
        if (RV.reduce()) { fill(29); return; }
        fill(-1);
        RV.days.forEach((iso, i) => timers.push(setTimeout(() => { fill(i); out.textContent = `${RV.short(iso)} · day ${i + 1} of 30`; }, 200 + i * 190)));
      });
    }
  });
})();
