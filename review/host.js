/* Review host. Loads the real site (index.html, styles, data.js, app.js from the repository root),
   applies one prototype in place, and marks the existing sentences it replaces.
   URL: review/site.html?o=<opportunity>&v=<alternative id | current>&m=<marks | result>[&keep=o2,o9]
     marks  : replaced sentences stay visible, struck through and numbered; new elements are outlined
     result : the page as it would read with the alternative
     current (v=current): the live site, with the sentences in question for this opportunity underlined */
(async function () {
  'use strict';
  const q = new URLSearchParams(location.search);
  const C = window.RV_CATALOG;
  const vid = q.get('v') || 'current';
  const mode = vid === 'current' ? 'current' : (q.get('m') === 'result' ? 'result' : 'marks');
  const opp = C.OPPS.find((o) => o.id === q.get('o')) || C.OPPS.find((o) => o.alts.some((a) => a.id === vid));
  const alt = opp && opp.alts.find((a) => a.id === vid);
  const root = document.documentElement;
  root.classList.add('rv', `rv-${mode}`, `rv-alt-${vid}`);
  root.dataset.rvAlt = alt ? `${opp.id.toUpperCase()} · ${alt.tab || alt.id.slice(-1).toUpperCase()} · ${alt.name}` : 'current';

  /* Scroll containment: inside the review page this document is an iframe. Scrolling into view and focusing
     must move only this document, never the review page around it. */
  if (window.parent !== window) {
    const scrollWin = (el, block) => {
      const r = el.getBoundingClientRect(), mast = parseFloat(getComputedStyle(root).getPropertyValue('--mast')) || 0;
      if (block !== 'center' && r.top >= mast && r.bottom <= innerHeight) return;
      const top = block === 'center' ? r.top + scrollY - (innerHeight - r.height) / 2 : r.top + scrollY - mast - 28;
      window.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
    };
    Element.prototype.scrollIntoView = function (o) { scrollWin(this, o && typeof o === 'object' ? o.block : 'start'); };
    Element.prototype.scrollIntoViewIfNeeded = function () { scrollWin(this, 'nearest'); };
    const focus = HTMLElement.prototype.focus, sfocus = SVGElement.prototype.focus;
    HTMLElement.prototype.focus = function (o) { const keep = o && o.preventScroll; focus.call(this, { preventScroll: true }); if (!keep && this.isConnected) scrollWin(this, 'nearest'); };
    if (sfocus) SVGElement.prototype.focus = function (o) { const keep = o && o.preventScroll; sfocus.call(this, { preventScroll: true }); if (!keep && this.isConnected) scrollWin(this, 'nearest'); };
    root.style.overscrollBehavior = 'contain';
  }

  const load = (src) => new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error(src)); document.body.appendChild(s); });
  const css = (href) => new Promise((res) => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; l.onload = res; l.onerror = res; document.head.appendChild(l); });

  // 1. the real page
  const html = await (await fetch(document.documentElement.dataset.site || 'index.html', { cache: 'no-store' })).text();
  const doc = new DOMParser().parseFromString(html, 'text/html');
  document.title = `${doc.title} · ${alt ? alt.name : 'current'}`;
  await Promise.all([...doc.head.querySelectorAll('link[rel=stylesheet]')].map((l) => css(l.getAttribute('href'))).concat([css('review/host.css')]));
  doc.body.querySelectorAll('script').forEach((s) => s.remove());
  const keep = [...document.body.children];
  document.body.innerHTML = doc.body.innerHTML;
  keep.forEach((n) => document.body.appendChild(n));

  // In-page links: with <base href="../"> a bare "#x" would leave the page, so scroll instead.
  document.addEventListener('click', (ev) => {
    const a = ev.target.closest('a[href^="#"]'); if (!a) return;
    ev.preventDefault();
    const t = document.getElementById(a.getAttribute('href').slice(1));
    if (t && !t.closest('[hidden]')) scrollTo(t, true);
  }, true);

  // 2. data, prototype, engine, prototype after render
  await load('data.js');
  await load('review/variants/common.js');
  if (alt) for (const f of (opp.files || [opp.id])) await load(`review/variants/${f}.js`);
  const RV = window.RV;
  RV.mode = mode; RV.alt = alt; RV.opp = opp;
  /* integrated version only: chapters the reviewer keeps original (?keep=o2,o9) */
  RV.keep = new Set((q.get('keep') || '').split(',').filter(Boolean));
  if (alt) RV.run(alt.id, 'pre');
  await load('app.js');
  if (alt) RV.run(alt.id, 'post');

  // 3. marks
  const list = (alt ? alt.replaces : (opp ? dedupe(opp.alts.flatMap((a) => a.replaces)) : [])).filter((r) => !r.o || !RV.keep.has(r.o));
  function dedupe(arr) { const seen = new Set(); return arr.filter((r) => { const k = r.sel + '|' + (r.text || r.re || 'el'); if (seen.has(k)) return false; seen.add(k); return true; }); }
  const cls = mode === 'current' ? 'rv-cur' : mode === 'marks' ? 'rv-del' : 'rv-gone';
  const inMark = (n) => n.parentElement && n.parentElement.closest('.rv-x');
  function textNodes(el) { const out = []; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) if (!inMark(n)) out.push(n); return out; }
  function wrap(node, start, len, r) {
    const mid = node.splitText(start); mid.splitText(len);
    const span = document.createElement('span'); span.className = `rv-x ${cls}`; span.dataset.rvT = r.t;
    mid.parentNode.insertBefore(span, mid); span.appendChild(mid);
    if (r.with && mode !== 'current') { const ins = document.createElement('span'); ins.className = 'rv-x rv-ins'; ins.textContent = (mode === 'marks' ? ' ' : '') + r.with; span.after(ins); }
    return span;
  }
  function applyOne(r) {
    for (const el of document.querySelectorAll(r.sel)) {
      if (el.classList.contains('rv-ins-el')) continue;
      if (r.el) {
        if (el.classList.contains('rv-x-el')) continue;
        el.classList.add('rv-x-el', `${cls}-el`); el.dataset.rvT = r.t;
        if (r.with && mode !== 'current') { const ins = el.cloneNode(false); ins.removeAttribute('id'); ins.classList.remove('rv-x-el', `${cls}-el`); ins.classList.add('rv-ins-el'); ins.textContent = r.with; el.after(ins); }
        continue;
      }
      for (const node of textNodes(el)) {
        let i = -1, len = 0;
        if (r.re) { const m = new RegExp(r.re).exec(node.nodeValue); if (m) { i = m.index; len = m[0].length; } }
        else { i = node.nodeValue.indexOf(r.text); len = r.text.length; }
        if (i >= 0) { wrap(node, i, len, r); break; }
      }
    }
    // an element left with only replaced text disappears in the result view
    if (mode === 'result') for (const el of document.querySelectorAll(r.sel)) {
      const rest = textNodes(el).map((n) => n.nodeValue).join('').trim();
      el.classList.toggle('rv-emptied', !rest && !el.querySelector('.rv-ins, img, svg, button, .rv-new'));
    }
  }
  let obs, pending = 0;
  function applyAll() { pending = 0; obs.disconnect(); list.forEach(applyOne); obs.observe(document.body, { childList: true, subtree: true, characterData: true }); }
  obs = new MutationObserver(() => { if (!pending) pending = requestAnimationFrame(applyAll); });
  applyAll();

  // 4. fonts, then let the route engine re-measure; open the audit where the opportunity lies beyond it
  if (document.fonts && document.fonts.ready) await document.fonts.ready;
  window.dispatchEvent(new Event('resize'));
  const openAudit = alt && alt.open !== undefined ? alt.open : opp && opp.open;
  if (openAudit) document.getElementById('look-button').click();
  function scrollTo(t, smooth) {
    const mast = parseFloat(getComputedStyle(root).getPropertyValue('--mast')) || 0;
    window.scrollTo({ top: Math.max(0, t.getBoundingClientRect().top + window.scrollY - mast - 28), behavior: smooth ? 'smooth' : 'instant' });
  }
  const target = opp && document.querySelector(q.get('go') || (alt && alt.anchor) || opp.anchor);
  await new Promise((r) => setTimeout(r, openAudit ? 1100 : 120));
  if (target) scrollTo(target, false);
  root.classList.add('rv-ready');
  window.RV_HOST = {
    alt: alt ? alt.id : 'current', mode,
    marked: () => document.querySelectorAll('.rv-x, .rv-x-el').length,
    /* the text each mark currently covers, for the review panel */
    removed: () => Array.from(document.querySelectorAll('[data-rv-t]')).filter((n) => !n.classList.contains('rv-ins') && !n.classList.contains('rv-ins-el'))
      .map((n) => ({ t: n.dataset.rvT, text: (n.textContent || '').replace(/\s+/g, ' ').trim() })),
    /* scroll to a sentence and flash it */
    show: (t) => {
      const all = Array.from(document.querySelectorAll(`[data-rv-t="${t}"]`));
      const n = all.find((x) => { const r = x.getBoundingClientRect(); return r.width > 2 && r.height > 2; });
      if (!n) return all.length ? 'hidden' : false;
      const r = n.getBoundingClientRect();
      window.scrollTo({ top: Math.max(0, r.top + window.scrollY - (innerHeight - r.height) / 2), behavior: 'instant' });
      n.classList.remove('rv-flash'); void n.offsetWidth; n.classList.add('rv-flash');
      return true;
    }
  };
  try { parent.postMessage({ rv: 'ready', alt: vid }, '*'); } catch (e) { /* standalone */ }
})().catch((err) => { document.body.insertAdjacentHTML('afterbegin', `<pre style="font:13px monospace;padding:1rem">Review host error: ${String(err && err.message || err)}</pre>`); });
