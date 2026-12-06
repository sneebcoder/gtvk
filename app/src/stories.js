/* Story episodes (story scripts v2, Dec 2026): every lesson video is a short story, not a class.
 * Source of truth for the wording: curriculum/story_scripts_v2.py (and the "Story scripts (v2)" sheet tab).
 * Shape: Surprise → Want → Teach → More → Trouble (Chintu the monkey causes the mistake) → Save (the tap) → Win.
 * Hindi is written in Devanagari and English words in Latin script (how the recorded voice reads Hinglish best);
 * letter sounds use the same stand-ins as the English lessons. Each episode replaces the lesson's video. */
window.G = window.G || {};
(function (G) {
  const { H } = G.audio;
  const SND = G.ENGLISH_SND || {};
  const S = l => ({ l: 'en', t: SND[l] || l, rate: 0.7, cap: '/' + l + '/' }); // a letter sound
  const M = '🦜';                                                      // Mitthu alone, centre stage
  const chintu = (mood = 'happy') => ({ char: 'chintu', mood, big: true });
  const ch = (name, mood = 'neutral') => ({ char: name, mood, big: true });
  const big = e => ({ e, big: true });
  const sw = c => ({ swatch: c });
  const C = { red: '#E63946', yellow: '#FFD23F', blue: '#3D8BFF', green: '#3DBB63', black: '#2B2B2B', white: '#FFFFFF' };
  const g = (e, n) => ({ group: { e, n } });
  const num = n => ({ num: n });
  const mn = (l, pic) => ({ mnemonic: l, pic });

  const EP = {};

  /* ---------------- Pehchaano ---------------- */
  EP['P1.1'] = { bg: 'market', parent: 'Ghar mein ek red aur ek yellow cheez dhoondo.', beats: [
    { show: [chintu(), '🍅', '🍌', '🍋'], pre: 'crash', say: [H('अरे बाप रे! चिंटू ने दादी के सारे fruits गिरा दिए!')], sfx: 'giggle' },
    { show: [M], say: [H('दादी आने वाली हैं। {naam}, जल्दी! Red टोकरी, yellow टोकरी। मेरी help करोगे?')] },
    { show: [big('🍅'), sw(C.red)], say: [H('देखो, tomato। Tomato red है। Red — मतलब लाल — red!')], sfx: 'pop' },
    { show: ['🌶️', '🍎', sw(C.red)], act: 'hop', actOn: 1, say: [H('Chilli भी red। Apple भी red। Red टोकरी में!')], sfx: 'boing' },
    { show: [big('🍌'), sw(C.yellow)], say: [H('अब यह, banana। Banana yellow है। Yellow — मतलब पीला — yellow!')], sfx: 'pop' },
    { show: ['🌼', '🍋', chintu(), '🍅'], act: 'wiggle', actOn: 2, say: [H('Flower yellow, lemon yellow। अरे चिंटू! Tomato yellow है? नहीं! Tomato red है!')], sfx: 'giggle' },
    { show: [sw(C.yellow), sw(C.red)], say: [H('{naam}, चिंटू को पकड़ो! Red वाला balloon कौन-सा है? Tap करो!')],
      ask: { answer: 1, yes: [H('हाँ! Balloon red है। Red!')], hint: [H('यह balloon yellow है। Red वाला ढूँढो — लाल वाला!')] } },
    { show: [ch('dadi', 'happy'), chintu('surprised'), sw(C.red), sw(C.yellow)], say: [H('शाबाश! Red टोकरी, yellow टोकरी। Red! Yellow! कल चिंटू कौन-से रंग चुराएगा? Blue? Green?')], sfx: 'cheer' },
  ] };

  EP['P1.2'] = { bg: 'garden', parent: 'Bahar jaake ek blue aur ek green cheez dikhao.', beats: [
    { show: [chintu(), '🪣'], pre: 'whoosh', say: [H('अरे! आसमान grey, पत्ते grey! चिंटू ने सारे रंग चुरा लिए!')], sfx: 'giggle' },
    { show: [M], say: [H('चलो {naam}, रंग वापस लाते हैं! पहले आसमान।')] },
    { show: [big('💧'), sw(C.blue)], say: [H('आसमान blue है। पानी भी blue। Blue — मतलब नीला — blue!')], sfx: 'splash' },
    { show: ['🧢', '🐳', sw(C.blue)], act: 'hop', actOn: 1, say: [H('Cap blue। Whale blue। Blue, blue!')], sfx: 'pop' },
    { show: [big('🌿'), sw(C.green)], say: [H('पत्ता green है। और देखो — मैं भी green हूँ! Green — मतलब हरा — green!')], sfx: 'pop' },
    { show: ['🥒', '🥦', chintu(), '🌿'], act: 'wiggle', actOn: 2, say: [H('खीरा green, broccoli green। चिंटू! पत्ता blue है? नहीं! पत्ता green है!')], sfx: 'splash' },
    { show: [sw(C.green), sw(C.blue)], say: [H('{naam}, green वाला balloon कौन-सा है? Tap करो!')],
      ask: { answer: 0, yes: [H('हाँ! Balloon green है। Green!')], hint: [H('यह blue है। Green ढूँढो — हरा वाला!')] } },
    { show: [chintu('surprised'), sw(C.blue), sw(C.green)], say: [H('आसमान blue, पत्ते green। Blue! Green! कल चिंटू रात में कुछ करेगा… काला-काला!')], sfx: 'cheer' },
  ] };

  EP['P1.3'] = { bg: 'garden', parent: 'Ghar mein ek black aur ek white cheez dhoondo.', beats: [
    { show: [big('🐼')], pre: 'knock', say: [H('ठक ठक! एक नया दोस्त आया — panda! पर… इसके रंग कहाँ गए?')] },
    { show: [chintu(), '🎨'], say: [H('चिंटू ने चुराए! चलो {naam}, panda को उसके रंग वापस दो!')], sfx: 'giggle' },
    { show: [big('🐼'), sw(C.black)], say: [H('Panda के कान black हैं। Black — मतलब काला — black!')], sfx: 'pop' },
    { show: ['🎩', '🎱', sw(C.black)], act: 'hop', actOn: 1, say: [H('टोपी black। Ball black। Black, black!')], sfx: 'pop' },
    { show: [big('🐼'), sw(C.white)], say: [H('Panda का पेट white है। White — मतलब सफ़ेद — white!')], sfx: 'pop' },
    { show: ['🥛', '☁️', chintu(), '🐼'], act: 'wiggle', actOn: 2, say: [H('दूध white, बादल white। चिंटू! कान white? नहीं! Panda के कान black हैं!')], sfx: 'giggle' },
    { show: [sw(C.black), sw(C.white)], say: [H('{naam}, black वाला balloon कौन-सा है? Tap करो!')],
      ask: { answer: 0, yes: [H('हाँ! Black!')], hint: [H('यह white है। Black ढूँढो — काला वाला!')] } },
    { show: [big('🐼'), '💛'], say: [H('Panda black और white! Black! White! कल परी अपनी family से मिलाएगी!')], sfx: 'cheer' },
  ] };

  EP['P1.4'] = { bg: 'room', parent: 'Photo dikhakar bolo: This is my mother, this is my father.', beats: [
    { show: [chintu(), '🖼️', '👓'], pre: 'crash', say: [H('अरे! परी की family की photos गिर गईं! और चिंटू ने पापा का चश्मा पहना है!')], sfx: 'giggle' },
    { show: [ch('pari', 'sad'), '🖼️'], say: [H('परी कहती है: मेरी family वापस लगाओ! {naam}, चलो मिलकर लगाते हैं।')] },
    { show: [big('👩')], say: [H('यह है परी की mother। Mother — मतलब mummy — mother!')], sfx: 'pop' },
    { show: [big('👨')], say: [H('यह हैं father। Father — मतलब papa — father!')], sfx: 'pop' },
    { show: ['👵', '👴'], say: [H('Grandmother — मतलब दादी। Grandfather — मतलब दादा। Grandmother, grandfather!')], sfx: 'pop' },
    { show: ['👦', '👧', chintu(), '🖼️'], act: 'wiggle', actOn: 2, say: [H('Brother — भैया। Sister — दीदी। चिंटू! तुम father हो? नहीं! यह father हैं!')], sfx: 'giggle' },
    { show: ['👵', '👩'], say: [H('{naam}, परी की mother कौन-सी है? Tap करो!')],
      ask: { answer: 1, yes: [H('हाँ! यह mother हैं। Mother!')], hint: [H('यह grandmother हैं। Mother ढूँढो — mummy!')] } },
    { show: [ch('pari', 'happy'), '👩', '👨', '👵', '👴'], say: [H('Mother, father, grandmother, grandfather, brother, sister! कल गोलू की drawing में कुछ गायब होगा!')], sfx: 'cheer' },
  ] };

  EP['P1.5'] = { bg: 'room', parent: "Khelo: 'touch your nose', 'touch your eyes'. Pehle aap chhuo, phir bachcha.", beats: [
    { show: [chintu(), '🧽'], pre: 'tick', say: [H('ओहो! गोलू ने चेहरा बनाया था। चिंटू ने सब मिटा दिया!')], sfx: 'giggle' },
    { show: [ch('golu', 'sad'), '🖍️'], say: [H('{naam}, चलो चेहरा वापस बनाते हैं!')] },
    { show: [big('👀')], say: [H('पहले eyes। Eyes — मतलब आँखें — eyes! मिट्ठू की भी eyes!')], sfx: 'pop' },
    { show: [big('👂')], say: [H('अब ears। Ears — मतलब कान — ears!')], sfx: 'pop' },
    { show: [big('👃'), '🌸'], say: [H('यह nose। Nose — मतलब नाक — nose! Sniff sniff!')], sfx: 'pop' },
    { show: [big('👄'), chintu(), '👃'], act: 'wiggle', actOn: 1, say: [H('और mouth — मतलब मुँह — mouth! चिंटू! Nose सिर पे? नहीं! Nose यहाँ है!')], sfx: 'giggle' },
    { show: ['👄', '👃'], say: [H('{naam}, nose कौन-सी है? Tap करो!')],
      ask: { answer: 1, yes: [H('हाँ! Nose! Sniff sniff!')], hint: [H('यह mouth है। Nose ढूँढो — नाक!')] } },
    { show: [ch('golu', 'happy'), '👀', '👂', '👃', '👄'], say: [H('Eyes, ears, nose, mouth! अब अपनी nose छुओ! कल दादी के घर मेहमान आएँगे!')], sfx: 'cheer' },
  ] };

  /* ---------------- Ginti ---------------- */
  EP['N1.1'] = { bg: 'room', parent: 'Khaane pe do roti gin ke do: one, two!', beats: [
    { show: ['🚪'], pre: 'knock', say: [H('ठक ठक! दरवाज़े पे कौन है? दो परछाइयाँ!')] },
    { show: [M], say: [H('मेहमान आए! हर मेहमान को एक लड्डू। कितने लड्डू चाहिए, {naam}?')] },
    { show: [ch('pari', 'happy'), ch('golu', 'happy')], say: [H('परी — one। गोलू — one, two। Two! Two — मतलब दो — two!')], sfx: 'pop' },
    { show: [g('🟠', 2), { fingers: 2 }, '👀'], say: [H('लड्डू: one, two — two! उँगलियाँ: two। आँखें भी two!')], sfx: 'pop' },
    { show: [chintu(), g('🟠', 3)], act: 'wiggle', actOn: 0, say: [H('चिंटू! One, two, three — three? मेहमान तो two हैं!')], sfx: 'giggle' },
    { show: [g('🟠', 2), g('🟠', 3)], say: [H('{naam}, मेहमानों की plate कौन-सी है? Two लड्डू वाली tap करो!')],
      ask: { answer: 0, yes: [H('हाँ! One, two — two लड्डू!')], hint: [H('इसमें one, two, three — three हैं। Two वाली ढूँढो — दो वाली!')] } },
    { show: [g('🟠', 2), num(2)], say: [H('One, two — two! इसे लिखते हैं ऐसे: 2। ठक ठक ठक… कल तीन परछाइयाँ!')], sfx: 'cheer' },
  ] };

  EP['N1.2'] = { bg: 'room', parent: 'Auto dikhe to pahiye gino: one, two, three!', beats: [
    { show: ['🚪'], pre: 'knock', say: [H('ठक ठक ठक! आज तीन परछाइयाँ! कौन आया?')] },
    { show: [g('🟠', 2)], say: [H('मेरे पास two लड्डू हैं। क्या काफ़ी हैं? चलो गिनो, {naam}!')] },
    { show: [ch('pari', 'happy'), ch('golu', 'happy'), ch('dadi', 'happy')], say: [H('परी — one। गोलू — two। दादी — three! Three — मतलब तीन — three!')], sfx: 'pop' },
    { show: [g('🟠', 3), { fingers: 3 }, '🛺'], say: [H('लड्डू: one, two, three — three! Auto के पहिये भी three!')], sfx: 'pop' },
    { show: [chintu(), g('🟠', 2)], act: 'beat', actOn: 0, say: [H('अरे! One, two… सिर्फ़ two? चिंटू ने खा लिया! Three चाहिए!')], sfx: 'munch' },
    { show: [g('🟠', 3), g('🟠', 2)], say: [H('{naam}, तीन मेहमान। Three लड्डू वाली plate tap करो!')],
      ask: { answer: 0, yes: [H('हाँ! One, two, three — three!')], hint: [H('इसमें one, two — two हैं। Three ढूँढो — तीन वाली!')] } },
    { show: [g('🟠', 3), num(3)], say: [H('One, two, three — three! लिखते हैं ऐसे: 3। कल दादी की रसोई में plate mix-up!')], sfx: 'cheer' },
  ] };

  EP['N1.3'] = { bg: 'kitchen', parent: 'Khaane pe poocho: kitni roti? Saath mein gino.', beats: [
    { show: [chintu(), '🟠', '🟠'], pre: 'crash', say: [H('अरे! दादी की plates उलटी-पुलटी! चिंटू juggling कर रहा है!')], sfx: 'giggle' },
    { show: [ch('dadi', 'neutral')], say: [H('दादी कहती हैं: परी को one, गोलू को two, दादी को three। {naam}, help करो!')] },
    { show: [ch('pari', 'happy'), g('🟠', 1)], say: [H('परी की plate: one लड्डू। One!')], sfx: 'pop' },
    { show: [g('🟠', 2), g('🟠', 3)], say: [H('गोलू: one, two — two! दादी: one, two, three — three!')], sfx: 'pop' },
    { show: [chintu(), ch('golu', 'surprised'), g('🟠', 3)], act: 'wiggle', actOn: 0, say: [H('चिंटू! गोलू की plate में three? नहीं! गोलू को two चाहिए!')], sfx: 'giggle' },
    { show: [g('🟠', 1), g('🟠', 2), g('🟠', 3)], say: [H('{naam}, दादी को three चाहिए। Three लड्डू वाली plate tap करो!')],
      ask: { answer: 2, yes: [H('हाँ! One, two, three — three!')], hint: [H('गिनो! Three ढूँढो — तीन वाली!')] } },
    { show: [ch('dadi', 'happy'), g('🟠', 1), g('🟠', 2), g('🟠', 3)], say: [H('One, two, three! सबकी plate सही! कल numbers की शक्ल देखेंगे!')], sfx: 'cheer' },
  ] };

  EP['N1.4'] = { bg: 'plain', parent: 'Phone ya remote par 1, 2, 3 dhoondo.', beats: [
    { show: [big('✉️')], pre: 'chime', say: [H('मैं postman मिट्ठू! तीन चिट्ठियाँ, तीन घर। कौन-सा घर किसका?')] },
    { show: ['🏠', '🏠', '🏠'], say: [H('घर का number देखो, {naam}, और चिट्ठी दो!')] },
    { show: [num(1), '🕯️'], say: [H('यह one है। सीधी line — जैसे मोमबत्ती। One!')], sfx: 'pop' },
    { show: [num(2), '🦆'], say: [H('यह two है। जैसे पानी में बतख। Two!')], sfx: 'pop' },
    { show: [num(3), chintu()], act: 'wiggle', actOn: 1, say: [H('यह three — दो गोल पेट! अरे चिंटू! उल्टा three? सीधा करो! Three!')], sfx: 'giggle' },
    { show: [num(3), num(2)], say: [H('{naam}, गोलू का घर number two है। Two वाला घर tap करो!')],
      ask: { answer: 1, yes: [H('हाँ! Two — बतख जैसा!')], hint: [H('यह three है। Two ढूँढो — बतख वाला!')] } },
    { show: [num(1), num(2), num(3)], say: [H('One, two, three! सारी चिट्ठियाँ पहुँच गईं! कल बारिश में numbers मिट जाएँगे…')], sfx: 'cheer' },
  ] };

  EP['N1.5'] = { bg: 'plain', parent: 'Aate ya kaagaz pe 1, 2, 3 likho.', beats: [
    { show: ['🌧️', '🏠'], pre: 'splash', say: [H('अरे! बारिश ने घर के numbers मिटा दिए!')] },
    { show: [big('🖌️')], say: [H('चलो, वापस लिखते हैं! पहले मैं दिखाता हूँ, फिर तुम, {naam}।')] },
    { show: [num(1)], say: [H('One: हरे गोले से शुरू, ऊपर से नीचे। सीधी line। One!')], sfx: 'pop' },
    { show: [num(2)], say: [H('Two: ऊपर गोल घुमाओ, फिर नीचे, फिर सीधा। Two!')], sfx: 'pop' },
    { show: [num(3), chintu()], act: 'wiggle', actOn: 1, say: [H('Three: दो गोल पेट। चिंटू! उल्टा two? फिर से लिखो!')], sfx: 'giggle' },
    { show: [num(2), { num: 2, cls: 'mirror' }], say: [H('{naam}, सही two कौन-सा है? Tap करो!')],
      ask: { answer: 0, yes: [H('हाँ! सही two!')], hint: [H('यह उल्टा है। सही two ढूँढो — बतख जैसा!')] } },
    { show: [num(1), num(2), num(3), '☀️'], say: [H('One, two, three वापस! अब तुम्हारी बारी — उँगली से लिखो!')], sfx: 'cheer' },
  ] };

  /* ---------------- Awaaz: the magic box (jaadu ka dabba) ---------------- */
  const BOX = '📦';
  const letterEp = (l, o) => ({ bg: o.bg || 'room', parent: o.parent, beats: [
    { show: [big(BOX)], pre: o.boxSfx, actOn: 0, say: o.surprise },
    { show: [big(BOX)], say: o.want },
    { show: [big(o.pic), mn(l, o.pic)], act: 'beat', actOn: 0, say: [H(o.word + '!'), H(o.stretch + '।'), H('शुरू में'), S(l), H('। देखो —'), H(l + ','), H(o.word.toLowerCase() + ' जैसा!'), S(l), H('!')], sfx: 'munch' },
    { show: [o.more[0][0], o.more[1][0], BOX], act: 'hop', actOn: 1, say: [H(o.more[0][1] + ' —'), S(l), H('।'), H(o.more[1][1] + ' —'), S(l), H('!')], sfx: 'munch' },
    { show: [chintu(), o.wrong[0], BOX], act: 'spit', actOn: 1, say: [H('चिंटू! ' + o.wrong[1] + '…'), S(o.wrong[2]), H('है!'), S(l), H('नहीं!')], sfx: 'boing' },
    { show: o.right === 0 ? [o.qRight, o.wrong[0]] : [o.wrong[0], o.qRight], say: [H('सुनो:'), S(l), H('। {naam}, डिब्बे को क्या दो? Tap करो!')],
      ask: { answer: o.right, yes: [H('हाँ!'), H(o.qWord + '!'), S(l), H('!')], hint: [H(o.wrong[1] + ' —'), S(o.wrong[2]), H('से।'), S(l), H('वाली ढूँढो!')] } },
    { show: [mn(l, o.pic), big(BOX)], say: [H('आज की आवाज़:'), S(l), H('— ' + l + '!'), H(o.recap)].concat(o.teaser ? [H(o.teaser)] : []), sfx: 'cheer' },
  ] });

  EP['L1.1'] = letterEp('m', { bg: 'room', boxSfx: 'tick', parent: 'Ghar mein /m/ wali cheez dhoondo: mobile, mirror, mug.',
    surprise: [H('श्श… सुनो! म्म्म्म… यह आवाज़ कहाँ से आ रही है?')],
    want: [H('यह जादू का डिब्बा है! भूखा है — सिर्फ़'), S('m'), H('वाली चीज़ें खाता है। चलो खिलाते हैं, {naam}!')],
    pic: '🥭', word: 'Mango', stretch: 'Mmm-ango', more: [['🥛', 'Milk'], ['📱', 'Mobile']],
    wrong: ['🍌', 'Banana', 'b'], qRight: '🥛', qWord: 'Mmm-ilk', right: 0,
    recap: 'Mango, milk, mobile!', teaser: 'कल यह डिब्बा क्या खाएगा? आ… आ…' });
  EP['L1.2'] = letterEp('a', { bg: 'garden', boxSfx: 'hiccup', parent: 'Khaana khaate bolo: /a/ apple!',
    surprise: [H('आ! आ! डिब्बे को हिचकी आ रही है!')],
    want: [H('हिचकी तब रुकेगी जब उसे'), S('a'), H('वाली चीज़ मिलेगी। {naam}, help करो!')],
    pic: '🍎', word: 'Apple', stretch: 'Aa-pple', more: [['🐜', 'Ant'], ['🏹', 'Arrow']],
    wrong: ['🐝', 'Bee', 'b'], qRight: '🐜', qWord: 'Aa-nt', right: 0,
    recap: 'Apple, ant, arrow!', teaser: 'कल डिब्बे के दो मुँह होंगे!' });
  EP['L1.4'] = letterEp('t', { bg: 'kitchen', boxSfx: 'tick', parent: 'Ghar mein /t/ wali cheez: tap, table, tiffin.',
    surprise: [H('ट-ट-ट-ट… यह डिब्बा घड़ी बन गया!')],
    want: [H('घड़ी रुकेगी जब उसे'), S('t'), H('वाली चीज़ मिलेगी। {naam}, चलो!')],
    pic: '🍅', word: 'Tomato', stretch: 'T-t-tomato', more: [['🐯', 'Tiger'], ['🧸', 'Teddy']],
    wrong: ['🥔', 'Potato', 'p'], qRight: '🍅', qWord: 'T-tomato', right: 1,
    recap: 'Tomato, tiger, teddy!', teaser: 'कल डिब्बे के तीन मुँह!' });
  EP['L3.1'] = letterEp('d', { bg: 'room', boxSfx: 'drum', parent: 'Ghar mein /d/ wali cheez: door, doll, dustbin.',
    surprise: [H('ड-ड-ड-ड! डिब्बा ढोल बजा रहा है!')],
    want: [H('उसे'), S('d'), H('वाली चीज़ चाहिए। {naam}, ढूँढो!')],
    pic: '🥁', word: 'Drum', stretch: 'D-d-drum', more: [['🦆', 'Duck'], ['🚪', 'Door']],
    wrong: ['🐓', 'Hen', 'h'], qRight: '🦆', qWord: 'D-duck', right: 1,
    recap: 'Drum, duck, door!', teaser: 'कल डिब्बा हैरान होगा… ओ!' });
  EP['L3.2'] = letterEp('o', { bg: 'garden', boxSfx: 'chime', parent: 'Light ka button: on, off! /o/!',
    surprise: [H('ओ! ओ! डिब्बा हैरान है! क्या देखा?')],
    want: [H('उसे'), S('o'), H('वाली चीज़ चाहिए। {naam}, चलो!')],
    pic: '🐙', word: 'Octopus', stretch: 'O-ctopus', more: [['🦦', 'Otter'], ['🐂', 'Ox']],
    wrong: ['🐟', 'Fish', 'f'], qRight: '🐙', qWord: 'O-ctopus', right: 0,
    recap: 'Octopus, otter, ox!', teaser: 'कल डिब्बा gargle करेगा… ग-ग-ग!' });
  EP['L3.4'] = letterEp('g', { bg: 'garden', boxSfx: 'burp', parent: 'Ghar mein /g/ wali cheez: glass, gate.',
    surprise: [H('ग-ग-ग-ग! डिब्बा gargle कर रहा है!')],
    want: [H('उसे'), S('g'), H('वाली चीज़ चाहिए। {naam}, ढूँढो!')],
    pic: '🐐', word: 'Goat', stretch: 'G-g-goat', more: [['🎁', 'Gift'], ['🍇', 'Grapes']],
    wrong: ['🐄', 'Cow', 'c'], qRight: '🐐', qWord: 'G-goat', right: 1,
    recap: 'Goat, gift, grapes! शाबाश!' });

  // Sound-match lessons: the box grows two, then three mouths.
  EP['L1.3'] = { bg: 'garden', parent: "'I spy' khelo: /m/ ya /a/ wali cheez?", beats: [
    { show: [mn('m', '🥭'), big(BOX), mn('a', '🍎')], pre: 'hiccup', actOn: 1, say: [H('अरे! डिब्बे के दो मुँह! एक बोलता'), S('m'), H(', एक बोलता'), S('a'), H('!')] },
    { show: ['🥭', '🍎'], say: [H('हर चीज़ सही मुँह में। {naam}, चलो खिलाते हैं!')] },
    { show: [big('🥭'), mn('m', '🥭')], act: 'hop', actOn: 0, say: [H('Mango —'), S('m'), H('। M वाले मुँह में!')], sfx: 'munch' },
    { show: [big('🍎'), mn('a', '🍎')], act: 'hop', actOn: 0, say: [H('Apple —'), S('a'), H('। A वाले मुँह में!')], sfx: 'munch' },
    { show: [chintu(), '🥭', mn('a', '🍎')], act: 'spit', actOn: 1, say: [H('चिंटू! Mango'), S('a'), H('है? नहीं! Mmm-ango —'), S('m'), H('!')], sfx: 'boing' },
    { show: [mn('m', '🥭'), mn('a', '🍎')], say: [H('सुनो:'), S('a'), H('। {naam}, कौन-सा मुँह बोलता है'), S('a'), H('? Tap करो!')],
      ask: { answer: 1, yes: [H('हाँ! a —'), S('a'), H('!')], hint: [H('यह m है —'), S('m'), H('।'), S('a'), H('वाला ढूँढो!')] } },
    { show: [mn('m', '🥭'), mn('a', '🍎')], say: [S('m'), H('और'), S('a'), H('! कल डिब्बा घड़ी की तरह बोलेगा… ट-ट-ट!')], sfx: 'cheer' },
  ] };
  EP['L1.5'] = { bg: 'kitchen', parent: "'I spy' khelo: /m/, /a/ ya /t/?", beats: [
    { show: [mn('m', '🥭'), mn('a', '🍎'), mn('t', '🍅')], pre: 'tick', say: [H('अब तीन मुँह!'), S('m'), H(','), S('a'), H(','), S('t'), H('! कितना शोर!')] },
    { show: [big(BOX)], say: [H('हर चीज़ सही मुँह में, {naam}!')] },
    { show: [big('🥭'), mn('m', '🥭')], act: 'hop', actOn: 0, say: [H('Mango —'), S('m'), H('। M में!')], sfx: 'munch' },
    { show: ['🍎', '🍅', BOX], act: 'hop', actOn: 1, say: [H('Apple —'), S('a'), H('। Tomato —'), S('t'), H('!')], sfx: 'munch' },
    { show: [chintu(), '🍅', mn('m', '🥭')], act: 'spit', actOn: 1, say: [H('चिंटू! Tomato'), S('m'), H('है? नहीं! T-tomato —'), S('t'), H('!')], sfx: 'boing' },
    { show: [mn('a', '🍎'), mn('t', '🍅'), mn('m', '🥭')], say: [H('सुनो:'), S('t'), H('। {naam}, कौन-सा मुँह बोलता है'), S('t'), H('? Tap करो!')],
      ask: { answer: 1, yes: [H('हाँ! t —'), S('t'), H('!')], hint: [H('सुनो:'), S('t'), H('। T वाला ढूँढो!')] } },
    { show: [mn('m', '🥭'), mn('a', '🍎'), mn('t', '🍅')], say: [S('m'), H(','), S('a'), H(','), S('t'), H('! तुम आवाज़ों के राजा हो! कल डिब्बा ढोल बजाएगा!')], sfx: 'cheer' },
  ] };

  /* ---------------- Kahani (feelings, in Hindi) ---------------- */
  const F = { happy: '😄', sad: '😢', angry: '😠' };
  EP['S1.1'] = { bg: 'garden', parent: 'Aaj khaane pe poocho: aaj kab khush hue, kab udaas? Pehle aap bataiye.', beats: [
    { show: [ch('pari', 'happy'), big('🪁')], pre: 'whoosh', say: [H('देखो! परी को नई पतंग मिली!')] },
    { show: [ch('pari', 'happy'), '🪁'], say: [H('पतंग ऊपर, ऊपर! परी का चेहरा देखो — मुस्कुरा रहा है। परी खुश है!')] },
    { show: [ch('pari', 'happy'), F.happy], say: [H('{naam}, खुश चेहरा ऐसा होता है। तुम भी मुस्कुराओ!')] },
    { show: [ch('pari', 'surprised'), '🪁', '💨'], say: [H('अरे! डोर टूट गई! पतंग उड़ गई!')], sfx: 'whoosh' },
    { show: [ch('pari', 'sad'), F.sad], say: [H('अब परी उदास है। आँखों में आँसू। उदास चेहरा ऐसा होता है।')] },
    { show: [F.happy, F.sad], say: [H('{naam}, परी अब कैसी है? उदास वाला चेहरा tap करो!')],
      ask: { answer: 1, yes: [H('हाँ, परी उदास है।')], hint: [H('यह खुश चेहरा है। उदास वाला ढूँढो।')] } },
    { show: [ch('dadi', 'happy'), ch('pari', 'happy'), chintu(), '🪁'], say: [H('दादी ने गले लगाया, और चिंटू पतंग ले आया! परी फिर से खुश! कल गोलू की गेंद खो जाएगी…')], sfx: 'cheer' },
  ] };
  EP['S1.2'] = { bg: 'room', parent: 'Ek ishaara tay karo: jab bachcha udaas ho, woh ishaara kare, aur aap gale lagaiye.', beats: [
    { show: [ch('golu', 'surprised'), '🔍'], pre: 'whoosh', say: [H('गोलू की गेंद खो गई! कहाँ गई?')] },
    { show: [ch('golu', 'sad')], say: [H('गोलू उदास है। {naam}, जब उदास हो, तब क्या करें?')] },
    { show: [ch('golu', 'sad'), '🗣️', '👩'], say: [H('गोलू ने मम्मी को बताया: "मेरी गेंद खो गई, मैं उदास हूँ।" बताना — पहला काम!')] },
    { show: ['👩', '🤗', ch('golu', 'neutral'), '🧸'], say: [H('मम्मी ने गले लगाया। और गोलू ने अपना teddy पकड़ा। गले लगना, अपना खिलौना — यह भी मदद करते हैं।')] },
    { show: [chintu(), '⚽', '🌳'], say: [H('अरे! गेंद तो चिंटू के पास है, पेड़ पे!')], sfx: 'giggle' },
    { show: [{ e: '🗣️', text: 'Batana' }, { e: '🙈', text: 'Chhupna' }], say: [H('{naam}, उदास हो तो क्या करें — किसी को बताएँ, या अकेले छुप जाएँ? Tap करो!')],
      ask: { answer: 0, yes: [H('हाँ! किसी अपने को बताओ।')], hint: [H('अकेले छुपने से दिल और भारी होता है। बताने वाला ढूँढो।')] } },
    { show: [ch('golu', 'happy'), chintu(), '⚽'], say: [H('गेंद मिल गई! उदास हो तो — बताओ, गले लगो। कल एक बहुत ज़रूरी बात!')], sfx: 'cheer' },
  ] };
  // Safety: calm and serious. No jokes, no Chintu.
  EP['S1.3'] = { bg: 'plain', parent: 'Bachche se baat karein: kaunsa chhoona achha hai, kaunsa nahi, aur kise batana hai. Aaram se, bina daraye.', beats: [
    { show: [ch('pari', 'happy'), '✨'], pre: 'chime', say: [H('परी के पास एक सुरक्षा शक्ति है। तुम्हारे पास भी है, {naam}!')] },
    { show: [ch('pari', 'neutral')], say: [H('तुम्हारा शरीर तुम्हारा है।')] },
    { show: [ch('pari', 'angry'), '✋'], say: [H('अगर कोई ऐसे छुए जो अच्छा न लगे — ज़ोर से बोलो: नहीं!')] },
    { show: ['🏃', '👩', '👨'], say: [H('वहाँ से चले जाओ। और मम्मी-पापा या किसी भरोसे वाले बड़े को ज़रूर बताओ।')] },
    { show: [ch('pari', 'neutral'), '👩'], say: [H('इसमें तुम्हारी कोई गलती नहीं होती। और ऐसे राज़ कभी नहीं रखते।')] },
    { show: [{ e: '✋', text: 'Nahin!' }, { e: '🤐', text: 'Chup' }], say: [H('{naam}, अगर कुछ अच्छा न लगे, तो क्या बोलोगे — "नहीं!" या चुप रहोगे? Tap करो!')],
      ask: { answer: 0, yes: [H('हाँ! नहीं! फिर चले जाओ और बताओ।')], hint: [H('चुप नहीं रहना। "नहीं!" बोलो और बताओ।')] } },
    { show: [ch('pari', 'happy'), '✨'], say: [H('नहीं बोलो, चले जाओ, बताओ! यह है तुम्हारी सुरक्षा शक्ति!')], sfx: 'chime' },
  ] };
  EP['S2.1'] = { bg: 'kitchen', parent: 'Baat karein: tumhe kab gussa aata hai? Pehle aap apni baat bataiye.', beats: [
    { show: [ch('golu', 'happy'), '🥣', '🥣', '🥣', ch('pari', 'happy')], say: [H('गोलू और परी कटोरियों का tower बना रहे हैं। ऊपर, ऊपर, ऊपर!')] },
    { show: ['🥣', '🥣', '🥣', '🥣'], say: [H('बस एक और कटोरी, और tower पूरा!')] },
    { show: [chintu(), '💥'], pre: 'crash', say: [H('धड़ाम! चिंटू कूदा, और tower गिर गया!')] },
    { show: [ch('golu', 'angry'), '✊'], say: [H('गोलू को गुस्सा आया। देखो — चेहरा लाल, मुट्ठी tight, साँस तेज़।')] },
    { show: [big('✊')], say: [H('गुस्सा ऐसा लगता है — अंदर गरम गरम। {naam}, कभी तुम्हें भी आता है?')] },
    { show: [F.happy, F.sad, F.angry], say: [H('{naam}, गुस्से वाला चेहरा कौन-सा है? Tap करो!')],
      ask: { answer: 2, yes: [H('हाँ, यह गुस्सा है।')], hint: [H('गुस्से वाला ढूँढो — चेहरा लाल।')] } },
    { show: [ch('golu', 'neutral')], say: [H('गुस्सा आना ठीक है। पर फिर क्या करें? कल दादी एक जादू की बत्ती बताएँगी!')] },
  ] };
  EP['S2.2'] = { bg: 'kitchen', parent: 'Laal, peela, hara kaagaz ghar mein lagao. Gussa aaye to sab milkar bolo: laal batti!', beats: [
    { show: [ch('golu', 'angry'), '💥', chintu('surprised')], pre: 'crash', say: [H('धड़ाम! Tower फिर गिरा! गोलू की मुट्ठी tight!')] },
    { show: [ch('dadi', 'neutral'), big('🚦')], say: [H('दादी बोलीं: "गोलू, traffic light याद करो!"')] },
    { show: [big('🔴'), ch('golu', 'neutral')], say: [H('लाल बत्ती: रुको। कुछ मत करो।')], sfx: 'chime' },
    { show: [big('🟡'), ch('golu', 'neutral')], say: [H('पीली बत्ती: तीन लंबी साँस। अंदर… बाहर… {naam}, तुम भी!')] },
    { show: [big('🟢'), ch('golu', 'neutral'), chintu('sad')], say: [H('हरी बत्ती: बताओ क्या हुआ। "मुझे गुस्सा आया क्योंकि tower गिर गया।"')], sfx: 'chime' },
    { show: ['🟢', '🔴', '🟡'], say: [H('{naam}, पहले कौन-सी बत्ती? Tap करो!')],
      ask: { answer: 1, yes: [H('हाँ! लाल — पहले रुको।')], hint: [H('पहले लाल बत्ती — रुको।')] } },
    { show: [ch('golu', 'happy'), chintu('happy'), ch('pari', 'happy'), '🥣'], say: [H('चिंटू ने sorry बोला, और सबने मिलकर tower बनाया! लाल, पीला, हरा — रुको, साँस लो, बताओ!')], sfx: 'cheer' },
  ] };

  // Swap each lesson's video for its episode (the lesson's games and checks stay as they are).
  Object.entries(EP).forEach(([lid, ep]) => {
    const L = G.LESSONS[lid]; if (!L) return;
    [L.warmup, L.intro, L.practice, L.check].forEach(list => (list || []).forEach(step => {
      if (step && step.type === 'scene') { step.beats = ep.beats; step.bg = ep.bg; step.parent = ep.parent; step.story = true; }
    }));
  });
  G.STORIES = EP;
})(window.G);
