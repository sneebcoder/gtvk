/* Test autoplayer: plays lessons by answering correctly (or wrongly) through the real UI.
 * Paste into the browser console on the app page (or inject), then:
 *   await GTVTest.runAll()                // all built lessons, correct answers
 *   await GTVTest.run('N1.1', {wrong:true}) // answer wrong to test the fail path
 */
window.GTVTest = (function () {
  const G = window.G;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const q = s => document.querySelector(s);
  const qa = s => [...document.querySelectorAll(s)];
  const errors = [];
  window.addEventListener('error', e => errors.push(String(e.message)));
  window.addEventListener('unhandledrejection', e => errors.push(String(e.reason)));

  function tapEl(el) { el && el.click(); }
  function tapOpt(id) { const b = q(`.opt[data-id="${CSS.escape(String(id))}"]:not(.sel)`); if (b) { b.click(); return true; } return false; }

  async function traceDigit(d) {
    const cv = q('.trace-cv'); if (!cv) return;
    const r = cv.getBoundingClientRect();
    const toC = ([x, y]) => [r.left + x / 100 * r.width, r.top + y / 140 * r.height];
    for (const stroke of G.activities.DIGITS[d]) {
      const pts = [];
      for (let i = 0; i < stroke.length - 1; i++) for (let t = 0; t <= 1; t += 0.1) pts.push([stroke[i][0] + (stroke[i + 1][0] - stroke[i][0]) * t, stroke[i][1] + (stroke[i + 1][1] - stroke[i][1]) * t]);
      const ev = (type, p) => cv.dispatchEvent(new PointerEvent(type, { clientX: p[0], clientY: p[1], pointerId: 1, bubbles: true }));
      ev('pointerdown', toC(pts[0])); pts.forEach(p => ev('pointermove', toC(p))); ev('pointerup', toC(pts[pts.length - 1]));
      await sleep(50);
    }
    const done = qa('.trace-tools .pill').find(b => /हो गया|ho gaya/i.test(b.textContent)); tapEl(done);
  }

  async function step(wrong) {
    const nb = q('.next-btn'); if (nb) { nb.click(); return; }
    const d = G.debug; if (!d) return;
    const a = d.a && d.a.type === 'recall' ? d.a.inner : d.a; // a spaced-recall step runs its lesson's own question
    const optsReady = q('.options') && !q('.options.locked');
    const ans = (val) => {
      if (wrong && d.phase === 'check') { const other = qa('.opt').find(b => ![].concat(val).map(String).includes(b.dataset.id)); if (other) { other.click(); return; } }
      [].concat(val).forEach(v => tapOpt(v));
    };
    switch (a.type) {
      case 'choose': if (optsReady) ans(a.answer); break;
      case 'scene': { const r = q('.props.asking [data-right="1"]'); if (r && !step.busy) { step.busy = true; r.click(); await sleep(600); step.busy = false; } break; }
      case 'slideRead': {
        const car = q('.sr-car'), road = q('.sr-road');
        if (car && road && !q('.options') && !step.busy) {
          step.busy = true;
          const r = road.getBoundingClientRect(), c = car.getBoundingClientRect(), y = c.top + c.height / 2;
          const ev = (t, x) => car.dispatchEvent(new PointerEvent(t, { clientX: x, clientY: y, pointerId: 1, bubbles: true }));
          ev('pointerdown', c.left + 20);
          for (let x = r.left + 20; x <= r.right + 10; x += 12) { ev('pointermove', x); await sleep(25); }
          ev('pointerup', r.right); await sleep(900); step.busy = false; break;
        }
        if (optsReady) ans(a.word); break;
      }
      case 'sentenceChant': { const c = q('.sc-card:not(.done)'); if (c && !step.busy) { step.busy = true; c.click(); await sleep(300); step.busy = false; } break; }
      case 'tapSound': { const b = q('.bigtap:not(.dance)'); if (b && !step.busy) { step.busy = true; b.click(); await sleep(450); step.busy = false; } break; }
      case 'exploreAll': { const c = q('.options.explore .opt:not(.right)'); if (c && !step.busy) { step.busy = true; c.click(); await sleep(450); step.busy = false; } break; }
      case 'bubblePop': { const t = qa('.bub:not(.popped)').find(b => b.textContent === a.letter); if (t) tapEl(t); break; }
      case 'lookAround': { const f = q('.look .look-found') || qa('.look .big-btn')[0]; if (f && !f.disabled) f.click(); break; }
      case 'readWord': {
        if (a.mode === 'together') {
          const t = qa('.rw-tile:not(.done)')[0]; const eng = q('.rw-engine');
          if (!q('.options') && t && !step.tapping) { step.tapping = true; t.click(); await sleep(400); step.tapping = false; break; }
          if (eng) { eng.click(); break; }
        }
        if (optsReady) ans(a.answer || a.word); break;
      }
      case 'countTap': { const c = q('.ci:not(.counted)'); if (c) c.click(); else if (optsReady) ans(String(a.n)); break; }
      case 'flash': if (optsReady) ans(String(a.n)); break;
      case 'syllables': if (optsReady) ans(String(a.parts.length)); break;
      case 'match': {
        const l = q('.match-col:first-child .mcard:not(.done)'); if (!l) break;
        l.click(); await sleep(60); tapEl(q(`.match-col:last-child .mcard[data-k="${l.dataset.k}"]`)); break;
      }
      case 'sort': {
        const it = q('.sort-item:not(.gone)'); if (!it) break;
        const e = it.textContent.trim(); const item = (it.dataset.idx != null && a.items[+it.dataset.idx]) || a.items.find(x => x.e === e || (x.word && x.word === e.replace(/\s+/g, '')) || (x.group && x.group.e.repeat(x.group.n) === e.replace(/\s+/g, ''))); if (!item) break;
        let target = item.basket;
        if (wrong && d.phase === 'check') target = (a.baskets.find(b => b.id !== item.basket) || {}).id;
        tapEl(q(`.basket[data-id="${target}"]`)); break;
      }
      case 'order': {
        const cards = qa('.tray .card:not(.placed)'); if (!cards.length) break;
        const min = cards.reduce((m, c) => (+c.dataset.i < +m.dataset.i ? c : m));
        tapEl(wrong && d.phase === 'check' && cards.length > 1 ? cards.find(c => c !== min) : min); break;
      }
      case 'trace': if (q('.trace-cv') && !step.traced) { step.traced = true; await sleep(300); if (wrong && d.phase === 'check') tapEl(qa('.trace-tools .pill').find(b => /हो गया|ho gaya/i.test(b.textContent))); else await traceDigit(a.digit); } break;
      case 'make': case 'raise': case 'beats': {
        if (step.busy) break;
        const tick = q('.tick-btn'); if (!tick || tick.classList.contains('right')) break;
        const want = wrong && d.phase === 'check' ? Math.min(a.n + 1, 5) : a.n;
        step.busy = true;
        const have = a.type === 'make' ? qa('[data-zone="target"] .mk-item').length
          : a.type === 'raise' ? +(q('.rs-hand') || {}).dataset.k || 0 : qa('.bt-beads .bead').length;
        const pd = el => el && el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 1 }));
        const pu = el => el && el.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 1 }));
        if (have === want) tick.click();
        else if (a.type === 'make') { const el = have < want ? q('.mk-slot .mk-item') : qa('[data-zone="target"] .mk-item').pop(); pd(el); pu(el); }
        else if (a.type === 'raise') { if (have < want) pd(q('.rs-hand')); else tapEl(q('.rs-less')); }
        else { if (have < want) pd(q('.bt-drum')); else tapEl(q('.bt-beads')); }
        await sleep(450); step.busy = false; break;
      }
      case 'paint': {
        if (step.busy) break;
        const it = q('.pt-item.now'); if (!it) break;
        const want = a.items[+it.dataset.i].want;
        const pick = wrong && d.phase === 'check' ? (a.pots.find(c => c !== want) || want) : want;
        step.busy = true; tapEl(q(`.pt-pot[data-c="${pick}"]`)); await sleep(200); tapEl(it); await sleep(500); step.busy = false; break;
      }
      case 'balloons': {
        const pd = el => el && el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 1 }));
        if (wrong && d.phase === 'check' && !step.wrongDone) { const o = q(`.bl:not([data-c="${a.want}"])`); if (o) { pd(o); step.wrongDone = true; } break; }
        pd(q(`.bl[data-c="${a.want}"]:not(.popped)`)); break;
      }
      case 'mix': { if (step.busy) break; const c = q(`.mx-can[data-c="${a.a}"]:not(.used)`) || q(`.mx-can[data-c="${a.b}"]:not(.used)`); if (c) { step.busy = true; c.click(); await sleep(900); step.busy = false; } break; }
      case 'place': {
        if (step.busy) break;
        const root = q('.place'); if (!root || !root.dataset.want) break;
        const pick = wrong && d.phase === 'check' ? q(`.pl-card:not(.used):not([data-id="${root.dataset.want}"])`) || q(`.pl-card[data-id="${root.dataset.want}"]`) : q(`.pl-card[data-id="${root.dataset.want}"]`);
        step.busy = true; tapEl(pick); await sleep(700); step.busy = false; break;
      }
      case 'hunt': {
        if (wrong && d.phase === 'check' && !step.wrongDone) { const o = q('.hn-thing[data-r="0"]'); if (o) { o.click(); step.wrongDone = true; } break; }
        tapEl(q('.hn-thing[data-r="1"]:not(.found)')); break;
      }
      case 'simon': { if (step.busy) break; step.busy = true; tapEl(q('.simon .tick-btn')); await sleep(600); step.busy = false; break; }
      case 'abcTrain': {
        if (step.busy) break;
        const slot = q('.abc-slot:not(.filled)'); if (!slot) break;
        const want = slot.dataset.l;
        const card = wrong && d.phase === 'check' && !step.wrongDone ? q(`.abc-card:not(.used):not([data-l="${want}"])`) : q(`.abc-card[data-l="${want}"]:not(.used)`);
        step.busy = true; if (wrong) step.wrongDone = true; tapEl(card); await sleep(500); step.busy = false; break;
      }
      default: break;
    }
  }

  async function run(lid, opts = {}) {
    G.audio.setMuted(true);
    G.engine.playLesson(lid);
    const t0 = Date.now(); let lastI = -1;
    while (Date.now() - t0 < 240000) {
      if (q('.result')) {
        const p = G.store.state.progress[lid] || {};
        const ev = [...G.store.state.events].reverse().find(e => e.id === lid);
        return { lid, passed: p.status === 'passed', right: ev && ev.right, total: ev && ev.total, secs: Math.round((Date.now() - t0) / 1000) };
      }
      if (G.debug && G.debug.i !== lastI) { lastI = G.debug.i; step.traced = false; step.wrongDone = false; }
      await step(opts.wrong);
      await sleep(250);
    }
    return { lid, timeout: true, at: G.debug && G.debug.i, type: G.debug && G.debug.a.type };
  }

  async function runAll(opts) {
    const out = [];
    for (const lid of Object.keys(G.LESSONS)) out.push(await run(lid, opts));
    return { results: out, errors };
  }
  /* Activity lab: play each tile once (one step each) and come back to the lab. */
  async function runLab(opts = {}) {
    G.audio.setMuted(true);
    const out = [];
    const names = [...document.querySelectorAll('.lab-tile b')].map(b => b.textContent);
    for (const name of names) {
      const tile = [...document.querySelectorAll('.lab-tile')].find(t => t.querySelector('b').textContent === name);
      if (!tile) { out.push(name + ': no tile'); continue; }
      tile.click(); await sleep(600);
      const t0 = Date.now(); let lastI = -1;
      while (!q('.lab') && Date.now() - t0 < 120000) {
        if (G.debug && G.debug.i !== lastI) { lastI = G.debug.i; step.traced = false; step.wrongDone = false; }
        await step(opts.wrong); await sleep(250);
      }
      const done = q('.lab'); const badge = done && [...document.querySelectorAll('.lab-tile')].find(t => t.querySelector('b').textContent === name);
      out.push(name + ': ' + (done ? (badge && badge.querySelector('.lab-done') ? badge.querySelector('.lab-done').textContent : 'back') : 'TIMEOUT ' + (G.debug && G.debug.a.type)));
      if (!done) G.screens.lab();
      await sleep(400);
    }
    return { out, errors };
  }
  return { run, runAll, runLab, step, errors };
})();
