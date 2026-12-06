/* Meri Duniya games: the child DOES something with the colour / body part / family word, not just points at it.
 *   paint    — Rang bharo: pick a paint pot, then paint the thing Mitthu asks for ("Kite ko red karo!"). Optional free painting after.
 *   balloons — Gubbare phodo: balloons float up; pop only the asked colour.
 *   mix      — Rang milao: pour blue, then yellow, into the bowl, and green appears.
 *   place    — Jagah pe lagao: put the asked part in its place (eyes, nose… on a face; mother, father… into the photo frames).
 *   hunt     — Jasoos: find every asked thing in a big picture (all the red things in the kitchen).
 *   simon    — Mitthu kehta hai: "Touch your nose!" with the real body, then tap the tick.
 * Taught words are always English (E); Hindi is only the glue. No fail state: hints, then the answer is shown. */
window.G = window.G || {};
(function (G) {
  const { h, wait, shake, pulse, shuffle } = G.ui;
  const A = () => G.audio;
  const X = () => G.activities._;
  const H = t => A().H(t), E = t => A().E(t);

  const COL = {
    r: { hex: '#E53935', en: 'red' }, y: { hex: '#FBC02D', en: 'yellow' }, b: { hex: '#1E88E5', en: 'blue' },
    g: { hex: '#43A047', en: 'green' }, k: { hex: '#2B2B2B', en: 'black' }, w: { hex: '#FFFFFF', en: 'white' },
  };
  const colName = k => E(COL[k].en);

  /* ---------- paintable shapes (viewBox 0 0 100 100); the .pnt parts take the paint ---------- */
  const SHAPES = {
    kite: '<path class="pnt" d="M50 6 88 44 50 84 12 44Z"/><path d="M50 6v78M12 44h76" stroke="#5B5560" stroke-width="2.5" fill="none"/><path d="M50 84q-6 6 0 10t0 6" stroke="#5B5560" stroke-width="2.5" fill="none"/>',
    balloon: '<ellipse class="pnt" cx="50" cy="40" rx="28" ry="33"/><path class="pnt" d="M45 73h10l-5 7z"/><path d="M50 80q-6 8 0 12t-2 8" stroke="#5B5560" stroke-width="2.5" fill="none"/>',
    cap: '<path class="pnt" d="M20 62a30 30 0 0 1 60 0Z"/><path class="pnt" d="M14 62h50q14 0 22 8H14Z"/><circle cx="50" cy="31" r="4" fill="#5B5560"/>',
    shirt: '<path class="pnt" d="M34 14 18 22 8 40l14 7 6-9v48h44V38l6 9 14-7-10-18-16-8q-6 8-16 8t-16-8Z"/>',
    umbrella: '<path class="pnt" d="M8 52a42 38 0 0 1 84 0q-7-6-14 0-7-6-14 0-7-6-14 0-7-6-14 0-7-6-14 0-7-6-14 0Z"/><path d="M50 52v32q0 8-8 8t-8-8" stroke="#5B5560" stroke-width="4" fill="none" stroke-linecap="round"/>',
    car: '<path class="pnt" d="M10 62V50l12-4 10-16h34l12 16 12 4v12Z"/><path d="M36 34h12v12H30zM52 34h12l8 12H52z" fill="#DDF1FF"/><circle cx="30" cy="64" r="9" fill="#3A3A4A"/><circle cx="72" cy="64" r="9" fill="#3A3A4A"/>',
    cat: '<path class="pnt" d="M24 30 30 8l14 16h12l14-16 6 22q6 10 4 24-4 22-30 22T20 54q-2-14 4-24Z"/><circle cx="38" cy="46" r="4" fill="#F5C542"/><circle cx="62" cy="46" r="4" fill="#F5C542"/><path d="M46 58h8l-4 5z" fill="#F08DA8"/>',
  };
  function shapeEl(name) {
    const d = h('div', { class: 'pt-shape' });
    d.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true">${SHAPES[name]}</svg>`;
    return d;
  }
  function setPaint(el, hex) { el.querySelectorAll('.pnt').forEach(p => p.style.fill = hex || ''); el.classList.toggle('painted', !!hex); }

  /* Drag something from a source onto a target (Changes V1: dragging is easier for children than tap-then-tap).
   * A "ghost" follows the finger 1:1; whatever target it is over lights up; letting go over a target calls onDrop(target).
   * A plain tap (no movement) calls onTap instead, so tapping still works. First finger only. */
  function dragFrom(src, { ghost, targets, onDrop, onTap, canStart }) {
    let pid = null, sx = 0, sy = 0, g = null, over = null;
    const find = (x, y) => document.elementsFromPoint(x, y).find(el => el.matches && el.matches(targets));
    src.style.touchAction = 'none';
    src.addEventListener('pointerdown', e => {
      if (pid !== null || (canStart && !canStart())) return;
      pid = e.pointerId; sx = e.clientX; sy = e.clientY; g = null;
      try { src.setPointerCapture(e.pointerId); } catch (_) {}
    });
    src.addEventListener('pointermove', e => {
      if (e.pointerId !== pid) return;
      if (!g) {
        if (Math.hypot(e.clientX - sx, e.clientY - sy) < 8) return;
        g = ghost(); g.classList.add('drag-ghost'); document.body.appendChild(g); src.classList.add('lifted');
      }
      g.style.left = e.clientX + 'px'; g.style.top = e.clientY + 'px';
      const t = find(e.clientX, e.clientY);
      if (t !== over) { if (over) over.classList.remove('drop-over'); over = t; if (t) t.classList.add('drop-over'); }
    });
    const end = e => {
      if (e.pointerId !== pid) return; pid = null;
      if (over) over.classList.remove('drop-over');
      const t = over; over = null; src.classList.remove('lifted');
      if (!g) { if (e.type === 'pointerup') onTap && onTap(); return; }
      const r = g.getBoundingClientRect(); g.remove(); g = null;
      if (e.type === 'pointerup') onDrop(t || null, r);
    };
    src.addEventListener('pointerup', end);
    src.addEventListener('pointercancel', end);
    // Keyboard (Enter/Space) and scripted clicks arrive as a click with no pointer: treat as a tap.
    src.addEventListener('click', e => { e.preventDefault(); if (e.detail === 0 && onTap && (!canStart || canStart())) onTap(); });
  }

  /* The current-request dance shared by paint and place: say it, wait for the right action, hint, then show. */
  function idleHint(ms, fn) { return X().idle(ms, fn); }

  /* ---------- paint ----------
   * it: { pots: ['r','y'], items: [{ shape | e, want, say }], free, say } */
  function paint(stage, it, ctx) {
    return new Promise(async resolve => {
      let brush = null, cur = -1, misses = 0, right = 0, locked = true, freeMode = false;
      const itemEls = it.items.map((x, i) => {
        const vis = x.shape ? shapeEl(x.shape) : h('div', { class: 'pt-art' }, X().pic(x.e));
        const b = h('button', { class: 'pt-item' + (x.shape ? '' : ' is-art'), 'data-i': i }, vis);
        b.addEventListener('click', () => onItem(i, b));
        return b;
      });
      const pots = it.pots.map(k => {
        const p = h('button', { class: 'pt-pot', 'data-c': k, 'aria-label': COL[k].en, style: { '--pc': COL[k].hex } }, h('span', { class: 'pt-paint' }));
        const pick = () => { pots.forEach(x => x.classList.toggle('sel', x === p)); brush = k; };
        dragFrom(p, {
          canStart: () => !locked,
          ghost: () => h('span', { class: 'pt-blob', style: { background: COL[k].hex } }),
          targets: '.pt-item',
          onTap: () => { if (locked) return; pick(); A().sfx('tap'); A().speak([colName(k)]); timer.reset(); },
          onDrop: t => { if (!t || locked) return; pick(); onItem(+t.dataset.i, t); },
        });
        return p;
      });
      stage.appendChild(h('div', { class: 'paint' }, h('div', { class: 'pt-items n' + itemEls.length }, itemEls), h('div', { class: 'pt-pots' }, pots)));
      const timer = idleHint(ctx.hints ? 9000 : 13000, () => { if (!locked && !freeMode && it.items[cur]) ctx.say(it.items[cur].say); timer.reset(); });
      timer.stop();

      async function onItem(i, b) {
        if (locked) return;
        if (freeMode) { // free painting: any colour on any shape
          if (!brush) { pulse(pots[0], 'nudge'); return; }
          if (it.items[i].shape) { setPaint(b, COL[brush].hex); A().sfx('pop'); }
          return;
        }
        if (i !== cur) { shake(b); pulse(itemEls[cur], 'nudge'); return; }
        if (!brush) { A().sfx('soft'); G.ui.handHint(pots[0], b); ctx.say([H('रंग को उठाओ और यहाँ ले आओ!')]); return; }
        timer.reset();
        const x = it.items[cur];
        if (brush === x.want) {
          locked = true; if (misses === 0) right++;
          if (x.shape) setPaint(b, COL[brush].hex); else b.classList.add('painted');
          b.classList.remove('now'); A().sfx('correct'); G.ui.burst(b, '✨', 6);
          await A().speak(x.after || [colName(x.want), H('!')]);
          return next();
        }
        misses++; X().soft();
        if (x.shape) { setPaint(b, COL[brush].hex); setTimeout(() => setPaint(b, null), 700); }
        else { b.style.setProperty('--splash', COL[brush].hex); b.classList.add('splash'); setTimeout(() => b.classList.remove('splash'), 700); }
        shake(b);
        if (!ctx.hints) { locked = true; await A().speak([H('कोई बात नहीं।')]); if (x.shape) setPaint(b, COL[x.want].hex); else b.classList.add('painted'); return next(); }
        locked = true;
        if (misses === 1) await ctx.say([H('यह'), colName(brush), H('है।')].concat(x.say));
        else { const p = pots.find(q => q.dataset.c === x.want); p.classList.add('model'); G.ui.handHint(p, b); await ctx.say([H('यह वाला:'), colName(x.want), H('। इसे उठाओ और चीज़ पर ले जाओ!')]); }
        locked = false;
      }
      async function next(lead) {
        cur++; misses = 0; brush = null; pots.forEach(p => p.classList.remove('sel', 'model')); itemEls.forEach(b => b.classList.remove('now'));
        if (cur >= it.items.length) {
          timer.stop();
          if (it.free && ctx.hints) {
            freeMode = true; locked = false;
            await ctx.say([H('अब तुम्हारी मर्ज़ी! जो रंग चाहो, लगाओ।')]);
            const nb = h('button', { class: 'next-btn', 'aria-label': 'Aage' }, G.ui.icon('play'));
            stage.appendChild(nb); setTimeout(() => G.ui.handHint(nb), 6000);
            nb.addEventListener('click', () => { A().sfx('tap'); resolve({ right: 1, total: 1 }); });
            return;
          }
          await X().praise(ctx);
          return resolve(ctx.hints ? { right: 1, total: 1 } : { right, total: it.items.length });
        }
        itemEls[cur].classList.add('now');
        locked = false; // children can paint while Mitthu is still asking
        await ctx.say([].concat(lead || [], it.items[cur].say)); timer.reset();
        if (ctx.hints && cur === 0) setTimeout(() => { if (cur === 0 && !locked) G.ui.handHint(pots.find(p => p.dataset.c === it.items[0].want), itemEls[0]); }, 5000);
      }
      next(it.say);
    });
  }

  /* ---------- balloons ----------
   * it: { want: 'r', colors: ['r','y'], targets: 5, say } */
  function balloonSvg(hex) {
    const d = h('span', { class: 'bl-svg' });
    d.innerHTML = `<svg viewBox="0 0 60 100" aria-hidden="true"><path d="M30 76q-5 9 1 14t-1 10" stroke="#8A8290" stroke-width="2" fill="none"/><ellipse cx="30" cy="36" rx="24" ry="30" fill="${hex}" stroke="${hex === '#FFFFFF' ? '#C9C2B8' : 'none'}" stroke-width="2"/><path d="M26 66h8l-4 7z" fill="${hex}"/><ellipse cx="21" cy="24" rx="5" ry="9" fill="#fff" opacity=".35"/></svg>`;
    return d;
  }
  /* A little burst of confetti from where a balloon popped (Changes V1). */
  function popConfetti(x, y, hex) {
    const cols = [hex, '#FFD54A', '#FF8FB1', '#7CC7F2', '#8FD694', '#fff'];
    for (let i = 0; i < 14; i++) {
      const bit = h('i', { class: 'pop-bit', style: { left: x + 'px', top: y + 'px', background: cols[i % cols.length], borderRadius: i % 3 ? '2px' : '50%' } });
      document.body.appendChild(bit);
      const ang = (i / 14) * Math.PI * 2 + Math.random() * .4, dist = 50 + Math.random() * 46;
      const dx = Math.cos(ang) * dist, dy = Math.sin(ang) * dist;
      const anim = bit.animate ? bit.animate([{ transform: 'translate(-50%, -50%) scale(1) rotate(0deg)', opacity: 1 },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy + 24}px)) scale(.6) rotate(${Math.random() * 360}deg)`, opacity: 0 }],
        { duration: 650 + Math.random() * 200, easing: 'cubic-bezier(.23, 1, .32, 1)' }) : null;
      if (anim) anim.onfinish = () => bit.remove(); else setTimeout(() => bit.remove(), 700);
    }
  }
  const STILL = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function balloons(stage, it, ctx) {
    return new Promise(async resolve => {
      const area = h('div', { class: 'balloons' });
      const counter = h('div', { class: 'bub-count bl-count' });
      stage.append(counter, area);
      let popped = 0, mistakes = 0, done = false, spawned = 0;
      const drawCount = () => { counter.textContent = ''; for (let i = 0; i < it.targets; i++) counter.appendChild(h('i', { class: i < popped ? 'on' : '', style: { '--bc': COL[it.want].hex } })); };
      drawCount();
      const others = it.colors.filter(c => c !== it.want);
      let lane = 0;
      function spawn() {
        if (done) return;
        if (area.querySelectorAll('.bl:not(.popped)').length >= 7) return;
        // About half the balloons are the asked colour, so there is always one to pop.
        const c = spawned % 2 === 0 || !others.length ? it.want : others[Math.floor(Math.random() * others.length)];
        spawned++;
        lane = (lane + 2 + Math.floor(Math.random() * 3)) % 7;
        const b = h('button', { class: 'bl', 'data-c': c, 'aria-label': COL[c].en, style: { left: (4 + lane * 13 + Math.random() * 4) + '%', '--dur': (7 + Math.random() * 2.5).toFixed(1) + 's' } }, balloonSvg(COL[c].hex));
        // Reduced motion: the balloons stand still at different heights (no rising), and leave after a while.
        if (STILL) { b.style.bottom = (12 + Math.random() * 46) + '%'; setTimeout(() => !b.classList.contains('popped') && b.remove(), 7000); }
        b.addEventListener('pointerdown', () => tap(b, c));
        b.addEventListener('animationend', e => { if (e.animationName === 'bl-rise') b.remove(); });
        area.appendChild(b);
      }
      function tap(b, c) {
        if (done || b.classList.contains('popped')) return;
        nudge.reset();
        if (c === it.want) {
          const r = b.getBoundingClientRect();
          popConfetti(r.left + r.width / 2, r.top + r.height * .36, COL[c].hex);
          b.style.transform = getComputedStyle(b).transform; b.style.animation = 'none'; b.classList.add('popped'); A().sfx('pop'); A().speak([colName(c)]); popped++; drawCount();
          setTimeout(() => b.remove(), 380);
          if (popped >= it.targets) {
            done = true; clearInterval(iv); nudge.stop();
            setTimeout(async () => { G.ui.confetti(stage); await X().praise(ctx); resolve({ right: !ctx.hints && mistakes ? 0 : 1, total: 1 }); }, 420);
          }
        } else {
          mistakes++; b.classList.remove('wob'); void b.offsetWidth; b.classList.add('wob'); A().sfx('soft'); // wrong: it just shakes
        }
      }
      const nudge = X().idle(7000, () => { const t = [...area.querySelectorAll(`.bl[data-c="${it.want}"]:not(.popped)`)][0]; if (t) G.ui.handHint(t); nudge.reset(); });
      await ctx.say(it.say || [H('सिर्फ़'), colName(it.want), H('गुब्बारे फोड़ो!')]);
      spawn(); const iv = setInterval(spawn, 900);
    });
  }

  /* ---------- mix ----------
   * it: { a: 'b', b: 'y', result: 'g', say, after } */
  function mix(stage, it, ctx) {
    return new Promise(async resolve => {
      const bowl = h('div', { class: 'mx-bowl' }, h('div', { class: 'mx-paint' }));
      const can = k => h('button', { class: 'mx-can', 'data-c': k, 'aria-label': COL[k].en, style: { '--pc': COL[k].hex } }, h('span', { class: 'mx-lid' }), h('span', { class: 'mx-body' }));
      const cans = shuffle([it.a, it.b]).map(can);
      stage.appendChild(h('div', { class: 'mix' }, cans[0], bowl, cans[1]));
      const paintEl = bowl.firstChild;
      let step = 0, locked = true;
      const want = () => step === 0 ? it.a : it.b;
      const askNow = () => ctx.say(step === 0 ? [H('पहले'), colName(it.a), H('डालो!')] : [H('अब'), colName(it.b), H('डालो!')]);
      cans.forEach(c => c.addEventListener('click', async () => {
        if (locked || c.classList.contains('used')) return;
        const k = c.dataset.c;
        if (k !== want()) { shake(c); X().soft(); locked = true; await ctx.say([H('यह'), colName(k), H('है।')]); await askNow(); locked = false; return; }
        locked = true; c.classList.add('pour'); A().sfx('whoosh');
        await wait(500); c.classList.add('used');
        if (step === 0) {
          paintEl.style.background = COL[it.a].hex; bowl.classList.add('filled'); A().speak([colName(it.a)]);
          step = 1; await wait(700); await askNow(); locked = false;
        } else {
          paintEl.style.background = `conic-gradient(${COL[it.a].hex} 0 25%, ${COL[it.b].hex} 0 50%, ${COL[it.a].hex} 0 75%, ${COL[it.b].hex} 0)`;
          bowl.classList.add('swirl'); A().sfx('hum'); await wait(1300);
          bowl.classList.remove('swirl'); paintEl.style.background = COL[it.result].hex;
          A().sfx('cheer'); G.ui.burst(bowl, '✨', 10);
          await ctx.say(it.after || [H('वाह!'), colName(it.a), H('और'), colName(it.b), H('से बना'), colName(it.result), H('!')]);
          await wait(1200); resolve({ right: 1, total: 1 });
        }
      }));
      await ctx.say(it.say || [H('चलो, रंग मिलाते हैं!')]);
      await askNow(); locked = false;
    });
  }

  /* ---------- place ----------
   * it: { base: 'face'|'wall', parts: [{ id, e | svg, w, h (in base units), at: [x, y] (centre, base units), say (ask), name (spoken English) }],
   *       order: [ids], say, after } — base units: viewBox 0 0 200 200. On 'wall' every part goes into the next empty frame. */
  const FACE = '<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="108" r="70" fill="#F5C08A"/><path d="M32 100q-4-66 68-70 72 4 68 70-10-34-34-40-20 18-70 14-24 6-32 26Z" fill="#3B2A20"/></svg>';
  const WALL = '<svg viewBox="0 0 200 200" aria-hidden="true"><rect width="200" height="200" rx="18" fill="#FFF6E8"/><rect y="150" width="200" height="50" fill="#E8D3B3"/>' +
    [[14, 20], [106, 20], [14, 102], [106, 102]].map(([x, y]) => `<rect x="${x}" y="${y}" width="80" height="74" rx="8" fill="#C98A55"/><rect x="${x + 7}" y="${y + 7}" width="66" height="60" rx="4" fill="#FFFDF7"/>`).join('') + '</svg>';
  const FRAMES = [[54, 57], [146, 57], [54, 139], [146, 139]];
  const FACE_PARTS = {
    eyes: { w: 96, h: 34, at: [100, 96], svg: '<svg viewBox="0 0 96 34"><ellipse cx="22" cy="17" rx="15" ry="13" fill="#fff" stroke="#3B2A20" stroke-width="2.5"/><circle cx="24" cy="18" r="7" fill="#3B2A20"/><ellipse cx="74" cy="17" rx="15" ry="13" fill="#fff" stroke="#3B2A20" stroke-width="2.5"/><circle cx="76" cy="18" r="7" fill="#3B2A20"/></svg>' },
    nose: { w: 30, h: 28, at: [100, 124], svg: '<svg viewBox="0 0 30 28"><path d="M15 2q-4 12-11 18 4 6 11 6t11-6Q19 14 15 2Z" fill="#E09A62"/></svg>' },
    mouth: { w: 58, h: 28, at: [100, 152], svg: '<svg viewBox="0 0 58 28"><path d="M4 4q25 14 50 0-6 22-25 22T4 4Z" fill="#D9534F"/><path d="M14 9q15 6 30 0" stroke="#fff" stroke-width="4" fill="none"/></svg>' },
    ears: { w: 176, h: 46, at: [100, 112], card: '<svg viewBox="0 0 64 50"><ellipse cx="16" cy="25" rx="13" ry="22" fill="#F0B27A"/><ellipse cx="48" cy="25" rx="13" ry="22" fill="#F0B27A"/><path d="M16 13q-6 12 0 24M48 13q6 12 0 24" stroke="#D98B55" stroke-width="3" fill="none"/></svg>', svg: '<svg viewBox="0 0 176 46"><ellipse cx="12" cy="23" rx="12" ry="21" fill="#F0B27A"/><ellipse cx="164" cy="23" rx="12" ry="21" fill="#F0B27A"/><path d="M12 12q-5 11 0 22M164 12q5 11 0 22" stroke="#D98B55" stroke-width="3" fill="none"/></svg>' },
  };
  function place(stage, it, ctx) {
    return new Promise(async resolve => {
      const wall = it.base === 'wall';
      const base = h('div', { class: 'pl-base' + (wall ? ' is-wall' : '') });
      base.innerHTML = wall ? WALL : FACE;
      const parts = it.parts.map(p => Object.assign({}, wall ? {} : FACE_PARTS[p.id], p));
      const cards = shuffle(parts.slice()).map(p => {
        const inner = h('span', { class: 'pl-vis' });
        if (p.card || p.svg) inner.innerHTML = p.card || p.svg; else inner.appendChild(X().pic(p.e));
        const c = h('button', { class: 'pl-card', 'data-id': p.id, 'aria-label': p.name || p.id }, inner);
        dragFrom(c, {
          canStart: () => !c.classList.contains('used'),
          ghost: () => { const g = h('span', { class: 'pl-ghost' }); g.innerHTML = inner.innerHTML; return g; },
          targets: '.pl-base',
          onTap: () => onCard(p, c),
          onDrop: (t, r) => { if (t) onCard(p, c, r); },
        });
        return c;
      });
      const root = h('div', { class: 'place' }, base, h('div', { class: 'pl-tray n' + cards.length }, cards));
      stage.appendChild(root);
      let cur = -1, misses = 0, right = 0, locked = true, frame = 0;
      const order = (it.order || parts.map(p => p.id)).map(id => parts.find(p => p.id === id));
      const timer = X().idle(ctx.hints ? 9000 : 13000, () => { if (!locked && order[cur]) ctx.say(order[cur].say); timer.reset(); });
      timer.stop();

      // Where the asked part goes: a dashed, gently pulsing outline (a faint picture of the part on the face).
      const slotOf = p => wall ? { at: FRAMES[frame], w: 62, h: 56 } : { at: p.at, w: p.w, h: p.h };
      function showHint(p) {
        base.querySelectorAll('.pl-hint').forEach(x => x.remove());
        if (!p) return null;
        const { at, w, h: hh } = slotOf(p);
        const el = h('div', { class: 'pl-hint' + (wall ? ' frame' : ''), style: { left: (at[0] - w / 2) / 2 + '%', top: (at[1] - hh / 2) / 2 + '%', width: w / 2 + '%', height: hh / 2 + '%' } });
        if (!wall && p.svg) el.innerHTML = p.svg;
        base.appendChild(el);
        return el;
      }
      function putIn(p, card, from) {
        const at = wall ? FRAMES[frame++] : p.at, w = wall ? 62 : p.w, hh = wall ? 56 : p.h;
        base.querySelectorAll('.pl-hint').forEach(x => x.remove());
        const el = h('div', { class: 'pl-put', style: { left: (at[0] - w / 2) / 2 + '%', top: (at[1] - hh / 2) / 2 + '%', width: w / 2 + '%', height: hh / 2 + '%' } });
        if (p.svg) el.innerHTML = p.svg; else el.appendChild(X().pic(p.e));
        base.appendChild(el);
        const a = from || card.getBoundingClientRect(), b = el.getBoundingClientRect();
        if (el.animate) el.animate([{ transform: `translate(${a.left + a.width / 2 - (b.left + b.width / 2)}px, ${a.top + a.height / 2 - (b.top + b.height / 2)}px) scale(${Math.min(2.2, a.width / Math.max(b.width, 1))})` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.3,.7,.4,1)' });
        card.classList.add('used');
      }
      async function onCard(p, card, from) {
        if (locked || card.classList.contains('used')) return;
        timer.reset();
        const want = order[cur];
        if (p.id === want.id) {
          locked = true; if (misses === 0) right++;
          putIn(p, card, from); A().sfx('correct'); await wait(450); G.ui.burst(base, '✨', 5);
          await A().speak([E(p.name || p.id), H('!')]);
          return next();
        }
        misses++; shake(card); X().soft();
        if (!ctx.hints) { locked = true; await A().speak([H('कोई बात नहीं।')]); putIn(want, cards.find(c => c.dataset.id === want.id)); await wait(500); return next(); }
        locked = true;
        if (misses === 1) await ctx.say([H('यह है'), E(p.name || p.id), H('।')].concat(want.say));
        else { const c = cards.find(x => x.dataset.id === want.id); c.classList.add('model'); G.ui.handHint(c, base.querySelector('.pl-hint') || base); await ctx.say([H('यह वाला:'), E(want.name || want.id), H('। इसे उठाओ और यहाँ ले आओ!')]); }
        locked = false;
      }
      async function next(lead) {
        cur++; misses = 0; cards.forEach(c => c.classList.remove('model'));
        if (cur >= order.length) {
          timer.stop(); base.classList.add('done');
          if (it.after) await ctx.say(it.after); else await X().praise(ctx);
          return resolve(ctx.hints ? { right: 1, total: 1 } : { right, total: order.length });
        }
        root.dataset.want = order[cur].id; // read by the test player
        const hint = showHint(order[cur]);
        locked = false; // children can move parts while Mitthu is still asking
        await ctx.say([].concat(lead || [], order[cur].say)); timer.reset();
        if (ctx.hints && cur === 0) setTimeout(() => { if (cur === 0 && document.body.contains(hint)) G.ui.handHint(cards.find(c => c.dataset.id === order[0].id), hint); }, 5000);
      }
      next(it.say);
    });
  }

  /* ---------- hunt (Jasoos) ----------
   * it: { bg: 'kitchen'|'garden'|'room', things: [{ e, right, name }], say, find: (spoken target) } — things are spread over the picture. */
  // Things sit on two plain shelves, so nothing in the backdrop looks like an answer.
  const SPOTS = [[11, 29], [30, 29], [50, 29], [70, 29], [89, 29], [11, 70], [30, 70], [50, 70], [70, 70], [89, 70]];
  const SHELVES = { kitchen: ['#FFF1DC', '#C98A55'], room: ['#EAF3FB', '#B98F6B'], garden: ['#E6F6E0', '#A9825E'] };
  // People stand in one row on a floor (row: true) instead of sitting on shelves.
  const ROW = [[10, 62], [26, 62], [42, 62], [58, 62], [74, 62], [90, 62]];
  function shelfBg(name, row) {
    const [wall, wood] = SHELVES[name] || SHELVES.kitchen;
    const d = h('div', { class: 'scene-bg' });
    d.innerHTML = row
      ? `<svg viewBox="0 0 400 260" preserveAspectRatio="none"><rect width="400" height="260" fill="${wall}"/><rect x="40" y="30" width="70" height="56" rx="6" fill="#fff" opacity=".7"/><rect x="290" y="30" width="70" height="56" rx="6" fill="#fff" opacity=".7"/><rect y="200" width="400" height="60" fill="${wood}" opacity=".45"/></svg>`
      : `<svg viewBox="0 0 400 260" preserveAspectRatio="none"><rect width="400" height="260" fill="${wall}"/><rect y="104" width="400" height="12" rx="3" fill="${wood}"/><rect y="210" width="400" height="12" rx="3" fill="${wood}"/><rect y="222" width="400" height="38" fill="${wood}" opacity=".35"/></svg>`;
    return d;
  }
  function hunt(stage, it, ctx) {
    return new Promise(async resolve => {
      const frame = h('div', { class: 'hunt vscene' });
      frame.appendChild(shelfBg(it.bg, it.row));
      const counter = h('div', { class: 'bub-count hn-count' });
      const total = it.things.filter(t => t.right).length;
      let found = 0, mistakes = 0, done = false;
      const drawCount = () => { counter.textContent = ''; for (let i = 0; i < total; i++) counter.appendChild(h('i', { class: i < found ? 'on' : '' })); };
      drawCount();
      const spots = it.row ? ROW.slice() : shuffle(SPOTS.slice());
      const els = shuffle(it.things.slice()).map((t, i) => {
        const [x, y] = spots[i % spots.length];
        const b = h('button', { class: 'hn-thing', 'aria-label': t.name, 'data-r': t.right ? '1' : '0', style: { left: x + '%', top: y + '%', '--rot': ((Math.random() * 10) - 5).toFixed(0) + 'deg' } }, X().pic(t.e));
        b.addEventListener('click', async () => {
          if (done || b.classList.contains('found')) return;
          nudge.reset();
          if (t.right) {
            b.classList.add('found'); A().sfx('correct'); G.ui.burst(b, '✨', 5); found++; drawCount();
            A().speak([E(t.name)]);
            if (found >= total) { done = true; nudge.stop(); await wait(700); G.ui.confetti(stage); await X().praise(ctx); resolve({ right: !ctx.hints && mistakes ? 0 : 1, total: 1 }); }
          } else { mistakes++; b.classList.remove('wob'); void b.offsetWidth; b.classList.add('wob'); X().soft(); A().speak([E(t.name), H('? नहीं!')]); }
        });
        frame.appendChild(b); return { b, t };
      });
      stage.appendChild(h('div', { class: 'hunt-wrap' }, counter, frame));
      const nudge = X().idle(9000, () => { const t = els.find(x => x.t.right && !x.b.classList.contains('found')); if (t) { ctx.say(it.say); G.ui.handHint(t.b); } nudge.reset(); });
      await ctx.say(it.say);
    });
  }

  /* ---------- simon (Mitthu kehta hai) ----------
   * it: { cmds: [{ e, say }], say } — the child does it with their own body, then taps the tick. Practice only. */
  function simon(stage, it, ctx) {
    return new Promise(async resolve => {
      const pic = h('div', { class: 'sm-pic' });
      const tick = h('button', { class: 'tick-btn', 'aria-label': 'Ho gaya' }, G.ui.icon('check'));
      stage.appendChild(h('div', { class: 'simon' }, h('div', { class: 'sm-mitthu' }, G.ui.mitthu('lg')), pic, tick));
      let ready = false, k = 0;
      tick.addEventListener('click', async () => {
        if (!ready) { pulse(tick, 'wait'); return; }
        ready = false; A().sfx('correct'); G.ui.burst(tick, '✨', 5);
        k++; if (k >= it.cmds.length) { await X().praise(ctx); return resolve({ right: 1, total: 1 }); }
        run();
      });
      async function run() {
        pic.innerHTML = ''; pic.appendChild(X().pic(it.cmds[k].e)); pulse(pic, 'bounce');
        await ctx.say([H('मिट्ठू कहता है:')].concat(it.cmds[k].say));
        ready = true; if (k === 0) setTimeout(() => ready && k === 0 && G.ui.handHint(tick), 4000);
      }
      await ctx.say(it.say || [H('खेल: मिट्ठू कहता है! जो बोले, अपने शरीर पर करो। फिर हरा बटन।')]);
      run();
    });
  }

  Object.assign(G.activities, { paint, balloons, mix, place, hunt, simon });
  G.activities._.dragFrom = dragFrom; // shared with the ABC train
  G.MW_COL = COL;
})(window.G);
