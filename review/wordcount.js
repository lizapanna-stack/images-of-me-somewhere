/* Word counts for review/INTEGRATED.md and review/V3.md. Serve the repository root (python3 -m http.server 8765), then:
   node review/wordcount.js                      (V2: o=int, inta,intb,intc)
   node review/wordcount.js v3 v3,v3o9b,v3o11b   (V3 and the alternatives that change the count)
   node review/wordcount.js v4 v4,v4t            (V4, with and without the tram section)
   Counts visible text only, by chapter: prose, headings, data labels, interaction instructions; and the text that changes per step. */
const { chromium } = require('playwright');
const CH = [['01 Opening', '.opening'], ['02 First pass', '#first-pass'], ['03 Diary', '#diary'], ['04 Look Again', '#look-again'], ['05 Difference', '#difference'], ['06 Ending', '#ending']];
const DYN = '#sec-index, #sec-step, #sec-name, #sec-count, #sec-entries, #strip-note, #look-step, #look-name, #look-diary, #look-recorded, #look-tally, #look-rec-label, #look-status';
async function count(p) {
  return p.evaluate(({ CH, DYN }) => {
    const words = (s) => (String(s || '').match(/[\p{L}\p{N}’'-]+/gu) || []).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
    const vis = (el) => { if (!el) return false; if (el.closest('.sr, [hidden], dialog, details:not([open]) > :not(summary), .rv-gone, .rv-gone-el, .rv-emptied')) return false; if (el.closest('svg')) { const s = el.closest('svg'); return s.checkVisibility ? s.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && getComputedStyle(el).display !== 'none' && (!el.closest('.rv-layer') || el.closest('.rv-layer.on')) && (!el.closest('.a-sec') || el.closest('.a-sec.shown')) : true; } return el.checkVisibility ? el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) : !!el.getClientRects().length; };
    const cat = (el) => {
      if (el.closest('summary, .rv4-solo, .card-go, .look-button, .rewind-btn, .rv-btn, .link-btn, #gate-instruction, a.essay-link, .eb-go')) return 'instr';
      if (el.closest('h1, h2, h3')) return 'head';
      if (el.closest('.rv4-doing, .ms-text, .away-title, .rv-cap, .rv-diary-notes, .rv3-lg-foot, .rv3-lg-rule, .rv3-layer-cap, .rv3-reg, .rv3-keyB, .rv3-infer')) return 'prose';
      if (el.closest('svg, button, .legend, .key-num, .key-label, .eyebrow, .chapter-num, .tag, .moment-date, .strip-title, .date-strip, .calendar, .matrix, .entry-split, .big, .unit, .rv-keyunit, .ms-meta, .ms-top, .away-tag, .ms-note, .lg-key-label, .route-label, .kicker, .es-sum, .rv-pair figcaption, .tally, .rv-keyline, .rv3-sub, .rv3-count, .rv3-lg, .rv3-ledger > figcaption .eyebrow, .rv4-mh, .rv4-credit')) return 'label';
      return 'prose';
    };
    const out = {};
    for (const [name, sel] of CH) {
      const root = document.querySelector(sel); const r = { prose: 0, head: 0, label: 0, instr: 0, instrSentences: 0 };
      const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
      while ((n = w.nextNode())) {
        const el = n.parentElement; if (!el || el.closest(DYN) || el.closest('style, script, title')) continue;
        if (!n.nodeValue.trim() || !vis(el)) continue;
        let c = cat(el), t = n.nodeValue;
        // interaction instructions written inside prose
        if (c === 'prose') { const ins = (t.match(/(Select|Scroll|Open the list)[^.]*\./g) || []); ins.forEach((s) => { r.instr += words(s); t = t.replace(s, ''); }); }
        r[c] += words(t);
      }
      out[name] = r;
    }
    return out;
  }, { CH, DYN });
}
async function dynamic(p) {
  // text that changes as the reader walks: summed over every step
  return p.evaluate(async () => {
    const words = (s) => (String(s || '').match(/[\p{L}\p{N}’'-]+/gu) || []).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
    const vis = (el) => el && !el.closest('.rv-gone, .rv-gone-el') && (el.checkVisibility ? el.checkVisibility() : true);
    const txt = (sel) => Array.from(document.querySelectorAll(sel)).filter(vis).map((n) => n.textContent).join(' ');
    let first = 0, look = 0;
    const pills = document.querySelectorAll('#section-pills .pill');
    for (const b of pills) { b.click(); await new Promise((r) => setTimeout(r, 60)); first += words(txt('#sec-count, #strip-note')); }
    const next = document.getElementById('look-next'), prev = document.getElementById('look-prev');
    for (let i = 0; i < 12; i++) { prev.click(); await new Promise((r) => setTimeout(r, 30)); }
    for (let i = 0; i < 10; i++) { await new Promise((r) => setTimeout(r, 60)); look += words(txt('#look-tally, #look-diary')) + words(Array.from(document.querySelectorAll('#look-recorded .rec-line')).map((l) => Array.from(l.childNodes).filter((c) => !(c.nodeType === 1 && c.matches('button, .rec-ticks'))).map((c) => c.textContent).join(' ')).join(' ')); next.click(); }
    let cap = 0; const st = document.querySelectorAll('.rv-diary3 [data-s]');
    for (const b of st) { b.click(); await new Promise((r) => setTimeout(r, 30)); cap += words(document.querySelector('.rv-diary3 .rv-cap').textContent); }
    return { firstPanel9steps: first, lookPanel10steps: look, diaryCaptions3: cap };
  });
}
(async () => {
  const b = await chromium.launch(); const res = {};
  const O = process.argv[2] || 'int', VS = ['current'].concat((process.argv[3] || 'inta,intb,intc').split(','));
  for (const [w, tag] of [[1440, 'desktop'], [390, 'phone']]) for (const v of VS) {
    const p = await b.newPage({ viewport: { width: w, height: 900 } });
    await p.goto(`http://localhost:8765/review/site.html?o=${O}&v=${v}&m=${v === 'current' ? 'current' : 'result'}`); await p.waitForSelector('.rv-ready');
    await p.evaluate(() => document.getElementById('look-button').click()); await p.waitForTimeout(1000);
    res[`${tag}:${v}`] = { static: await count(p), dyn: await dynamic(p) };
    await p.close();
  }
  await b.close();
  
  for (const [k, r] of Object.entries(res)) { const t = Object.values(r.static).reduce((a, x) => ({ prose: a.prose + x.prose, head: a.head + x.head, label: a.label + x.label, instr: a.instr + x.instr }), { prose: 0, head: 0, label: 0, instr: 0 }); console.log(k.padEnd(16), JSON.stringify(t), JSON.stringify(r.dyn)); }
  for (const [name] of CH) console.log(name.padEnd(14), VS.map((v) => { const x = res['desktop:' + v].static[name]; return `${v}: p${x.prose} h${x.head} l${x.label} i${x.instr}`; }).join(' | '));
})();
