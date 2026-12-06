/* Activity renderers. Each returns a Promise<{right, total}>.
 * ctx = { phase: 'warmup'|'intro'|'practice'|'check', hints: bool, say(segs) } */
window.G = window.G || {};
(function (G) {
  const { h, wait, shuffle, shake, pulse, pick } = G.ui;
  const A = () => G.audio;
  const PRAISE = ['शाबाश!', 'बहुत बढ़िया!', 'हाँ, सही!', 'वाह!', 'एकदम सही!'];

  /* ---------- Visual building blocks ---------- */
  const DICE = {
    1: [[50, 50]], 2: [[28, 28], [72, 72]], 3: [[25, 25], [50, 50], [75, 75]],
    4: [[28, 28], [72, 28], [28, 72], [72, 72]], 5: [[25, 25], [75, 25], [50, 50], [25, 75], [75, 75]],
    6: [[28, 22], [72, 22], [28, 50], [72, 50], [28, 78], [72, 78]],
  };
  function dots(n, color = '#2F80ED') {
    const box = h('div', { class: 'dots' });
    const pts = DICE[n] || Array.from({ length: n }, (_, i) => [15 + (i % 5) * 17.5, 30 + Math.floor(i / 5) * 40]);
    pts.forEach(([x, y]) => box.appendChild(h('i', { style: { left: x + '%', top: y + '%', background: color } })));
    return box;
  }
  /* A counting hand showing n fingers (0-5): picture cut-outs in src/img/hands (soft peach cartoon hands, back view). */
  function hand(n) {
    const k = Math.max(0, Math.min(5, n | 0));
    const img = document.createElement('img');
    img.className = 'hand'; img.alt = String(k); img.draggable = false; img.decoding = 'async';
    img.src = G.IMG_BASE + 'hands/hand-' + k + '.png';
    return img;
  }
  /* A picture: our flat art when there is a drawing for this emoji, otherwise the emoji (sized by font-size). */
  function pic(e) {
    if (!(G.art && G.art.has(e))) return e;
    const t = document.createElement('template'); t.innerHTML = G.art.svgOf(e); return t.content.firstChild;
  }
  function group(e, n, arr = 'line') {
    const g = h('div', { class: 'group group-' + arr });
    const spots = arr === 'triangle' && n === 3 ? [[50, 18], [22, 72], [78, 72]] :
      arr === 'scatter' ? scatterSpots(n) : null;
    for (let i = 0; i < n; i++) {
      const it = h('span', { class: 'gi' }, pic(e));
      if (spots) { it.style.position = 'absolute'; it.style.left = spots[i][0] + '%'; it.style.top = spots[i][1] + '%'; }
      g.appendChild(it);
    }
    if (spots) g.classList.add('placed');
    return g;
  }
  function scatterSpots(n) {
    const cells = shuffle([[15, 20], [50, 15], [82, 25], [25, 60], [60, 55], [85, 70], [40, 85], [12, 85], [70, 88]]);
    return cells.slice(0, n).map(([x, y]) => [x + (Math.random() * 6 - 3), y + (Math.random() * 6 - 3)]);
  }
  function emo(e, big) {
    const c = G.chars && G.chars.EMOJI_TO_CHAR[e];
    if (c) { const d = G.chars.char(c, 'happy'); if (big) d.classList.add('big'); return d; }
    if (e === '🦜') { const m = G.ui.mitthu(big ? 'lg' : 'md'); m.classList.add('in-scene'); return m; }
    return h('span', { class: 'emo stk' + (big ? ' big' : '') }, pic(e));
  }
  function visual(spec) {
    if (spec == null) return null;
    if (typeof spec === 'string') return h('div', { class: 'vis' }, emo(spec));
    const parts = [];
    if (spec.char) { const d = G.chars.char(spec.char, spec.mood || 'neutral'); if (spec.big) d.classList.add('big'); parts.push(d); }
    if (spec.e) parts.push(emo(spec.e, spec.big));
    if (spec.swatch) parts.push(h('span', { class: 'swatch', style: { background: spec.swatch } }));
    if (spec.dots) parts.push(dots(spec.dots, spec.color));
    if (spec.fingers != null) parts.push(hand(spec.fingers));
    if (spec.num != null) parts.push(h('span', { class: 'numeral' }, String(spec.num)));
    if (spec.group) parts.push(group(spec.group.e, spec.group.n, spec.group.arr));
    if (spec.text) parts.push(h('span', { class: 'vtext' }, spec.text));
    if (spec.mnemonic) parts.push(h('span', { class: 'mnem mnem-' + spec.mnemonic }, h('span', { class: 'letter big' }, spec.mnemonic), h('span', { class: 'mn-pic' }, pic(spec.pic || '🥁'))));
    if (spec.letter) parts.push(h('span', { class: 'letter' + (spec.big ? ' big' : '') }, spec.letter));
    if (spec.word) parts.push(h('span', { class: 'word' + (spec.big ? ' big' : '') }, [...spec.word].map(c => h('b', null, c))));
    if (spec.claps) parts.push(h('span', { class: 'emo' }, '👏'.repeat(spec.claps)));
    if (spec.speaker) parts.push(h('span', { class: 'emo' }, '🔊'));
    // in / on / under: a thing and a drawn box (grammar, Age 5)
    if (spec.pos) parts.push(h('span', { class: 'posv pos-' + spec.pos, 'aria-label': spec.pos },
      h('span', { class: 'pv-back' }), h('span', { class: 'pv-thing' }, pic(spec.a)), h('span', { class: 'pv-box' })));
    return h('div', { class: 'vis' + (spec.cls ? ' ' + spec.cls : '') }, parts);
  }

  function praise(ctx, el) { A().sfx('correct'); G.ui.mitthuMood('happy'); if (el) { G.ui.burst(el); G.ui.flyStar(el); } return A().speak([A().H(pick(PRAISE))]); }
  // After a few seconds without a tap, show the pointing hand on the next-arrow.
  function nextButton(stage, onGo) {
    const next = h('button', { class: 'next-btn', 'aria-label': 'Aage' }, G.ui.icon('play'));
    stage.appendChild(next); pulse(next, 'nudge');
    const t = setTimeout(() => G.ui.handHint(next), 3500);
    next.addEventListener('click', G.ui.once(() => { clearTimeout(t); A().sfx('tap'); onGo(); }, 5000));
    return next;
  }
  function soft() { A().sfx('soft'); G.ui.mitthuMood('think'); }

  /* Idle nudge: fires after `ms` of SILENCE, not just `ms` after it was set. While Mitthu is still talking
   * (a long question, slow speech) it waits, so a question is never repeated right after it was asked. */
  function idle(ms, fn) {
    let t = null, stopped = false;
    const arm = d => { clearTimeout(t); if (!stopped) t = setTimeout(check, d); };
    const check = () => { const q = A().quietFor(); if (q < ms) return arm(q === 0 ? 500 : ms - q); fn(); };
    arm(ms);
    return { reset() { stopped = false; arm(ms); }, stop() { stopped = true; clearTimeout(t); } };
  }

  /* ---------- Prompt area (shared) ---------- */
  function promptArea(it) {
    if (it.promptEl) return { el: it.promptEl, play: it.promptPlay || (() => Promise.resolve()) };
    const p = it.prompt;
    if (!p) {
      // No picture prompt: give non-readers a big "hear the question again" button.
      if (!it.say) return { el: null, play: () => Promise.resolve() };
      const b = h('button', { class: 'listen-btn', 'aria-label': 'Hear the question' }, '🔊');
      b.addEventListener('click', () => { pulse(b); A().speak(it.say); });
      return { el: h('div', { class: 'prompt' }, b), play: () => Promise.resolve() };
    }
    const wrap = h('div', { class: 'prompt' });
    let play = () => Promise.resolve();
    if (p.sfx) {
      const b = h('button', { class: 'speaker-btn', 'aria-label': 'Sound again' }, '🔊');
      play = () => { A().sfx(p.sfx); pulse(b); return wait(A().sfxDuration(p.sfx)); };
      b.addEventListener('click', play); wrap.appendChild(b);
    } else if (Array.isArray(p.word)) { // a word to hear (segments); a plain string word is shown as a card to read
      const b = h('button', { class: 'speaker-btn', 'aria-label': 'Word again' }, '🔊');
      play = () => { pulse(b); return A().speak(p.word); };
      b.addEventListener('click', play); wrap.appendChild(b);
    } else {
      wrap.appendChild(visual(p));
    }
    return { el: wrap, play };
  }

  /* ---------- choose (tap to choose, multi-pick, thumbs, story choice) ---------- */
  function choose(stage, it, ctx) {
    return new Promise(async resolve => {
      const pr = promptArea(it);
      const grid = h('div', { class: 'options opts-' + (it.options.length) + (it.layout ? ' ' + it.layout : '') });
      const answers = [].concat(it.answer);
      const needed = it.pick || 1;
      let misses = 0, firstTry = true, done = false, selected = [];
      const btns = it.options.map(o => {
        const b = h('button', { class: 'opt', 'data-id': o.id }, visual(o));
        if ((o.say || o.sfx) && !it.noOptSpeaker) {
          const sp = h('span', { class: 'opt-say', role: 'button', 'aria-label': 'Hear it' }, '🔊');
          sp.addEventListener('click', ev => { ev.stopPropagation(); if (o.sfx) A().sfx(o.sfx); else A().speak(o.say); });
          b.appendChild(sp);
        }
        b.addEventListener('click', () => onTap(o, b));
        grid.appendChild(b);
        return b;
      });
      stage.append(...[pr.el, grid].filter(Boolean));
      const replay = async () => { await ctx.say(it.say); await pr.play('intro'); };
      const timer = idle(ctx.hints ? 9000 : 12000, () => { replay(); timer.reset(); });

      // Intro: prompt, then (optionally) speak each option with a highlight. A child who already knows can answer
      // while Mitthu is still asking: the tap stops him and counts (only a tap in the first moment is ignored).
      let cut = false; const introAt = Date.now();
      grid.classList.add('listening');
      await ctx.say(it.say); if (!cut) await pr.play('intro');
      if (it.speakOptions) {
        for (const [i, o] of it.options.entries()) {
          if (cut) break;
          btns[i].classList.add('hl');
          if (o.sfx) { A().sfx(o.sfx); await wait(A().sfxDuration(o.sfx)); } else await A().speak(o.say);
          btns[i].classList.remove('hl'); if (!cut) await wait(150);
        }
      }
      if (!cut) { grid.classList.remove('listening'); grid.classList.add('awake'); setTimeout(() => grid.classList.remove('awake'), 600); }
      timer.reset();

      async function onTap(o, b) {
        if (done || grid.classList.contains('locked')) return;
        if (grid.classList.contains('listening')) {
          if (Date.now() - introAt < 700) return; // a stray touch as the screen appears
          cut = true; A().stop(); grid.classList.remove('listening'); btns.forEach(x => x.classList.remove('hl'));
        }
        timer.reset(); A().sfx('tap');
        if (needed > 1) {
          if (selected.includes(o.id)) { selected = selected.filter(x => x !== o.id); b.classList.remove('sel'); return; }
          selected.push(o.id); b.classList.add('sel');
          if (selected.length < needed) { if (o.say) A().speak(o.say); return; }
          const ok = selected.every(id => answers.includes(id));
          return evaluate(ok, () => { selected = []; btns.forEach(x => x.classList.remove('sel')); });
        }
        return evaluate(answers.includes(o.id), () => {}, b);
      }

      async function evaluate(ok, clear, b) {
        grid.classList.add('locked');
        if (ok) {
          done = true; timer.stop();
          const rights = btns.filter(x => answers.includes(x.dataset.id) && (needed === 1 ? x === b || !b : selected.includes(x.dataset.id)));
          (rights.length ? rights : btns.filter(x => answers.includes(x.dataset.id))).forEach(x => x.classList.add('right'));
          await praise(ctx, b || rights[0]); if (it.after) await ctx.say(it.after);
          return resolve({ right: firstTry ? 1 : 0, total: 1 });
        }
        firstTry = false; misses++;
        if (b) shake(b); soft();
        if (!ctx.hints) { // check: one try, gentle move on
          done = true; timer.stop();
          await A().speak([A().H('कोई बात नहीं, चलो आगे।')]);
          return resolve({ right: 0, total: 1 });
        }
        clear();
        if (misses === 1) {
          // Hint: dim one wrong option (if 3+), replay prompt.
          const wrong = btns.filter(x => !answers.includes(x.dataset.id) && !x.classList.contains('dim'));
          if (btns.length > 2 && wrong.length > 1) pick(wrong).classList.add('dim');
          await ctx.say(it.hint || [A().H('फिर से सोचो।')]); await pr.play('hint');
        } else {
          // Model: show the answer; the child taps it.
          const models = btns.filter(x => answers.includes(x.dataset.id));
          models.forEach(x => x.classList.add('model'));
          G.ui.handHint(models[0]);
          await ctx.say(it.model || [A().H(needed > 1 ? 'यह वाले। इन्हें छुओ!' : 'यह वाला। इसे छुओ!')]);
        }
        grid.classList.remove('locked'); timer.reset();
      }
    });
  }

  /* ---------- countTap ---------- */
  function countTap(stage, it, ctx) {
    return new Promise(async resolve => {
      const box = h('div', { class: 'count-box count-' + (it.arr || 'line') });
      const spots = it.arr === 'scatter' ? scatterSpots(it.n) : null;
      let k = 0;
      const items = Array.from({ length: it.n }, (_, i) => {
        const b = h('button', { class: 'ci' }, h('span', { class: 'emo' }, pic(it.e)), h('b', { class: 'badge' }));
        if (spots) { b.style.left = spots[i][0] + '%'; b.style.top = spots[i][1] + '%'; }
        b.addEventListener('click', () => {
          if (b.classList.contains('counted')) { A().sfx('soft'); return; }
          k++; b.classList.add('counted'); b.querySelector('.badge').textContent = k;
          A().sfx('pop'); if (!it.quiet) A().speak([A().N(k)]); timer.reset();
          if (k === it.n) finish();
        });
        box.appendChild(b); return b;
      });
      stage.appendChild(box);
      const timer = idle(9000, () => { ctx.say([A().H('हर एक को एक बार छुओ।')]); const next = items.find(x => !x.classList.contains('counted')); if (next) pulse(next, 'nudge'); timer.reset(); });
      await ctx.say(it.say || [A().H('हर एक को छूकर गिनो।')]);

      async function finish() {
        timer.stop(); await wait(700);
        if (!it.ask) { await praise(ctx); return resolve({ right: 1, total: 1 }); }
        // Hide the counted numbers before asking "how many?", so the answer isn't on screen.
        items.forEach(b => b.querySelector('.badge').textContent = ''); box.classList.add('asked');
        const opts = (it.choices || [it.n - 1, it.n, it.n + 1].filter(x => x > 0)).map(n => ({ id: String(n), num: n }));
        const r = await choose(stage, { say: it.ask, options: opts, answer: String(it.n),
          hint: [A().H('आखिरी नंबर कौन-सा बोला था?')], model: [A().H('आखिरी नंबर था'), A().N(it.n), A().H('इसे छुओ!')] }, ctx);
        resolve(r);
      }
    });
  }

  /* ---------- flash (quick look) ---------- */
  function flash(stage, it, ctx) {
    return new Promise(async resolve => {
      const frame = h('div', { class: 'flash-frame' });
      const cover = h('div', { class: 'flash-cover' }); // plain: no symbol a child might count
      stage.appendChild(frame);
      const showGroup = async ms => {
        frame.innerHTML = ''; frame.appendChild(group(it.e, it.n, it.arr || 'line')); frame.appendChild(cover);
        cover.classList.remove('on'); await wait(ms); cover.classList.add('on');
      };
      await ctx.say(it.say || [A().H('ध्यान से देखो… झट से बताना कितने!')]);
      await showGroup(it.ms || (ctx.hints ? 2000 : 1500));
      const opts = (it.choices || [1, 2, 3]).map(n => it.kind === 'fingers' ? { id: String(n), fingers: n } : { id: String(n), dots: it.kind === 'num' ? null : n, num: it.kind === 'num' ? n : null });
      const r = await choose(stage, { say: [A().H('कितने थे?')], options: opts, answer: String(it.n),
        hint: [A().H('फिर से देखो।')], model: [A().H('देखो,'), A().N(it.n), A().H('इसे छुओ!')] },
        Object.assign({}, ctx, { say: async segs => {
          await ctx.say(segs);
          if (ctx.hints && segs && segs[0] && /फिर से देखो/.test(segs[0].t)) await showGroup(2800);
        } }));
      resolve(r);
    });
  }

  /* ---------- match (tap a left card, then its partner) ---------- */
  function match(stage, it, ctx) {
    return new Promise(async resolve => {
      const L = h('div', { class: 'match-col' }), R = h('div', { class: 'match-col' });
      const colors = ['#FDE2B6', '#CDE7FF', '#D8F5DA', '#F1D9FF', '#FFD6D6'];
      let sel = null, mistakes = 0, matched = 0, missesFor = {};
      const mk = (spec, side, i) => {
        const b = h('button', { class: 'mcard', 'data-k': spec.k }, visual(spec));
        b.addEventListener('click', () => tap(b, spec, side));
        return b;
      };
      it.pairs.forEach((p, i) => L.appendChild(mk(Object.assign({ k: String(i) }, p[0]), 'L')));
      shuffle(it.pairs.map((p, i) => Object.assign({ k: String(i) }, p[1]))).forEach(s => R.appendChild(mk(s, 'R')));
      stage.appendChild(h('div', { class: 'match' }, L, R));
      const timer = idle(10000, () => { ctx.say(it.say); timer.reset(); });
      await ctx.say(it.say || [A().H('जोड़ी मिलाओ।')]);

      function tap(b, spec, side) {
        if (b.classList.contains('done')) return;
        timer.reset();
        if (spec.say) A().speak(spec.say);
        if (spec.sfx) A().sfx(spec.sfx);
        if (side === 'L') { L.querySelectorAll('.mcard').forEach(x => x.classList.remove('sel')); sel = b; b.classList.add('sel'); return; }
        if (!sel) { pulse(L, 'nudge'); return; }
        if (sel.dataset.k === b.dataset.k) {
          const c = colors[matched % colors.length];
          [sel, b].forEach(x => { x.classList.remove('sel', 'model'); x.classList.add('done'); x.style.background = c; });
          A().sfx('correct'); G.ui.burst(b, '✨', 5); matched++; sel = null;
          if (matched === it.pairs.length) { timer.stop(); praise(ctx).then(() => resolve({ right: mistakes === 0 ? 1 : 0, total: 1 })); }
        } else {
          mistakes++; shake(b); soft();
          const k = sel.dataset.k; missesFor[k] = (missesFor[k] || 0) + 1;
          if (ctx.hints && missesFor[k] >= 2) R.querySelector(`[data-k="${k}"]`).classList.add('model');
        }
      }
    });
  }

  /* ---------- sort (drag or tap into baskets; one item at a time) ---------- */
  function sort(stage, it, ctx) {
    return new Promise(async resolve => {
      const queue = it.shuffle === false ? it.items.slice() : shuffle(it.items);
      const holder = h('div', { class: 'sort-holder' });
      const baskets = h('div', { class: 'baskets' });
      const bEls = it.baskets.map(bk => {
        const b = h('button', { class: 'basket', 'data-id': bk.id }, visual(bk), h('div', { class: 'basket-in' }));
        b.addEventListener('click', () => drop(bk.id, b));
        baskets.appendChild(b); return b;
      });
      stage.append(holder, baskets);
      let cur = null, curEl = null, misses = 0, right = 0, locked = true;
      await ctx.say(it.say);

      async function next() {
        bEls.forEach(b => b.classList.remove('model'));
        if (!queue.length) { await praise(ctx); return resolve({ right, total: it.items.length }); }
        cur = queue.shift(); misses = 0;
        holder.innerHTML = '';
        curEl = h('div', { class: 'sort-item', 'data-idx': it.items.indexOf(cur) }, visual(cur));
        holder.appendChild(curEl); enableDrag(curEl);
        locked = true; if (cur.say) await A().speak(cur.say); locked = false;
        // First item of a practice sort: show the drag with a hand if the child hesitates.
        if (ctx.hints) {
          const mine = curEl;
          setTimeout(() => { if (curEl === mine && !locked) G.ui.handHint(curEl, bEls.find(b => b.dataset.id === cur.basket)); }, 5000);
        }
      }
      async function drop(id, bEl) {
        if (locked || !cur) return;
        if (id === cur.basket) {
          locked = true; if (misses === 0) right++;
          A().sfx('correct'); G.ui.burst(bEl, '✨', 5); bEl.querySelector('.basket-in').appendChild(h('span', { class: 'mini' }, cur.e ? pic(cur.e) : '•'));
          curEl.classList.add('gone'); await wait(350); next();
        } else {
          misses++; soft(); shake(curEl);
          if (!ctx.hints) { locked = true; await wait(400); next(); return; }
          if (misses >= 2) bEls.find(b => b.dataset.id === cur.basket).classList.add('model');
          else if (it.hint) ctx.say(it.hint);
        }
      }
      // 1:1 drag with the first finger only; a drop that misses snaps back quickly from where it was let go.
      function enableDrag(el) {
        let sx, sy, pid = null;
        el.addEventListener('pointerdown', e => { if (pid !== null) return; pid = e.pointerId; sx = e.clientX; sy = e.clientY; el.classList.add('dragging'); try { el.setPointerCapture(e.pointerId); } catch (_) {} });
        el.addEventListener('pointermove', e => { if (e.pointerId !== pid) return; el.style.transform = `translate(${e.clientX - sx}px, ${e.clientY - sy}px) scale(1.08)`; });
        const end = e => {
          if (e.pointerId !== pid) return; pid = null;
          const from = el.getBoundingClientRect();
          el.classList.remove('dragging'); el.style.transform = '';
          const target = e.type === 'pointerup' && document.elementsFromPoint(e.clientX, e.clientY).find(x => x.classList && x.classList.contains('basket'));
          if (target) drop(target.dataset.id, target);
          if (!el.classList.contains('gone') && el.animate) {
            const to = el.getBoundingClientRect();
            if (Math.abs(from.left - to.left) + Math.abs(from.top - to.top) > 4)
              el.animate([{ transform: `translate(${from.left - to.left}px, ${from.top - to.top}px)` }, { transform: 'none' }], { duration: 200, easing: 'cubic-bezier(.23, 1, .32, 1)' });
          }
        };
        el.addEventListener('pointerup', end);
        el.addEventListener('pointercancel', end);
      }
      next();
    });
  }

  /* ---------- order (tap cards in the right order) ---------- */
  function order(stage, it, ctx) {
    return new Promise(async resolve => {
      const slots = h('div', { class: 'slots' }, it.items.map(() => h('div', { class: 'slot' })));
      const tray = h('div', { class: 'tray' });
      let idx = 0, mistakes = 0, missHere = 0;
      const cards = shuffle(it.items.map((s, i) => Object.assign({ i }, s))).map(s => {
        const b = h('button', { class: 'card', 'data-i': s.i }, visual(s));
        b.addEventListener('click', () => tap(b, s));
        tray.appendChild(b); return b;
      });
      stage.append(slots, tray);
      await ctx.say(it.say);
      function tap(b, s) {
        if (b.classList.contains('placed')) return;
        if (s.i === idx) {
          A().sfx('pop'); if (s.say) A().speak(s.say);
          slots.children[idx].appendChild(visual(s)); slots.children[idx].classList.add('filled');
          b.classList.add('placed'); idx++; missHere = 0;
          cards.forEach(c => c.classList.remove('model'));
          if (idx === it.items.length) praise(ctx).then(() => resolve({ right: mistakes === 0 ? 1 : 0, total: 1 }));
        } else {
          mistakes++; missHere++; shake(b); soft();
          if (ctx.hints && missHere >= 2) cards.find(c => +c.dataset.i === idx).classList.add('model');
        }
      }
    });
  }

  /* ---------- trace (numerals and letters) ---------- */
  const DIGITS = {
    1: [[[35, 38], [56, 20], [56, 120]]],
    2: [[[24, 46], [34, 26], [54, 20], [72, 30], [75, 48], [64, 68], [24, 118], [80, 118]]],
    3: [[[26, 30], [48, 20], [68, 28], [70, 48], [48, 64], [70, 76], [74, 98], [56, 118], [26, 110]]],
    4: [[[60, 20], [22, 88], [82, 88]], [[62, 52], [62, 122]]],
    5: [[[32, 22], [29, 64], [52, 56], [70, 66], [75, 90], [60, 115], [28, 110]], [[32, 22], [74, 22]]],
    // lowercase letters (x-height 54-112, ascender from 14, descender to 132): curve first, then the stick
    m: [[[30, 54], [30, 112]], [[30, 72], [38, 58], [50, 56], [56, 66], [56, 112]], [[56, 72], [64, 58], [76, 56], [82, 66], [82, 112]]],
    a: [[[70, 64], [55, 54], [38, 58], [28, 78], [32, 100], [50, 112], [66, 105], [70, 90]], [[70, 54], [70, 112]]],
    t: [[[50, 20], [50, 102], [56, 112], [70, 110]], [[34, 54], [68, 54]]],
    d: [[[70, 64], [55, 54], [38, 58], [28, 78], [32, 100], [50, 112], [66, 105], [70, 90]], [[70, 14], [70, 112]]],
    o: [[[56, 54], [38, 59], [28, 82], [36, 104], [56, 112], [73, 102], [78, 82], [71, 61], [56, 54]]],
    g: [[[66, 68], [55, 56], [38, 58], [28, 78], [33, 96], [50, 104], [68, 96]], [[72, 50], [72, 116], [64, 128], [48, 132], [32, 125]]],
  };
  function samplePath(pts, step = 3) {
    const out = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
      const d = Math.hypot(x2 - x1, y2 - y1), n = Math.max(1, Math.round(d / step));
      for (let j = 0; j < n; j++) out.push([x1 + (x2 - x1) * j / n, y1 + (y2 - y1) * j / n]);
    }
    out.push(pts[pts.length - 1]); return out;
  }
  function trace(stage, it, ctx) {
    return new Promise(async resolve => {
      const strokes = DIGITS[it.digit];
      const W = 100, Hh = 140;
      const cv = h('canvas', { class: 'trace-cv' });
      const tools = h('div', { class: 'trace-tools' });
      const clearB = h('button', { class: 'pill' }, '🧽 मिटाओ'), doneB = h('button', { class: 'pill primary' }, '✓ हो गया');
      tools.append(clearB, doneB);
      stage.append(h('div', { class: 'trace-wrap' }, cv), tools);
      const dpr = window.devicePixelRatio || 1;
      const rect = () => cv.getBoundingClientRect();
      function size() { const r = rect(); cv.width = r.width * dpr; cv.height = r.height * dpr; draw(); }
      const toPx = ([x, y]) => { const r = rect(); return [x / W * r.width * dpr, y / Hh * r.height * dpr]; };
      const samples = strokes.flatMap(s => samplePath(s));
      let drawn = [], strokesDrawn = [], cur = null, tries = 0, finished = false, demoPts = null;
      const g = cv.getContext('2d');

      function draw() {
        const r = rect(); g.clearRect(0, 0, cv.width, cv.height);
        const lw = 15 / W * r.width * dpr;
        // guide
        g.lineCap = g.lineJoin = 'round';
        strokes.forEach((s, si) => {
          g.strokeStyle = ctx.hints ? '#E3E8F2' : '#EEF1F6'; g.lineWidth = lw * 1.6;
          g.beginPath(); s.forEach((p, i) => { const [x, y] = toPx(p); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke();
          if (ctx.hints) {
            g.setLineDash([2 * dpr, 10 * dpr]); g.strokeStyle = '#9AA8C2'; g.lineWidth = 3 * dpr;
            g.beginPath(); s.forEach((p, i) => { const [x, y] = toPx(p); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke(); g.setLineDash([]);
          }
        });
        if (ctx.hints) strokes.forEach((s, si) => { // start dots last, so no guide line covers them
          const [sx, sy] = toPx(s[0]);
          g.fillStyle = '#27AE60'; g.beginPath(); g.arc(sx, sy, 11 * dpr, 0, Math.PI * 2); g.fill();
          g.fillStyle = '#fff'; g.font = `bold ${13 * dpr}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(si + 1), sx, sy);
        });
        const pen = (pts, color) => { if (pts.length < 2) return; g.strokeStyle = color; g.lineWidth = lw; g.beginPath(); pts.forEach((p, i) => { const [x, y] = toPx(p); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke(); };
        if (demoPts) pen(demoPts, '#F2994A');
        strokesDrawn.forEach(s => pen(s, '#2F80ED')); if (cur) pen(cur, '#2F80ED');
      }
      function toUnits(e) { const r = rect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * Hh]; }
      cv.addEventListener('pointerdown', e => { if (finished) return; cv.setPointerCapture(e.pointerId); cur = [toUnits(e)]; draw(); });
      cv.addEventListener('pointermove', e => { if (!cur) return; cur.push(toUnits(e)); drawn.push(toUnits(e)); draw(); });
      cv.addEventListener('pointerup', () => { if (!cur) return; strokesDrawn.push(cur); cur = null; draw(); if (coverage() >= 0.85) evaluate(); });
      clearB.addEventListener('click', () => { strokesDrawn = []; drawn = []; draw(); });
      doneB.addEventListener('click', () => evaluate());

      function coverage() {
        const pts = strokesDrawn.flat(); if (!pts.length) return 0;
        const hit = samples.filter(([sx, sy]) => pts.some(([x, y]) => Math.hypot(x - sx, y - sy) < 12)).length;
        return hit / samples.length;
      }
      function stray() {
        const pts = strokesDrawn.flat(); if (!pts.length) return 1;
        const far = pts.filter(([x, y]) => !samples.some(([sx, sy]) => Math.hypot(x - sx, y - sy) < 18)).length;
        return far / pts.length;
      }
      async function demo() {
        for (const s of strokes) {
          const path = samplePath(s, 2); demoPts = [];
          for (const p of path) { demoPts.push(p); draw(); await wait(12); }
          await wait(250);
        }
        await wait(400); demoPts = null; draw();
      }
      async function evaluate() {
        if (finished) return;
        const ok = coverage() >= 0.72 && stray() < 0.35;
        if (ok) { finished = true; await praise(ctx); return resolve({ right: tries === 0 ? 1 : 0, total: 1 }); }
        tries++; soft();
        if (!ctx.hints) { finished = true; await ctx.say([A().H('अच्छी कोशिश! चलो आगे।')]); return resolve({ right: 0, total: 1 }); }
        strokesDrawn = []; draw();
        if (tries === 1) { await ctx.say([A().H('हरे गोले से शुरू करो, और लाइन के ऊपर-ऊपर चलो।')]); }
        else { await ctx.say([A().H('देखो, मिट्ठू दिखाता है।')]); await demo(); await ctx.say([A().H('अब तुम करो।')]); }
      }
      requestAnimationFrame(async () => {
        size(); window.addEventListener('resize', size, { once: true });
        await ctx.say(it.say || (/^\d+$/.test(it.digit) ? [A().H('चलो'), A().N(+it.digit), A().H('लिखें!')] : [A().H('चलो लिखें!')]));
        if (it.demo) { await demo(); await ctx.say([A().H('अब तुम्हारी बारी। हरे गोले से शुरू करो।')]); }
      });
    });
  }

  /* ---------- syllables (tap the drum per beat, then pick the number of claps) ---------- */
  function syllables(stage, it, ctx) {
    return new Promise(async resolve => {
      const pic = h('div', { class: 'syl-pic' }, visual(it.pic));
      const drum = h('button', { class: 'drum' }, '🥁');
      drum.addEventListener('click', () => { A().sfx('tap'); pulse(drum); });
      const listen = h('button', { class: 'pill' }, '🔊 फिर से सुनो');
      stage.append(pic, drum, listen);
      const playParts = async () => {
        await A().speak(it.word); await wait(300);
        for (const part of it.parts) { pulse(drum); A().sfx('tap'); await A().speak(part, { pause: 250 }); }
      };
      listen.addEventListener('click', () => (ctx.hints ? playParts() : A().speak(it.word)));
      await ctx.say(it.say || [A().H('सुनो, और हर टुकड़े पर ढोल बजाओ!')]);
      if (ctx.hints) await playParts(); else await A().speak(it.word);
      const opts = [1, 2, 3].map(n => ({ id: String(n), claps: n }));
      const r = await choose(stage, { say: [A().H('कितनी ताली?')], options: opts, answer: String(it.parts.length), noOptSpeaker: true,
        hint: [A().H('फिर से सुनो।')], model: [A().N(it.parts.length), A().H('ताली। इसे छुओ!')] }, ctx);
      resolve(r);
    });
  }

  /* ---------- breathe ---------- */
  function breathe(stage, it, ctx) {
    return new Promise(async resolve => {
      const balloon = h('div', { class: 'balloon' }, pic('🎈'));
      stage.appendChild(h('div', { class: 'breathe' }, balloon));
      await ctx.say(it.say || [A().H('मेरे साथ साँस लो।')]);
      for (let i = 0; i < (it.times || 3); i++) {
        balloon.classList.add('in'); A().speak([A().H('अंदर…')]); await wait(3200);
        balloon.classList.remove('in'); A().speak([A().H('बाहर…')]); await wait(3200);
      }
      await ctx.say([A().H('शाबाश! अब मन शांत है।')]);
      resolve({ right: 1, total: 1 });
    });
  }

  /* ---------- scene: an animated mini-video hosted by Mitthu ----------
   * Mitthu flies in, then stands at the side and points at each thing while he talks.
   * Things pop in (groups one object at a time, like counting), then act out their sound.
   * Beats play on their own; at the end: "watch again" or continue. */
  const SFX_ACT = { drum: 'act-beat', clap: 'act-beat', bell: 'act-swing', whistle: 'act-wobble', horn: 'act-shake', hiss: 'act-wiggle', hum: 'act-wiggle', whoosh: 'act-fly',
    knock: 'act-shake', crash: 'act-shake', munch: 'act-beat', boing: 'act-spit', giggle: 'act-wiggle', splash: 'act-wiggle', hiccup: 'act-hop', tick: 'act-wiggle', chime: 'act-swing', burp: 'act-beat', cheer: 'act-hop' };
  const ACT_CLS = { hop: 'act-hop', shake: 'act-shake', spit: 'act-spit', wiggle: 'act-wiggle', beat: 'act-beat', swing: 'act-swing' };
  const isMitthuOnly = show => show.length === 1 && (show[0] === '🦜' || (show[0] && show[0].e === '🦜'));
  function scene(stage, it, ctx) {
    return new Promise(resolve => {
      const lessonEl = stage.closest('.lesson');
      if (lessonEl) lessonEl.classList.add('in-video');
      const frame = h('div', { class: 'vscene bg-' + (it.bg || 'plain') });
      if (G.chars && !it.noBg) frame.append(G.chars.bg(it.bg || 'plain'), h('div', { class: 'scene-veil', 'aria-hidden': 'true' }));
      const dots = h('div', { class: 'vdots' }, it.beats.map(() => h('i')));
      const host = h('div', { class: 'host offstage' }, G.ui.mitthu('md'));
      const props = h('div', { class: 'props' });
      frame.append(dots, props, host);
      stage.appendChild(frame);
      const controls = h('div', { class: 'vcontrols' });
      stage.appendChild(controls);
      let run = 0;

      async function setProps(show) {
        if (props.children.length) { props.classList.add('leave'); await wait(220); }
        props.classList.remove('leave'); props.innerHTML = '';
        if (isMitthuOnly(show)) { host.classList.add('center'); frame.classList.remove('focus'); return; }
        host.classList.remove('center');
        frame.classList.toggle('focus', show.length > 0); // the room steps back so the eye goes to what is taught
        show.forEach((s, i) => {
          const v = visual(s);
          if (v) {
            v.style.setProperty('--d', (i * 0.15) + 's');
            v.querySelectorAll('.gi').forEach((g, j) => { g.style.animationDelay = (0.25 + j * 0.35) + 's'; });
            props.appendChild(v);
          }
        });
      }
      function act(target, sfx) {
        const cls = SFX_ACT[sfx];
        if (!target || !cls) return () => {};
        target.classList.add(cls);
        const rings = sfx === 'whoosh' ? null : h('span', { class: 'rings' }, h('i'), h('i'), h('i'));
        if (rings) target.appendChild(rings);
        return () => { target.classList.remove(cls); if (rings) rings.remove(); };
      }

      /* A question inside the video: the child taps one of the things on screen. No fail: a miss gets a hint,
       * the second miss lights up the answer. The video waits, then carries on. */
      function askBeat(ask, my) {
        return new Promise(res => {
          const kids = [...props.children];
          props.classList.add('asking');
          let misses = 0, locked = false;
          kids.forEach((k, i) => { k.classList.add('tappable'); if (i === ask.answer) k.dataset.right = '1'; });
          const nudge = idle(7000, () => { G.ui.handHint(misses >= 2 ? kids[ask.answer] : kids[0]); nudge.reset(); });
          const finish = () => { nudge.stop(); props.classList.remove('asking'); kids.forEach(k => { k.classList.remove('tappable', 'spot'); delete k.dataset.right; }); res(); };
          kids.forEach((k, i) => k.addEventListener('click', async () => {
            if (locked || my !== run) return;
            nudge.reset();
            if (i === ask.answer) {
              locked = true; A().sfx('correct'); G.ui.burst(k); k.classList.add('spot');
              await A().speak(ask.yes || [A().H(pick(PRAISE))]);
              await wait(250); finish();
            } else {
              misses++; locked = true; shake(k); A().sfx('soft');
              await A().speak(ask.hint || [A().H('फिर से सोचो!')]);
              if (misses >= 2) { kids[ask.answer].classList.add('spot'); G.ui.handHint(kids[ask.answer]); }
              locked = false;
            }
          }));
        });
      }

      async function play() {
        const my = ++run;
        controls.innerHTML = '';
        host.classList.add('offstage'); host.classList.remove('center', 'point');
        props.innerHTML = '';
        await wait(150);
        host.classList.remove('offstage'); // fly in
        A().sfx('whoosh');
        await wait(550);
        for (const [k, beat] of it.beats.entries()) {
          if (my !== run) return;
          [...dots.children].forEach((d, j) => d.classList.toggle('on', j === k));
          if (beat.show) await setProps([].concat(beat.show));
          await wait(320);
          const target = props.children[beat.glow != null ? beat.glow : 0];
          // Story episodes open on a surprise: a sound (and a move) before the line, e.g. a crash or a knock.
          if (beat.pre) {
            const t2 = props.children[beat.actOn != null ? beat.actOn : 0];
            const undo = act(t2, beat.pre); A().sfx(beat.pre); await wait(A().sfxDuration(beat.pre)); undo();
            if (my !== run) return;
          }
          if (beat.act) { // a move on one item while Mitthu talks (hop into the basket, the box spits it out…)
            const t3 = props.children[beat.actOn != null ? beat.actOn : props.children.length - 1];
            if (t3 && ACT_CLS[beat.act]) { t3.classList.add(ACT_CLS[beat.act]); setTimeout(() => t3.classList.remove(ACT_CLS[beat.act]), 1600); }
          }
          const pointing = !beat.ask && !host.classList.contains('center') && target; // never point during a question
          if (pointing) { host.classList.add('point'); target.classList.add('spot'); }
          await ctx.say(beat.say);
          if (my !== run) return;
          if (beat.ask) { await askBeat(beat.ask, my); if (my !== run) return; }
          await wait(beat.sfx ? 350 : 250);
          if (beat.sfx) {
            const undo = act(target, beat.sfx);
            A().sfx(beat.sfx);
            await wait(A().sfxDuration(beat.sfx) + 150);
            if (beat.sfx !== 'whoosh') undo();
          }
          host.classList.remove('point');
          if (target) target.classList.remove('spot');
          await wait(beat.wait || 900);
        }
        if (my !== run) return;
        [...dots.children].forEach(d => d.classList.add('on'));
        // The card for the grown-up: one thing to do together at home (talking about the video is what helps most).
        if (it.parent) controls.appendChild(h('div', { class: 'parent-card' }, h('b', null, 'Mummy-papa ke liye'), h('span', null, it.parent)));
        const again = h('button', { class: 'pill replay' }, '↺ फिर से देखो');
        again.addEventListener('click', () => { A().sfx('tap'); play(); });
        controls.appendChild(again);
        nextButton(controls, () => { run++; if (lessonEl) lessonEl.classList.remove('in-video'); resolve({ right: 1, total: 1 }); });
      }
      play();
    });
  }

  /* ---------- readWord: the reading ladder (step 3 "together", step 4 "taps", step 5 "alone") ----------
   * together: tap each letter in order to hear its sound, press the engine, Mitthu blends the word aloud, then pick the picture.
   * taps:     letters can be tapped to hear their sounds; the child blends alone (the word is never said) and picks the picture.
   * alone:    letters are not tappable. Only for later lessons. */
  function readWord(stage, it, ctx) {
    return new Promise(async resolve => {
      const SND = G.ENGLISH_SND || {};
      const snd = l => it.speak ? it.speak(l) : Object.assign(A().E(SND[l] || l, 0.7), { cap: '/' + l + '/' });
      const letters = [...it.word];
      const row = h('div', { class: 'rw-tiles' + (it.mode === 'alone' ? ' still' : '') });
      const tiles = letters.map(l => { const b = h('button', { class: 'rw-tile' }, l); row.appendChild(b); return b; });
      const wrap = h('div', { class: 'rw' }, row);
      stage.appendChild(wrap);
      let busy = false, guided = it.mode === 'together', nextNeeded = 0, onAllTapped = () => {};
      const sayTile = async i => { tiles[i].classList.add('lit'); await A().speak([snd(letters[i])]); tiles[i].classList.remove('lit'); };
      tiles.forEach((b, i) => b.addEventListener('click', async () => {
        if (it.mode === 'alone' || busy) return;
        if (guided && i !== nextNeeded) { G.ui.handHint(tiles[nextNeeded]); return; }
        busy = true; A().sfx('tap'); await sayTile(i); b.classList.add('done'); busy = false;
        if (guided) { nextNeeded++; if (nextNeeded < tiles.length) G.ui.handHint(tiles[nextNeeded]); else onAllTapped(); }
      }));

      if (guided) {
        await ctx.say(it.tapSay || [A().H('हर लेटर को छुओ, और उसकी आवाज़ सुनो।')]);
        G.ui.handHint(tiles[0]);
        await new Promise(r => { onAllTapped = r; });
        const engine = h('button', { class: 'rw-engine', 'aria-label': 'Join the sounds' }, '🚂');
        wrap.appendChild(engine); pulse(engine, 'nudge');
        await ctx.say([A().H('अब इंजन दबाओ! आवाज़ें जुड़ जाएँगी।')]);
        G.ui.handHint(engine);
        await new Promise(r => engine.addEventListener('click', () => { A().sfx('whoosh'); r(); }, { once: true }));
        engine.remove();
        row.classList.add('joined');
        await A().speak(letters.map(snd)); await wait(150);
        tiles.forEach(t => t.classList.add('lit')); await A().speak([A().E(it.word + '!')]); tiles.forEach(t => t.classList.remove('lit'));
        guided = false;
      }
      const hintPlay = async () => { for (let i = 0; i < tiles.length; i++) await sayTile(i); };
      const r = await choose(stage, {
        type: 'choose', promptEl: wrap, noOptSpeaker: true, layout: it.layout,
        promptPlay: kind => { if (kind === 'hint') return hintPlay(); if (it.mode === 'taps') G.ui.handHint(tiles[0]); return Promise.resolve(); },
        say: it.say, options: it.options, answer: it.answer || it.word, hint: it.hint, model: it.model,
      }, ctx);
      resolve(r);
    });
  }

  /* ---------- tapSound: tap one big thing N times; every tap plays the sound (sound play, no right/wrong) ---------- */
  function tapSound(stage, it, ctx) {
    return new Promise(async resolve => {
      const n = it.n || 5;
      const btn = h('button', { class: 'bigtap' }, visual(it.visual));
      const dotsEl = h('div', { class: 'tapdots' }, Array.from({ length: n }, () => h('i')));
      const letterEl = it.letter ? h('button', { class: 'ts-letter', 'aria-label': it.letter }, it.letter) : null;
      if (letterEl) letterEl.addEventListener('click', () => btn.click());
      stage.append(h('div', { class: 'tapsound' + (letterEl ? ' with-letter' : '') }, h('div', { class: 'ts-row' }, btn, letterEl), dotsEl));
      let count = 0, busy = false, done = false;
      await ctx.say(it.say);
      const nudge = idle(5000, () => { G.ui.handHint(btn); nudge.reset(); });
      G.ui.handHint(btn);
      btn.addEventListener('click', async () => {
        if (busy || done) return;
        busy = true; nudge.reset();
        dotsEl.children[count].classList.add('on'); count++;
        if (it.sfx) A().sfx(it.sfx);
        btn.classList.remove('beat'); void btn.offsetWidth; btn.classList.add('beat');
        if (letterEl) { letterEl.classList.remove('throb'); void letterEl.offsetWidth; letterEl.classList.add('throb'); }
        await A().speak(it.sound);
        busy = false;
        if (count >= n) {
          done = true; nudge.stop(); btn.classList.add('dance'); A().sfx('cheer'); G.ui.confetti(stage);
          await ctx.say(it.after || [A().H(pick(PRAISE))]);
          await wait(300); resolve({ right: 1, total: 1 });
        }
      });
    });
  }

  /* ---------- exploreAll: every card is right; tap each to hear it (exposure before any choice) ---------- */
  function exploreAll(stage, it, ctx) {
    return new Promise(async resolve => {
      const grid = h('div', { class: 'options opts-' + it.items.length + ' explore' });
      let left = it.items.length, busy = false;
      const cards = it.items.map(o => {
        // A group shows its number once heard ("2"), not a tick; other cards still get a tick.
        const mark = o.mark != null ? o.mark : o.group ? o.group.n : null;
        const b = h('button', { class: 'opt' + (mark != null ? ' numbered' : '') }, visual(o), mark != null ? h('span', { class: 'ex-num' }, String(mark)) : null);
        b.addEventListener('click', async () => {
          if (busy) return;
          busy = true; nudge.reset(); A().sfx('tap'); pulse(b, 'bounce');
          await A().speak(o.say);
          if (!b.classList.contains('right')) { b.classList.add('right'); G.ui.burst(b); left--; }
          busy = false;
          if (!left) { nudge.stop(); await ctx.say(it.after || [A().H(pick(PRAISE))]); resolve({ right: 1, total: 1 }); }
        });
        grid.appendChild(b); return b;
      });
      stage.appendChild(grid);
      const nudge = idle(6000, () => { const c = cards.find(x => !x.classList.contains('right')); if (c) G.ui.handHint(c); nudge.reset(); });
      await ctx.say(it.say);
      G.ui.handHint(cards[0]);
    });
  }

  /* ---------- funBeat: a short celebration between rounds (every 4-5 items) ---------- */
  function funBeat(stage, it, ctx) {
    return new Promise(async resolve => {
      const m = G.ui.mitthu('lg');
      stage.appendChild(h('div', { class: 'funbeat' }, h('div', { class: 'fb-mit dance' }, m), it.e ? h('div', { class: 'fb-e' }, pic(it.e)) : null));
      A().sfx(it.sfx || 'cheer'); G.ui.confetti(stage);
      await A().speak(it.say || [A().H('वाह! तुम तो कमाल हो!')]);
      await wait(500); resolve({ right: 1, total: 1 });
    });
  }

  /* ---------- bubblePop: pop only the target letters; others float away saying their own sound (no fail) ---------- */
  function bubblePop(stage, it, ctx) {
    return new Promise(async resolve => {
      const SND = G.ENGLISH_SND || {};
      const snd = l => it.speak ? it.speak(l) : Object.assign(A().E(SND[l] || l, 0.7), { cap: '/' + l + '/' });
      const area = h('div', { class: 'bubbles' });
      const counter = h('div', { class: 'bub-count' });
      stage.append(counter, area);
      const letters = shuffle(Array(it.targets).fill(it.letter).concat(it.others));
      const cells = shuffle(Array.from({ length: 12 }, (_, i) => i)).slice(0, letters.length);
      let popped = 0;
      const drawCount = () => { counter.textContent = ''; for (let i = 0; i < it.targets; i++) counter.appendChild(h('i', { class: i < popped ? 'on' : '' })); };
      drawCount();
      const els = letters.map((l, i) => {
        const c = cells[i], col = c % 3, row = Math.floor(c / 3);
        const b = h('button', { class: 'bub', style: { left: (6 + col * 31 + Math.random() * 6) + '%', top: (4 + row * 24 + Math.random() * 5) + '%', '--fd': (Math.random() * 2).toFixed(2) + 's' } }, l);
        b.addEventListener('click', () => {
          if (b.classList.contains('popped')) return;
          nudge.reset();
          if (l === it.letter) {
            b.classList.add('popped'); A().sfx('pop'); A().speak([snd(l)]); popped++; drawCount();
            setTimeout(() => b.remove(), 400);
            if (popped >= it.targets) { nudge.stop(); setTimeout(async () => { G.ui.confetti(stage); await praise(ctx); resolve({ right: 1, total: 1 }); }, 450); }
          } else { b.classList.remove('wob'); void b.offsetWidth; b.classList.add('wob'); A().speak([snd(l)]); }
        });
        area.appendChild(b); return { b, l };
      });
      const nudge = idle(6000, () => { const t = els.find(x => x.l === it.letter && !x.b.classList.contains('popped')); if (t) G.ui.handHint(t.b); nudge.reset(); });
      await ctx.say(it.say);
    });
  }

  /* ---------- lookAround: find the thing in your own home (off-screen), then tap "found it" ---------- */
  function lookAround(stage, it, ctx) {
    return new Promise(async resolve => {
      // Changes V1: calm and simple — one picture of what to find at home, one big "found it" button, a quiet "not now".
      const found = h('button', { class: 'big-btn green look-found', 'aria-label': 'Mil gaya' }, G.ui.icon('check'));
      const later = h('button', { class: 'link-btn look-later' }, 'अभी नहीं');
      stage.appendChild(h('div', { class: 'look look2' },
        h('div', { class: 'look-card' }, h('span', { class: 'look-tag' }, G.art.el('🏠'), h('b', null, 'घर में ढूँढो')), h('div', { class: 'look-pic' }, visual(it.visual))),
        h('div', { class: 'look-side' }, found, h('span', { class: 'look-label' }, 'मिल गया!'), later)));
      const go = async yes => {
        found.disabled = later.disabled = true;
        if (yes) { A().sfx('cheer'); G.ui.confetti(stage); await ctx.say(it.after || [A().H('शाबाश!')]); }
        resolve({ right: 1, total: 1 });
      };
      found.addEventListener('click', () => go(true));
      later.addEventListener('click', () => go(false));
      await ctx.say(it.say);
      G.ui.handHint(found);
    });
  }

  /* ---------- slideRead: drag the car under the word; each letter lights up and its sound plays as the car passes ----------
   * Research: connected, stretched sounds ("mmmaaad") beat separated ones (Gonzalez-Frey & Ehri 2021); build up two sounds
   * at a time (successive blending); show the picture only after the child has read (Samuels).
   * mode 'build': first 2 letters, then the 3rd joins; Mitthu says the word fast; the picture is revealed.
   * mode 'read':  slide (stretched sounds), then look-alike pictures appear; the word is never said.
   * mode 'check': slide plays each sound short and apart; the child joins them alone.
   * noPics: just read (2-letter warm-ups like "am"). */
  function slideRead(stage, it, ctx) {
    return new Promise(async resolve => {
      const SL = G.ENGLISH_SND_LONG || {}, SN = G.ENGLISH_SND || {};
      const sep = it.mode === 'check';
      const snd = l => Object.assign(A().E(sep ? (SN[l] || l) : (SL[l] || SN[l] || l), sep ? 0.7 : 0.8), { cap: '/' + l + '/' });
      const letters = [...it.word];
      const row = h('div', { class: 'rw-tiles sr-tiles' });
      const tiles = letters.map(l => { const t = h('span', { class: 'rw-tile' }, l); row.appendChild(t); return t; });
      const car = h('div', { class: 'sr-car', 'aria-label': 'Drag the car' }, '🚗');
      const road = h('div', { class: 'sr-road' }, h('i', { class: 'sr-flag' }, '🏁'), car);
      const pic = h('div', { class: 'sr-pic' });
      const wrap = h('div', { class: 'rw sr' }, pic, row, road);
      stage.appendChild(wrap);
      let visible = it.mode === 'build' ? 2 : letters.length;
      const setVisible = () => tiles.forEach((t, i) => t.classList.toggle('sr-hidden', i >= visible));
      setVisible();

      const sl = { passed: -1, dragging: false, auto: false, done: false, waiters: [] };
      const reset = () => { sl.passed = -1; car.style.left = '0px'; tiles.forEach(t => t.classList.remove('lit')); };
      function moveTo(x) {
        const r = road.getBoundingClientRect();
        const cx = Math.max(r.left, Math.min(x, r.right - 40));
        car.style.left = (cx - r.left) + 'px';
        const carMid = cx + 20;
        const cs = tiles.slice(0, visible).map(t => { const b = t.getBoundingClientRect(); return b.left + b.width / 2; });
        while (sl.passed + 1 < cs.length && carMid >= cs[sl.passed + 1]) {
          sl.passed++; tiles[sl.passed].classList.add('lit');
          A().speak([snd(letters[sl.passed])], { queue: !sep });
        }
        if (sl.passed === cs.length - 1 && cx >= r.right - 44) complete();
      }
      function complete() {
        if (sl.done) return; sl.done = true; sl.dragging = false;
        const ws = sl.waiters.splice(0);
        setTimeout(async () => { await A().whenIdle(); await wait(200); reset(); sl.done = false; ws.forEach(f => f()); }, 250);
      }
      const waitSlide = () => new Promise(r => sl.waiters.push(r));
      async function autoSlide(ms) {
        sl.auto = true; reset();
        const r = road.getBoundingClientRect(), t0 = performance.now();
        const done = waitSlide();
        await new Promise(fin => {
          const step = t => { const p = Math.min(1, (t - t0) / ms); moveTo(r.left + p * r.width); if (p < 1 && !sl.done) requestAnimationFrame(step); else fin(); };
          requestAnimationFrame(step);
        });
        await done; sl.auto = false;
      }
      car.addEventListener('pointerdown', e => { if (sl.auto || sl.done) return; try { car.setPointerCapture(e.pointerId); } catch (_) { /* synthetic events */ } sl.dragging = true; reset(); car.classList.add('held'); });
      car.addEventListener('pointermove', e => { if (sl.dragging) moveTo(e.clientX - 20); });
      car.addEventListener('pointerup', () => {
        car.classList.remove('held');
        if (!sl.dragging) return; sl.dragging = false;
        if (!sl.done) { reset(); A().speak([A().H('पूरी सड़क तक खींचो! 🏁')]); }
      });

      // 1. the child slides
      await ctx.say(it.say || [A().H('गाड़ी को झंडे तक खींचो, और आवाज़ें सुनो!')]);
      const nudge = idle(6000, () => { G.ui.handHint(car); nudge.reset(); });
      G.ui.handHint(car);
      await waitSlide();
      if (it.mode === 'build') { // successive blending: the third letter joins
        visible = letters.length; setVisible(); tiles[visible - 1].classList.add('sr-join'); A().sfx('pop');
        await ctx.say([A().H('अब एक और आवाज़ जुड़ी! फिर से खींचो।')]);
        G.ui.handHint(car);
        await waitSlide();
        nudge.stop();
        tiles.forEach(t => t.classList.add('lit'));
        await A().speak([A().H('जल्दी से बोलो:'), A().E(it.word + '!'), A().E(it.word + '!')]);
        tiles.forEach(t => t.classList.remove('lit'));
      }
      nudge.stop();
      if (it.mode === 'build' || it.noPics) {
        if (it.pic) { pic.appendChild(visual({ e: it.pic, big: true })); pic.classList.add('show'); A().sfx('correct'); }
        await ctx.say(it.after || [A().H(pick(PRAISE))]);
        await wait(400); return resolve({ right: 1, total: 1 });
      }
      // 2. look-alike pictures appear only after reading
      const r = await choose(stage, {
        type: 'choose', promptEl: wrap, noOptSpeaker: true, options: it.options, answer: it.word,
        promptPlay: kind => kind === 'hint' ? autoSlide(2600) : Promise.resolve(),
        say: it.ask || [A().H('तुमने क्या पढ़ा? उसकी पिक्चर छुओ।')],
        hint: [A().H('देखो, गाड़ी धीरे-धीरे चलेगी:')],
        model: letters.map(l => snd(l)).concat([A().E(it.word + '!'), A().H('इसे छुओ!')]),
      }, ctx);
      resolve(r);
    });
  }

  /* ---------- tapAlong (song: tap the thing as it's named) ---------- */
  function tapAlong(stage, it, ctx) {
    return new Promise(async resolve => {
      const row = h('div', { class: 'tapalong' + (it.compact ? ' compact' : '') });
      const els = it.items.map((s, i) => {
        const b = h('button', { class: 'ta' }, visual(s), it.numbered ? h('span', { class: 'ta-num' }, String(i + 1)) : null);
        b.addEventListener('click', () => { A().sfx('pop'); pulse(b, 'bounce'); }); row.appendChild(b); return b;
      });
      stage.appendChild(row);
      await ctx.say(it.say || [A().H('गाने के साथ छुओ!')]);
      for (let r = 0; r < (it.rounds || 1); r++) {
        for (const [i, s] of it.items.entries()) {
          if (r === 0) els[i].classList.add('counted'); // its number shows on top and stays
          els[i].classList.add('hl'); await A().speak(s.say, { pause: 150 }); els[i].classList.remove('hl');
        }
      }
      nextButton(stage, () => resolve({ right: 1, total: 1 }));
    });
  }

  G.activities = { choose, slideRead, readWord, tapSound, exploreAll, funBeat, bubblePop, lookAround, countTap, flash, match, sort, order, trace, syllables, breathe, scene, tapAlong, visual, dots, DIGITS,
    _: { pic, group, hand, praise, soft, idle, visual } };
})(window.G);
