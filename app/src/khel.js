/* Khel ghar: endless practice games built only from skills already passed. */
window.G = window.G || {};
(function (G) {
  const { h, shuffle, pick } = G.ui;
  const A = () => G.audio;
  const { H, E } = G.audio;

  const COLORS = {
    r: { sw: '#E53935', en: 'red', hi: 'लाल', items: ['🍅', '🌶️', '🍎', '🍓'] },
    y: { sw: '#FBC02D', en: 'yellow', hi: 'पीला', items: ['🍌', '🌼', '🍋', '🌽'] },
    b: { sw: '#1E88E5', en: 'blue', hi: 'नीला', items: ['💧', '🧢', '🐳'] },
    g: { sw: '#43A047', en: 'green', hi: 'हरा', items: ['🥒', '🌿', '🥦', '🫑'] },
    k: { sw: '#212121', en: 'black', hi: 'काला', items: ['🎩', '🎱', '🕶️'] },
    w: { sw: '#FFFFFF', en: 'white', hi: 'सफ़ेद', items: ['🥛', '☁️', '🥚'] },
  };
  const FACES = [
    { p: '🎁', s: 'गोलू को तोहफ़ा मिला।', a: 'happy' }, { p: '🌧️', s: 'बारिश में खेल नहीं सकते।', a: 'sad' },
    { p: '🎂', s: 'आज परी का जन्मदिन है!', a: 'happy' }, { p: '🧸💔', s: 'गोलू का खिलौना टूट गया।', a: 'sad' },
    { p: '🐶🫓', s: 'मोती ने रोटी छीन ली।', a: 'angry' }, { p: '🍦', s: 'आइसक्रीम मिली!', a: 'happy' },
  ];
  const FACE_OPTS = [{ id: 'happy', e: '😄' }, { id: 'sad', e: '😢' }, { id: 'angry', e: '😠' }];
  const OBJ = ['🍎', '⭐', '🌸', '⚽', '🍬', '🧸', '🥭', '🍪'];

  const MEET_LETTER = { 'L1.1': 'm', 'L1.2': 'a', 'L1.4': 't', 'L3.1': 'd', 'L3.2': 'o', 'L3.4': 'g' };
  const knownLetters = () => { const k = Object.entries(MEET_LETTER).filter(([id]) => G.store.isPassed(id)).map(x => x[1]); return k.length ? k : ['m']; };
  const PIC = { m: [['🥭', 'mango'], ['🌙', 'moon'], ['🥛', 'milk']], a: [['🍎', 'apple'], ['🐜', 'ant'], ['🏹', 'arrow']], t: [['🍅', 'tomato'], ['🐯', 'tiger'], ['🧸', 'teddy']],
    d: [['🦆', 'duck'], ['🚪', 'door'], ['🥁', 'drum']], o: [['🐙', 'octopus'], ['🦦', 'otter']], g: [['🐐', 'goat'], ['🎁', 'gift'], ['🍇', 'grapes']] };
  const gen = {
    rang() {
      const learned = ['r', 'y'].concat(G.store.isPassed('P1.2') ? ['b', 'g'] : []).concat(G.store.isPassed('P1.3') ? ['k', 'w'] : []);
      const [c1, c2] = shuffle(learned).slice(0, 2);
      const items = shuffle([...COLORS[c1].items.slice(0, 3).map(e => ({ e, basket: c1 })), ...COLORS[c2].items.slice(0, 3).map(e => ({ e, basket: c2 }))]);
      return [{ type: 'sort', say: [H('हर चीज़ को उसके रंग की टोकरी में डालो।')],
        baskets: [c1, c2].map(c => ({ id: c, swatch: COLORS[c].sw, e: '🧺', cls: c === 'w' ? 'swatch-white' : '' })), items }];
    },
    gino() {
      return Array.from({ length: 4 }, () => { const n = 2 + Math.floor(Math.random() * 4); return { type: 'countTap', e: pick(OBJ), n, arr: Math.random() < 0.5 ? 'line' : 'scatter', ask: [H('कितने?')] }; });
    },
    jhat() {
      return Array.from({ length: 5 }, () => ({ type: 'flash', e: pick(OBJ), n: 1 + Math.floor(Math.random() * 3), arr: pick(['line', 'scatter']), choices: [1, 2, 3], kind: 'fingers' }));
    },
    akshar() { // find the letter: target is a letter the child has met; distractors from the age-5 order
      const snd = G.ENGLISH_SND;
      const known = knownLetters();
      return Array.from({ length: 5 }, () => {
        const k = pick(known);
        const opts = shuffle([k].concat(shuffle(['m', 'a', 't', 'd', 'o', 'g'].filter(x => x !== k)).slice(0, 2)));
        return { type: 'choose', say: [H('कौन-सा लेटर बोलता है'), Object.assign(E(snd[k], 0.7), { cap: '/' + k + '/' }), H('?')], options: opts.map(x => ({ id: x, letter: x })), answer: k, noOptSpeaker: true };
      });
    },
    pehli() { // which picture starts with this sound? (first sounds of letters already met)
      const snd = G.ENGLISH_SND;
      const known = knownLetters();
      return Array.from({ length: 5 }, () => {
        const k = pick(known);
        const yes = pick(PIC[k]);
        const no = shuffle(Object.keys(PIC).filter(x => x !== k)).slice(0, 2).map(x => pick(PIC[x]));
        return { type: 'choose', say: [H('कौन-सा'), Object.assign(E(snd[k], 0.7), { cap: '/' + k + '/' }), H('से शुरू होता है?')], speakOptions: true,
          options: shuffle([{ id: yes[1], e: yes[0], say: [E(yes[1])] }].concat(no.map(([e, w]) => ({ id: w, e, say: [E(w)] })))), answer: yes[1] };
      });
    },
    chehre() {
      return shuffle(FACES).slice(0, 4).map(f => ({ type: 'choose', prompt: { e: f.p, big: true }, say: [H(f.s + ' कैसा लग रहा है?')], options: FACE_OPTS, answer: f.a, noOptSpeaker: true }));
    },
  };

  const games = [
    { id: 'rang', e: '🎨', hi: 'रंग छाँटो', en: 'Colour sort', after: 'P1.2', color: '#27AE60' },
    { id: 'gino', e: '👆', hi: 'गिनो और छुओ', en: 'Count & tap', after: 'N2.4', color: '#F2994A' },
    { id: 'jhat', e: '⚡', hi: 'झट से बताओ', en: 'Quick look', after: 'N1.2', color: '#F2C94C' },
    { id: 'akshar', e: '🔤', hi: 'लेटर पकड़ो', en: 'Find the letter', after: 'L1.1', color: '#2F80ED' },
    { id: 'pehli', e: '👂', hi: 'पहली आवाज़', en: 'First sound', after: 'L1.3', color: '#56CCF2' },
    { id: 'chehre', e: '😄', hi: 'चेहरे पहचानो', en: 'Feelings', after: 'S1.1', color: '#9B51E0' },
  ];

  function play(id) {
    const g = games.find(x => x.id === id);
    G.ui.show(root => {
      let aborted = false;
      const shell = G.engine.lessonShell(root, `${g.e} ${g.hi}`, g.color, () => { aborted = true; G.screens.khelGhar(); });
      (async () => {
        const steps = gen[id]().map(a => ({ phase: 'practice', a }));
        const res = await G.engine.runSteps(steps, shell, () => aborted);
        if (!res || aborted) return;
        G.store.recordKhel(id, steps.length);
        G.ui.show(r2 => {
          const again = h('button', { class: 'big-btn', style: { '--c': g.color } }, '🔁 और खेलो');
          again.addEventListener('click', () => play(id));
          const back = h('button', { class: 'big-btn ghost' }, '🎮 खेल घर');
          back.addEventListener('click', () => G.screens.khelGhar());
          r2.appendChild(h('div', { class: 'result win', style: { '--subj': g.color } }, G.ui.mitthu('lg'), h('h1', null, 'वाह!'), h('div', { class: 'result-btns' }, again, back)));
          A().sfx('cheer'); A().speak([A().H('वाह! और खेलना है?')]);
        });
      })();
      return { cleanup() { aborted = true; } };
    });
  }

  G.KHEL = { games, play };
})(window.G);
