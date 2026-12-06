/* Grammar, Age 5 (research Dec 2026: teach the pattern from 4, name it at 8).
 * At age 5 grammar is fully implicit: no grammar words, no corrections. Each English unit carries ONE sentence pattern,
 * and each lesson adds two steps:
 *   1. a sentence chant: the child taps a picture and Mitthu says the whole sentence with that word in it
 *      ("This is a mango." / "This is an apple." / "I can jump!"), then the chant runs once more, all together;
 *   2. listen and pick: one question where the grammar decides the answer —
 *      unit L1 one or many ("Show me the mangoes." vs "Show me a mango."), unit L3 in / on / under.
 * Plan: sheet tab "Grammar (Age 4–8)". Loaded after abc.js; adds the steps to each built English lesson. */
window.G = window.G || {};
(function (G) {
  const { h, wait } = G.ui;
  const A = () => G.audio;
  const X = () => G.activities._;
  const E = t => A().E(t), H = t => A().H(t);

  /* ---------- sentenceChant ----------  it: { frame: 'This is a ___.', items: [{ e, word, line }], say } */
  function sentenceChant(stage, it, ctx) {
    return new Promise(async resolve => {
      const [pre, post] = it.frame.split('___');
      const blank = h('span', { class: 'sc-blank' }, '?');
      const strip = h('div', { class: 'sc-strip' }, h('span', null, pre.trim()), blank, post.trim() ? h('span', null, post.trim()) : null);
      const row = h('div', { class: 'sc-row' });
      let left = it.items.length, finishing = false;
      const cards = it.items.map(o => {
        const b = h('button', { class: 'sc-card', 'aria-label': o.word }, X().visual({ e: o.e }), h('span', { class: 'sc-word' }, o.word));
        b.addEventListener('click', async () => {
          // a new tap never waits: it cuts the sentence that is playing and says this one
          if (finishing) return; nudge.reset();
          A().sfx('pop'); cards.forEach(c => c.classList.remove('hl')); b.classList.add('hl');
          blank.textContent = o.fill || o.word; blank.classList.add('filled');
          const first = !b.classList.contains('done');
          if (first) { b.classList.add('done'); left--; }
          const completes = first && left === 0;   // only the tap that completes the set starts the finale
          if (completes) finishing = true;
          await A().speak([E(o.line)]);
          if (completes) {
            nudge.stop(); await wait(300);
            // all together, once more: the pattern heard again and again
            await ctx.say([H('अब सब एक साथ!')]);
            for (const [i, c] of cards.entries()) {
              const o2 = it.items[i]; c.classList.add('hl'); blank.textContent = o2.fill || o2.word;
              await A().speak([E(o2.line)], { pause: 120 }); c.classList.remove('hl');
            }
            G.ui.mitthuMood && G.ui.mitthuMood('happy'); A().sfx('cheer');
            X().praise ? await X().praise(ctx) : null;
            resolve({ right: 1, total: 1 });
          }
        });
        row.appendChild(b); return b;
      });
      stage.appendChild(h('div', { class: 'sc' }, strip, row));
      const nudge = X().idle(7000, () => { const c = cards.find(x => !x.classList.contains('done')); if (c) G.ui.handHint(c); nudge.reset(); });
      await ctx.say(it.say);
      const first = cards.find(x => !x.classList.contains('done')); if (first && left === it.items.length) G.ui.handHint(first);
    });
  }
  G.activities.sentenceChant = sentenceChant;

  /* ---------- the plan for the built units ---------- */
  // Unit L1 (Mera ghar): "This is a ___."  ·  one or many
  const L1 = {
    'L1.1': { chant: [['🥭', 'mango', 'This is a mango.'], ['🐭', 'mouse', 'This is a mouse.'], ['🌙', 'moon', 'This is the moon.']], many: ['🥭', 'mango', 'mangoes'] },
    'L1.2': { chant: [['🍎', 'apple', 'This is an apple.'], ['🐜', 'ant', 'This is an ant.'], ['🏹', 'arrow', 'This is an arrow.']], many: ['🍎', 'apple', 'apples'] },
    'L1.3': { chant: [['🥭', 'mango', 'This is a mango.'], ['🍎', 'apple', 'This is an apple.'], ['🐜', 'ant', 'This is an ant.']], many: ['🐜', 'ant', 'ants'] },
    'L1.4': { chant: [['🍅', 'tomato', 'This is a tomato.'], ['🐯', 'tiger', 'This is a tiger.'], ['🧸', 'teddy', 'This is a teddy.']], many: ['🍅', 'tomato', 'tomatoes'] },
    'L1.5': { chant: [['🧸', 'teddy', 'This is a teddy.'], ['🍎', 'apple', 'This is an apple.'], ['🐯', 'tiger', 'This is a tiger.']], many: ['🧸', 'teddy', 'teddies'] },
  };
  // Unit L3 (Jaanwar): "I can ___!"  ·  in / on / under
  const CAN = { jump: ['🐸', 'I can jump!'], run: ['🐶', 'I can run!'], swim: ['🐟', 'I can swim!'], fly: ['🐦', 'I can fly!'] };
  const L3 = {
    'L3.1': { can: ['jump', 'run', 'swim'], pos: ['🦆', 'duck', 'on'] },
    'L3.2': { can: ['swim', 'fly', 'jump'], pos: ['🐙', 'octopus', 'in'] },
    'L3.3': { can: ['run', 'jump', 'fly'], pos: ['🐶', 'dog', 'under'] },
    'L3.4': { can: ['fly', 'run', 'swim'], pos: ['🐐', 'goat', 'under'] },
    'L3.5': { can: ['jump', 'swim', 'fly', 'run'], pos: ['🦆', 'duck', 'in'] },
  };

  function chantStep(frame, items, intro) {
    return { type: 'sentenceChant', frame, items: items.map(([e, word, line, fill]) => ({ e, word, line, fill })),
      say: [H('मिट्ठू के साथ बोलो! हर तस्वीर को छुओ।'), E(intro)] };
  }
  // one or many: the -s / "a" decides, not a number word. Alternates per lesson so both forms are heard.
  function manyStep(e, one, many, wantMany) {
    const a1 = /^[aeiou]/.test(one) ? 'an' : 'a', A1 = a1 === 'an' ? 'An' : 'A'; // heard, never named, at age 5
    return { type: 'choose', noOptSpeaker: true,
      say: [E(wantMany ? `Show me the ${many}.` : `Show me ${a1} ${one}.`)],
      hint: [H('फिर से सुनो:'), E(wantMany ? `the ${many}` : `${a1} ${one}`)],
      options: [{ id: 'one', e }, { id: 'many', group: { e, n: 3 } }],
      answer: wantMany ? 'many' : 'one',
      after: [E(wantMany ? `Yes! The ${many}.` : `Yes! ${A1} ${one}.`)] };
  }
  function posStep(e, name, where) {
    const opts = ['in', 'on', 'under'].map(p => ({ id: p, pos: p, a: e }));
    return { type: 'choose', noOptSpeaker: true,
      say: [E(`The ${name} is ${where} the box.`), H('कौन-सी तस्वीर?')],
      hint: [H('फिर से सुनो:'), E(`${where} the box`)],
      options: G.ui.shuffle(opts), answer: where,
      after: [E(`Yes! The ${name} is ${where} the box.`)] };
  }

  Object.entries(L1).forEach(([id, p], k) => {
    const L = G.LESSONS[id]; if (!L || !L.practice) return;
    L.practice.unshift(chantStep('This is ___', p.chant.map(([e, w, line]) => [e, w, line, line.replace(/^This is /, '').replace(/\.$/, '')]), 'This is…'),
      manyStep(p.many[0], p.many[1], p.many[2], k % 2 === 0));
  });
  Object.entries(L3).forEach(([id, p]) => {
    const L = G.LESSONS[id]; if (!L || !L.practice) return;
    L.practice.unshift(chantStep('I can ___!', p.can.map(v => [CAN[v][0], v, CAN[v][1]]), 'I can…'),
      posStep(p.pos[0], p.pos[1], p.pos[2]));
  });
})(window.G);
