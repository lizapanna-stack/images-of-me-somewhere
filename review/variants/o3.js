/* 02 · First pass: one key instead of repeated caveats */
(function () {
  'use strict';
  const RV = window.RV;
  const empty = () => RV.D.sections.filter((s) => !RV.route.some((e) => e.section === s.id));

  function keyItems(extra) {
    const ul = RV.$('#legend-first ul'); if (!ul) return;
    const li = RV.html('li', { class: 'rv-new-li' }, '<span class="lg-dot on-route" aria-hidden="true"></span> a moment of noticing · one camera can have several');
    ul.prepend(li);
    extra.forEach((h) => ul.appendChild(RV.html('li', { class: 'rv-new-li' }, h)));
    RV.$('#legend-first').classList.add('rv-new'); RV.$('#legend-first').dataset.rv = RV.alt.id.toUpperCase().replace(/^O(\d+)([A-Z])$/, 'O$1 · $2');
  }
  function draw(svg, mk) {
    const v = svg.classList.contains('route-v'), L = RV.layout(v ? 'v' : 'h'), sp = RV.spans(L.len);
    const g = RV.el('g', { class: 'rv-empties' }, svg);
    for (const s of sp) if (empty().some((q) => q.id === s.id)) mk(g, L, s, v);
  }

  /* ---------- A · open bands ---------- */
  RV.def('o3a', {
    post() {
      keyItems(['<span class="rv-g rv-g-band" aria-hidden="true"></span> open band: nothing recorded, not nothing there', '<span class="rv-g rv-g-line" aria-hidden="true"></span> schematic: order, not distance']);
      RV.onRender('#route-first', (svg) => draw(svg, (g, L, s, v) => {
        const a = L.P(s.a + 4, L.diaryOff), b = L.P(s.b - 4, L.diaryOff);
        const r = v ? { x: a.x - 11, y: a.y, width: 22, height: b.y - a.y } : { x: a.x, y: a.y - 11, width: b.x - a.x, height: 22 };
        RV.el('rect', { ...r, class: 'rv-openband', rx: 0 }, g);
      }));
    }
  });

  /* ---------- B · typed rests ---------- */
  RV.def('o3b', {
    post() {
      keyItems(['<span class="rv-g rv-g-rest" aria-hidden="true">—</span> nothing recorded here', '<span class="rv-g rv-g-line" aria-hidden="true"></span> schematic: order, not distance']);
      RV.onRender('#route-first', (svg) => draw(svg, (g, L, s) => {
        const p = L.P((s.a + s.b) / 2, L.diaryOff);
        RV.txt(g, p.x, p.y + 5, '—', 'rv-rest', 'middle');
      }));
    }
  });
})();
