/* "Make it" activities: the child produces the answer instead of picking it (proposal: curriculum/age5-activity-types.md).
 *   make  — Banao: put n things on a plate (or into a 5-cup laddoo box, mode 'tray'), then tap the tick. Nothing stops them at n:
 *           knowing when to stop is the point (the "give-N" task). With `start`, Mitthu filled it wrong first:
 *           Mitthu ki galti — fix it by adding or taking away.
 *   raise — Ungli uthao: tap a big hand to raise fingers until it shows n, then tap the tick.
 *   beats — Suno aur bajao: Mitthu beats the dhol n times; the child beats it n times back, then taps the tick.
 * Every one shares the same tick flow: practice gives a hint after the first miss and shows the answer after the second;
 * the check gives one try. Drag works, and so does a plain tap (tap-to-move), for small hands. */
window.G = window.G || {};
(function (G) {
  const { h, wait, shake, pulse } = G.ui;
  const A = () => G.audio;
  const X = () => G.activities._;
  const H = t => A().H(t), N = n => A().N(n);

  const EASE_OUT = 'cubic-bezier(.23, 1, .32, 1)';
  /* Move an element into a new parent with a short flight from where it was (FLIP).
   * After a drag it flies from where the finger let go (el._from), not from its old home. */
  function flyTo(el, parent, before, still) {
    const a = el._from || el.getBoundingClientRect(); el._from = null;
    parent.insertBefore(el, before || null);
    const b = el.getBoundingClientRect();
    if (el.animate && !still) el.animate([{ transform: `translate(${a.left - b.left}px, ${a.top - b.top}px)` }, { transform: 'none' }],
      { duration: 260, easing: EASE_OUT });
  }

  /* A short press is a tap; a longer move is a drag onto a zone. The item follows the finger 1:1, a second finger is
   * ignored, and a drop that lands nowhere snaps back quickly from where it was let go. */
  function dragOrTap(el, onTap, onDrop) {
    let sx = 0, sy = 0, pid = null, moved = false;
    el.addEventListener('pointerdown', e => {
      if (pid !== null) return; // multi-touch: only the first finger drives the drag
      pid = e.pointerId; moved = false; sx = e.clientX; sy = e.clientY;
      try { el.setPointerCapture(e.pointerId); } catch (_) {}
    });
    el.addEventListener('pointermove', e => {
      if (e.pointerId !== pid) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (!moved && Math.hypot(dx, dy) < 10) return;
      moved = true; el.classList.add('dragging'); el.style.transform = `translate(${dx}px, ${dy}px) scale(1.1)`;
      const z = document.elementsFromPoint(e.clientX, e.clientY).find(x => x.dataset && x.dataset.zone);
      document.querySelectorAll('.drop-over').forEach(x => x !== z && x.classList.remove('drop-over'));
      if (z) z.classList.add('drop-over');
    });
    const up = e => {
      if (e.pointerId !== pid) return; pid = null;
      document.querySelectorAll('.drop-over').forEach(x => x.classList.remove('drop-over'));
      if (!moved) { el.style.transform = ''; return onTap(); }
      el._from = el.getBoundingClientRect();
      el.classList.remove('dragging'); el.style.transform = '';
      const zone = document.elementsFromPoint(e.clientX, e.clientY).find(x => x.dataset && x.dataset.zone);
      onDrop(zone ? zone.dataset.zone : null);
      if (el._from) { // nothing took it: snap back home
        const a = el._from, b = el.getBoundingClientRect(); el._from = null;
        if (el.animate) el.animate([{ transform: `translate(${a.left - b.left}px, ${a.top - b.top}px)` }, { transform: 'none' }], { duration: 200, easing: EASE_OUT });
      }
    };
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', e => { if (e.pointerId !== pid) return; pid = null; el.classList.remove('dragging'); el.style.transform = ''; });
  }

  function tickButton() {
    const b = h('button', { class: 'tick-btn', 'aria-label': 'Ho gaya' }, G.ui.icon('check'));
    return b;
  }

  /* The shared tick flow. cfg: { stage, it, ctx, tick, count(), wrongSay(k), modelDo(), lock(bool) } */
  function tickFlow(cfg, resolve) {
    const { it, ctx, tick } = cfg;
    let misses = 0, firstTry = true, busy = false;
    const timer = X().idle(ctx.hints ? 10000 : 14000, () => { if (!busy) { ctx.say(it.say); timer.reset(); } });
    timer.stop(); // started by the activity once its intro has finished
    cfg.touched = () => timer.reset();
    tick.addEventListener('click', async () => {
      if (busy || !cfg.ready) { if (!cfg.ready) pulse(tick, 'wait'); return; } busy = true; timer.stop(); cfg.lock(true);
      A().sfx('tap');
      const k = cfg.count();
      if (k === it.n) {
        tick.classList.add('right');
        await X().praise(ctx, tick); if (it.after) await ctx.say(it.after);
        return resolve({ right: firstTry ? 1 : 0, total: 1 });
      }
      firstTry = false; misses++; shake(tick); X().soft();
      if (!ctx.hints) { await ctx.say([H('कोई बात नहीं, चलो आगे।')]); return resolve({ right: 0, total: 1 }); }
      if (misses === 1) await ctx.say(cfg.wrongSay(k));
      else { await cfg.modelDo(); await ctx.say(it.model || [H('ऐसे! अब हरा बटन दबाओ।')]); G.ui.handHint(tick); }
      cfg.lock(false); busy = false; timer.reset();
    });
    return timer;
  }

  /* ---------- make: Banao / Mitthu ki galti ----------
   * it: { n, e, say, mode: 'plate'|'tray', start (already on it), pool (how many to pick from), after, model } */
  function make(stage, it, ctx) {
    return new Promise(async resolve => {
      const tray = it.mode === 'tray';
      const pool = it.pool || Math.max(it.n + 3, it.start || 0, 5);
      const supply = h('div', { class: 'mk-supply', 'data-zone': 'supply' });
      const target = h('div', { class: tray ? 'mk-tray' : 'mk-plate', 'data-zone': 'target' });
      const wells = tray ? Array.from({ length: 5 }, () => h('div', { class: 'mk-well' })) : [];
      wells.forEach(w => target.appendChild(w));
      const tick = tickButton();
      // Who it is for: Mitthu sits by the plate unless the lesson says otherwise (who: false).
      // A numeral label (label: 3) sits on the plate instead: "make this many".
      const who = it.label != null ? h('div', { class: 'mk-who mk-label' }, h('span', { class: 'numeral' }, String(it.label)))
        : it.who === false || tray ? null : h('div', { class: 'mk-who' }, G.ui.mitthu('md'));
      stage.appendChild(h('div', { class: 'make' + (tray ? ' is-tray' : '') }, supply, h('div', { class: 'mk-arrow', 'aria-hidden': 'true' }, '→'),
        h('div', { class: 'mk-tw' }, ...[target, who].filter(Boolean)), tick));
      let locked = false; // usable while Mitthu is still explaining: children start straight away
      const onTarget = () => [...target.querySelectorAll('.mk-item')];
      const count = () => onTarget().length;

      function place(el, say = true) {
        if (tray) { const w = wells.find(x => !x.firstChild); if (!w) { shake(target); X().soft(); return false; } flyTo(el, w, null, !say); }
        else flyTo(el, target, null, !say);
        if (say) { A().sfx('pop'); A().speak([N(count())]); }
        return true;
      }
      function unplace(el) {
        const from = el.parentNode;
        flyTo(el, el._home); A().sfx('tap');
        if (tray) { // keep the tray filled from the left
          const i = wells.indexOf(from);
          for (let j = i + 1; j < wells.length; j++) if (wells[j].firstChild) flyTo(wells[j].firstChild, wells[j - 1]);
        }
        const k = count(); if (k) A().speak([N(k)]);
      }
      const items = Array.from({ length: pool }, () => {
        const el = h('div', { class: 'mk-item' }, X().pic(it.e));
        const inTarget = () => target.contains(el);
        dragOrTap(el, () => {
          if (locked) return; cfg.touched && cfg.touched();
          inTarget() ? unplace(el) : place(el);
        }, zone => {
          if (locked) return; cfg.touched && cfg.touched();
          if (zone === 'target' && !inTarget()) place(el);
          else if (zone === 'supply' && inTarget()) unplace(el);
        });
        el._home = h('div', { class: 'mk-slot' }); el._home.appendChild(el); supply.appendChild(el._home);
        return el;
      });
      // Mitthu ki galti: it starts with the wrong number already on it.
      for (let i = 0; i < (it.start || 0); i++) place(items[i], false);

      const cfg = {
        it, ctx, tick, count,
        lock: v => { locked = v; },
        wrongSay: k => k > it.n
          ? [H(tray ? 'ट्रे में हैं' : 'प्लेट पर हैं'), N(k), H('। चाहिए सिर्फ़'), N(it.n), H('। कुछ वापस करो।')]
          : [H(tray ? 'ट्रे में हैं' : 'प्लेट पर हैं'), N(k), H('। चाहिए'), N(it.n), H('। और रखो!')],
        modelDo: async () => {
          while (count() > it.n) { unplace(onTarget().pop()); await wait(450); }
          while (count() < it.n) { place(items.find(x => !target.contains(x))); await wait(550); }
        },
      };
      cfg.ready = true;
      const timer = tickFlow(cfg, resolve);
      await ctx.say(it.say);
      timer.reset();
      if (ctx.hints && !it.start) setTimeout(() => { if (!count() && !locked) G.ui.handHint(items[0], target); }, 5000);
    });
  }

  /* ---------- raise: Ungli uthao ----------
   * it: { n, prompt (visual spec shown on the left, optional), say, after, model } */
  function raise(stage, it, ctx) {
    return new Promise(async resolve => {
      let k = 0, locked = false;
      const handBox = h('div', { class: 'rs-hand', role: 'button', 'aria-label': 'Ek ungli aur' });
      const less = h('button', { class: 'rs-less', 'aria-label': 'Ek ungli kam' }, '−');
      const tick = tickButton();
      const left = it.prompt ? h('div', { class: 'rs-prompt' }, X().visual(it.prompt)) : null;
      stage.appendChild(h('div', { class: 'raise' }, ...[left, h('div', { class: 'rs-col' }, handBox, less), tick].filter(Boolean)));
      // Tap the hand: one more finger goes up (up to 5). The small "−" puts one down.
      function draw() { handBox.innerHTML = ''; handBox.appendChild(X().hand(k)); handBox.dataset.k = k; less.disabled = k === 0; }
      handBox.addEventListener('pointerdown', () => {
        if (locked) return; cfg.touched && cfg.touched();
        if (k >= 5) { shake(handBox); A().sfx('soft'); return; }
        k++; A().sfx('pop'); draw(); pulse(handBox); A().speak([N(k)]);
      });
      less.addEventListener('click', () => {
        if (locked || !k) return; cfg.touched && cfg.touched();
        k--; A().sfx('tap'); draw(); if (k) A().speak([N(k)]);
      });
      draw();
      const cfg = {
        it, ctx, tick, count: () => k,
        lock: v => { locked = v; },
        wrongSay: c => c > it.n ? [H('यह'), N(c), H('हैं। चाहिए'), N(it.n), H('। छोटे बटन से एक उंगली नीचे करो।')]
          : [H('यह'), N(c), H('हैं। चाहिए'), N(it.n), H('। हाथ छूकर और उंगली उठाओ!')],
        modelDo: async () => { while (k !== it.n) { k += k < it.n ? 1 : -1; draw(); A().speak([N(k)]); await wait(650); } },
      };
      cfg.ready = true;
      const timer = tickFlow(cfg, resolve);
      await ctx.say(it.say);
      timer.reset();
      if (ctx.hints) setTimeout(() => { if (!k && !locked) G.ui.handHint(handBox); }, 5000);
    });
  }

  /* ---------- beats: Suno aur bajao ----------
   * it: { n, say, after, model } */
  function beats(stage, it, ctx) {
    return new Promise(async resolve => {
      let k = 0, locked = true;
      const mDrum = h('div', { class: 'bt-mitthu' }, G.ui.mitthu('md'), h('div', { class: 'bt-small' }, X().pic('🥁')));
      const again = h('button', { class: 'listen-btn bt-again', 'aria-label': 'Phir se suno' }, '🔊');
      const myDrum = h('button', { class: 'bt-drum', 'aria-label': 'Dhol' }, X().pic('🥁'));
      const beads = h('div', { class: 'bt-beads' });
      const tick = tickButton();
      stage.appendChild(h('div', { class: 'beats' }, h('div', { class: 'bt-left' }, mDrum, again), h('div', { class: 'bt-mine' }, myDrum, beads), tick));
      const drawBeads = () => { beads.innerHTML = ''; for (let i = 0; i < k; i++) beads.appendChild(h('i', { class: 'bead' })); };
      async function mitthuPlays(countAloud) {
        const d = mDrum.querySelector('.bt-small');
        for (let i = 1; i <= it.n; i++) {
          A().sfx('dhol'); pulse(d, 'bounce');
          if (countAloud) await A().speak([N(i)]); else await wait(650);
          await wait(countAloud ? 150 : 0);
        }
      }
      myDrum.addEventListener('pointerdown', () => {
        if (locked) return; cfg.touched && cfg.touched();
        if (k >= 9) return;
        k++; A().sfx('dhol'); pulse(myDrum, 'bounce'); drawBeads();
      });
      beads.addEventListener('click', () => { if (locked || !k) return; k--; A().sfx('tap'); drawBeads(); });
      again.addEventListener('click', async () => { if (locked) return; locked = true; pulse(again); await mitthuPlays(false); locked = false; });
      // After the first miss Mitthu plays once more, counting aloud.
      const origSay = ctx.say;
      const hctx = Object.assign({}, ctx, { say: async segs => { await origSay(segs); if (segs && segs[0] && /फिर से सुनो/.test(segs[0].t)) await mitthuPlays(true); } });
      const cfg = {
        it, ctx: hctx, tick, count: () => k,
        lock: v => { locked = v; },
        wrongSay: () => { k = 0; drawBeads(); return [H('फिर से सुनो और गिनो।')]; },
        modelDo: async () => { k = 0; drawBeads(); await origSay([H('मिट्ठू के साथ गिनो!')]); for (let i = 1; i <= it.n; i++) { A().sfx('dhol'); k = i; drawBeads(); await A().speak([N(i)]); } },
      };
      const timer = tickFlow(cfg, resolve);
      await origSay(it.say || [H('मिट्ठू ढोल बजाएगा। ध्यान से सुनो और गिनो!')]);
      await wait(300); await mitthuPlays(false); await wait(300);
      await origSay([H('अब तुम बजाओ, उतनी ही बार! फिर हरा बटन।')]);
      locked = false; cfg.ready = true; timer.reset();
    });
  }

  Object.assign(G.activities, { make, raise, beats });
})(window.G);
