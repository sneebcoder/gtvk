/* My World (Pehchaano) — P1.1 to P1.5 */
window.G = window.G || {};
(function (G) {
  const { H, E } = G.audio;
  const C = { r: '#E53935', y: '#FBC02D', b: '#1E88E5', g: '#43A047', k: '#212121', w: '#FFFFFF' };
  const O = (id, e, extra) => Object.assign({ id, e }, extra || {});
  const S = id => ({ id, swatch: C[id], cls: id === 'w' ? 'swatch-white' : '' });
  const show = (sayEn) => ({ type: 'choose', say: [E(sayEn)], noOptSpeaker: true });
  const ask = (sayEn, options, answer, extra) => Object.assign(show(sayEn), { options, answer }, extra || {});
  const askHi = (say, options, answer, extra) => Object.assign({ type: 'choose', say: [].concat(say), noOptSpeaker: true, options, answer }, extra || {});
  // Taught words are always spoken in English; Hindi is only the glue around them.

  /* ---------- Doing games (myworld-games.js): the child uses the word, not just points at it ---------- */
  const EN = { r: 'red', y: 'yellow', b: 'blue', g: 'green', k: 'black', w: 'white' };
  const fun = (e, say) => ({ type: 'funBeat', e, say });
  // Rang bharo: a shape (pt) or a real thing (pa) to paint the asked colour. hi = the thing's name in the Hindi glue.
  const pt = (shape, hi, want) => ({ shape, want, say: [H(hi + ' को'), E(EN[want]), H('करो!')] });
  const pa = (e, hi, want) => ({ e, want, say: [H(hi + ' को'), E(EN[want]), H('करो!')] });
  const paint = (pots, items, extra) => Object.assign({ type: 'paint', pots, items,
    say: [H('पेंट का खेल! रंग को उठाओ और चीज़ पर ले जाओ।')] }, extra || {});
  // Gubbare phodo: pop only the asked colour.
  const pop = (want, colors, targets) => ({ type: 'balloons', want, colors, targets, say: [H('सिर्फ़'), E(EN[want]), H('गुब्बारे फोड़ो!')] });
  // Jasoos: find all the asked things in a picture. right/wrong: [[emoji, English name], ...]
  const jasoos = (bg, say, right, wrong) => ({ type: 'hunt', bg, say,
    things: right.map(([e, name]) => ({ e, name, right: true })).concat(wrong.map(([e, name]) => ({ e, name }))) });

  G.LESSONS = G.LESSONS || {};

  G.LESSONS['P1.1'] = {
    title: 'Red और Yellow · Red & Yellow',
    sayTitle: [E('Red'), H('और'), E('yellow')],
    winText: [H('तुमने सीखा:'), E('red'), H('और'), E('yellow!')],
    intro: [
      { type: 'scene', bg: 'kitchen', beats: [
        { show: [{ e: '🦜', big: true }], say: [H('नमस्ते {naam}! मैं मिट्ठू, तुम्हारा दोस्त। आज हम रंगों का खेल खेलेंगे!')] },
        { show: [{ e: '🍅', big: true }], say: [H('यह रंग है'), E('red.'), E('red.')] },
        { show: [{ e: '🍌', big: true }], say: [H('यह रंग है'), E('yellow.'), E('yellow.')] },
        { show: ['🍅', '🌶️', '🍎'], say: [E('Tomato, chilli, apple.'), H('सब'), E('red!')] },
        { show: ['🍌', '🌼', '🍋'], say: [E('Banana, flower, lemon.'), H('सब'), E('yellow!')] },
      ] },
      { type: 'tapAlong', say: [H('गाने के साथ छुओ!')], rounds: 1, items: [
        { e: '🍅', say: [E('red')] }, { e: '🍌', say: [E('yellow')] }, { e: '🌶️', say: [E('red')] }, { e: '🌼', say: [E('yellow')] }] },
    ],
    practice: [
      askHi([E('Red'), H('वाला दिखाओ।')], [O('r', '🍅'), O('y', '🍌')], 'r'),
      paint(['r', 'y'], [pa('🍅', 'टमाटर', 'r'), pa('🍌', 'केले', 'y'), pt('kite', 'पतंग', 'r'), pt('balloon', 'गुब्बारे', 'y')], { free: true }),
      pop('r', ['r', 'y'], 5),
      fun('🎉', [H('वाह! तुम तो रंगों के उस्ताद हो!')]),
      jasoos('kitchen', [H('जासूस बनो! रसोई में सारी'), E('yellow'), H('चीज़ें ढूँढो!')],
        [['🍌', 'banana'], ['🍋', 'lemon'], ['🌽', 'corn']], [['🍅', 'tomato'], ['🌶️', 'chilli'], ['🍎', 'apple'], ['🍓', 'strawberry']]),
    ],
    check: [
      ask('Show me red.', [O('y', '🌼'), O('r', '🍓'), O('g', '🥒')], 'r'),
      paint(['r', 'y'], [pt('cap', 'टोपी', 'y'), pt('car', 'गाड़ी', 'r')], { say: null }),
      pop('y', ['r', 'y'], 3),
    ],
    easier: {
      practice: [
        askHi([E('Red'), H('वाला दिखाओ।')], [O('r', '🍅'), O('y', '🍌')], 'r'),
        paint(['r', 'y'], [pa('🍅', 'टमाटर', 'r'), pa('🍌', 'केले', 'y')], { free: true }),
        pop('r', ['r', 'y'], 3),
        ask('Show me yellow.', [O('y', '🌼'), O('r', '🌶️')], 'y'),
      ],
      check: [
        ask('Show me red.', [O('y', '🌼'), O('r', '🍓')], 'r'),
        ask('Show me yellow.', [O('r', '🌶️'), O('y', '🍋')], 'y'),
        paint(['r', 'y'], [pt('kite', 'पतंग', 'r')], { say: null }),
      ],
    },
    ghar: { say: [H('अब घर में ढूँढो: तीन'), E('red'), H('चीज़ें और तीन'), E('yellow'), H('चीज़ें! मम्मी-पापा के साथ मिलकर बोलो:'), E('red'), H('और'), E('yellow.')],
      text: 'Ghar mein 3 laal aur 3 peeli cheezein dhoondhiye. Har cheez ko chhookar saath mein boliye: "red", "yellow".' },
    note: 'laal (red) aur peela (yellow) rang angrezi mein pehchaane',
    cando: 'Red aur yellow rang pehchaanna',
  };

  G.LESSONS['P1.2'] = {
    title: 'Blue और Green · Blue & Green',
    sayTitle: [E('Blue'), H('और'), E('green')],
    winText: [H('तुमने सीखा:'), E('blue'), H('और'), E('green!')],
    warmup: [ask('Show me red.', [O('y', '🍌'), O('r', '🍅')], 'r')],
    intro: [
      { type: 'scene', bg: 'garden', beats: [
        { show: [{ e: '💧', big: true }], say: [H('यह रंग है'), E('blue.'), E('blue.')] },
        { show: [{ e: '🦜', big: true }], say: [H('और देखो मुझे! मेरा रंग है'), E('green.'), E('green.')] },
        { show: ['💧', '🧢', '🐳'], say: [E('Water drop, cap, whale.'), H('सब'), E('blue!')] },
        { show: ['🥒', '🌿', '🥦'], say: [E('Cucumber, leaf, broccoli.'), H('सब'), E('green!')] },
      ] },
      { type: 'tapAlong', say: [H('गाने के साथ छुओ!')], items: [
        { e: '💧', say: [E('blue')] }, { e: '🥒', say: [E('green')] }, { e: '🧢', say: [E('blue')] }, { e: '🌿', say: [E('green')] }] },
    ],
    practice: [
      askHi([E('Blue'), H('वाला दिखाओ।')], [O('b', '💧'), O('g', '🌿')], 'b'),
      { type: 'mix', a: 'b', b: 'y', result: 'g', say: [H('जादू देखो! दो रंग मिलाकर नया रंग बनाते हैं।')] },
      paint(['r', 'y', 'b', 'g'], [pa('🐳', 'व्हेल', 'b'), pa('🥒', 'खीरे', 'g'), pt('umbrella', 'छाते', 'b'), pt('kite', 'पतंग', 'g')], { free: true }),
      fun('🎉', [H('वाह! अब तुम चार रंग जानते हो!')]),
      pop('g', ['g', 'b', 'y', 'r'], 5),
      jasoos('room', [H('जासूस बनो! कमरे में सारी'), E('blue'), H('चीज़ें ढूँढो!')],
        [['🧢', 'cap'], ['💧', 'water'], ['🐳', 'whale']], [['🥒', 'cucumber'], ['🫑', 'capsicum'], ['🍌', 'banana'], ['🍅', 'tomato']]),
    ],
    check: [
      ask('Show me blue.', [O('r', '🍓'), O('y', '🍋'), O('b', '🧢'), O('g', '🥒')], 'b', { layout: 'grid' }),
      paint(['r', 'y', 'b', 'g'], [pt('shirt', 'शर्ट', 'g'), pt('balloon', 'गुब्बारे', 'y')], { say: null }),
      pop('b', ['g', 'b', 'y', 'r'], 3),
    ],
    easier: {
      practice: [
        askHi([E('Blue'), H('वाला दिखाओ।')], [O('b', '💧'), O('g', '🌿')], 'b'),
        { type: 'mix', a: 'b', b: 'y', result: 'g', say: [H('जादू देखो! दो रंग मिलाकर नया रंग बनाते हैं।')] },
        paint(['b', 'g'], [pa('🐳', 'व्हेल', 'b'), pa('🥒', 'खीरे', 'g')], { free: true }),
        pop('g', ['g', 'b'], 3),
      ],
      check: [
        ask('Show me blue.', [O('b', '🧢'), O('g', '🥒')], 'b'),
        ask('Show me green.', [O('r', '🍎'), O('g', '🌿')], 'g'),
        ask('Show me blue.', [O('b', '💧'), O('y', '🍌')], 'b'),
      ],
    },
    ghar: { say: [H('मम्मी-पापा के साथ बाहर देखो!'), E('Sky'), H('दिखाओ और बोलो'), E('blue.'), E('Leaf'), H('दिखाओ और बोलो'), E('green.')],
      text: 'Bachche ke saath aasmaan aur patte dikhaiye aur saath mein boliye: "blue", "green".' },
    note: 'neela (blue) aur hara (green) rang pehchaane',
    cando: 'Blue aur green rang pehchaanna',
    khel: 'rang',
  };

  G.LESSONS['P1.3'] = {
    title: 'Black और White · Black & White',
    sayTitle: [E('Black'), H('और'), E('white')],
    winText: 'अब तुम छह रंग जानते हो!',
    warmup: [ask('Show me green.', [O('g', '🌿'), O('r', '🍅')], 'g')],
    intro: [
      { type: 'scene', bg: 'room', beats: [
        { show: [{ swatch: C.k }], say: [H('यह रंग है'), E('black.'), E('black.')] },
        { show: ['🎩', '🎱', '🕶️'], say: [E('Hat, ball, glasses.'), H('सब'), E('black!')] },
        { show: [{ swatch: C.w, cls: 'swatch-white' }], say: [H('यह रंग है'), E('white.'), E('white.')] },
        { show: ['🥛', '☁️', '🥚'], say: [E('Milk, cloud, egg.'), H('सब'), E('white!')] },
      ] },
    ],
    practice: [
      askHi([E('White'), H('वाला दिखाओ।')], [O('w', '🥛'), O('k', '🎩')], 'w'),
      paint(['r', 'y', 'b', 'g', 'k', 'w'], [pt('cat', 'बिल्ली', 'k'), pt('shirt', 'शर्ट', 'w'), pt('cap', 'टोपी', 'k'), pt('kite', 'पतंग', 'w')], { free: true }),
      pop('k', ['k', 'w', 'r', 'b'], 4),
      fun('🎉', [H('वाह! छह रंग, सब तुम्हारे!')]),
      { type: 'match', say: [H('हर रंग को उसकी चीज़ से मिलाओ। पहले बाईं तरफ़ छुओ, फिर दाईं तरफ़।')],
        pairs: [[S('r'), { e: '🍅' }], [S('b'), { e: '💧' }], [S('k'), { e: '🎩' }], [S('w'), { e: '🥛' }]] },
      { type: 'sort', say: [H('हर चीज़ को उसके रंग की टोकरी में डालो।')],
        baskets: [{ id: 'k', swatch: C.k, e: '🧺' }, { id: 'w', swatch: C.w, cls: 'swatch-white', e: '🧺' }, { id: 'g', swatch: C.g, e: '🧺' }],
        items: [{ e: '🎩', basket: 'k' }, { e: '🥛', basket: 'w' }, { e: '🥒', basket: 'g' }, { e: '☁️', basket: 'w' }, { e: '🎱', basket: 'k' }, { e: '🌿', basket: 'g' }] },
    ],
    check: [
      ask('Show me black.', ['r', 'y', 'b', 'g', 'k', 'w'].map(S), 'k', { layout: 'grid' }),
      paint(['r', 'y', 'b', 'g', 'k', 'w'], [pt('umbrella', 'छाते', 'w'), pt('car', 'गाड़ी', 'b')], { say: null }),
      pop('w', ['k', 'w', 'y', 'g'], 3),
    ],
    easier: {
      check: [
        ask('Show me black.', ['k', 'w', 'y'].map(S), 'k'),
        ask('Show me white.', ['r', 'w', 'k'].map(S), 'w'),
        ask('Show me blue.', ['b', 'g', 'y'].map(S), 'b'),
      ],
    },
    ghar: { say: [H('कपड़े तह करते समय, मम्मी-पापा के साथ कपड़ों को रंग से अलग करो!')],
      text: 'Kapde tah karte samay bachche se rang ke hisaab se alag karwaiye aur har rang ka angrezi naam boliye (black, white, red…).' },
    note: 'kaala (black) aur safed (white) samet 6 rang pehchaane',
    cando: '6 rang pehchaanna: red, yellow, blue, green, black, white',
  };

  const FAM = [
    { id: 'mo', e: '👩', hi: 'मम्मी', en: 'mother' }, { id: 'fa', e: '👨', hi: 'पापा', en: 'father' },
    { id: 'gm', e: '👵', hi: 'दादी', en: 'grandmother' }, { id: 'gf', e: '👴', hi: 'दादा', en: 'grandfather' },
    { id: 'br', e: '👦', hi: 'भैया', en: 'brother' }, { id: 'si', e: '👧', hi: 'दीदी', en: 'sister' },
  ];
  const F = id => { const f = FAM.find(x => x.id === id); return O(id, f.e); };
  // Photo wall: put the asked family member into the next frame. ids = who is in the tray; order = who is asked (default: all).
  const wall = (ids, extra) => Object.assign({ type: 'place', base: 'wall',
    parts: ids.map(id => { const f = FAM.find(x => x.id === id); return { id, e: f.e, name: f.en, say: [H('फ़ोटो में'), E(f.en), H('को लगाओ!')] }; }) }, extra || {});

  G.LESSONS['P1.4'] = {
    title: 'मेरा परिवार · My family',
    winText: 'तुमने परिवार के नाम इंग्लिश में सीखे!',
    warmup: [ask('Show me white.', [S('k'), S('w')], 'w')],
    intro: [
      { type: 'scene', bg: 'room', beats: [{ show: ['🏠'], say: [H('यह है परी का परिवार। चलो सबसे मिलते हैं!')] }]
        .concat(FAM.map(f => ({ show: [{ e: f.e, big: true }], say: [H('यह हैं'), E(f.en + '.'), E(f.en + '.')] })))
        .concat([{ show: [{ e: '👩', big: true }], say: [H('परी कहती है:'), E('This is my mother.')] }]) },
    ],
    practice: [
      askHi([E('Grandmother'), H('को दिखाओ।')], [F('gm'), F('gf'), F('mo')], 'gm'),
      wall(['mo', 'fa', 'gm', 'gf'], { say: [H('परी की दीवार पर फ़ोटो लगाते हैं! फ़ोटो उठाओ और खाली फ्रेम में ले जाओ।')], after: [H('यह है परी का परिवार!'), E('Mother, father, grandmother, grandfather!')] }),
      fun('🎉', [H('वाह! कितनी सुंदर दीवार!')]),
      Object.assign(jasoos('room', [H('जासूस बनो! कमरे में'), E('brother'), H('और'), E('sister'), H('को ढूँढो!')],
        [['👦', 'brother'], ['👧', 'sister']], [['👵', 'grandmother'], ['👴', 'grandfather'], ['👩', 'mother'], ['👨', 'father']]), { row: true }),
      { type: 'match', say: [H('बाईं तरफ़ का बटन छुओ, शब्द सुनो, फिर सही इंसान को छुओ।')],
        pairs: [[{ speaker: true, say: [E('mother')] }, { e: '👩' }], [{ speaker: true, say: [E('brother')] }, { e: '👦' }], [{ speaker: true, say: [E('grandfather')] }, { e: '👴' }]] },
    ],
    check: [
      ask('Show me the grandmother.', [F('gm'), F('mo'), F('si')], 'gm'),
      wall(['si', 'fa', 'br', 'gf'], { order: ['si', 'fa'], say: null }),
    ],
    easier: {
      check: [
        ask('Show me the mother.', [F('mo'), F('fa')], 'mo'),
        ask('Show me the grandmother.', [F('gm'), F('br')], 'gm'),
        ask('Show me the father.', [F('fa'), F('si')], 'fa'),
      ],
    },
    ghar: { say: [H('परिवार की फ़ोटो देखो। मम्मी-पापा बोलेंगे'), E('This is my mother,'), H('और तुम सही इंसान को छूना!')],
      text: 'Parivaar ki photo dekhiye. Aap boliye "This is my mother / father / grandmother", aur bachcha photo mein sahi insaan ko chhooye.' },
    note: 'parivaar ke naam angrezi mein samjhe (mother, father, grandmother…)',
    cando: 'Parivaar ke naam angrezi mein samajhna',
  };

  const BODY = { ey: ['👀', 'eyes', 'आँखें'], ea: ['👂', 'ears', 'कान'], no: ['👃', 'nose', 'नाक'], mo: ['👄', 'mouth', 'मुँह'] };
  const B = id => O(id, BODY[id][0]);
  // Chehra banao: put the asked part on the blank face. ids from the face parts in myworld-games.js.
  const face = (ids, extra) => Object.assign({ type: 'place', base: 'face',
    parts: ids.map(id => ({ id, name: id, say: [E(id[0].toUpperCase() + id.slice(1)), H('लगाओ!')] })) }, extra || {});

  G.LESSONS['P1.5'] = {
    title: 'मेरा शरीर · My body',
    winText: [H('तुमने सीखे:'), E('eyes, ears, nose, mouth!')],
    warmup: [ask('Show me the father.', [F('fa'), F('gm')], 'fa')],
    intro: [
      { type: 'scene', bg: 'plain', beats: Object.values(BODY).map(([e, en, hi]) => ({ show: [{ e, big: true }], say: [H('देखो!'), E(en + '.'), E(en + '.')] })) },
      { type: 'tapAlong', say: [H('गाने के साथ छुओ!')], rounds: 2, items: Object.values(BODY).map(([e, en]) => ({ e, say: [E(en)] })) },
    ],
    practice: [
      ask('Show me the nose.', [B('no'), B('ea')], 'no'),
      face(['eyes', 'nose', 'mouth', 'ears'], { say: [H('चलो चेहरा बनाते हैं! हर चीज़ को उठाओ और चेहरे पर लगाओ।')], after: [H('वाह! चेहरा बन गया!'), E('Eyes, nose, mouth, ears!')] }),
      { type: 'simon', cmds: [['👃', 'Touch your nose!'], ['👀', 'Touch your eyes!'], ['👂', 'Touch your ears!'], ['👄', 'Touch your mouth!']].map(([e, s]) => ({ e, say: [E(s)] })) },
      { type: 'choose', prompt: { e: '👂', big: true }, say: [H('मिट्ठू बोला: यह है'), E('nose.'), H('मिट्ठू ने सही बोला?')],
        options: [O('up', '👍'), O('down', '👎')], answer: 'down', noOptSpeaker: true, after: [H('हाँ! यह हैं'), E('ears.')] },
      { type: 'match', say: [H('हर हिस्से को उसके काम से मिलाओ।')],
        pairs: [[{ e: '👀' }, { e: '📖' }], [{ e: '👂' }, { e: '🎵' }], [{ e: '👃' }, { e: '🌸' }], [{ e: '👄' }, { e: '🍎' }]] },
    ],
    check: [
      ask('Show me the mouth.', [B('mo'), B('no'), B('ey')], 'mo'),
      face(['eyes', 'nose', 'mouth', 'ears'], { order: ['ears', 'nose'], say: null }),
    ],
    easier: {
      check: [
        ask('Show me the mouth.', [B('mo'), B('ey')], 'mo'),
        ask('Show me the ears.', [B('ea'), B('no')], 'ea'),
        ask('Show me the nose.', [B('no'), B('mo')], 'no'),
      ],
    },
    ghar: { say: [H('मम्मी-पापा के साथ खेलो:'), E('Touch your nose!'), H('वो बोलें, तुम छुओ। जल्दी-जल्दी!')],
      text: '"Touch your nose / eyes / ears / mouth" ka khel kheliye. Aap boliye, bachcha chhooye. Phir bachcha boley, aap chhooiye.' },
    note: 'aankh, kaan, naak, munh angrezi mein pehchaane (eyes, ears, nose, mouth)',
    cando: 'Sharir ke hisse angrezi mein: eyes, ears, nose, mouth',
  };
})(window.G);
