/* On-screen text is Roman Hinglish ("Namaste Pari! Aaj kya khelein?"), never Devanagari.
 * Speech keeps its Devanagari source (the Hindi voice reads Devanagari properly), and everything shown on screen
 * is converted here: a hand-checked word list for common words, and rule-based transliteration for the rest. */
window.G = window.G || {};
(function (G) {
  // Common words, written the way people type Hinglish.
  const WORDS = {
    'काला-काला': 'kaala-kaala', 'उलटी-पुलटी': 'ulti-pulti',
    'चिंटू': 'Chintu', 'सा': 'sa', 'सी': 'si', 'चुराएगा': 'churayega', 'चुराए': 'churaye', 'चुरा': 'chura', 'मिलाएगी': 'milayegi', 'गईं': 'gayi', 'लगाते': 'lagate', 'बनाया': 'banaya', 'बनाते': 'banate', 'दरवाज़े': 'darwaze', 'परछाइयाँ': 'parchhaiyan', 'खा': 'kha', 'चाहिए': 'chahiye', 'चिट्ठियाँ': 'chitthiyan', 'चिट्ठी': 'chitthi', 'मोमबत्ती': 'mombatti', 'जादू': 'jaadu', 'लगाया': 'lagaya', 'बताया': 'bataya', 'खाएगा': 'khayega', 'बताएँ': 'batayein', 'जाएँ': 'jayein', 'आवाज़ों': 'awaazon', 'बजाएगा': 'bajayega', 'बताएँगी': 'batayengi', 'बोलीं': 'boli', 'लंबी': 'lambi', 'हुआ': 'hua', 'आएँगे': 'aayenge', 'जाएँगे': 'jayenge', 'जाएगी': 'jayegi', 'दिखाता': 'dikhata', 'राजा': 'raja', 'वापस': 'wapas', 'वहाँ': 'wahan', 'पहना': 'pehna', 'पहला': 'pehla', 'मिलकर': 'milkar', 'म्म्म्म': 'mmmm', 'श्श': 'shh', 'भैया': 'bhaiya', 'दीदी': 'didi', 'दादा': 'dada', 'उलटी': 'ulti', 'पुलटी': 'pulti', 'पकड़ा': 'pakda', 'रहना': 'rehna', 'होती': 'hoti', 'सीधा': 'seedha', 'बनाया।': 'banaya.', 'गिरा': 'gira', 'पकड़ो': 'pakdo', 'करोगे': 'karoge', 'चश्मा': 'chashma', 'मिटा': 'mita', 'मुस्कुरा': 'muskura', 'मुस्कुराओ': 'muskurao', 'पहुँच': 'pahunch', 'मेहमानों': 'mehmaanon', 'गायब': 'gayab', 'बाहर': 'bahar', 'काला': 'kaala', 'भूखा': 'bhookha', 'खाता': 'khaata', 'खिलाते': 'khilaate', 'आसमान': 'aasmaan', 'छुपने': 'chhupne', 'बताने': 'batane', 'बताएँगे': 'batayenge',
    'है': 'hai', 'हैं': 'hain', 'में': 'mein', 'यह': 'yeh', 'ये': 'ye', 'वह': 'woh', 'वो': 'woh', 'और': 'aur', 'क्या': 'kya', 'नहीं': 'nahin',
    'को': 'ko', 'से': 'se', 'का': 'ka', 'की': 'ki', 'के': 'ke', 'ने': 'ne', 'तो': 'toh', 'भी': 'bhi', 'हम': 'hum', 'तुम': 'tum', 'तुमने': 'tumne',
    'तुम्हारा': 'tumhara', 'तुम्हारी': 'tumhari', 'तुम्हारे': 'tumhare', 'तुम्हें': 'tumhe', 'मैं': 'main', 'मेरा': 'mera', 'मेरी': 'meri', 'मेरे': 'mere',
    'अब': 'ab', 'फिर': 'phir', 'एक': 'ek', 'दो': 'do', 'तीन': 'teen', 'हर': 'har', 'सब': 'sab', 'आज': 'aaj', 'हाँ': 'haan', 'या': 'ya', 'जो': 'jo', 'जब': 'jab',
    'छुओ': 'chhuo', 'मिनट': 'minute', 'ट्रेन': 'train', 'गाना': 'gaana', 'बटन': 'button', 'डिब्बे': 'dabbe', 'डिब्बा': 'dabba', 'बताना': 'batana', 'लगाना': 'lagana', 'जाना': 'jaana', 'देखो': 'dekho', 'सुनो': 'suno', 'बताओ': 'batao', 'बोलो': 'bolo', 'चलो': 'chalo', 'खेलो': 'khelo', 'खेलें': 'khelein', 'करो': 'karo',
    'ढूँढो': 'dhoondho', 'लिखो': 'likho', 'लिखें': 'likhein', 'गिनो': 'gino', 'मिलाओ': 'milao', 'दिखाओ': 'dikhao', 'डालो': 'daalo', 'चुनो': 'chuno', 'रुको': 'ruko',
    'फोड़ो': 'phodo', 'मिलो': 'milo', 'जाओ': 'jao', 'रखो': 'rakho', 'लो': 'lo', 'दो।': 'do.', 'सोचो': 'socho', 'खींचो': 'kheencho', 'बजाओ': 'bajao',
    'शाबाश': 'Shabaash', 'बहुत': 'bahut', 'बढ़िया': 'badhiya', 'अच्छा': 'achha', 'अच्छी': 'achhi', 'अच्छे': 'achhe', 'वाह': 'waah', 'नमस्ते': 'Namaste',
    'कौन-सा': 'kaun-sa', 'कौन-सी': 'kaun-si', 'कौन': 'kaun', 'कहाँ': 'kahaan', 'कितने': 'kitne', 'कितनी': 'kitni', 'कैसे': 'kaise', 'कैसा': 'kaisa', 'कैसी': 'kaisi',
    'मिट्ठू': 'Mitthu', 'परी': 'Pari', 'गोलू': 'Golu', 'दादी': 'Dadi', 'मोती': 'Moti', 'मम्मी-पापा': 'Mummy-papa', 'मम्मी': 'Mummy', 'पापा': 'Papa',
    'घर': 'ghar', 'खेल': 'khel', 'पेड़': 'ped', 'स्टिकर': 'sticker', 'गिनती': 'Ginti', 'अंग्रेज़ी': 'English', 'कहानियाँ': 'Kahaniyan', 'दुनिया': 'duniya',
    'लेटर': 'letter', 'पिक्चर': 'picture', 'आवाज़': 'awaaz', 'आवाज़ें': 'awaazein', 'नंबर': 'number', 'वाला': 'wala', 'वाली': 'wali', 'वाले': 'wale',
    'पहले': 'pehle', 'पहली': 'pehli', 'बाद': 'baad', 'साथ': 'saath', 'शुरू': 'shuru', 'याद': 'yaad', 'ध्यान': 'dhyaan', 'सही': 'sahi', 'ग़लत': 'galat',
    'भाग': 'Bhaag', 'रास्ता': 'raasta', 'आगे': 'aage', 'बस,': 'bas,', 'बस': 'bas', 'इतना': 'itna', 'घर जाना': 'ghar jaana', 'वेलकम!': 'Welcome!',
    'चीज़': 'cheez', 'चीज़ें': 'cheezein', 'उंगलियाँ': 'ungliyaan', 'उंगलियों': 'ungliyon', 'आँखें': 'aankhein', 'रंग': 'rang', 'लाल': 'laal', 'पीला': 'peela',
    'खुश': 'khush', 'उदास': 'udaas', 'गुस्सा': 'gussa', 'दोस्त': 'dost', 'टोकरी': 'tokri', 'रोटी': 'roti', 'बुलबुले': 'bulbule', 'गोले': 'gole', 'हरे': 'hare',
    'जल्दी': 'jaldi', 'नया': 'naya', 'नई': 'nayi', 'नए': 'naye', 'इसे': 'ise', 'उसे': 'use', 'इन्हें': 'inhe', 'उसकी': 'uski', 'उसके': 'uske', 'अपना': 'apna',
    'अपने': 'apne', 'सिर्फ़': 'sirf', 'मतलब': 'matlab', 'जैसे': 'jaise', 'जैसा': 'jaisa', 'ऐसे': 'aise', 'इतने': 'itne', 'दोनों': 'dono', 'कोई': 'koi', 'कुछ': 'kuch',
    'गया': 'gaya', 'गई': 'gayi', 'आया': 'aaya', 'मिल': 'mil', 'गया।': 'gaya.', 'रहा': 'raha', 'रही': 'rahi', 'रहे': 'rahe', 'होता': 'hota', 'हो': 'ho',
    'मिलेंगे': 'milenge', 'सीखेंगे': 'seekhenge', 'खेलेंगे': 'khelenge', 'सीखा': 'seekha', 'सीखो!': 'seekho!', 'सीखो': 'seekho', 'खेलते': 'khelte', 'रहो': 'raho',
    'बोलता': 'bolta', 'बोलेगा': 'bolega', 'कोशिश': 'koshish', 'बारी': 'baari', 'तुम्हारी बारी': 'tumhari baari', 'खुद': 'khud', 'ख़ुद': 'khud', 'चुनो!': 'chuno!',
    'मिट्ठू का पेड़': 'Mitthu ka ped', 'मेरे स्टिकर': 'Mere sticker', 'खेल घर': 'Khel ghar', 'मेरी दुनिया': 'Meri Duniya', 'कहानी': 'kahani', 'ताली': 'taali',
    'लिए': 'liye', 'तक': 'tak', 'पर': 'par', 'इस': 'is', 'उस': 'us', 'लगा': 'laga', 'लगे': 'lage', 'आ': 'aa', 'न': 'na', 'था': 'tha', 'थी': 'thi', 'थे': 'the',
    'फ़ोन': 'phone', 'टीवी': 'TV', 'प्लेट': 'plate', 'ऑटो': 'auto', 'चप्पल': 'chappal', 'गाना': 'gaana', 'गाने': 'gaane', 'खाना': 'khaana', 'जानवर': 'jaanwar',
    'बाज़ार': 'bazaar', 'गाड़ी': 'gaadi', 'मौसम': 'mausam', 'स्कूल': 'school', 'खेत': 'khet', 'एकदम': 'ekdam', 'पहचान': 'pehchaan', 'पहचानो': 'pehchaano', 'पहचानते': 'pehchaante', 'पहचाने': 'pehchaane', 'पहचानना': 'pehchaanna', 'कहता': 'kehta', 'कहती': 'kehti', 'कहो': 'kaho', 'लगता': 'lagta', 'सकते': 'sakte', 'त्योहार': 'tyohaar', 'मेला': 'mela',
  };
  const C = { 'क': 'k', 'ख': 'kh', 'ग': 'g', 'घ': 'gh', 'ङ': 'n', 'च': 'ch', 'छ': 'chh', 'ज': 'j', 'झ': 'jh', 'ञ': 'n', 'ट': 't', 'ठ': 'th', 'ड': 'd', 'ढ': 'dh', 'ण': 'n',
    'त': 't', 'थ': 'th', 'द': 'd', 'ध': 'dh', 'न': 'n', 'प': 'p', 'फ': 'ph', 'ब': 'b', 'भ': 'bh', 'म': 'm', 'य': 'y', 'र': 'r', 'ल': 'l', 'व': 'v', 'श': 'sh', 'ष': 'sh',
    'स': 's', 'ह': 'h', 'क़': 'q', 'ख़': 'kh', 'ग़': 'g', 'ज़': 'z', 'ड़': 'd', 'ढ़': 'rh', 'फ़': 'f', 'य़': 'y' };
  const V = { 'अ': 'a', 'आ': 'aa', 'इ': 'i', 'ई': 'ee', 'उ': 'u', 'ऊ': 'oo', 'ए': 'e', 'ऐ': 'ai', 'ओ': 'o', 'औ': 'au', 'ऋ': 'ri', 'ऑ': 'o', 'ऍ': 'e' };
  const M = { 'ा': 'aa', 'ि': 'i', 'ी': 'ee', 'ु': 'u', 'ू': 'oo', 'े': 'e', 'ै': 'ai', 'ो': 'o', 'ौ': 'au', 'ृ': 'ri', 'ॉ': 'o', 'ॅ': 'e' };
  const NUKTA = '़', VIRAMA = '्';

  // Transliterate one Devanagari word with simple schwa deletion (final a dropped; a medial a dropped between
  // two consonants when the next consonant carries a vowel, as in "samajhna", "khelna").
  function word(w) {
    const units = []; // {c: consonant roman or '', v: vowel roman or null (inherent), vowelOnly}
    const ch = [...w.normalize('NFC')];
    for (let i = 0; i < ch.length; i++) {
      let x = ch[i];
      if (ch[i + 1] === NUKTA) { x += NUKTA; i++; }
      if (C[x] != null) { units.push({ c: C[x], v: null }); continue; }
      if (V[x] != null) { units.push({ c: '', v: V[x], ind: true }); continue; }
      if (M[x] != null && units.length) { units[units.length - 1].v = M[x]; continue; }
      if (x === VIRAMA && units.length) { units[units.length - 1].v = ''; continue; }
      if ((x === 'ं' || x === 'ँ') && units.length) { units[units.length - 1].nasal = true; continue; }
      if (x === 'ः' && units.length) { units[units.length - 1].v = (units[units.length - 1].v || 'a') + 'h'; continue; }
      units.push({ raw: x });
    }
    // schwa deletion
    units.forEach((u, i) => {
      if (u.raw != null || u.c === '' || u.v !== null) return;
      const next = units[i + 1];
      if (!next || next.raw != null) { u.v = units.length > 1 ? '' : 'a'; return; }
      const prev = units[i - 1];
      const nextHasVowel = next.v !== null && next.v !== '';
      if (i > 0 && prev && prev.raw == null && prev.v !== '' && nextHasVowel && !units[i + 2]?.ind) u.v = '';
      else u.v = 'a';
    });
    let out = '';
    units.forEach(u => {
      if (u.raw != null) { out += u.raw; return; }
      out += u.c + (u.v || '');
      if (u.nasal) out += 'n';
    });
    if (units.length > 1) out = out.replace(/aa$/, 'a');
    out = out.replace(/ee$/, 'i');
    return out.replace(/aao/g, 'ao').replace(/ie$/, 'iye').replace(/ae$/, 'aye').replace(/aae/g, 'aaye').replace(/en$/, 'ein').replace(/aahi/g, 'ahi');
  }

  const DEV = /[ऀ-ॿ]/;
  function roman(text) {
    if (!text || !DEV.test(text)) return text;
    let s = String(text);
    // multi-word phrases first, then single words
    for (const k of Object.keys(WORDS).filter(k => k.includes(' ')).sort((a, b) => b.length - a.length)) s = s.split(k).join(WORDS[k]);
    // The Hindi full stop (।, U+0964/0965) is not part of a word, so "टोकरी।" still finds "टोकरी" in the list.
    s = s.replace(/[\u0900-\u0963\u0966-\u097F]+(?:-[\u0900-\u0963\u0966-\u097F]+)?/g, w => WORDS[w] != null ? WORDS[w] : word(w));
    s = s.replace(/।/g, '.').replace(/\s+([.!?,])/g, '$1');
    // Capitalise the start of the text and of each sentence.
    // (a single letter like the 'm' in "m se milo" is the letter being taught: never capitalised)
    return s.replace(/(^\s*|[.!?]\s+)([a-z])(?=[a-z])/g, (m, a, b) => a + b.toUpperCase());
  }
  G.roman = roman;
})(window.G);
