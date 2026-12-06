/* ABC order, a little in every English lesson (user request, Dec 2026).
 * Letter SOUNDS stay the lesson's main job; alongside, each English lesson sings the ABC (letter NAMES) and plays the
 * ABC train: the range grows by two letters per lesson — a–c, a–e, a–g … a–z — and then stays at a–z with new gaps.
 * The train shows the earlier letters already in place; the child drags (or taps) only the missing few (never more than 4).
 * Loaded after the content files; it adds the two steps to each built English lesson. */
window.G = window.G || {};
(function (G) {
  const { h, wait, shake, shuffle } = G.ui;
  const A = () => G.audio;
  const X = () => G.activities._;
  const ABC = 'abcdefghijklmnopqrstuvwxyz'.split('');
  const NAME = l => A().E(l.toUpperCase());

  /* ---------- abcTrain ----------  it: { upto: n letters (a..), missing: [indexes], say } */
  function abcTrain(stage, it, ctx) {
    return new Promise(async resolve => {
      const n = it.upto, letters = ABC.slice(0, n), missing = new Set(it.missing);
      const size = n <= 8 ? 64 : n <= 13 ? 50 : 44;
      const engine = h('span', { class: 'abc-engine' }, G.art.el('🚂'));
      const cars = letters.map((l, i) => missing.has(i)
        ? h('span', { class: 'abc-car abc-slot', 'data-l': l, 'data-i': i })
        : h('span', { class: 'abc-car' }, l));
      const train = h('div', { class: 'abc-train', style: { '--car': size + 'px' } }, engine, ...cars);
      const tray = h('div', { class: 'abc-tray' });
      stage.appendChild(h('div', { class: 'abc' }, train, tray));
      let mistakes = 0, missHere = 0, locked = false;
      const empty = () => cars.filter(c => c.classList.contains('abc-slot') && !c.classList.contains('filled'));
      async function put(card, slot) {
        slot.textContent = card.dataset.l; slot.classList.add('filled'); card.classList.add('used');
        A().sfx('pop'); A().speak([NAME(card.dataset.l)]); missHere = 0;
        tray.querySelectorAll('.model').forEach(x => x.classList.remove('model'));
        if (!empty().length) {
          locked = true; await wait(500);
          // the whole train sings its letters, then toots off a little
          for (const c of cars) { c.classList.add('hl'); await A().speak([NAME(c.dataset.l || c.textContent)], { pause: 60 }); c.classList.remove('hl'); }
          train.classList.add('go'); A().sfx('cheer'); await X().praise(ctx);
          resolve({ right: !ctx.hints && mistakes ? 0 : 1, total: 1 });
        }
      }
      function miss(card, wantSlot) {
        mistakes++; missHere++; shake(card); X().soft();
        if (!ctx.hints) return;
        if (missHere >= 2 && wantSlot) {
          const right = [...tray.children].find(c => c.dataset.l === wantSlot.dataset.l && !c.classList.contains('used'));
          if (right) { right.classList.add('model'); G.ui.handHint(right, wantSlot); }
        }
      }
      shuffle([...missing]).forEach(i => {
        const l = ABC[i];
        const card = h('button', { class: 'abc-card', 'data-l': l, 'aria-label': l }, l);
        X().dragFrom(card, {
          canStart: () => !locked && !card.classList.contains('used'),
          ghost: () => h('span', { class: 'abc-card abc-ghost' }, l),
          targets: '.abc-slot:not(.filled)',
          onTap: () => { // tap: goes into the first empty car if it belongs there
            if (locked || card.classList.contains('used')) return;
            const first = empty()[0];
            if (first && first.dataset.l === l) put(card, first); else miss(card, first);
          },
          onDrop: t => {
            if (locked || !t) return;
            if (t.dataset.l === l) put(card, t); else miss(card, t);
          },
        });
        tray.appendChild(card);
      });
      await ctx.say(it.say || [A().H('ABC ट्रेन! खाली डिब्बों में सही लेटर लगाओ।')]);
      if (ctx.hints) setTimeout(() => { const f = empty()[0]; const c = f && [...tray.children].find(x => x.dataset.l === f.dataset.l); if (c && !locked && missHere === 0 && document.body.contains(c)) G.ui.handHint(c, f); }, 5000);
    });
  }
  G.activities.abcTrain = abcTrain;

  /* ---------- add the ABC song + train to each built English lesson ---------- */
  const ids = G.store ? G.store.lessonsOf('english').map(l => l.id) : [];
  ids.forEach((id, k) => {
    const L = G.LESSONS[id]; if (!L || !L.practice) return;
    const n = Math.min(26, 3 + 2 * k);
    let missing;
    if (k === 0) missing = [0, 1, 2];                                   // first time: the child builds a, b, c
    else if (n < 26) missing = [n - 2, n - 1, Math.floor(Math.random() * (n - 2))]; // the two new letters + one old
    else missing = shuffle([...Array(26).keys()]).slice(0, 4);          // whole alphabet: four gaps anywhere
    const upto = ABC[n - 1];
    const song = { type: 'tapAlong', compact: n > 10, say: [A().H('ABC गाना! साथ में गाओ:'), A().E(`A to ${upto.toUpperCase()}`)],
      items: ABC.slice(0, n).map(l => ({ letter: l, say: [NAME(l)] })) };
    const train = { type: 'abcTrain', upto: n, missing: [...new Set(missing)],
      say: [A().H('ABC ट्रेन!'), A().E(`A to ${upto.toUpperCase()}.`), A().H('खाली डिब्बों में सही लेटर लगाओ।')] };
    const at = Math.max(0, L.practice.length - 1); // just before "look around at home"
    L.practice.splice(at, 0, song, train);
  });
})(window.G);
