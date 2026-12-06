/* English (Awaaz), age 5: the year of letter sounds. No reading words at age 5 (blending is age 6).
 * Unit L1 "Akshar m, a, t": L1.1 Meet m · L1.2 Meet a · L1.3 Sound match m·a · L1.4 Meet t · L1.5 Sound match m·a·t · (L1.6 Milestone)
 * Also built ahead: L3.1 Meet d · L3.2 Meet o · L3.4 Meet g.
 * MEET letter: sound first (no letter), then the letter drawn as its picture, then link the two.
 * SOUND MATCH: tell the unit's sounds apart: sound -> letter, which word starts with it, letter -> sound, sort by first sound.
 * PROTOTYPE AUDIO: browser voices can't say pure letter sounds, so SND/SND_LONG are stand-ins. Real app: recorded,
 * clipped stops ("d", never "duh") and stretched continuous sounds ("mmm", "aaa"). */
window.G = window.G || {};
(function (G) {
  const { H, E } = G.audio;
  const shuffle = a => G.ui.shuffle(a);
  G.LESSONS = G.LESSONS || {};

  const SND = { d: 'duh', o: 'aw', g: 'guh', a: 'ah', m: 'mm', t: 'tuh', p: 'puh', i: 'ih', n: 'nn' };
  const SND_LONG = { d: 'duh', o: 'awww', g: 'guh', a: 'aaah', m: 'mmmm', t: 'tuh', p: 'puh', i: 'iiih', n: 'nnnn' };
  G.ENGLISH_SND = SND; G.ENGLISH_SND_LONG = SND_LONG;
  const S = l => Object.assign(E(SND[l], 0.7), { cap: '/' + l + '/' }); // captions show the letter, not the stand-in
  const LONG = w => [...w].map(l => Object.assign(E(SND_LONG[l], 0.8), { cap: '/' + l + '/' }));
  const L = l => ({ letter: l });

  /* ---------- shared item builders ---------- */
  const findL = (l, others) => ({
    type: 'choose', say: [H('कौन-सा लेटर बोलता है'), S(l), H('?')], noOptSpeaker: true,
    options: shuffle([l, ...others].map(x => ({ id: x, letter: x }))), answer: l,
    hint: [H('ध्यान से सुनो:'), S(l), S(l)], model: [H('यह वाला:'), S(l), H('इसे छुओ!')],
  });
  const startsWith = (l, [ye, yw], [ne, nw]) => ({ // hear two words: which starts with the sound? (no letters on screen)
    type: 'choose', say: [H('कौन-सा'), S(l), H('से शुरू होता है? सुनो:')], speakOptions: true, noOptSpeaker: false,
    options: shuffle([{ id: yw, e: ye, say: [E(yw)] }, { id: nw, e: ne, say: [E(nw)] }]), answer: yw,
    hint: [H('ध्यान से सुनो, पहली आवाज़:'), S(l), E(yw + '.'), E(nw + '.')],
    model: [S(l), E(yw + '!'), H('यह'), S(l), H('से शुरू होता है। इसे छुओ!')],
  });
  const picFor = (l, mn, [ye, yw], others) => ({ // see the letter: which picture starts with its sound?
    type: 'choose', prompt: { mnemonic: l, pic: mn }, say: [H('यह है'), E(l), H('यह बोलता है'), S(l), H('कौन-सी पिक्चर'), S(l), H('से शुरू होती है?')],
    options: shuffle([{ id: yw, e: ye, say: [E(yw)] }].concat(others.map(([e, w]) => ({ id: w, e, say: [E(w)] })))), answer: yw,
    hint: [H('हर पिक्चर पर 🔊 दबाकर सुनो।')], model: [S(l), E(yw + '!'), H('इसे छुओ!')],
  });
  const yesNo = (l, word, yes) => ({
    type: 'choose', prompt: { word: [E(word)] }, say: [H('सुनो। क्या यह'), S(l), H('से शुरू होता है?')], noOptSpeaker: true,
    options: [{ id: 'yes', e: '👍' }, { id: 'no', e: '👎' }], answer: yes ? 'yes' : 'no',
  });
  const traceL = (l, demo, say) => ({ type: 'trace', digit: l, demo, say });
  const fun = (e, say, sfx) => ({ type: 'funBeat', e, say, sfx });

  /* ---------- MEET letter template ----------
   * c: { l, mn (picture inside the letter), mnWord, sfx, video: [[e,w] x3] (only the first gets a question),
   *      askOther: [e,w], all4: [[e,w] x4], ears: [[[e,w],[e,w]] x4], feedYes, feedNo, others (bubble letters), look, check, ... } */
  function meet(c) {
    const l = c.l;
    const [v1, v2, v3] = c.video;
    const beats = [
      { show: [{ e: '🦜', big: true }], say: [H('नमस्ते {naam}! आज हम एक नई आवाज़ सीखेंगे। सुनो!')] },
      { show: [{ e: c.mn, big: true }], sfx: c.sfx, say: [E(c.mnWord + '!'), S(l), S(l), S(l)] },
      { show: [{ e: v1[0], big: true }], say: [S(l), E(v1[1] + '.'), E(v1[1] + '!'), H('सुनो, शुरू में'), S(l)] },
      { show: shuffle([{ e: c.askOther[0], big: true, _r: 0 }, { e: v1[0], big: true, _r: 1 }]), say: [H('अब बताओ, इनमें से'), S(l), E(v1[1]), H('कौन-सा है? उसे छुओ!')],
        ask: { answer: null, yes: [H('शाबाश!'), S(l), E(v1[1] + '!')], hint: [H('सुनो:'), S(l), E(v1[1] + '.')].concat(c.askHint || []) } },
      { show: [{ e: v2[0], big: true }], say: [S(l), E(v2[1] + '.'), E(v2[1] + '!'), H('यह भी'), S(l), H('से शुरू!')] },
      { show: [{ e: v3[0], big: true }], say: [S(l), E(v3[1] + '.'), E(v3[1] + '!'), H('यह भी!')] },
      { show: [{ mnemonic: l, pic: c.mn }], sfx: c.sfx, say: [H('अब देखो!'), E(c.mnWord), H('बन गया एक लेटर! यह है'), E(l + '.'), E(l), H('बोलता है'), S(l)] },
      { show: [{ mnemonic: l, pic: c.mn }], say: [H('याद रखो:'), E(l + ','), E(c.mnWord), H('जैसा:'), S(l), S(l), S(l)] },
    ];
    const ab = beats[3]; ab.ask.answer = ab.show.findIndex(x => x._r === 1); ab.show.forEach(x => delete x._r);
    const all4 = c.all4.map(([e, w]) => ({ e, say: [S(l), E(w + '.')] }));
    const feed = { type: 'sort', say: [H('डायनासोर को सिर्फ़'), S(l), H('वाली चीज़ें पसंद हैं! बाकी बंदर को दो।')],
      baskets: [{ id: 'y', e: '🦖', letter: l }, { id: 'n', e: '🐵' }],
      items: shuffle(c.feedYes.map(([e, w]) => ({ e, basket: 'y', say: [E(w)] })).concat(c.feedNo.map(([e, w]) => ({ e, basket: 'n', say: [E(w)] })))) };
    return {
      title: `${l} से मिलो · Meet ${l}`,
      sayTitle: [H('मिलो नए लेटर से:'), E(l)],
      winText: [H('तुम अब'), E(l), H('पहचानते हो, और उसकी आवाज़ भी जानते हो:'), S(l), S(l), S(l)],
      warmup: c.warmup,
      intro: [{ type: 'scene', bg: c.bg || 'room', beats }],
      practice: [
        { type: 'tapSound', visual: { e: c.mn }, letter: l, sfx: c.sfx, n: 5, sound: [S(l)], say: [E(c.mnWord + '!'), H('को छुओ! हर बार यह बोलेगा'), S(l), H('तुम भी साथ में बोलो!')],
          after: [H('वाह! तुमने'), S(l), H('पाँच बार बोला!')] },
        { type: 'exploreAll', items: all4, say: [H('यह सब'), S(l), H('से शुरू होते हैं! हर एक को छुओ और सुनो।')], after: [H('सब'), S(l), H('से शुरू!')] },
        ...c.ears.map(([y, n]) => startsWith(l, y, n)),
        fun(c.mn, [H('तुम्हारे कान तो बहुत तेज़ हैं!'), S(l), S(l), S(l)], c.sfx),
        { type: 'tapSound', visual: { mnemonic: l, pic: c.mn }, sfx: c.sfx, n: 3, sound: [S(l)], say: [H('यह है लेटर'), E(l + '.'), E(c.mnWord), H('जैसा दिखता है! इसे छुओ।')],
          after: [H('यह है'), E(l + '.'), H('यह बोलता है'), S(l)] },
        { type: 'bubblePop', letter: l, targets: 6, others: c.others, say: [H('सिर्फ़'), E(l), H('वाले बुलबुले फोड़ो!')] },
        traceL(l, true, [H('चलो'), E(l), H('लिखें!'), H(c.traceTip), H('हरे गोले से शुरू करो।')]),
        traceL(l, false, [H('एक बार और! अब खुद लिखो।')]),
        fun('🌟', [H('तुमने'), E(l), H('लिखा! शाबाश!')]),
        feed,
        { type: 'lookAround', visual: { e: c.look.e }, say: c.look.say, after: c.look.after },
      ],
      check: c.check,
      easier: {
        practice: [
          { type: 'tapSound', visual: { e: c.mn }, letter: l, sfx: c.sfx, n: 5, sound: [S(l)], say: [E(c.mnWord + '!'), H('को छुओ, हर बार यह बोलेगा'), S(l)] },
          { type: 'exploreAll', items: all4, say: [H('यह सब'), S(l), H('से शुरू होते हैं! छुओ और सुनो।')] },
          startsWith(l, ...c.ears[0]), startsWith(l, ...c.ears[1]),
          { type: 'tapSound', visual: { mnemonic: l, pic: c.mn }, sfx: c.sfx, n: 3, sound: [S(l)], say: [H('यह है'), E(l + '.'), H('इसे छुओ।')] },
          { type: 'bubblePop', letter: l, targets: 4, others: c.others.slice(0, 2), say: [H('सिर्फ़'), E(l), H('वाले बुलबुले फोड़ो!')] },
          traceL(l, true, [H('चलो'), E(l), H('लिखें! हरे गोले से शुरू करो।')]),
        ],
        check: c.easyCheck,
      },
      ghar: c.ghar, note: `naya akshar ${l} aur uski awaaz /${l}/ seekhi`, cando: `Akshar ${l} pehchaanna aur uski awaaz /${l}/ jaanna`, khel: c.khel,
    };
  }

  /* ---------- SOUND MATCH template ----------
   * One objective: tell this unit's sounds apart. Sound -> letter, which word starts with it, letter -> sound,
   * sort pictures by first sound, bubble pop. Earlier letters come back as review. No reading words (that is age 6).
   * c: { letters: [l...], mn: {l: emoji}, mnWord: {l: word}, words: {l: [[e,w] x4]}, review: [l...], look: {l, e, w} } */
  function soundMatch(c) {
    const ls = c.letters, all = ls.concat(c.review || []);
    const W = l => c.words[l];
    const pickOther = (l, n) => shuffle(ls.filter(x => x !== l)).slice(0, n);
    const firstWord = (l, i) => {
      const yes = W(l)[i % W(l).length];
      const no = pickOther(l, 2).map((o, k) => W(o)[(i + k) % W(o).length]);
      return { type: 'choose', say: [H('कौन-सी चीज़'), S(l), H('से शुरू होती है? सुनो:')], speakOptions: true, noOptSpeaker: false,
        options: shuffle([{ id: yes[1], e: yes[0], say: [E(yes[1])] }].concat(no.map(([e, w]) => ({ id: w, e, say: [E(w)] })))), answer: yes[1],
        hint: [H('पहली आवाज़ पर ध्यान दो:'), S(l)], model: [S(l), E(yes[1] + '!'), H('इसे छुओ!')] };
    };
    const letterToSound = l => ({ // see a letter: which of these sounds does it make?
      type: 'choose', prompt: { letter: l, big: true }, say: [H('यह लेटर कौन-सी आवाज़ बोलता है? हर आवाज़ सुनो, फिर चुनो।')],
      speakOptions: true, noOptSpeaker: false,
      options: shuffle([l].concat(pickOther(l, 2)).map(x => ({ id: x, speaker: true, say: [Object.assign(S(x), { cap: '🔊' })] }))), answer: l, // caption must not give the answer away
      hint: [H('फिर से सुनो।')], model: [H('यह वाली:'), S(l), H('इसे छुओ!')] });
    const soundToLetter = l => findL(l, shuffle(all.filter(x => x !== l)).slice(0, Math.min(2, all.length - 1)));
    const beats = [{ show: [{ e: '🦜', big: true }], say: [H('आज हम सारी आवाज़ें मिलाएँगे! याद है यह?')] }]
      .concat(ls.map(l => ({ show: [{ mnemonic: l, pic: c.mn[l] }], say: [E(l + ':'), S(l), S(l), E(c.mnWord[l] + '!')] })));
    const q = ls[ls.length - 1];
    const askShow = shuffle(ls.map(l => ({ mnemonic: l, pic: c.mn[l], _r: l === q ? 1 : 0 })));
    beats.push({ show: askShow, say: [H('अब बताओ, कौन बोलता है'), S(q), H('? उसे छुओ!')],
      ask: { answer: askShow.findIndex(x => x._r === 1), yes: [H('शाबाश!'), E(q), H('बोलता है'), S(q)], hint: [H('सुनो:'), S(q), E(c.mnWord[q] + '!')] } });
    askShow.forEach(x => delete x._r);
    beats.push({ show: [{ e: '🦜', big: true }], say: [H('चलो, खेलते हैं!')] });
    const rot = n => Array.from({ length: n }, (_, i) => ls[i % ls.length]);
    const sortItems = shuffle([].concat(...ls.map(l => W(l).slice(0, ls.length === 2 ? 3 : 2).map(([e, w]) => ({ e, basket: l, say: [E(w)] })))));
    return {
      title: `आवाज़ मिलाओ: ${ls.join(', ')} · Sound match`,
      sayTitle: [H('आवाज़ मिलाओ:')].concat(ls.map(l => S(l))),
      winText: [H('तुम अब यह सब आवाज़ें अलग-अलग पहचानते हो:')].concat(ls.map(l => S(l))),
      warmup: c.warmup,
      intro: [{ type: 'scene', bg: c.bg || 'room', beats }],
      practice: [
        ...shuffle(rot(4)).map(soundToLetter),
        ...shuffle(rot(4)).map((l, i) => firstWord(l, i)),
        fun('🎉', [H('वाह! तुम तो आवाज़ों के राजा हो!')]),
        ...shuffle(ls).slice(0, 2).map(letterToSound),
        { type: 'sort', say: [H('हर पिक्चर को उसकी पहली आवाज़ वाली टोकरी में डालो।')], baskets: ls.map(l => ({ id: l, letter: l, e: '🧺' })), items: sortItems },
        { type: 'bubblePop', letter: q, targets: 5, others: shuffle(all.filter(x => x !== q).concat(all.filter(x => x !== q))).slice(0, 5), say: [H('सिर्फ़'), E(q), H('वाले बुलबुले फोड़ो!')] },
        { type: 'lookAround', visual: { e: c.look.e }, say: [H('घर में ढूँढो: कोई चीज़ जो'), S(c.look.l), H('से शुरू हो! जैसे'), E(c.look.w + '.'), H('मिल गया?')],
          after: [H('शाबाश!'), S(c.look.l), E(c.look.w + '!')] },
      ],
      check: [soundToLetter(ls[0]), firstWord(ls[1], 1), soundToLetter(q), firstWord(ls[0], 2), letterToSound(ls[1])],
      easier: {
        practice: [...rot(2).map(soundToLetter), ...rot(2).map((l, i) => firstWord(l, i)), letterToSound(ls[0]),
          { type: 'sort', say: [H('हर पिक्चर को उसकी पहली आवाज़ वाली टोकरी में डालो।')], baskets: ls.map(l => ({ id: l, letter: l, e: '🧺' })), items: sortItems.slice(0, 4) }],
        check: [soundToLetter(ls[0]), firstWord(ls[1], 1), soundToLetter(q), firstWord(ls[0], 2), letterToSound(ls[1])],
      },
      ghar: { say: [H('घर में "I spy" खेलो! मम्मी-पापा एक आवाज़ बोलेंगे, जैसे'), S(ls[0]), H('और तुम ऐसी चीज़ ढूँढना जो उससे शुरू हो।')],
        text: `"I spy" kheliye: aap ek awaaz boliye (${ls.map(l => '/' + l + '/').join(', ')}), bachcha ghar mein aisi cheez dhoondhe jo usi awaaz se shuru ho (${ls.map(l => c.words[l][0][1]).join(', ')}).` },
      note: `${ls.join(', ')} ki awaazein alag-alag pehchaanin`, cando: `Awaazein ${ls.join(', ')}: awaaz → akshar, aur shabd ki pehli awaaz`, khel: c.khel,
    };
  }

  /* ---------- picture words (common English words an Indian 5-year-old knows) ---------- */
  const WORDS = {
    m: [['🥭', 'mango'], ['🌙', 'moon'], ['🥛', 'milk'], ['🐭', 'mouse']],
    a: [['🍎', 'apple'], ['🐜', 'ant'], ['🏹', 'arrow'], ['🪓', 'axe']],
    t: [['🍅', 'tomato'], ['🐯', 'tiger'], ['🧸', 'teddy'], ['🚰', 'tap']],
    d: [['🦆', 'duck'], ['🚪', 'door'], ['🥁', 'drum'], ['🪆', 'doll']],
    o: [['🐙', 'octopus'], ['🦦', 'otter'], ['🐂', 'ox'], ['🫒', 'olive']],
    g: [['🐐', 'goat'], ['🎁', 'gift'], ['🍇', 'grapes'], ['🎸', 'guitar']],
  };
  const MN = { m: '🥭', a: '🍎', t: '🍅', d: '🥁', o: '🐙', g: '🐐' };
  const MNW = { m: 'mango', a: 'apple', t: 'tomato', d: 'drum', o: 'octopus', g: 'goat' };

  /* ---------- Unit L1: m, a, t ---------- */
  G.LESSONS['L1.1'] = meet({
    l: 'm', mn: '🥭', mnWord: 'mango', sfx: 'pop', bg: 'kitchen', traceTip: 'पहले खड़ी लाइन, फिर दो पहाड़।',
    video: [['🥭', 'mango'], ['🌙', 'moon'], ['🥛', 'milk']], askOther: ['🍌', 'banana'], askHint: [H('पीला-हरा, मीठा फल!')],
    all4: WORDS.m,
    ears: [[['🥭', 'mango'], ['🍌', 'banana']], [['🌙', 'moon'], ['⭐', 'star']], [['🥛', 'milk'], ['🍵', 'tea']], [['🐭', 'mouse'], ['🐱', 'cat']]],
    feedYes: WORDS.m, feedNo: [['🍌', 'banana'], ['🐱', 'cat']],
    others: ['a', 't', 'n', 'a', 't'],
    look: { e: '📱', say: [H('अब अपने घर में'), E('mobile'), H('ढूँढो!'), E('Mobile'), H('भी'), S('m'), H('से शुरू होता है। मिल गया?')], after: [H('शाबाश! बोलो:'), S('m'), E('mobile!')] },
    check: [findL('m', ['a', 't']), picFor('m', '🥭', ['🥭', 'mango'], [['🍌', 'banana'], ['🐱', 'cat']]), findL('m', ['n', 'a']),
      picFor('m', '🥭', ['🌙', 'moon'], [['⭐', 'star'], ['🐟', 'fish']]), yesNo('m', 'milk', true)],
    easyCheck: [findL('m', ['a']), picFor('m', '🥭', ['🥭', 'mango'], [['🍌', 'banana']]), findL('m', ['t']), picFor('m', '🥭', ['🌙', 'moon'], [['⭐', 'star']]), yesNo('m', 'milk', true)],
    ghar: { say: [H('घर में'), S('m'), H('वाली चीज़ें ढूँढो:'), E('mobile, mirror, mug!'), H('छूकर बोलो:'), S('m'), E('mobile!')],
      text: 'Ghar mein "m" se shuru hone wali cheezein dhoondhiye (mobile, mirror, mug). Har cheez ko chhookar lambi "mmm" boliye: "mmm… mobile". Kaagaz par bada m banaiye; bachcha ungli se uske upar chale.' },
    khel: 'akshar',
  });

  G.LESSONS['L1.2'] = meet({
    l: 'a', mn: '🍎', mnWord: 'apple', sfx: 'pop', bg: 'garden', traceTip: 'पहले गोल, फिर छोटी लाइन।',
    video: [['🍎', 'apple'], ['🐜', 'ant'], ['🏹', 'arrow']], askOther: ['🍊', 'orange'], askHint: [H('लाल, गोल फल!')],
    all4: WORDS.a,
    ears: [[['🍎', 'apple'], ['🍌', 'banana']], [['🐜', 'ant'], ['🐝', 'bee']], [['🏹', 'arrow'], ['⭐', 'star']], [['🪓', 'axe'], ['🔨', 'hammer']]],
    feedYes: WORDS.a, feedNo: [['🥭', 'mango'], ['🌙', 'moon']],
    others: ['m', 't', 'o', 'm', 't'],
    warmup: [findL('m', ['a', 't'])],
    look: { e: '🍎', say: [H('क्या घर में'), E('apple'), H('है? या कोई चींटी,'), E('ant?'), H('दोनों'), S('a'), H('से शुरू होते हैं। मिला?')], after: [H('शाबाश! बोलो:'), S('a'), E('apple!')] },
    check: [findL('a', ['m', 't']), picFor('a', '🍎', ['🍎', 'apple'], [['🍌', 'banana'], ['🥭', 'mango']]), findL('a', ['m', 'o']),
      picFor('a', '🍎', ['🐜', 'ant'], [['🐝', 'bee'], ['🌙', 'moon']]), yesNo('a', 'arrow', true)],
    easyCheck: [findL('a', ['m']), picFor('a', '🍎', ['🍎', 'apple'], [['🍌', 'banana']]), findL('a', ['t']), picFor('a', '🍎', ['🐜', 'ant'], [['🐝', 'bee']]), yesNo('a', 'arrow', true)],
    ghar: { say: [H('खाना खाते समय बोलो:'), S('a'), E('apple!'), H('और चींटी दिखे तो:'), S('a'), E('ant!')],
      text: '"a" ki awaaz apple aur ant mein hai (chhota "a", jaise "ऐ" aur "अ" ke beech). Apple ya chinti dikhe to boliye: "a… apple!". Kaagaz par a banaiye.' },
  });

  G.LESSONS['L1.3'] = soundMatch({
    letters: ['m', 'a'], mn: MN, mnWord: MNW, words: WORDS, bg: 'garden',
    warmup: [findL('a', ['m', 't'])],
    look: { l: 'm', e: '📱', w: 'mobile' }, khel: 'pehli',
  });

  G.LESSONS['L1.4'] = meet({
    l: 't', mn: '🍅', mnWord: 'tomato', sfx: 'pop', bg: 'kitchen', traceTip: 'पहले लंबी लाइन नीचे, फिर ऊपर से छोटी लाइन आर-पार।',
    video: [['🍅', 'tomato'], ['🐯', 'tiger'], ['🧸', 'teddy']], askOther: ['🥔', 'potato'], askHint: [H('लाल वाला, जिसकी चटनी बनती है!')],
    all4: WORDS.t,
    ears: [[['🍅', 'tomato'], ['🥔', 'potato']], [['🐯', 'tiger'], ['🦁', 'lion']], [['🧸', 'teddy'], ['⚽', 'ball']], [['🚰', 'tap'], ['🪣', 'bucket']]],
    feedYes: WORDS.t, feedNo: [['🥭', 'mango'], ['🍎', 'apple']],
    others: ['m', 'a', 'd', 'm', 'a'],
    warmup: [findL('a', ['m', 'o'])],
    look: { e: '🚰', say: [H('घर में'), E('tap'), H('ढूँढो! नल को इंग्लिश में'), E('tap'), H('कहते हैं।'), S('t'), H('से शुरू! मिल गया?')], after: [H('शाबाश! बोलो:'), S('t'), E('tap!')] },
    check: [findL('t', ['m', 'a']), picFor('t', '🍅', ['🍅', 'tomato'], [['🥔', 'potato'], ['🍎', 'apple']]), findL('t', ['d', 'a']),
      picFor('t', '🍅', ['🐯', 'tiger'], [['🦁', 'lion'], ['🥭', 'mango']]), yesNo('t', 'teddy', true)],
    easyCheck: [findL('t', ['m']), picFor('t', '🍅', ['🍅', 'tomato'], [['🥔', 'potato']]), findL('t', ['a']), picFor('t', '🍅', ['🐯', 'tiger'], [['🦁', 'lion']]), yesNo('t', 'teddy', true)],
    ghar: { say: [H('घर में'), S('t'), H('वाली चीज़ें ढूँढो:'), E('tap, table, tiffin!'), H('छूकर बोलो:'), S('t'), E('tap!')],
      text: '"t" se shuru hone wali cheezein dhoondhiye (tap, table, tiffin). Chhoti, saaf "t" boliye ("tuh" nahi). Kaagaz par t banaiye.' },
  });

  G.LESSONS['L1.5'] = soundMatch({
    letters: ['m', 'a', 't'], mn: MN, mnWord: MNW, words: WORDS, bg: 'kitchen',
    warmup: [findL('t', ['m', 'a'])],
    look: { l: 't', e: '🚰', w: 'tap' },
  });

  /* ---------- Unit L3: d, o, g (Meet lessons built ahead; same template) ---------- */
  G.LESSONS['L3.1'] = meet({
    l: 'd', mn: '🥁', mnWord: 'drum', sfx: 'drum', bg: 'room', traceTip: 'पहले गोल, फिर लंबी लाइन।',
    video: [['🦆', 'duck'], ['🚪', 'door'], ['🥁', 'drum']], askOther: ['🐓', 'hen'], askHint: [H('क्वैक-क्वैक करने वाला!')],
    all4: [['🦆', 'duck'], ['🚪', 'door'], ['🥁', 'drum'], ['🪆', 'doll']],
    ears: [[['🦆', 'duck'], ['🌙', 'moon']], [['🚪', 'door'], ['🍎', 'apple']], [['🥁', 'drum'], ['🐟', 'fish']], [['🪆', 'doll'], ['🐱', 'cat']]],
    feedYes: [['🦆', 'duck'], ['🚪', 'door'], ['🥁', 'drum'], ['🪆', 'doll']], feedNo: [['🌙', 'moon'], ['🥭', 'mango']],
    others: ['m', 'a', 't', 'm', 'a'],
    look: { e: '🚪', say: [H('अब अपने घर में'), E('door'), H('ढूँढो!'), E('Door'), H('भी'), S('d'), H('से शुरू होता है। मिल गया?')], after: [H('शाबाश! उसे छूकर बोलो:'), S('d'), E('door!')] },
    check: [findL('d', ['m', 'a']), picFor('d', '🥁', ['🦆', 'duck'], [['🌙', 'moon'], ['🍎', 'apple']]), findL('d', ['t', 'n']),
      picFor('d', '🥁', ['🚪', 'door'], [['🐟', 'fish'], ['🥭', 'mango']]), yesNo('d', 'doll', true)],
    easyCheck: [findL('d', ['m']), picFor('d', '🥁', ['🦆', 'duck'], [['🌙', 'moon']]), findL('d', ['a']), picFor('d', '🥁', ['🚪', 'door'], [['🐟', 'fish']]), yesNo('d', 'doll', true)],
    ghar: { say: [H('घर में'), S('d'), H('वाली चीज़ें ढूँढो:'), E('door, doll, drum!'), H('हर एक को छूकर बोलो:'), S('d'), E('door!')],
      text: 'Ghar mein "d" se shuru hone wali cheezein dhoondhiye (door, doll, drum: inke English naam boliye). Har cheez ko chhookar pehli awaaz par zor dijiye: "d… door". Kaagaz par bada sa d banaiye; bachcha ungli se uske upar chale.' },
  });

  G.LESSONS['L3.2'] = meet({
    l: 'o', mn: '🐙', mnWord: 'octopus', sfx: 'pop', bg: 'garden', traceTip: 'ऊपर से शुरू करके गोल घुमाओ।',
    video: [['🐙', 'octopus'], ['🦦', 'otter'], ['🐂', 'ox']], askOther: ['🐟', 'fish'], askHint: [H('आठ पैरों वाला!')],
    all4: [['🐙', 'octopus'], ['🦦', 'otter'], ['🐂', 'ox'], ['🫒', 'olive']],
    ears: [[['🐙', 'octopus'], ['🐟', 'fish']], [['🦦', 'otter'], ['🐱', 'cat']], [['🐂', 'ox'], ['🦆', 'duck']], [['🫒', 'olive'], ['🍌', 'banana']]],
    feedYes: [['🐙', 'octopus'], ['🦦', 'otter'], ['🐂', 'ox'], ['🫒', 'olive']], feedNo: [['🌙', 'moon'], ['🦆', 'duck']],
    others: ['a', 'd', 'm', 'a', 'd'],
    warmup: [findL('d', ['a', 'm'])],
    look: { e: '💡', say: [H('अपने घर में लाइट का बटन ढूँढो, और उसे'), E('on'), H('करो!'), E('On'), H('शुरू होता है'), S('o'), H('से। मिल गया?')], after: [H('शाबाश! बोलो:'), S('o'), E('on!')] },
    check: [findL('o', ['a', 'd']), picFor('o', '🐙', ['🐙', 'octopus'], [['🐟', 'fish'], ['🍎', 'apple']]), findL('o', ['m', 'a']),
      picFor('o', '🐙', ['🦦', 'otter'], [['🐱', 'cat'], ['🥁', 'drum']]), yesNo('o', 'ox', true)],
    easyCheck: [findL('o', ['a']), picFor('o', '🐙', ['🐙', 'octopus'], [['🐟', 'fish']]), findL('o', ['d']), picFor('o', '🐙', ['🦦', 'otter'], [['🐱', 'cat']]), yesNo('o', 'ox', true)],
    ghar: { say: [H('घर में लाइट'), E('on'), H('और'), E('off'), H('करो, और हर बार बोलो:'), S('o'), E('on!')],
      text: '"o" ki awaaz "on" mein hai (jaise light on). Light on karte waqt bachcha bole: "o… on!". Kaagaz par gol o banaiye; bachcha ungli se ghumaye.' },
  });

  G.LESSONS['L3.4'] = meet({
    l: 'g', mn: '🐐', mnWord: 'goat', sfx: 'pop', bg: 'garden', traceTip: 'पहले गोल, फिर नीचे लाइन, और नीचे से मोड़ो।',
    video: [['🐐', 'goat'], ['🎁', 'gift'], ['🍇', 'grapes']], askOther: ['🐄', 'cow'], askHint: [H('में-में करने वाली!')],
    all4: [['🐐', 'goat'], ['🎁', 'gift'], ['🍇', 'grapes'], ['🎸', 'guitar']],
    ears: [[['🐐', 'goat'], ['🐄', 'cow']], [['🎁', 'gift'], ['🧸', 'teddy']], [['🍇', 'grapes'], ['🍌', 'banana']], [['🎸', 'guitar'], ['🥁', 'drum']]],
    feedYes: [['🐐', 'goat'], ['🎁', 'gift'], ['🍇', 'grapes'], ['🎸', 'guitar']], feedNo: [['🦆', 'duck'], ['🐙', 'octopus']],
    others: ['d', 'o', 'a', 'd', 'o'],
    warmup: [findL('o', ['d', 'a'])],
    look: { e: '🥛', say: [H('अपने घर में एक'), E('glass'), H('ढूँढो!'), E('Glass'), H('शुरू होता है'), S('g'), H('से। मिल गया?')], after: [H('शाबाश! बोलो:'), S('g'), E('glass!')] },
    check: [findL('g', ['d', 'o']), picFor('g', '🐐', ['🐐', 'goat'], [['🐄', 'cow'], ['🐟', 'fish']]), findL('g', ['p', 'd']),
      picFor('g', '🐐', ['🎁', 'gift'], [['🧸', 'teddy'], ['🌙', 'moon']]), yesNo('g', 'grapes', true)],
    easyCheck: [findL('g', ['o']), picFor('g', '🐐', ['🐐', 'goat'], [['🐄', 'cow']]), findL('g', ['d']), picFor('g', '🐐', ['🎁', 'gift'], [['🧸', 'teddy']]), yesNo('g', 'grapes', true)],
    ghar: { say: [H('घर में'), S('g'), H('वाली चीज़ें ढूँढो:'), E('glass, gate!'), H('छूकर बोलो:'), S('g'), E('glass!')],
      text: '"g" se shuru hone wali cheezein dhoondhiye (glass, gate, gift). Har ek ko chhookar boliye: "g… glass". Kaagaz par bada g banaiye.' },
  });
})(window.G);
