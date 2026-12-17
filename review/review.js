/* Review shell: pick an opportunity, a version, a width and a view; the prototype runs inside the real page. */
(function () {
  'use strict';
  const { OPPS, REFS, PAPERS } = window.RV_CATALOG;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const words = (s) => (String(s || '').match(/[\p{L}\p{N}’'-]+/gu) || []).length;
  const letter = (id) => { for (const o of OPPS) { const a = o.alts.find((x) => x.id === id); if (a && a.tab) return a.tab; } return id.slice(-1).toUpperCase(); };
  const W = { desktop: [1440, 900], phone: [390, 844] };

  /* state lives in the hash, so a view can be linked */
  const state = { o: OPPS[0].id, v: 'current', view: 'desktop', m: 'marks', scale: 'fit', keep: '' };
  function readHash() {
    const p = new URLSearchParams(location.hash.slice(1));
    for (const k of Object.keys(state)) if (p.get(k) !== null) state[k] = p.get(k);
    if (!state.o) state.o = OPPS[0].id; if (!state.v) state.v = 'current';
    if (!OPPS.find((o) => o.id === state.o)) state.o = OPPS[0].id;
    const o = opp(); if (state.v !== 'current' && !o.alts.find((a) => a.id === state.v)) state.v = 'current';
  }
  function writeHash() { try { history.replaceState(null, '', '#' + new URLSearchParams(state).toString()); } catch (e) { /* sandboxed preview */ } }
  const opp = () => OPPS.find((o) => o.id === state.o);
  const alt = () => opp().alts.find((a) => a.id === state.v);
  const BASE = document.documentElement.dataset.review || '';
  const src = (v) => `${BASE}site.html?o=${state.o}&v=${v}&m=${v === 'current' ? 'current' : state.m}${opp().integrated && state.keep ? '&keep=' + state.keep : ''}`;

  /* opportunity list */
  function buildList() {
    let last = '', html = '';
    OPPS.forEach((o, i) => {
      const ch = o.chapter !== last ? `<p class="ch">${esc(o.chapter)}</p>` : ''; last = o.chapter;
      html += `<li>${ch}<button type="button" class="opp-btn" data-o="${o.id}"><span class="n">${i + 1}</span><span>${esc(o.title)}</span><span class="k">${o.alts.length}</span></button></li>`;
    });
    $('#opp-list').innerHTML = html;
    $('#opp-list').addEventListener('click', (e) => { const b = e.target.closest('[data-o]'); if (!b) return; state.o = b.dataset.o; const o = opp(); state.v = o.v3 ? o.alts[0].id : 'current'; if (o.v3) state.m = 'result'; state.keep = ''; render(true); });
  }

  /* version tabs: arrow keys move, as in a tablist */
  function buildTabs() {
    const o = opp();
    const tabs = [{ id: 'current', label: '<b>Current</b> site as it is' }].concat(o.alts.map((a) => ({ id: a.id, label: `<b>${letter(a.id)}</b> ${esc(a.name)}` })));
    $('#versions').innerHTML = tabs.map((t) => `<button type="button" role="tab" id="tab-${t.id}" data-v="${t.id}" aria-selected="${t.id === state.v}" tabindex="${t.id === state.v ? 0 : -1}" aria-controls="stage">${t.label}</button>`).join('');
  }
  $('#versions').addEventListener('click', (e) => { const b = e.target.closest('[data-v]'); if (!b) return; state.v = b.dataset.v; render(); });
  $('#versions').addEventListener('keydown', (e) => {
    const tabs = Array.from(document.querySelectorAll('#versions [role="tab"]')); const i = tabs.indexOf(document.activeElement); if (i < 0) return;
    let j = null; if (e.key === 'ArrowRight') j = (i + 1) % tabs.length; if (e.key === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length; if (e.key === 'Home') j = 0; if (e.key === 'End') j = tabs.length - 1;
    if (j === null) return; e.preventDefault(); state.v = tabs[j].dataset.v; render(); $(`#tab-${state.v}`).focus();
  });
  document.querySelectorAll('[data-view]').forEach((b) => b.addEventListener('click', () => { state.view = b.dataset.view; render(); }));
  document.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => { state.m = b.dataset.mode; render(); }));
  document.querySelectorAll('[data-scale]').forEach((b) => b.addEventListener('click', () => { state.scale = b.dataset.scale; layoutFrames(); writeHash(); syncToggles(); }));

  function syncToggles() {
    document.querySelectorAll('[data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === state.view)));
    document.querySelectorAll('[data-mode]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.mode === state.m)); b.disabled = state.v === 'current' && state.view !== 'all'; });
    document.querySelectorAll('[data-scale]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.scale === state.scale)); b.disabled = state.view !== 'desktop'; });
    document.querySelectorAll('.opp-btn').forEach((b) => b.setAttribute('aria-current', String(b.dataset.o === state.o)));
  }

  /* integrated version: any chapter can be switched back to the live site's version */
  const MODULES_V2 = [['o1', '01 Opening keys'], ['o2', '02 Route and dates'], ['o3', '02 No-record bands'], ['o4', '02 One camera'], ['o5', '03 Diary stepper'], ['o6', '03 Elevator'], ['o7', '04 Gate'], ['o8', '04 Audit route'], ['o9', '04 Tram text'], ['o10', '05 Difference'], ['o11', '06 Ending figure']];
  function buildKeep() {
    const box = $('#keep'), o = opp(), MODULES = o.modules || MODULES_V2;
    box.hidden = !o.integrated; if (!o.integrated) { box.innerHTML = ''; return; }
    const kept = new Set(state.keep.split(',').filter(Boolean));
    box.innerHTML = `<legend>Keep these chapters as on the live site</legend>${MODULES.map(([id, t]) => `<label><input type="checkbox" value="${id}" ${kept.has(id) ? 'checked' : ''}> ${esc(t)}</label>`).join('')}`;
  }
  $('#keep').addEventListener('change', () => { state.keep = Array.from(document.querySelectorAll('#keep input:checked')).map((i) => i.value).join(','); writeHash(); renderStage(); renderPanel([]); });

  /* frames */
  const frames = [];
  function frame(v, view, title) {
    const [w, h] = W[view];
    const box = document.createElement('div'); box.className = 'frame';
    const f = document.createElement('iframe');
    f.width = w; f.height = h; f.src = src(v); f.title = title; f.loading = 'eager';
    box.appendChild(f); frames.push({ f, box, w, h, view, v });
    return box;
  }
  function layoutFrames() {
    const st = $('#stage'); st.classList.toggle('actual', state.scale === '1');
    for (const fr of frames) {
      if (fr.view !== 'desktop') { fr.box.style.height = fr.h + 'px'; fr.box.style.width = (fr.w + 2) + 'px'; fr.f.style.transform = ''; continue; }
      const avail = st.clientWidth - 2, k = state.scale === '1' ? 1 : Math.min(1, avail / fr.w);
      fr.f.style.transform = k === 1 ? '' : `scale(${k})`;
      fr.box.style.width = (fr.w * k + 2) + 'px'; fr.box.style.height = (fr.h * k + 2) + 'px';
      const cap = fr.box.nextElementSibling; if (cap && cap.classList.contains('frame-cap')) cap.querySelector('.k').textContent = k === 1 ? 'shown at actual size (1440 × 900)' : `1440 × 900, scaled to ${Math.round(k * 100)}% to fit this window`;
    }
  }
  window.addEventListener('resize', () => requestAnimationFrame(layoutFrames));

  function renderStage() {
    const st = $('#stage'); st.innerHTML = ''; frames.length = 0; st.className = 'stage ' + state.view;
    const o = opp();
    const name = (v) => v === 'current' ? 'Current site' : `${letter(v)} · ${o.alts.find((a) => a.id === v).name}`;
    if (state.view === 'all') {
      for (const v of ['current'].concat(o.alts.map((a) => a.id))) {
        const col = document.createElement('div'); col.className = 'col' + (v === 'current' ? ' cur' : '');
        col.innerHTML = `<h2>${esc(name(v))} <span>${v === 'current' ? '(as it is)' : state.m === 'marks' ? '(changes marked)' : '(result)'}</span></h2>`;
        col.appendChild(frame(v, 'phone', `${name(v)}, phone width`)); st.appendChild(col);
      }
    } else {
      st.appendChild(frame(state.v, state.view, `${name(state.v)}, ${state.view} width. The real page with this version applied.`));
      const cap = document.createElement('p'); cap.className = 'frame-cap';
      cap.innerHTML = `<span class="k">${state.view === 'phone' ? 'shown at actual size (390 × 844)' : ''}</span><span>Scroll inside the frame. Everything is clickable, as on the site.</span>`;
      st.appendChild(cap);
    }
    layoutFrames();
    $('#open-new').href = src(state.v);
  }

  /* panel */
  function groupReplaces(a, live) {
    const by = new Map();
    for (const r of a.replaces) {
      if (!by.has(r.t)) by.set(r.t, { t: r.t, olds: [], withs: [], el: false, re: false });
      const g = by.get(r.t);
      if (r.text) g.olds.push(r.text);
      if (r.re || r.el) { g.re = !!r.re; g.el = !!r.el; const l = live.filter((x) => x.t === r.t).map((x) => x.text).filter(Boolean); if (l.length) g.olds.push(...l); else g.missing = true; }
      if (r.with && !g.withs.includes(r.with)) g.withs.push(r.with);
    }
    for (const g of by.values()) g.olds = Array.from(new Set(g.olds));
    return Array.from(by.values());
  }
  function refCard(k) {
    const r = REFS[k]; if (!r) return '';
    return `<article class="ref"><h3>${esc(r.title)}</h3><p class="by">${esc(r.maker)} · ${esc(r.year)} · ${esc(r.kind)}</p>
      <dl><dt>The work</dt><dd>${esc(r.what)}</dd><dt>How it works</dt><dd>${esc(r.mechanism)}</dd><dt>Principle</dt><dd>${esc(r.principle)}</dd><dt>Not taken</dt><dd>${esc(r.not)}</dd></dl>
      <ul class="links">${r.links.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)} ↗</a></li>`).join('')}</ul></article>`;
  }
  function renderPanel(live) {
    const o = opp(), a = alt(), p = $('#panel');
    if (!a) {
      const all = new Map(); o.alts.forEach((x) => x.replaces.forEach((r) => { if (!all.has(r.t)) all.set(r.t, r.text || (live.find((l) => l.t === r.t) || {}).text || ''); }));
      p.innerHTML = `<div><h2>The current page</h2><p>${esc(o.question)}</p>
        <p class="note">In the frame, the sentences the alternatives work on are underlined with a dashed line and tagged with their number in the text audit.</p>
        <h3>Sentences in question</h3><ul class="repl">${Array.from(all).map(([t, text]) => `<li><button type="button" class="t" data-t="${esc(t)}" aria-label="Show ${esc(t)} in the page">${esc(t)}</button><span>${text ? esc(text) : '<span class="note">a whole element; select the tag to see it</span>'}</span></li>`).join('')}</ul></div>
        <div><h2>The alternatives</h2>${o.alts.map((x) => `<article class="ref"><h3>${letter(x.id)} · ${esc(x.name)}</h3><p>${esc(x.idea)}</p><p><button type="button" class="linkish" data-go="${x.id}">See ${letter(x.id)} in the page →</button></p></article>`).join('')}</div>`;
      return;
    }
    const kept = new Set(state.keep.split(',').filter(Boolean));
    const groups = groupReplaces({ replaces: a.replaces.filter((r) => !o.integrated || !r.o || !kept.has(r.o)) }, live);
    const removed = groups.reduce((n, g) => n + g.olds.reduce((m, s) => m + words(s), 0), 0), added = groups.reduce((n, g) => n + g.withs.reduce((m, s) => m + words(s), 0), 0);
    const list = groups.length ? `<ul class="repl">${groups.map((g) => `<li><button type="button" class="t" data-t="${esc(g.t)}" ${g.missing ? 'data-missing' : ''} aria-label="Show ${esc(g.t)} in the page">${esc(g.t)}</button>
        <span class="old">${g.olds.length ? g.olds.map(esc).join(' ') : ''}</span>${g.missing && !g.olds.length ? '<span class="what">appears only at a later step of the walk; step through to see it marked</span>' : ''}
        ${g.el ? '<span class="what">a whole element (figure or list), replaced by the graphic</span>' : ''}
        ${g.withs.length ? `<span class="new"><u>${g.withs.map(esc).join(' ')}</u></span>` : ''}</li>`).join('')}</ul>` : '<p class="note">This alternative removes no text. It only adds a graphic.</p>';
    p.innerHTML = `<div>
        <h2>${letter(a.id)} · what it replaces</h2>
        <p class="alt-name">${esc(a.name)}</p>
        <p class="counts"><b>${groups.length}</b> sentence${groups.length === 1 ? '' : 's'} or elements · about <b>−${removed}</b> words${added ? `, <b>+${added}</b> in new wording` : ''}. Select a tag to find it in the page.</p>
        ${list}
        <h3>What stays</h3><p>${esc(a.keeps)}</p>
        <h3>The idea</h3><p>${esc(a.idea)}</p>
        <h3>Why it fits this section</h3><p>${esc(a.why)}</p>
        <h3>Movement</h3><p>${esc(a.motion)}</p>
        <h3>Risk</h3><p>${esc(a.risk)}</p>
      </div>
      <div><h2>Research behind it</h2>${o.integrated ? '' + (o.v4 ? '<p>V4 applies your decisions on V3. What changed, what is open, and the word counts are in <a href="' + BASE + 'V4.md">V4.md</a>.</p>' : o.v3 ? '<p>Superseded by V4. V3 follows your selections. Its change list, the prose before and after, word counts and the focused research for 6, 9, 10 and 11 are in <a href="' + BASE + 'V3.md">V3.md</a>.</p>' : '<p>Superseded by V3. The integrated version draws on the research of the 26 alternatives and on the targeted round in RESEARCH.md (section “Round 2”). Its section-by-section change list, notation table and word counts are in <a href="' + BASE + 'INTEGRATED.md">INTEGRATED.md</a>.</p>') : ''}
        ${a.refs.map(refCard).join('') || '<p class="note">No artwork reference: this alternative rests on the papers below and on the site’s own vocabulary.</p>'}
        ${a.papers.length ? `<h3>Papers</h3><ul class="papers">${a.papers.map((k) => PAPERS[k] ? `<li><a href="${esc(PAPERS[k][1])}" target="_blank" rel="noopener">${esc(PAPERS[k][0])} ↗</a></li>` : '').join('')}</ul>` : ''}
      </div>`;
  }
  $('#panel').addEventListener('click', (e) => {
    const t = e.target.closest('[data-t]');
    if (t) { const fr = frames.find((x) => x.v === state.v); const ok = fr && fr.f.contentWindow.RV_HOST && fr.f.contentWindow.RV_HOST.show(t.dataset.t); const msg = ok === true ? `${t.dataset.t} shown in the page.` : ok === 'hidden' ? `${t.dataset.t} is in the page but not displayed at this width (try the other width) or at this step.` : `${t.dataset.t} is not in the page at this step of the walk.`; $('#announce').textContent = msg; t.title = msg; return; }
    const g = e.target.closest('[data-go]'); if (g) { state.v = g.dataset.go; render(); $('#stage').focus(); }
  });

  /* read the live page once the prototype has run */
  window.addEventListener('message', (e) => {
    if (!e.data || e.data.rv !== 'ready') return;
    const fr = frames.find((x) => x.f.contentWindow === e.source); if (!fr || fr.v !== state.v) return;
    let live = []; try { live = e.source.RV_HOST.removed(); } catch (err) { /* cross-origin preview: catalog text only */ }
    renderPanel(live);
  });

  function render(top) {
    writeHash(); buildTabs(); buildKeep(); syncToggles();
    const o = opp();
    $('#opp-chapter').textContent = o.chapter; $('#opp-title').textContent = o.title; $('#opp-question').textContent = o.question;
    document.title = `${o.title} · ${state.v === 'current' ? 'Current' : letter(state.v) + ' · ' + alt().name} · Review`;
    renderStage(); renderPanel([]);
    $('#announce').textContent = `${o.title}: ${state.v === 'current' ? 'current site' : 'alternative ' + letter(state.v) + ', ' + alt().name}, ${state.view === 'all' ? 'all versions at phone width' : state.view + ' width'}.`;
    if (top) window.scrollTo(0, 0);
  }
  readHash(); buildList(); render();
  window.addEventListener('hashchange', () => { readHash(); render(); });
})();
