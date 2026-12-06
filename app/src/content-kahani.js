/* Kahaniyan (SEL) — S1.1, S1.2, S1.3, S2.1, S2.2. Stories are not gated. */
window.G = window.G || {};
(function (G) {
  const { H } = G.audio;
  G.LESSONS = G.LESSONS || {};
  const face = (id, e) => ({ id, e });
  const F = { happy: face('happy', '😄'), sad: face('sad', '😢'), angry: face('angry', '😠'), surprised: face('surprised', '😮'), sleepy: face('sleepy', '😴') };
  const opt = (id, e, hi) => ({ id, e, text: hi, say: [H(hi)] });
  const q = (sayHi, options, answer, extra) => Object.assign({ type: 'choose', say: [H(sayHi)], options, answer, noOptSpeaker: true }, extra || {});
  const story = (sayHi, options, answer, extra) => Object.assign({ type: 'choose', say: [H(sayHi)], options, answer, speakOptions: true, layout: 'list' }, extra || {});

  G.LESSONS['S1.1'] = {
    title: 'खुश और उदास · Happy & sad',
    winText: 'तुमने खुश और उदास चेहरे पहचाने!',
    intro: [
      { type: 'scene', bg: 'garden', beats: [
        { show: [{ char: 'pari', mood: 'happy', big: true }, { e: '🪁', big: true }], say: [H('परी को नई पतंग मिली!')] },
        { show: [{ char: 'pari', mood: 'happy', big: true }, '😄'], say: [H('परी को कैसा लग रहा है? परी खुश है! चेहरा मुस्कुरा रहा है।')] },
        { show: [{ char: 'pari', mood: 'surprised', big: true }, '🪁', '💨'], sfx: 'whoosh', say: [H('अरे! डोर टूट गई, और पतंग उड़ गई।')] },
        { show: [{ char: 'pari', mood: 'sad', big: true }, '😢'], say: [H('अब परी उदास है। आँखों में आँसू हैं।')] },
        { show: [{ char: 'dadi', mood: 'happy', big: true }, '🤗', { char: 'pari', mood: 'neutral', big: true }], say: [H('दादी ने परी को गले लगाया। परी को थोड़ा अच्छा लगा।')] },
      ] },
    ],
    practice: [
      q('परी को पतंग मिली, तब वो कैसी थी? खुश वाला चेहरा छुओ।', [F.happy, F.sad], 'happy'),
      Object.assign(q('गोलू को तोहफ़ा मिला। गोलू को कैसा लग रहा है?', [F.sad, F.happy, F.angry], 'happy'), { prompt: { e: '🎁', big: true } }),
      Object.assign(q('मोती की आइसक्रीम गिर गई। उसे कैसा लग रहा है?', [F.happy, F.sad, F.surprised], 'sad'), { prompt: { e: '🐶🍦', big: true } }),
      { type: 'match', say: [H('हर बात को सही चेहरे से मिलाओ।')], pairs: [[{ e: '🎂' }, { e: '😄' }], [{ e: '🧸💔' }, { e: '😢' }]] },
    ],
    check: [
      Object.assign(q('परी ने ड्रॉइंग बनाई, सबने तारीफ़ की। परी को कैसा लगा?', [F.sad, F.happy, F.surprised], 'happy'), { prompt: { e: '🎨', big: true } }),
      Object.assign(q('बारिश हो रही है। गोलू बाहर खेल नहीं सकता। गोलू को कैसा लगा?', [F.happy, F.angry, F.sad], 'sad'), { prompt: { e: '🌧️', big: true } }),
      story('परी उदास क्यों थी?', [opt('kite', '🪁💨', 'पतंग उड़ गई'), opt('gift', '🎁', 'तोहफ़ा मिला'), opt('food', '🍦', 'आइसक्रीम मिली')], 'kite'),
    ],
    easier: {
      check: [
        Object.assign(q('परी ने ड्रॉइंग बनाई, सबने तारीफ़ की। परी को कैसा लगा?', [F.sad, F.happy], 'happy'), { prompt: { e: '🎨', big: true } }),
        Object.assign(q('बारिश में गोलू बाहर नहीं खेल सकता। गोलू को कैसा लगा?', [F.happy, F.sad], 'sad'), { prompt: { e: '🌧️', big: true } }),
        q('खुश वाला चेहरा छुओ।', [F.happy, F.sad], 'happy'),
      ],
    },
    ghar: { say: [H('आज रात खाने पर सब बताएँगे: आज कब खुश हुए, और कब उदास?')],
      text: 'Raat ke khaane par sab bataiye: "Aaj main kab khush hua/hui, kab udaas?" Pehle aap bataiye, taaki bachcha seekhe.' },
    note: 'khush aur udaas chehre aur unki wajah pehchaani',
    cando: 'Khush aur udaas pehchaanna aur wajah batana',
    khel: 'chehre',
  };

  G.LESSONS['S1.2'] = {
    title: 'उदास हो तो क्या करें? · Feeling better',
    winText: 'तुमने सीखा, उदास हो तो किसी को बताओ!',
    warmup: [q('उदास वाला चेहरा छुओ।', [F.happy, F.sad], 'sad')],
    intro: [
      { type: 'scene', bg: 'room', beats: [
        { show: [{ char: 'golu', mood: 'sad', big: true }, '🔍'], say: [H('गोलू की गेंद खो गई। गोलू उदास है।')] },
        { show: [{ char: 'golu', mood: 'sad', big: true }, '🗣️', { e: '👩', big: true }], say: [H('गोलू ने मम्मी को बताया: मेरी गेंद खो गई, मैं उदास हूँ।')] },
        { show: [{ e: '👩', big: true }, '🤗', { char: 'golu', mood: 'neutral', big: true }], say: [H('मम्मी ने गोलू को गले लगाया। फिर दोनों ने मिलकर गेंद ढूँढी।')] },
        { show: [{ char: 'golu', mood: 'happy', big: true }, '⚽'], say: [H('गेंद मिल गई! जब उदास हो, तो किसी अपने को बताओ, गले लगो, या अपना फ़ेवरेट खिलौना लो।')] },
      ] },
    ],
    practice: [
      story('उदास हो तो क्या करें? दो अच्छे काम चुनो।', [opt('hug', '🤗', 'गले लगना'), opt('tell', '🗣️', 'मम्मी को बताना'), opt('hide', '🙈', 'छुपकर अकेले बैठे रहना')], ['hug', 'tell'],
        { pick: 2, model: [H('गले लगना और बताना। इन्हें छुओ!')] }),
      Object.assign(story('परी की ड्रॉइंग फट गई। परी क्या करे?', [opt('tell', '🗣️', 'दादी को बताए'), opt('throw', '💥', 'सब कुछ फेंक दे'), opt('quiet', '😶', 'किसी से बात न करे')], 'tell'), { prompt: { e: '👧😢', big: true } }),
    ],
    check: [
      story('गोलू का दोस्त चला गया, गोलू उदास है। गोलू क्या करे?', [opt('tv', '📺', 'चुपचाप टीवी देखता रहे'), opt('hug', '🤗', 'मम्मी से गले लगे')], 'hug'),
      q('जब तुम उदास हो, तो किसे बता सकते हो?', [{ id: 'mo', e: '👩' }, { id: 'fa', e: '👨' }, { id: 'gm', e: '👵' }], ['mo', 'fa', 'gm'],
        { after: [H('हाँ! अपने किसी भी बड़े को बता सकते हो।')] }),
      story('मोती को अपना खिलौना नहीं मिल रहा। मोती क्या करे?', [opt('ask', '🙋', 'मदद माँगे'), opt('cry', '😭', 'रोता ही रहे')], 'ask'),
    ],
    ghar: { say: [H('मम्मी-पापा के साथ एक इशारा तय करो। जब उदास हो, वो इशारा करोगे, और वो गले लगाएँगे!')],
      text: 'Ek "udaas signal" tay kijiye (jaise haath dil par rakhna). Jab bachcha yeh signal kare, use gale lagaiye aur poochhiye kya hua.' },
    note: 'udaas hone par kisi apne ko batana aur gale lagna seekha',
    cando: 'Udaas hone par madad maangna',
  };

  G.LESSONS['S1.3'] = {
    title: 'मेरा शरीर मेरा है · My body is mine',
    draft: true,
    winText: 'तुमने सीखा: कुछ अच्छा न लगे, तो नहीं बोलो और बताओ!',
    warmup: [q('खुश वाला चेहरा छुओ।', [F.sad, F.happy], 'happy')],
    intro: [
      { type: 'scene', bg: 'plain', beats: [
        { show: [{ char: 'pari', mood: 'neutral', big: true }], say: [H('तुम्हारा शरीर तुम्हारा है।')] },
        { show: [{ char: 'pari', mood: 'angry', big: true }, { e: '✋', big: true }], say: [H('अगर कोई ऐसे छुए जो अच्छा न लगे, तो ज़ोर से बोलो: नहीं!')] },
        { show: ['🏃'], say: [H('वहाँ से चले जाओ।')] },
        { show: ['👩', '👨'], say: [H('और मम्मी-पापा या किसी भरोसे वाले बड़े को ज़रूर बताओ। इसमें तुम्हारी कोई गलती नहीं होती।')] },
      ] },
    ],
    practice: [
      story('अगर कुछ अच्छा न लगे, तो तुम क्या बोलोगे?', [opt('no', '✋', 'नहीं!'), opt('quiet', '🤐', 'चुप रहूँगा')], 'no'),
      q('किसे बता सकते हो?', [{ id: 'mo', e: '👩' }, { id: 'fa', e: '👨' }, { id: 'te', e: '👩‍🏫' }], ['mo', 'fa', 'te'],
        { after: [H('हाँ! मम्मी, पापा, या टीचर, किसी भी भरोसे वाले बड़े को।')] }),
    ],
    check: [
      { type: 'order', say: [H('पहले क्या, फिर क्या? एक के बाद एक छुओ।')], items: [
        { e: '✋', text: 'नहीं बोलो', say: [H('नहीं बोलो')] }, { e: '🏃', text: 'चले जाओ', say: [H('चले जाओ')] }, { e: '🗣️', text: 'बताओ', say: [H('बताओ')] }] },
      q('किसे बता सकते हो?', [{ id: 'mo', e: '👩' }, { id: 'fa', e: '👨' }, { id: 'gm', e: '👵' }], ['mo', 'fa', 'gm']),
      story('अगर कोई कहे "यह राज़ है, किसी को मत बताना", तो?', [opt('tell', '🗣️', 'फिर भी मम्मी-पापा को बताऊँगा'), opt('secret', '🤐', 'किसी को नहीं बताऊँगा')], 'tell'),
    ],
    ghar: { say: [H('मम्मी-पापा तुमसे बात करेंगे कि कौन-सा छूना अच्छा है, और कौन-सा नहीं।')],
      text: '(Draft: expert review baaki hai.) Bachche se pyaar se baat kijiye: "Tumhara shareer tumhara hai. Agar koi aisa chhooye jo achha na lage, to \'nahi\' bolo, wahan se jao, aur hamein zaroor batao. Isme tumhari koi galti nahi."' },
    note: "apne shareer ki suraksha ke 3 kadam seekhe: 'nahi' bolo, chale jao, batao (draft lesson)",
    cando: "Suraksha: 'nahi' bolna, chale jaana, bataana",
  };

  G.LESSONS['S2.1'] = {
    title: 'गुस्सा क्या है? · What is anger?',
    winText: 'तुमने गुस्से को पहचानना सीखा!',
    warmup: [q('उदास वाला चेहरा छुओ।', [F.sad, F.happy, F.angry], 'sad')],
    intro: [
      { type: 'scene', bg: 'kitchen', beats: [
        { show: [{ char: 'golu', mood: 'happy' }, '🥣', '🥣', '🥣', { char: 'pari', mood: 'happy' }], say: [H('गोलू और परी कटोरियों का टावर बना रहे हैं।')] },
        { show: [{ e: '💥', big: true }], sfx: 'drum', say: [H('धड़ाम! टावर गिर गया।')] },
        { show: [{ char: 'golu', mood: 'angry', big: true }], say: [H('गोलू को गुस्सा आया।')] },
        { show: [{ char: 'golu', mood: 'angry', big: true }, '✊', '💨'], say: [H('गुस्से में चेहरा गरम और लाल हो जाता है, मुट्ठी टाइट हो जाती है, और साँस तेज़ चलती है।')] },
      ] },
    ],
    practice: [
      q('गुस्से वाला चेहरा दिखाओ।', [F.angry, F.happy, F.sad, F.surprised], 'angry', { layout: 'grid' }),
      story('गुस्से में क्या होता है? दो चीज़ें छुओ।', [opt('fist', '✊', 'मुट्ठी टाइट'), opt('red', '😡', 'चेहरा लाल'), opt('sleep', '😴', 'नींद आना')], ['fist', 'red'],
        { pick: 2, model: [H('मुट्ठी टाइट और चेहरा लाल। इन्हें छुओ!')] }),
      Object.assign(story('गोलू को गुस्सा क्यों आया?', [opt('fell', '💥', 'टावर गिर गया'), opt('gift', '🎁', 'तोहफ़ा मिला')], 'fell'), { prompt: { e: '😠', big: true } }),
    ],
    check: [
      Object.assign(q('मोती ने परी की रोटी छीन ली। परी को कैसा लगा?', [F.angry, F.happy, F.sleepy], 'angry'), { prompt: { e: '🐶🫓', big: true } }),
      q('गुस्से वाला चेहरा कौन-सा है?', [F.sad, F.angry, F.surprised], 'angry'),
      story('गुस्से में हाथ कैसे हो जाते हैं?', [opt('fist', '✊', 'मुट्ठी टाइट'), opt('wave', '👋', 'हाथ हिलाना'), opt('clap', '🙌', 'ताली')], 'fist'),
    ],
    ghar: { say: [H('मम्मी-पापा के साथ बात करो: तुम्हें कब गुस्सा आता है? पहले मम्मी-पापा बताएँगे!')],
      text: 'Bachche se baat kijiye ki use kab gussa aata hai. Pehle aap apna udaharan dijiye ("mujhe gussa aaya jab doodh gir gaya").' },
    note: "gusse ko pehchaana: laal chehra, tight mutthi, tez saans",
    cando: 'Gusse ko pehchaanna aur uski wajah batana',
  };

  G.LESSONS['S2.2'] = {
    title: 'ट्रैफ़िक लाइट · Traffic light',
    winText: 'अब गुस्सा आए, तो याद रखना: लाल, पीली, हरी बत्ती!',
    warmup: [q('गुस्से वाला चेहरा छुओ।', [F.angry, F.happy], 'angry')],
    intro: [
      { type: 'scene', bg: 'kitchen', beats: [
        { show: [{ char: 'golu', mood: 'angry', big: true }, '💥'], say: [H('टावर फिर गिर गया। गोलू की मुट्ठी टाइट हो गई।')] },
        { show: [{ char: 'dadi', mood: 'neutral', big: true }, '🚦'], say: [H('दादी बोलीं: गोलू, ट्रैफ़िक लाइट याद करो!')] },
        { show: [{ e: '🔴', big: true }], say: [H('लाल बत्ती: रुको। कुछ मत करो।')] },
        { show: [{ e: '🟡', big: true }], say: [H('पीली बत्ती: तीन लंबी साँस। अंदर… बाहर…')] },
        { show: [{ e: '🟢', big: true }], say: [H('हरी बत्ती: बताओ क्या हुआ।')] },
        { show: [{ char: 'golu', mood: 'neutral', big: true }, '🗣️'], say: [H('गोलू बोला: मुझे गुस्सा आया क्योंकि टावर गिर गया।')] },
        { show: [{ char: 'pari', mood: 'happy', big: true }, '🤝', { char: 'golu', mood: 'happy', big: true }], say: [H('परी बोली: सॉरी गोलू। चलो फिर से बनाते हैं। और दोनों ने मिलकर टावर फिर से बनाया!')] },
      ] },
    ],
    practice: [
      { type: 'order', say: [H('पहले कौन-सी बत्ती? एक के बाद एक छुओ।')], items: [
        { e: '🔴', say: [H('लाल: रुको')] }, { e: '🟡', say: [H('पीली: साँस लो')] }, { e: '🟢', say: [H('हरी: बताओ')] }] },
      { type: 'breathe', say: [H('पीली बत्ती! मेरे साथ तीन लंबी साँस लो।')], times: 3 },
      { type: 'match', say: [H('हर बत्ती को उसके काम से मिलाओ।')], pairs: [[{ e: '🔴' }, { e: '✋' }], [{ e: '🟡' }, { e: '🌬️' }], [{ e: '🟢' }, { e: '🗣️' }]] },
    ],
    check: [
      story('मोती ने परी की रोटी छीन ली। परी की मुट्ठी टाइट हो गई। अब परी क्या करे?',
        [opt('stop', '🔴', 'रुककर साँस ले'), opt('grab', '🫓', 'रोटी छीन ले'), opt('run', '🏃', 'रोते हुए भाग जाए')], 'stop'),
      { type: 'order', say: [H('ट्रैफ़िक लाइट की बत्तियाँ एक के बाद एक छुओ।')], items: [{ e: '🔴' }, { e: '🟡' }, { e: '🟢' }] },
      q('पीली बत्ती पर क्या करते हैं?', [{ id: 'breathe', e: '🌬️' }, { id: 'stop', e: '✋' }, { id: 'talk', e: '🗣️' }], 'breathe'),
    ],
    easier: {
      practice: [
        { type: 'order', say: [H('पहले लाल, फिर पीली। एक के बाद एक छुओ।')], items: [{ e: '🔴', say: [H('लाल: रुको')] }, { e: '🟡', say: [H('पीली: साँस लो')] }] },
        { type: 'breathe', times: 3 },
      ],
      check: [
        story('परी की मुट्ठी टाइट हो गई। अब परी क्या करे?', [opt('stop', '🔴', 'रुककर साँस ले'), opt('grab', '🫓', 'रोटी छीन ले')], 'stop'),
        { type: 'order', say: [H('पहले लाल, फिर पीली।')], items: [{ e: '🔴' }, { e: '🟡' }] },
        q('लाल बत्ती पर क्या करते हैं?', [{ id: 'stop', e: '✋' }, { id: 'talk', e: '🗣️' }], 'stop'),
      ],
    },
    ghar: { say: [H('मम्मी-पापा के साथ लाल, पीला, हरा कागज़ ढूँढो। जब गुस्सा आए, सब मिलकर बोलो: लाल बत्ती!')],
      text: 'Laal, peela, hara kaagaz se traffic light banaiye. Jab bachche ko gussa aaye, daantne se pehle kahiye "laal batti!" aur saath mein 3 lambi saans lijiye.' },
    note: 'gusse ke liye traffic light seekhi: laal = ruko, peela = 3 lambi saans, hara = batao',
    cando: 'Gusse mein traffic light: ruko, saans lo, batao',
  };
})(window.G);
