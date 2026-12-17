/* 04 · Look Again: the tram, both directions */
(function () {
  'use strict';
  const RV = window.RV, D = RV.D;
  RV.def('o9a', {});

  /* ---------- B · one track, two passes ---------- */
  RV.def('o9b', {
    post() {
      RV.onRender('#tram-graphic', (old) => {
        if (old.classList.contains('rv-tram')) return;
        const n = RV.narrow(), W = n ? 400 : 960, x0 = n ? 16 : 150, x1 = n ? 384 : 900, len = x1 - x0, yT = n ? 176 : 150, H = n ? 330 : 286;
        const px = (f) => x0 + len * f;
        const s = RV.el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'tram-svg rv-tram rv-new-svg', role: 'group', 'aria-label': 'One stretch of tram 4/6, Mechwart liget to Nyugati pályaudvar, recorded twice. Going out, above the track, counted by stretch: 7 before Margaret Bridge, 1 on it, 13 on the Pest side. Coming back, below the track: 25, one total for the whole stretch; individual locations not recorded.' });
        RV.el('rect', { x: px(0.42), y: 20, width: px(0.58) - px(0.42), height: H - 40, class: 'river' }, s);
        RV.txt(s, (px(0.42) + px(0.58)) / 2, 14, n ? 'bridge' : 'Margaret Bridge', 'stop-name small', 'middle');
        RV.el('line', { x1: x0, y1: yT, x2: x1, y2: yT, class: 'track' }, s);
        for (const k of [-7, 7]) RV.el('line', { x1: px(0.42), y1: yT + k, x2: px(0.58), y2: yT + k, class: 'deck' }, s);
        RV.el('circle', { cx: x0, cy: yT, r: 5, class: 'stop' }, s); RV.el('circle', { cx: x1, cy: yT, r: 5, class: 'stop' }, s);
        if (n) { RV.txt(s, x0, yT - 12, 'Mechwart liget', 'stop-name small', 'start'); RV.txt(s, x1, yT - 12, 'Nyugati', 'stop-name small', 'end'); }
        else { RV.txt(s, x0 - 14, yT - 4, 'Mechwart', 'stop-name small', 'end'); RV.txt(s, x0 - 14, yT + 12, 'liget', 'stop-name small', 'end'); RV.txt(s, x1 + 14, yT - 4, 'Nyugati', 'stop-name small', 'start'); RV.txt(s, x1 + 14, yT + 12, 'pályaudvar', 'stop-name small', 'start'); }
        // going out, above the track, by stretch
        const fH = n ? 62 : 70, fTop = yT - 22 - fH;
        RV.txt(s, x0, fTop - 12, 'going out →', 'dir-label', 'start'); RV.txt(s, x0 + (n ? 92 : 104), fTop - 12, 'counted by stretch', 'dir-sub', 'start');
        for (const part of RV.secById.S03.parts) {
          const gr = D.audit.find((q) => q.section === 'S03' && q.part === part.id), a = px(part.a) + (part.a > 0 ? 3 : 0), b = px(part.b) - (part.b < 1 ? 3 : 0);
          const g = RV.el('g', { class: 'agroup', role: 'button', tabindex: '0', 'data-group': gr.id, 'aria-label': `${gr.id}: ${gr.count} ${gr.count === 1 ? 'camera' : 'cameras'}, ${part.name}, going out. Open details.` }, s);
          RV.el('rect', { x: a, y: fTop, width: b - a, height: fH, class: 'field' }, g);
          const per = Math.max(1, Math.floor((b - a - 12) / 7)), rows = Math.ceil(gr.count / per);
          for (let i = 0; i < gr.count; i++) { const r = Math.floor(i / per), inRow = r === rows - 1 ? gr.count - r * per : per, cx = a + (b - a - (inRow - 1) * 7) / 2 + (i % per) * 7; RV.tick(g, cx, fTop + 10 + r * 18, 13); }
          RV.txt(g, (a + b) / 2, fTop + fH - 8, String(gr.count), 'field-n', 'middle');
        }
        // coming back, below the track: one field for the whole stretch
        const rTop = yT + 22, rH = n ? 70 : 64;
        const back = D.audit.find((q) => q.part === 'return');
        const g = RV.el('g', { class: 'agroup', role: 'button', tabindex: '0', 'data-group': back.id, 'aria-label': `${back.id}: 25 cameras counted on the return ride. Individual locations not recorded. Open details.` }, s);
        RV.el('rect', { x: x0, y: rTop, width: len, height: rH, class: 'field field-agg' }, g);
        let tx = (x0 + x1) / 2 - 70;
        for (let i = 0; i < 25; i++) RV.tick(g, tx + i * 5 + Math.floor(i / 5) * 9, rTop + 12, 15);
        RV.txt(g, (x0 + x1) / 2, rTop + rH - 12, '25 · individual locations not recorded', 'part-label', 'middle');
        RV.txt(s, x1, rTop + rH + 18, '← coming back', 'dir-label', 'end'); RV.txt(s, x1 - (n ? 112 : 124), rTop + rH + 18, 'one total', 'dir-sub', 'end');
        RV.el('line', { x1: n ? x0 : W - 150, y1: H - 6, x2: n ? x0 : W - 150, y2: H - 20, class: 'tick' }, s);
        RV.txt(s, (n ? x0 : W - 150) + 10, H - 8, 'one tick = one camera', 'part-label', 'start');
        old.replaceWith(s);
      });
    }
  });
})();
