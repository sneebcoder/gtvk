/* Activity lab — a testing screen: every activity type as ONE playable step, so the team can try each type without
 * playing whole lessons. Each tile takes a real step from a real lesson (so it always matches what children see).
 * Open with ?lab or #lab, the "Activity lab" button in the grown-ups' settings, or the separate lab build (GTV_LAB). */
window.G = window.G || {};
(function (G) {
  const { h } = G.ui;
  const A = () => G.audio;

  const stepsOf = id => { const L = G.LESSONS[id] || {}; return [].concat(L.warmup || [], L.intro || [], L.practice || [], L.check || []); };
  const find = (id, pred) => stepsOf(id).find(pred);

  /* [section, [ { name, what, icon, from (lesson id), get() } ]] */
  const SECTIONS = [
    ['Ginti: banao (naye)', '#F59A58', [
      { name: 'Banao', what: 'Mitthu ko 2 aam do: plate par rakho, phir hara button', icon: '🥭', from: 'N1.1',
        get: () => find('N1.1', s => s.type === 'make' && !s.start && s.label == null && s.mode !== 'tray') },
      { name: 'Number se banao', what: 'Plate par likha number: utne rakho', icon: '🍎', from: 'N1.4',
        get: () => find('N1.4', s => s.type === 'make' && s.label != null) },
      { name: 'Mitthu ki galti', what: 'Plate par galat number: theek karo', icon: '🦜', from: 'N1.1',
        get: () => find('N1.1', s => s.type === 'make' && s.start) },
      { name: 'Laddoo dabba', what: '5 khaano ka dabba: 3 laddoo rakho', icon: '🟠', from: 'N1.5',
        get: () => find('N1.5', s => s.type === 'make' && s.mode === 'tray') },
      { name: 'Ungli uthao', what: 'Cheezein dekho, utni ungliyan uthao', icon: '✋', from: 'N1.1',
        get: () => find('N1.1', s => s.type === 'raise' && s.prompt) },
      { name: 'Ungli uthao: suno', what: 'Number suno, utni ungliyan uthao', icon: '👂', from: 'N1.1',
        get: () => find('N1.1', s => s.type === 'raise' && !s.prompt) },
      { name: 'Suno aur bajao', what: 'Mitthu dhol bajata hai, tum utni baar bajao', icon: '🥁', from: 'N1.1',
        get: () => find('N1.1', s => s.type === 'beats') },
    ]],
    ['Meri Duniya: khel (naye)', '#6CC283', [
      { name: 'Rang bharo', what: 'Rang chuno, phir cheez ko rango; aakhir mein apni marzi', icon: '🎨', from: 'P1.1',
        get: () => find('P1.1', s => s.type === 'paint' && s.free) },
      { name: 'Gubbare phodo', what: 'Sirf green gubbare phodo (4 rang)', icon: '🎈', from: 'P1.2',
        get: () => find('P1.2', s => s.type === 'balloons' && s.colors.length === 4) },
      { name: 'Rang milao', what: 'Blue + yellow = green', icon: '🪣', from: 'P1.2',
        get: () => find('P1.2', s => s.type === 'mix') },
      { name: 'Chehra banao', what: 'Eyes, nose, mouth, ears lagao', icon: '👀', from: 'P1.5',
        get: () => find('P1.5', s => s.type === 'place' && !s.order) },
      { name: 'Photo wall', what: 'Parivaar ko photo mein lagao', icon: '👵', from: 'P1.4',
        get: () => find('P1.4', s => s.type === 'place' && !s.order) },
      { name: 'Jasoos', what: 'Rasoi mein saari yellow cheezein dhoondo', icon: '🔍', from: 'P1.1',
        get: () => find('P1.1', s => s.type === 'hunt') },
      { name: 'Jasoos: parivaar', what: 'Brother aur sister dhoondo', icon: '👧', from: 'P1.4',
        get: () => find('P1.4', s => s.type === 'hunt') },
      { name: 'Mitthu kehta hai', what: 'Touch your nose! (apne shareer par)', icon: '👃', from: 'P1.5',
        get: () => find('P1.5', s => s.type === 'simon') },
    ]],
    ['Jawab wale khel (purane)', '#5AA7E8', [
      { name: 'Sahi wala chhuo', what: '4 mein se sahi chuno', icon: '👆', from: 'P1.2',
        get: () => find('P1.2', s => s.type === 'choose' && s.layout === 'grid') },
      { name: 'Haan ya na', what: 'Mitthu sahi hai? 👍 / 👎', icon: '👍', from: 'P1.5',
        get: () => find('P1.5', s => s.type === 'choose' && (s.options || []).some(o => o.id === 'up')) },
      { name: 'Jhat se batao', what: 'Ek pal dekho, kitne the?', icon: '⚡', from: 'N1.1',
        get: () => find('N1.1', s => s.type === 'flash') },
      { name: 'Jodi milao', what: 'Rang ko cheez se milao', icon: '🧩', from: 'P1.3',
        get: () => find('P1.3', s => s.type === 'match') },
      { name: 'Tokri mein daalo', what: 'Har cheez uske rang ki tokri mein', icon: '🧺', from: 'P1.3',
        get: () => find('P1.3', s => s.type === 'sort') },
      { name: 'Line se lagao', what: 'One, two, three: ek ke baad ek', icon: '🔢', from: 'N1.4',
        get: () => find('N1.4', s => s.type === 'order') },
      { name: 'Likho', what: 'Ungli se 2 likho', icon: '✏️', from: 'N1.5',
        get: () => find('N1.5', s => s.type === 'trace' && !s.demo && s.digit === '2') },
      { name: 'ABC train', what: 'Khaali dibbon mein sahi letter lagao (har lesson 2 letter aage)', icon: '🚂', from: 'L1.4',
        get: () => find('L1.4', s => s.type === 'abcTrain') },
      { name: 'ABC gaana', what: 'Letter ke naam order mein gaao', icon: '🔤', from: 'L1.4',
        get: () => find('L1.4', s => s.type === 'tapAlong' && s.items && s.items[0] && s.items[0].letter) },
      { name: 'Vaakya gaana', what: 'Tasveer chhuo, Mitthu poora sentence bolta hai (This is a mango.)', icon: '🗣️', from: 'L1.1',
        get: () => find('L1.1', s => s.type === 'sentenceChant') },
      { name: 'Ek ya bahut', what: 'Suno: "the mangoes" ya "a mango", sahi tasveer chuno', icon: '🥭', from: 'L1.1',
        get: () => find('L1.1', s => s.type === 'choose' && s.options && s.options.some(o => o.id === 'many')) },
      { name: 'In, on, under', what: 'Suno: duck box ke andar, upar ya neeche?', icon: '📦', from: 'L3.1',
        get: () => find('L3.1', s => s.type === 'choose' && s.options && s.options.some(o => o.pos)) },
      { name: 'Bulbule phodo', what: 'Sirf sahi letter wale bulbule', icon: '🫧', from: 'L1.1',
        get: () => find('L1.1', s => s.type === 'bubblePop') },
      { name: 'Gin ke chhuo', what: 'Har ek ko chhookar gino (Khel ghar)', icon: '🍪', from: 'Khel',
        get: () => ({ type: 'countTap', e: '🍪', n: 4, arr: 'scatter', ask: [A().H('कितने?')] }) },
    ]],
    ['Sikhaana (koi galat jawab nahi)', '#B488DE', [
      { name: 'Video', what: 'Dekho aur suno, beech mein ek sawaal', icon: '📺', from: 'N1.1',
        get: () => find('N1.1', s => s.type === 'scene') },
      { name: 'Ginti ka gaana', what: 'Gaane ke saath chhuo', icon: '🎵', from: 'N1.1',
        get: () => find('N1.1', s => s.type === 'tapAlong') },
      { name: 'Har ek ko chhuo', what: 'Chhuo aur suno', icon: '🌸', from: 'N1.1',
        get: () => find('N1.1', s => s.type === 'exploreAll') },
      { name: 'Awaaz chhuo', what: 'Letter ki awaaz suno', icon: '🔤', from: 'L1.1',
        get: () => find('L1.1', s => s.type === 'tapSound') },
      { name: 'Ghar mein dhoondo', what: 'Asli ghar mein dhoondo, phir chhuo', icon: '🏠', from: 'N1.1',
        get: () => find('N1.1', s => s.type === 'lookAround') },
      { name: 'Saans lo', what: 'Gubbara phulao: dheere saans', icon: '🌬️', from: 'S2.2',
        get: () => find('S2.2', s => s.type === 'breathe') },
      { name: 'Fun beat', what: 'Chhota jashn', icon: '🎉', from: 'N1.1',
        get: () => find('N1.1', s => s.type === 'funBeat') },
    ]],
  ];

  let mode = 'practice'; // 'practice' (hints, two tries) or 'check' (one try)
  const results = {};    // tile name -> "right/total"

  async function play(tiles, label) {
    const items = tiles.map(t => ({ t, a: t.get() })).filter(x => x.a);
    G.session.mode = 'kid';
    G.ui.show(root => {
      let aborted = false;
      const shell = G.engine.lessonShell(root, label, '#4DBF78', () => { aborted = true; lab(); });
      (async () => {
        for (const [i, x] of items.entries()) {
          if (aborted) return;
          const r = await G.engine.runSteps([{ phase: mode, a: x.a }], shell, () => aborted);
          if (!r || aborted) return;
          results[x.t.name] = mode === 'check' ? `${r.right}/${r.total}` : '✓';
          shell.setProgress(Math.round((i + 1) / items.length * 100));
        }
        if (!aborted) lab();
      })();
      return { cleanup() { aborted = true; } };
    });
  }

  function lab() {
    G.session.mode = 'lab';
    G.ui.show(root => {
      const pill = (id, text) => {
        const b = h('button', { class: 'lab-pill' + (mode === id ? ' on' : '') }, text);
        b.addEventListener('click', () => { mode = id; A().sfx('tap'); lab(); });
        return b;
      };
      const all = h('button', { class: 'lab-all' }, G.ui.icon('play'), h('span', null, 'Sab ek ke baad ek'));
      all.addEventListener('click', G.ui.once(() => { A().unlock(); play(SECTIONS.flatMap(s => s[2]), 'Sab khel'); }));
      const home = h('button', { class: 'round-btn', 'aria-label': 'Home' }, G.ui.icon('home'));
      home.addEventListener('click', () => G.screens.splash());
      const count = SECTIONS.reduce((n, s) => n + s[2].length, 0);
      root.appendChild(h('div', { class: 'lab' },
        h('header', { class: 'lab-top' }, home,
          h('div', { class: 'lab-title' }, h('h1', null, 'Activity lab'), h('p', null, `${count} khel, har ek ka ek sawaal`)),
          h('div', { class: 'lab-mode' }, pill('practice', 'Practice: hint milega'), pill('check', 'Check: ek try')), all),
        h('div', { class: 'lab-scroll' }, SECTIONS.map(([title, color, tiles]) =>
          h('section', { class: 'lab-sec', style: { '--sc': color } },
            h('h2', null, title, h('small', null, String(tiles.length))),
            h('div', { class: 'lab-grid' }, tiles.map(t => {
              const ok = !!t.get();
              const b = h('button', { class: 'lab-tile' + (ok ? '' : ' missing') },
                h('span', { class: 'lab-ic' }, G.art.el(t.icon)),
                h('b', null, t.name),
                h('span', { class: 'lab-what' }, t.what),
                h('span', { class: 'lab-from' }, ok ? t.from : 'nahi mila'),
                results[t.name] ? h('span', { class: 'lab-done' }, results[t.name]) : null);
              b.addEventListener('click', G.ui.once(() => { if (!ok) return; A().unlock(); A().sfx('tap'); play([t], t.name); }));
              return b;
            })))))));
    });
  }

  G.screens = Object.assign(G.screens || {}, { lab });
  G.LAB_SECTIONS = SECTIONS; // for the test player
})(window.G);
