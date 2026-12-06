/* Maths (Ginti) — unit N1 "Meet 1, 2, 3" (framework v0.5).
 * One number, or one link, per lesson. Order: quantity + English name first (seen at a glance), numerals later (N1.4),
 * writing last (N1.5). Numbers are spoken in English by the English voice; Hindi is only the glue.
 * Every lesson opens with the counting song, which goes a little past the numbers being taught. */
window.G = window.G || {};
(function (G) {
  const { H, E, N } = G.audio;
  const shuffle = a => G.ui.shuffle(a);
  G.LESSONS = G.LESSONS || {};

  // Things to count: [emoji, singular, plural]. Common English words an Indian child knows.
  const T = {
    mango: ['🥭', 'mango', 'mangoes'], banana: ['🍌', 'banana', 'bananas'], ball: ['⚽', 'ball', 'balls'], bird: ['🐦', 'bird', 'birds'],
    cup: ['☕', 'cup', 'cups'], slipper: ['🩴', 'slipper', 'slippers'], apple: ['🍎', 'apple', 'apples'], laddoo: ['🟠', 'laddoo', 'laddoos'],
    spoon: ['🥄', 'spoon', 'spoons'], biscuit: ['🍪', 'biscuit', 'biscuits'], flower: ['🌸', 'flower', 'flowers'], diya: ['🪔', 'diya', 'diyas'],
    car: ['🚗', 'car', 'cars'], star: ['⭐', 'star', 'stars'],
  };
  const W = (t, n) => E(n === 1 ? t[1] : t[2]);           // "mango" / "mangoes"
  const NW = (n, t) => [N(n), W(t, n)];                    // "three mangoes"
  const grp = (t, n, arr) => ({ group: { e: t[0], n, arr } });
  const fun = (e, say, sfx) => ({ type: 'funBeat', e, say, sfx });

  /* The counting song: tap along as each number is sung. Always goes past the numbers being taught. */
  const song = (to, t = T.mango) => ({ type: 'tapAlong', numbered: true, say: [H('गिनती का गाना! हर एक को छुओ।')],
    items: Array.from({ length: to }, (_, i) => ({ e: t[0], say: [N(i + 1)] })) });

  /* Hear a number, tap the group with that many. */
  const hearTap = (n, t, choices) => ({
    type: 'choose', say: NW(n, t).concat([H('कहाँ हैं? छुओ!')]), noOptSpeaker: true,
    options: shuffle(choices.map(k => Object.assign({ id: String(k) }, grp(t, k)))), answer: String(n),
    hint: [H('ध्यान से देखो।')].concat(NW(n, t)), model: [H('यह देखो:')].concat(NW(n, t), [H('इसे छुओ!')]),
  });
  /* Quick look: the group shows for a moment, then hides; answer with fingers. */
  const quick = (n, t, choices, ms) => ({ type: 'flash', e: t[0], n, kind: 'fingers', choices, ms });
  /* Hear a number, tap its numeral. */
  const hearNum = (n, choices) => ({
    type: 'choose', say: [H('कौन-सा है'), N(n), H('? छुओ!')], noOptSpeaker: true,
    options: shuffle(choices.map(k => ({ id: String(k), num: k }))), answer: String(n),
    hint: [H('याद करो, कैसे लिखते हैं'), N(n)], model: [H('यह है'), N(n), H('इसे छुओ!')],
  });
  /* See a numeral, tap the group with that many. */
  const numToGroup = (n, t, choices) => ({
    type: 'choose', prompt: { num: n }, say: [H('यह है'), N(n), H('इतने वाली प्लेट छुओ।')], noOptSpeaker: true,
    options: shuffle(choices.map(k => Object.assign({ id: String(k) }, grp(t, k)))), answer: String(n),
    hint: [N(n), H('मतलब इतने:')].concat(NW(n, t)), model: [H('यह वाली:')].concat(NW(n, t), [H('इसे छुओ!')]),
  });
  /* A scene beat with the one in-video question: tap the group with n things. */
  const askBeat = (n, t, other, extra) => {
    const show = shuffle([{ ...grp(t, n), cls: 'plate', _r: 1 }, { ...grp(t, other), cls: 'plate', _r: 0 }]);
    const answer = show.findIndex(x => x._r); show.forEach(x => delete x._r);
    return { show, say: [H('अब तुम बताओ: कहाँ हैं')].concat(NW(n, t), [H('? उसे छुओ!')]),
      ask: { answer, yes: [H('शाबाश!')].concat(NW(n, t), [H('!')]), hint: extra || [H('ध्यान से देखो।')].concat(NW(n, t)) } };
  };
  const traceN = (d, demo, say) => ({ type: 'trace', digit: String(d), demo, say });

  /* ---------- "Make it" steps (make.js): the child produces the number instead of picking it ---------- */
  /* Banao: give Mitthu n things. Nothing stops them at n: knowing when to stop is the point. */
  const give = (n, t) => ({ type: 'make', n, e: t[0],
    say: [H('मिट्ठू को')].concat(NW(n, t), [H('दो! प्लेट पर रखो, फिर हरा बटन दबाओ।')]),
    after: [H('हाँ!')].concat(NW(n, t), [H('!')]) });
  /* Banao from a written number: the numeral sits on the plate. */
  const numGive = (n, t) => ({ type: 'make', n, e: t[0], label: n,
    say: [H('यह है'), N(n), H('। प्लेट पर इतने'), W(t, 2), H('रखो, फिर हरा बटन।')],
    after: [H('हाँ!'), N(n), H('मतलब')].concat(NW(n, t), [H('!')]) });
  /* Mitthu ki galti: Mitthu put the wrong number on the plate; the child fixes it. */
  const fixIt = (n, start, t) => ({ type: 'make', n, start, e: t[0],
    say: [H('दादी ने माँगे')].concat(NW(n, t), [H('। मिट्ठू ने रखे')], NW(start, t), [H('। ठीक करो!')]),
    after: [H('अब ठीक है!')].concat(NW(n, t), [H('!')]) });
  /* Laddoo dabba: a box of 5 cups; seeing the filled and empty cups is the start of "how many more". */
  const box = n => ({ type: 'make', mode: 'tray', n, e: T.laddoo[0],
    say: [H('डिब्बे में')].concat(NW(n, T.laddoo), [H('रखो।')]),
    after: [H('देखो:')].concat(NW(n, T.laddoo), n < 5 ? [H('और'), N(5 - n), H('खाली।')] : [H('। डिब्बा भर गया!')]) });
  /* Ungli uthao: see a group (or a numeral, or just hear it) and raise that many fingers. */
  const fingersUp = (n, t) => ({ type: 'raise', n, prompt: grp(t, n), say: [H('इतनी उंगलियाँ उठाओ! हाथ को छुओ।')], after: [N(n), H('उंगलियाँ!')] });
  const fingersNum = n => ({ type: 'raise', n, prompt: { num: n }, say: [H('यह है'), N(n), H('। इतनी उंगलियाँ उठाओ!')], after: [N(n), H('उंगलियाँ!')] });
  const fingersHear = n => ({ type: 'raise', n, say: [H('उंगलियों पर दिखाओ:'), N(n), H('! हाथ को छुओ।')], after: [N(n), H('उंगलियाँ!')] });
  /* Suno aur bajao: two beats is also "two". */
  const drum = n => ({ type: 'beats', n, after: [N(n), H('बार! बहुत बढ़िया!')] });

  /* ---------- MEET template (one number, seen at a glance) ----------
   * c: { n, others: [smaller numbers met so far], things: [T...] (4), video: beats, ask: {t, other},
   *      look: {t, say, after}, ghar, note, cando } */
  function meet(c) {
    const n = c.n, all = c.others.concat(n).sort(), [t1, t2, t3, t4] = c.things;
    const other = k => c.others[k % c.others.length];
    return {
      title: `${n} से मिलो · Meet ${n}`,
      sayTitle: [H('मिलो नए नंबर से:'), N(n)],
      winText: [H('तुम अब'), N(n), H('जानते हो! देखते ही पहचानते हो, और उंगलियों पर दिखाते हो।')],
      warmup: [song(5)],
      intro: [{ type: 'scene', bg: c.bg || 'room', beats: c.video }],
      practice: [
        { type: 'exploreAll', items: c.things.map(t => Object.assign(grp(t, n), { say: NW(n, t) })),
          say: [H('इन सब में हैं'), N(n), H('! हर एक को छुओ और सुनो।')], after: [H('सब'), N(n), H('!')] },
        // Mix (framework v0.6): the child mostly MAKES the number; picking is kept for "at a glance" and the contrast.
        give(n, t1),
        hearTap(n, t2, all.length > 2 ? all : [other(0), n]),
        fingersUp(n, t3),
        fun('🎉', [H('वाह! तुम तो'), N(n), H('बना लेते हो!')]),
        fixIt(n, n === 2 ? 3 : n - 1, t4),
        drum(n),
        quick(n, t3, all, 2000),
        give(other(0), t2),
        fun('🌟', [H('तुम्हारी आँखें और कान बहुत तेज़ हैं!')]),
        { type: 'lookAround', visual: grp(c.look.t, n), say: c.look.say, after: c.look.after },
      ],
      check: [give(n, t4), quick(n, t2, all, 1500), fingersHear(n)],
      easier: {
        practice: [
          { type: 'exploreAll', items: c.things.slice(0, 3).map(t => Object.assign(grp(t, n), { say: NW(n, t) })), say: [H('इन सब में हैं'), N(n), H('! हर एक को छुओ और सुनो।')] },
          give(n, t1), hearTap(n, t2, [other(0), n]), fingersUp(n, t2), fixIt(n, n + 1, t3),
          quick(n, t3, [other(0), n], 3000),
        ],
        check: [give(n, t4), hearTap(n, t1, [other(0), n]), quick(n, t2, [other(0), n], 2500)],
      },
      ghar: c.ghar, note: c.note, cando: c.cando, khel: 'jhat',
    };
  }

  /* N1.1 Meet 2 (one is the contrast). Why first: "two" is in the child's own body and home on day one. */
  G.LESSONS['N1.1'] = meet({
    n: 2, others: [1], things: [T.mango, T.bird, T.ball, T.banana],
    video: [
      { show: [{ e: '🦜', big: true }], say: [H('नमस्ते {naam}! आज हम एक नंबर से मिलेंगे। देखो!')] },
      { show: [grp(T.mango, 1)], say: [H('यह है')].concat(NW(1, T.mango), [H('।')]) },
      { show: [grp(T.mango, 2)], sfx: 'pop', say: [H('एक और आया! अब हैं')].concat(NW(2, T.mango), [H('!')]) },
      { show: [{ fingers: 2 }], say: [H('उंगलियों पर:'), N(2), H('। ऐसे:'), E('one, two.'), N(2), H('!')] },
      { show: [{ e: '👀', big: true }], say: [H('हमारी आँखें भी:'), N(2), E('eyes!')] },
      { show: [grp(T.slipper, 2)], say: [H('और चप्पल भी:'), N(2), E('slippers!')] },
      askBeat(2, T.banana, 1, [H('ध्यान से देखो।'), N(2), H('मतलब एक और एक।')]),
      { show: [grp(T.mango, 2), { fingers: 2 }], say: [H('याद रखो: इतने ='), N(2), H('।'), N(2), H('!')] },
    ],
    look: { t: T.slipper, say: [H('अब घर में ढूँढो: कौन-सी चीज़ें'), N(2), H('हैं? जैसे'), N(2), E('slippers!'), H('मिल जाए तो छुओ।')], after: [H('शाबाश!'), N(2), H('!')] },
    ghar: { say: [H('मम्मी-पापा के साथ घर में जोड़ी ढूँढो:'), N(2), E('eyes,'), N(2), E('hands,'), N(2), E('slippers!'), H('हर बार बोलो:'), N(2)],
      text: 'Ghar mein jodi wali cheezein dhoondhiye: two eyes, two hands, two chappal. Har baar saath mein boliye: "two!"' },
    note: 'number two seekha: bina gine pehchaanna aur ungliyon par dikhana',
    cando: '"Two" ko bina gine pehchaanna aur 2 ungliyan dikhana',
  });

  /* N1.2 Meet 3: two is known; three is one more. An auto has three wheels. */
  G.LESSONS['N1.2'] = meet({
    n: 3, others: [1, 2], things: [T.apple, T.cup, T.flower, T.laddoo],
    video: [
      { show: [{ e: '🦜', big: true }], say: [H('नमस्ते {naam}! याद है'), N(2), H('? आज मिलते हैं अगले नंबर से!')] },
      { show: [grp(T.apple, 2)], say: [H('यह हैं')].concat(NW(2, T.apple), [H('।')]) },
      { show: [grp(T.apple, 3)], sfx: 'pop', say: [H('एक और आया! अब हैं')].concat(NW(3, T.apple), [H('!')]) },
      { show: [{ fingers: 3 }], say: [H('उंगलियों पर:'), E('one, two, three.'), N(3), H('!')] },
      { show: [{ e: '🛺', big: true }], say: [H('ऑटो के पहिये गिनो:'), E('one, two, three.'), N(3), E('wheels!')] },
      askBeat(3, T.laddoo, 2, [H('ध्यान से देखो।'), N(3), H('मतलब'), N(2), H('और एक और।')]),
      { show: [grp(T.apple, 3), { fingers: 3 }], say: [H('याद रखो: इतने ='), N(3), H('।'), N(3), H('!')] },
    ],
    look: { t: T.spoon, say: [H('घर में'), N(3), H('चीज़ें रखो, जैसे'), N(3), E('spoons!'), H('हो जाए तो छुओ।')], after: [H('शाबाश!'), N(3), H('!')] },
    ghar: { say: [H('ऑटो दिखे तो पहिये गिनो:'), E('one, two, three.'), N(3), H('! और खाने पर'), N(3), E('spoons'), H('रखो।')],
      text: 'Auto dikhe toh pahiye giniye: one, two, three. Khaane par bachche se "three spoons" rakhwaaiye.' },
    note: 'number three seekha: bina gine pehchaanna aur ungliyon par dikhana',
    cando: '"Three" ko bina gine pehchaanna aur 3 ungliyan dikhana',
  });

  /* N1.3 Number match 1·2·3: tell one, two and three apart, both ways (hear → find; see → name with fingers). */
  const A3 = [1, 2, 3];
  G.LESSONS['N1.3'] = {
    title: 'नंबर मिलाओ 1·2·3 · Number match',
    sayTitle: [H('आज का खेल:'), E('one, two, three!')],
    winText: [H('तुम'), E('one, two'), H('और'), N(3), H('में फ़र्क पहचानते हो!')],
    warmup: [song(5, T.ball)],
    intro: [{ type: 'scene', bg: 'kitchen', beats: [
      { show: [{ e: '🦜', big: true }], say: [H('नमस्ते {naam}! आज दादी की रसोई में नंबर का खेल!')] },
      { show: [1, 2, 3].map(k => ({ ...grp(T.biscuit, k), cls: 'plate' })), say: [H('तीन प्लेटें:'), N(1), H(','), N(2), H(','), N(3), H('।')] },
      (() => { const show = [1, 2, 3].map(k => ({ ...grp(T.biscuit, k), cls: 'plate' }));
        return { show, say: [H('दादी को चाहिए')].concat(NW(3, T.biscuit), [H('वाली प्लेट। कौन-सी? छुओ!')]),
          ask: { answer: 2, yes: [H('हाँ!')].concat(NW(3, T.biscuit), [H('!')]), hint: [H('जिसमें सबसे ज़्यादा हैं।'), N(3)] } }; })(),
      { show: [{ e: '🦜', big: true }], say: [H('आज हम सुनेंगे, देखेंगे, और सही वाला ढूँढेंगे!')] },
    ] }],
    practice: [
      hearTap(2, T.cup, A3), give(3, T.mango), hearTap(1, T.car, A3),
      fun('🎉', [H('वाह! बहुत बढ़िया!')]),
      fingersHear(3), fingersUp(1, T.ball), quick(2, T.flower, A3, 2000), drum(3),
      fixIt(3, 2, T.banana),
      fun('🌟', [H('तुमने मिट्ठू की ग़लती पकड़ ली!')]),
      { type: 'sort', say: [H('हर प्लेट को उतनी उंगलियों वाली टोकरी में डालो।')],
        baskets: A3.map(k => ({ id: String(k), fingers: k })),
        items: shuffle([[1, T.laddoo], [2, T.laddoo], [3, T.laddoo], [2, T.diya], [3, T.diya], [1, T.diya]].map(([k, t]) => Object.assign(grp(t, k), { basket: String(k), say: NW(k, t) }))) },
      { type: 'lookAround', visual: { e: '🫓', big: true }, say: [H('मम्मी या पापा से कहो:'), N(2), E('rotis'), H('दो! मिल जाएँ तो छुओ।')], after: [H('शाबाश!'), N(2), E('rotis!')] },
    ],
    check: [give(3, T.biscuit), hearTap(1, T.flower, A3), fingersHear(2)],
    easier: {
      practice: [hearTap(2, T.cup, [1, 2]), give(3, T.star), fingersUp(1, T.car), fixIt(2, 3, T.flower), quick(2, T.flower, [1, 2], 3000)],
      check: [give(3, T.biscuit), hearTap(1, T.flower, [1, 2]), quick(2, T.star, [1, 2], 2500)],
    },
    ghar: { say: [H('खाने के समय कहो:'), N(2), E('rotis'), H('दो,'), N(3), E('spoons'), H('दो! मम्मी-पापा ग़लत दें तो पकड़ो!')],
      text: 'Khaane ke time bachche se maangiye: "two roti do", "three spoons do". Kabhi jaan-boojhkar galat dijiye; bachcha pakde.' },
    note: 'one, two aur three mein farak pehchaana',
    cando: 'One, two, three: sunkar utni cheezein dhoondhna, aur dekhkar batana',
    khel: 'jhat',
  };

  /* N1.4 Number ki shakal 1·2·3: the child already knows these quantities; now meet how they are written. */
  const shapeBeat = (n, t, tip, arr) => ({ show: [grp(t, n, arr), { num: n }], say: NW(n, t).concat([H('। इसे ऐसे लिखते हैं:'), N(n), H('।'), H(tip)]) });
  G.LESSONS['N1.4'] = {
    title: 'नंबर की शक्ल 1·2·3 · Numbers 1, 2, 3',
    sayTitle: [H('आज देखेंगे नंबर कैसे लिखते हैं:'), E('one, two, three!')],
    winText: [H('तुमने'), E('one, two, three'), H('लिखे हुए पहचाने!')],
    warmup: [song(5, T.star)],
    intro: [{ type: 'scene', bg: 'plain', beats: [
      { show: [{ e: '🦜', big: true }], say: [H('तुम'), E('one, two, three'), H('जानते हो। आज देखो, इन्हें लिखते कैसे हैं!')] },
      shapeBeat(1, T.diya, 'सीधी लाइन, जैसे एक मोमबत्ती।'),
      shapeBeat(2, T.bird, 'जैसे पानी में बैठी बतख़।'),
      shapeBeat(3, T.ball, 'दो गोल पेट!'),
      { show: [{ num: 2 }, { num: 3 }], say: [H('अब बताओ: इनमें'), N(2), H('कौन-सा है? छुओ!')],
        ask: { answer: null, yes: [H('हाँ! यह है'), N(2), H('!')], hint: [N(2), H('जैसे बतख़।')] } },
      { show: [{ num: 1 }, { num: 2 }, { num: 3 }], say: [E('One, two, three!'), H('अब तुम इन्हें पहचानोगे।')] },
    ] }],
    practice: [
      hearNum(1, A3), hearNum(3, A3), numGive(2, T.apple), fingersNum(3),
      fun('🎉', [H('वाह! तुम तो नंबर पढ़ने लगे!')]),
      numToGroup(3, T.mango, A3),
      { type: 'match', say: [H('हर नंबर को उतनी चीज़ों से मिलाओ।')], pairs: A3.map(k => [{ num: k }, grp(T.star, k)]) },
      numGive(1, T.ball),
      fun('🌟', [H('बहुत बढ़िया!')]),
      { type: 'bubblePop', letter: '3', targets: 4, others: ['1', '2', '1', '2'], speak: l => N(+l), say: [H('सिर्फ़'), N(3), H('वाले बुलबुले फोड़ो!')] },
      { type: 'order', say: [E('One, two, three:'), H('एक के बाद एक छुओ।')], items: A3.map(k => ({ num: k, say: [N(k)] })) },
      { type: 'lookAround', visual: { e: '📱', big: true }, say: [H('घर में फ़ोन या टीवी रिमोट पर'), E('one, two, three'), H('ढूँढो! मिल जाएँ तो छुओ।')], after: [H('शाबाश!')] },
    ],
    check: [hearNum(2, A3), numGive(3, T.ball), fingersNum(1)],
    easier: {
      practice: [hearNum(1, [1, 2]), hearNum(2, [1, 2]), numGive(2, T.apple), fingersNum(3), numToGroup(3, T.mango, [2, 3]),
        { type: 'order', say: [E('One, two, three:'), H('एक के बाद एक छुओ।')], items: A3.map(k => ({ num: k, say: [N(k)] })) }],
      check: [hearNum(2, [1, 2]), numGive(3, T.ball), hearNum(1, [1, 3])],
    },
    ghar: { say: [H('मम्मी-पापा के फ़ोन या टीवी रिमोट पर'), E('one, two, three'), H('ढूँढो!')],
      text: 'Phone ya TV remote par bachche ko 1, 2, 3 dhoondhne dijiye. Har number par poochhiye: "yeh kaunsa hai?"' },
    note: 'likhe hue number 1, 2, 3 pehchaane',
    cando: 'Likhe hue 1, 2, 3 pehchaanna aur utni cheezon se milaana',
    khel: 'jhat',
  };
  { const b = G.LESSONS['N1.4'].intro[0].beats[4]; b.show = shuffle([{ num: 2 }, { num: 3 }]); b.ask.answer = b.show.findIndex(x => x.num === 2); }

  /* N1.5 Likho 1·2·3: write the numerals the child now knows. */
  G.LESSONS['N1.5'] = {
    title: 'लिखो 1·2·3 · Write 1, 2, 3',
    sayTitle: [H('आज हम लिखेंगे:'), E('one, two, three!')],
    winText: [H('तुमने'), E('one, two, three'), H('लिखना सीखा!')],
    warmup: [song(5, T.flower), hearNum(2, A3)],
    intro: [{ type: 'scene', bg: 'plain', beats: [
      { show: [{ num: 1 }, { num: 2 }, { num: 3 }], say: [H('आज हम'), E('one, two, three'), H('लिखेंगे! हरे गोले से शुरू करना, और लाइन के ऊपर-ऊपर उंगली चलाना।')] },
      { show: [{ e: '🦜', big: true }], say: [H('पहले मिट्ठू दिखाएगा, फिर तुम्हारी बारी।')] },
    ] }],
    practice: [
      traceN(1, true, [H('चलो'), N(1), H('लिखें! ऊपर से नीचे, सीधी लाइन।')]),
      traceN(1, false, [H('अब खुद लिखो:'), N(1)]),
      traceN(2, true, [H('अब'), N(2), H('। ऊपर गोल घुमाओ, फिर नीचे, फिर सीधे।')]),
      traceN(2, false, [H('अब खुद लिखो:'), N(2)]),
      fun('🎉', [H('वाह!'), E('One'), H('और'), E('two'), H('लिख लिए!')]),
      traceN(3, true, [H('अब'), N(3), H('। दो गोल पेट!')]),
      traceN(3, false, [H('अब खुद लिखो:'), N(3)]),
      hearNum(3, A3), box(3),
      fun('🌟', [H('तुमने'), E('one, two, three'), H('लिखे!')]),
      { type: 'lookAround', visual: { e: '✍️', big: true }, say: [H('आटे या रेत में उंगली से'), E('one, two, three'), H('लिखो! लिख लो तो छुओ।')], after: [H('शाबाश!')] },
    ],
    check: [traceN(1, false, [H('लिखो:'), N(1)]), traceN(2, false, [H('लिखो:'), N(2)]), traceN(3, false, [H('लिखो:'), N(3)])],
    easier: {
      practice: [traceN(1, true), traceN(1, false), traceN(2, true), traceN(2, false), traceN(3, true), traceN(3, false)],
      check: [traceN(1, false), traceN(2, false), traceN(3, false)],
    },
    ghar: { say: [H('मम्मी-पापा के साथ आटे में या कॉपी में'), E('one, two, three'), H('लिखो!')],
      text: 'Aate, ret ya copy mein bachche ke saath 1, 2, 3 likhiye. Pehle aap likhiye, phir bachcha uske upar ungli chalaye.' },
    note: '1, 2, 3 likhna seekha',
    cando: '1, 2, 3 sahi tarah se likhna',
  };
})(window.G);
