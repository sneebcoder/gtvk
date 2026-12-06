"""Story scripts v2 (4 Dec 2026): every lesson video rewritten as a short story episode.

Rules (from reports/Kids lesson scripts and mother tongue.md):
- Never open like school. Open on a surprise or a problem; the child is the hero who helps Mitthu.
- Beats: Surprise → Want → Teach → More → Trouble (Chintu the monkey causes the mistake) → Save (the tap question)
  → Win (recap + teaser for the next episode + a card for the parent).
- The fun is about the concept. One setting, no side plots. About 90 seconds, at most ~140 spoken words.
- Object first, word after ("Tomato red hai"). Each target word 6–10 times. English target word ends the line.
- Hindi bridge once, the first time a word is taught: "red — matlab laal — red!". Never for letter sounds.
  Feelings stories (Kahani) stay in Hindi: they teach feelings, not English words.
- Safety lessons (S1.3) have no jokes and no Chintu.
{naam} = the child's first name. /m/ = the letter sound.
Columns per beat: (beat type, on screen / what happens, Mitthu says, sound, tap question feedback).
"""

SUBJ = {"P": "Pehchaano (Meri Duniya)", "N": "Numeracy (Ginti)", "L": "Literacy (Awaaz)", "S": "SEL (Kahani)"}

EPISODES = [
 # ---------------- Pehchaano (colours, family, body) ----------------
 ("P1.1", "Red aur Yellow", "Chintu ne sab mila diya!", [
  ("Surprise", "Crash! Fruits all over Dadi's thela; Chintu runs off laughing", "Arre baap re! Chintu ne Dadi ke saare fruits gira diye!", "crash, monkey laugh", ""),
  ("Want", "Two empty baskets: one red, one yellow", "Dadi aane wali hain. {naam}, jaldi! Red tokri, yellow tokri. Meri help karoge?", "", ""),
  ("Teach", "🍅 rolls up big; the red basket glows", "Dekho, tomato. Tomato red hai. Red — matlab laal — red!", "pop", ""),
  ("More", "🌶️ then 🍎 hop into the red basket", "Chilli bhi red. Apple bhi red. Red tokri mein!", "boing ×2", ""),
  ("Teach", "🍌 big; the yellow basket glows", "Ab yeh, banana. Banana yellow hai. Yellow — matlab peela — yellow!", "pop", ""),
  ("More + Trouble", "🌼 and 🍋 hop into yellow; Chintu sneaks 🍅 into the yellow basket and giggles", "Flower yellow, lemon yellow. Arre Chintu! Tomato yellow hai? Nahin! Tomato red hai!", "boing, giggle", ""),
  ("Save", "Chintu holds a red and a yellow balloon, same shape, and won't give the red one", "{naam}, Chintu ko pakdo! Red wala balloon kaun sa hai? Tap karo!", "", "Right: Haan! Balloon red hai. Red! · Wrong: Yeh balloon yellow hai. Red wala dhoondo — laal wala!"),
  ("Win", "Baskets full; Dadi arrives smiling; Chintu has tomato all over his face. Parent card: Ghar mein ek red aur ek yellow cheez dhoondo.", "Shabaash! Red tokri, yellow tokri. Red! Yellow! Kal Chintu kaunse rang churayega? Blue? Green?", "cheer", ""),
 ]),
 ("P1.2", "Blue aur Green", "Chintu ne rang chura liye!", [
  ("Surprise", "The garden is all grey; Chintu runs past with paint buckets", "Arre! Aasmaan grey, patte grey! Chintu ne saare rang chura liye!", "whoosh, monkey laugh", ""),
  ("Want", "Mitthu holds two paint brushes", "Chalo {naam}, rang wapas laate hain! Pehle aasmaan.", "", ""),
  ("Teach", "Mitthu paints the sky; a 💧 drop shines", "Aasmaan blue hai. Paani bhi blue. Blue — matlab neela — blue!", "splash", ""),
  ("More", "🧢 and 🐳 turn blue one by one", "Cap blue. Whale blue. Blue, blue!", "pop ×2", ""),
  ("Teach", "Mitthu paints a leaf, then looks at himself", "Patta green hai. Aur dekho — main bhi green hoon! Green — matlab hara — green!", "pop", ""),
  ("More + Trouble", "🥒 and 🥦 turn green; Chintu splashes blue on the leaf", "Kheera green, broccoli green. Chintu! Patta blue hai? Nahin! Patta green hai!", "splash, giggle", ""),
  ("Save", "Two balloons, same shape: green and blue", "{naam}, green wala balloon kaun sa hai? Tap karo!", "", "Right: Haan! Balloon green hai. Green! · Wrong: Yeh blue hai. Green dhoondo — hara wala!"),
  ("Win", "Garden full of colour again; Chintu is painted blue and green. Parent card: Bahar jaake ek blue aur ek green cheez dikhao.", "Aasmaan blue, patte green. Blue! Green! Kal Chintu raat mein kuch karega… kaala-kaala!", "cheer", ""),
 ]),
 ("P1.3", "Black aur White", "Panda ke rang gayab!", [
  ("Surprise", "A panda arrives, but it is completely grey and sad", "Thak thak! Ek naya dost aaya — panda! Par… iske rang kahan gaye?", "knock", ""),
  ("Want", "Chintu peeks from behind a tree with two paint pots", "Chintu ne churaye! Chalo {naam}, panda ko uske rang wapas do!", "", ""),
  ("Teach", "Panda's ears and eye patches turn black", "Panda ke kaan black hain. Black — matlab kaala — black!", "pop", ""),
  ("More", "🎩 and 🎱 appear, black", "Topi black. Ball black. Black, black!", "pop ×2", ""),
  ("Teach", "Panda's face and tummy turn white", "Panda ka pet white hai. White — matlab safed — white!", "pop", ""),
  ("More + Trouble", "🥛, ☁️, 🥚 appear white; Chintu paints the panda's ears white", "Doodh white, badal white. Chintu! Kaan white? Nahin! Panda ke kaan black hain!", "giggle", ""),
  ("Save", "Two balloons, same shape: black and white", "{naam}, black wala balloon kaun sa hai? Tap karo!", "", "Right: Haan! Black! · Wrong: Yeh white hai. Black dhoondo — kaala wala!"),
  ("Win", "Panda is black and white and happy, hugs Mitthu. Parent card: Ghar mein ek black aur ek white cheez dhoondo.", "Panda black aur white! Black! White! Kal Pari apni family se milayegi!", "cheer", ""),
 ]),
 ("P1.4", "Mera parivaar", "Chintu ne photos mila di!", [
  ("Surprise", "Pari's photo wall: all photos fallen in a heap; Chintu wearing Papa's glasses", "Arre! Pari ki family ki photos gir gayi! Aur Chintu ne Papa ka chashma pehna hai!", "crash, giggle", ""),
  ("Want", "Pari points at empty frames", "Pari kehti hai: meri family wapas lagao! {naam}, chalo milkar lagate hain.", "", ""),
  ("Teach", "👩 photo goes up", "Yeh hai Pari ki mother. Mother — matlab mummy — mother!", "pop", ""),
  ("Teach", "👨 photo goes up", "Yeh hain father. Father — matlab papa — father!", "pop", ""),
  ("Teach", "👵 and 👴 go up", "Grandmother — matlab dadi. Grandfather — matlab dada. Grandmother, grandfather!", "pop ×2", ""),
  ("More + Trouble", "👦 and 👧 go up; Chintu puts his own photo in father's frame", "Brother — bhaiya. Sister — didi. Chintu! Tum father ho? Nahin! Yeh father hain!", "giggle", ""),
  ("Save", "Two photos: mother and grandmother", "{naam}, Pari ki mother kaun si hai? Tap karo!", "", "Right: Haan! Yeh mother hain. Mother! · Wrong: Yeh grandmother hain. Mother dhoondo — mummy!"),
  ("Win", "Full family wall; Pari says 'This is my family!'; Chintu gets his own little frame. Parent card: Photo dikhakar bolo: This is my mother, this is my father.", "Mother, father, grandmother, grandfather, brother, sister! Kal Golu ki drawing mein kuch gayab hoga!", "cheer", ""),
 ]),
 ("P1.5", "Mera shareer", "Chehra kahan gaya?", [
  ("Surprise", "Golu's drawing of a face: blank; Chintu holds an eraser", "Oho! Golu ne chehra banaya tha. Chintu ne sab mita diya!", "rub-rub, giggle", ""),
  ("Want", "Golu sad, holding crayons", "{naam}, chalo chehra wapas banate hain!", "", ""),
  ("Teach", "👀 drawn in; Mitthu blinks", "Pehle eyes. Eyes — matlab aankhen — eyes! Mitthu ki bhi eyes!", "pop", ""),
  ("Teach", "👂 drawn on both sides", "Ab ears. Ears — matlab kaan — ears!", "pop", ""),
  ("Teach", "👃 drawn; Mitthu sniffs a flower", "Yeh nose. Nose — matlab naak — nose! Sniff sniff!", "sniff", ""),
  ("Teach + Trouble", "👄 drawn; Chintu draws the nose on top of the head", "Aur mouth — matlab munh — mouth! Chintu! Nose sar pe? Nahin! Nose yahan hai!", "giggle", ""),
  ("Save", "Two parts glow: nose and mouth", "{naam}, nose kaun si hai? Tap karo!", "", "Right: Haan! Nose! Sniff sniff! · Wrong: Yeh mouth hai. Nose dhoondo — naak!"),
  ("Win", "Face complete and smiling; Golu laughs. Parent card: Khelo — 'touch your nose', 'touch your eyes'.", "Eyes, ears, nose, mouth! Ab apni nose chhuo! Kal Dadi ke ghar mehmaan aayenge!", "cheer", ""),
 ]),
 # ---------------- Ginti (numbers) ----------------
 ("N1.1", "2 se milo", "Darwaze pe kaun hai?", [
  ("Surprise", "Thak thak! Two shadows behind the door", "Thak thak! Darwaze pe kaun hai? Do parchhaiyan!", "knock", ""),
  ("Want", "Dadi's kitchen, an empty plate", "Mehmaan aaye! Har mehmaan ko ek laddoo. Kitne laddoo chahiye, {naam}?", "", ""),
  ("Teach", "Door opens: Pari walks in, then Golu", "Pari — one. Golu — one, two. Two! Two — matlab do — two!", "door, pop", ""),
  ("More", "2 laddoos land on the plate; 2 fingers; 2 eyes", "Laddoo: one, two — two! Ungliyan: two. Aankhen bhi two!", "pop ×2", ""),
  ("Trouble", "Chintu drops a third laddoo on the plate", "Chintu! One, two, three — three? Mehmaan toh two hain! (Chintu grabs one and runs)", "giggle", ""),
  ("Save", "Two plates, same laddoos: 2 and 3", "{naam}, mehmaanon ki plate kaun si hai? Two laddoo wali tap karo!", "", "Right: Haan! One, two — two laddoo! · Wrong: Isme one, two, three — three hain. Two wali dhoondo — do wali!"),
  ("Win", "Pari and Golu eat; the numeral 2 appears on the door. Parent card: Khaane pe do roti gin ke do: one, two!", "One, two — two! Yeh likhte hain aise: 2. Thak thak thak… kal teen parchhaiyan!", "cheer", ""),
 ]),
 ("N1.2", "3 se milo", "Teen parchhaiyan!", [
  ("Surprise", "Thak thak thak! Three shadows at the door", "Thak thak thak! Aaj teen parchhaiyan! Kaun aaya?", "knock ×3", ""),
  ("Want", "Mitthu with a plate of 2 laddoos", "Mere paas two laddoo hain. Kya kaafi hain? Chalo gino, {naam}!", "", ""),
  ("Teach", "Pari, Golu, then Dadi walk in", "Pari — one. Golu — two. Dadi — three! Three — matlab teen — three!", "door, pop", ""),
  ("More", "A third laddoo; 3 fingers; an auto with 3 wheels", "Laddoo: one, two, three — three! Auto ke pahiye bhi three!", "pop, beep", ""),
  ("Trouble", "Chintu eats one laddoo: only 2 left", "Arre! One, two… sirf two? Chintu ne kha liya! Three chahiye!", "munch, giggle", ""),
  ("Save", "Two plates, same laddoos: 3 and 2", "{naam}, teen mehmaan. Three laddoo wali plate tap karo!", "", "Right: Haan! One, two, three — three! · Wrong: Isme one, two — two hain. Three dhoondo — teen wali!"),
  ("Win", "Everyone eats; numeral 3 on the door. Parent card: Auto dikhe to pahiye gino: one, two, three!", "One, two, three — three! Likhte hain aise: 3. Kal Dadi ki rasoi mein plate mix-up!", "cheer", ""),
 ]),
 ("N1.3", "Number milao 1·2·3", "Plate mix-up!", [
  ("Surprise", "Dadi's kitchen; plates are all jumbled; Chintu juggling laddoos", "Arre! Dadi ki plates ulti-pulti! Chintu juggling kar raha hai!", "crash, giggle", ""),
  ("Want", "Dadi calls out orders", "Dadi kehti hain: Pari ko one, Golu ko two, Dadi ko three. {naam}, help karo!", "", ""),
  ("Teach", "Plate with 1 laddoo slides to Pari", "Pari ki plate: one laddoo. One!", "pop", ""),
  ("More", "Plates with 2 and 3 slide to Golu and Dadi", "Golu: one, two — two! Dadi: one, two, three — three!", "pop ×2", ""),
  ("Trouble", "Chintu swaps Golu's and Dadi's plates", "Chintu! Golu ki plate mein three? Nahin! Golu ko two chahiye!", "giggle", ""),
  ("Save", "Three plates: 1, 2, 3 laddoos", "{naam}, Dadi ko three chahiye. Three laddoo wali plate tap karo!", "", "Right: Haan! One, two, three — three! · Wrong: Yeh ___ hai. Three dhoondo — teen wali!"),
  ("Win", "Everyone eats happily; Chintu gets one. Parent card: Khaane pe poocho: kitni roti? Saath mein gino.", "One, two, three! Sab ki plate sahi! Kal numbers ki shakal dekhenge!", "cheer", ""),
 ]),
 ("N1.4", "Number ki shakl 1·2·3", "Postman Mitthu", [
  ("Surprise", "Mitthu with a postman cap and 3 letters; three houses with number signs", "Main postman Mitthu! Teen chitthiyan, teen ghar. Kaunsa ghar kiska?", "bell", ""),
  ("Want", "Each letter has a number on it", "Ghar ka number dekho, {naam}, aur chitthi do!", "", ""),
  ("Teach", "Sign '1' glows; a candle appears beside it", "Yeh one hai. Seedhi line — jaise mombatti. One!", "pop", ""),
  ("Teach", "Sign '2' glows; a duck appears beside it", "Yeh two hai. Jaise paani mein batakh. Two!", "quack", ""),
  ("Teach + Trouble", "Sign '3' glows; Chintu turns the 3 sign backwards", "Yeh three — do gol pet! Arre Chintu! Ulta three? Seedha karo! Three!", "giggle", ""),
  ("Save", "Two house signs: 2 and 3", "{naam}, Golu ka ghar number two hai. Two wala ghar tap karo!", "", "Right: Haan! Two — batakh jaisa! · Wrong: Yeh three hai. Two dhoondo — batakh wala!"),
  ("Win", "All letters delivered; families wave. Parent card: Phone ya remote par 1, 2, 3 dhoondo.", "One, two, three! Saari chitthiyan pahunch gayi! Kal baarish mein numbers mit jaayenge…", "cheer", ""),
 ]),
 ("N1.5", "Likho 1·2·3", "Baarish ne mita diya!", [
  ("Surprise", "Rain! The house numbers wash away", "Arre! Baarish ne ghar ke numbers mita diye!", "rain", ""),
  ("Want", "Mitthu with a paint brush", "Chalo, wapas likhte hain! Pehle main dikhata hoon, phir tum, {naam}.", "", ""),
  ("Teach", "Mitthu writes 1: top to bottom from the green dot", "One: hare gole se shuru, upar se neeche. Seedhi line. One!", "brush", ""),
  ("Teach", "Mitthu writes 2", "Two: upar gol ghumao, phir neeche, phir seedha. Two!", "brush", ""),
  ("Teach + Trouble", "Mitthu writes 3; Chintu writes a backwards 2", "Three: do gol pet. Chintu! Ulta two? Phir se likho!", "giggle", ""),
  ("Save", "Two 2s: one correct, one backwards", "{naam}, sahi two kaun sa hai? Tap karo!", "", "Right: Haan! Sahi two! · Wrong: Yeh ulta hai. Sahi two dhoondo — batakh jaisa!"),
  ("Win", "Numbers back on the houses; sun comes out. Then the child traces. Parent card: Aate ya kaagaz pe 1, 2, 3 likho.", "One, two, three wapas! Ab tumhari baari — ungli se likho!", "cheer", ""),
 ]),
 # ---------------- Awaaz (letter sounds) ----------------
 ("L1.1", "m se milo", "Jaadu ka dabba", [
  ("Surprise", "A box in the corner hums and shakes", "Shh… suno! Mmmmm… Yeh awaaz kahan se aa rahi hai?", "hum, shake", ""),
  ("Want", "The box opens one eye", "Yeh jaadu ka dabba hai! Bhooka hai — sirf /m/ wali cheezein khaata hai. Chalo khilaate hain, {naam}!", "", ""),
  ("Teach", "🥭 goes in; the box burps and an m shaped like the mango pops out", "Mango! Mmm-ango. Shuru mein /m/. Dekho — m, mango jaisa! /m/!", "munch, burp", ""),
  ("More", "🥛, 📱, mummy's photo go in", "Milk — /m/. Mobile — /m/. Mummy — /m/! Mmm!", "munch ×3", ""),
  ("Trouble", "Chintu throws in a 🍌; the box spits it out", "Chintu! B-b-banana… /b/ hai! Dabba ko /m/ chahiye!", "boing, giggle", ""),
  ("Save", "🥛 and 🍌", "Suno: /m/. {naam}, dabba ko kya khilaayein? Tap karo!", "", "Right: Haan! Mmm-ilk! /m/! · Wrong: Banana /b/ se. /m/ wali dhoondo — mmm!"),
  ("Win", "The box opens wide; confetti makes a big m. Parent card: Ghar mein /m/ wali cheez dhoondo: mobile, mirror, mug.", "Aaj ki awaaz: /m/ — m! Mango, milk, mobile! (box hiccups: aaa!) Kal yeh kya khaayega?", "cheer, hiccup", ""),
 ]),
 ("L1.2", "a se milo", "Dabba bola: aaa!", [
  ("Surprise", "The box hiccups 'aaa!' and jumps", "Aaa! Aaa! Dabba ko hichki aa rahi hai!", "hiccup", ""),
  ("Want", "", "Hichki tab rukegi jab use /a/ wali cheez milegi. {naam}, help karo!", "", ""),
  ("Teach", "🍎 goes in; an a shaped like the apple pops out", "Apple! Aa-pple. Shuru mein /a/. Dekho — a, apple jaisa! /a/!", "munch", ""),
  ("More", "🐜 and 🏹 go in", "Ant — /a/. Arrow — /a/. Aa, aa!", "munch ×2", ""),
  ("Trouble", "Chintu throws a 🐝; the box spits it out", "Chintu! Bee… /b/ hai! /a/ nahi!", "boing, buzz", ""),
  ("Save", "🐜 and 🐝", "Suno: /a/. {naam}, dabba ko kya do? Tap karo!", "", "Right: Haan! Aa-nt! /a/! · Wrong: Bee /b/ se. /a/ wali dhoondo — aaa!"),
  ("Win", "Hichki stops; a big a. Parent card: Khaana khaate bolo: /a/ apple!", "Hichki band! Aaj ki awaaz: /a/ — a! Apple, ant, arrow! Kal dabba ke do munh honge!", "cheer", ""),
 ]),
 ("L1.3", "Awaaz milao: m, a", "Do munh wala dabba", [
  ("Surprise", "The box now has two mouths: one says mmm, one says aaa", "Arre! Dabba ke do munh! Ek bolta mmm, ek bolta aaa!", "hum, hiccup", ""),
  ("Want", "A pile of things on the floor", "Har cheez sahi munh mein. {naam}, chalo khilaate hain!", "", ""),
  ("Teach", "🥭 goes into the m mouth", "Mango — /m/. M wale munh mein!", "munch", ""),
  ("Teach", "🍎 goes into the a mouth", "Apple — /a/. A wale munh mein!", "munch", ""),
  ("Trouble", "Chintu throws the mango into the a mouth; it spits it out", "Chintu! Mango /a/ hai? Nahin! Mmm-ango — /m/!", "boing, giggle", ""),
  ("Save", "Two mouths glow: m and a", "Suno: /a/. {naam}, kaunsa munh bolta hai /a/? Tap karo!", "", "Right: Haan! a — /a/! · Wrong: Yeh m hai — /m/. /a/ wala dhoondo — aaa!"),
  ("Win", "Both mouths full and happy. Parent card: 'I spy' khelo: /m/ ya /a/ wali cheez?", "/m/ aur /a/! Mmm! Aaa! Kal dabba ghadi ki tarah bolega… t-t-t!", "cheer", ""),
 ]),
 ("L1.4", "t se milo", "Tik tik dabba", [
  ("Surprise", "The box ticks like a clock: t-t-t", "T-t-t-t… yeh dabba ghadi ban gaya!", "tick", ""),
  ("Want", "", "Ghadi rukegi jab use /t/ wali cheez milegi. {naam}, chalo!", "", ""),
  ("Teach", "🍅 goes in; a t shaped like the tomato pops out", "Tomato! T-t-tomato. Shuru mein /t/. Dekho — t! /t/!", "munch", ""),
  ("More", "🐯 and 🧸 go in", "Tiger — /t/. Teddy — /t/. T-t-t!", "munch ×2", ""),
  ("Trouble", "Chintu throws a 🥔; the box spits it out", "Chintu! Potato… /p/ hai! /t/ nahi!", "boing, giggle", ""),
  ("Save", "🍅 and 🥔", "Suno: /t/. {naam}, dabba ko kya do? Tap karo!", "", "Right: Haan! T-tomato! /t/! · Wrong: Potato /p/ se. /t/ wali dhoondo!"),
  ("Win", "Ticking stops; a big t. Parent card: Ghar mein /t/ wali cheez: tap, table, tiffin.", "Aaj ki awaaz: /t/ — t! Tomato, tiger, teddy! Kal dabba ke teen munh!", "cheer", ""),
 ]),
 ("L1.5", "Awaaz milao: m, a, t", "Teen munh wala dabba", [
  ("Surprise", "Three mouths: mmm, aaa, t-t-t", "Ab teen munh! Mmm, aaa, t-t-t! Kitna shor!", "hum, hiccup, tick", ""),
  ("Want", "", "Har cheez sahi munh mein, {naam}!", "", ""),
  ("Teach", "🥭 to m", "Mango — /m/. M mein!", "munch", ""),
  ("More", "🍎 to a, 🍅 to t", "Apple — /a/. Tomato — /t/!", "munch ×2", ""),
  ("Trouble", "Chintu feeds the tomato to the m mouth; it spits", "Chintu! Tomato /m/ hai? Nahin! T-tomato — /t/!", "boing, giggle", ""),
  ("Save", "Three mouths glow: m, a, t", "Suno: /t/. {naam}, kaunsa munh bolta hai /t/? Tap karo!", "", "Right: Haan! t — /t/! · Wrong: Yeh ___ hai. /t/ wala dhoondo — t-t-t!"),
  ("Win", "All three mouths happy; dabba does a dance. Parent card: 'I spy' khelo: /m/, /a/ ya /t/?", "/m/, /a/, /t/! Tum awaazon ke raja ho! Kal dabba dhol bajayega!", "cheer", ""),
 ]),
 ("L3.1", "d se milo", "Dhol wala dabba", [
  ("Surprise", "The box drums: d-d-d", "D-d-d-d! Dabba dhol baja raha hai!", "drum", ""),
  ("Want", "", "Use /d/ wali cheez chahiye. {naam}, dhoondo!", "", ""),
  ("Teach", "🥁 goes in; a d shaped like the drum pops out", "Drum! D-d-drum. Shuru mein /d/. Dekho — d! /d/!", "drum", ""),
  ("More", "🦆 and 🚪 go in", "Duck — /d/. Door — /d/. D-d-d!", "quack, door", ""),
  ("Trouble", "Chintu throws a 🐓; the box spits it out", "Chintu! Hen… /h/ hai! /d/ nahi!", "boing, cluck", ""),
  ("Save", "🦆 and 🐓", "Suno: /d/. {naam}, dabba ko kya do? Tap karo!", "", "Right: Haan! D-duck! /d/! · Wrong: Hen /h/ se. /d/ wali dhoondo!"),
  ("Win", "A big d; the box drums happily. Parent card: Ghar mein /d/: door, doll, dustbin.", "Aaj ki awaaz: /d/ — d! Drum, duck, door! Kal dabba hairaan hoga… ooo!", "cheer, drum", ""),
 ]),
 ("L3.2", "o se milo", "Hairaan dabba", [
  ("Surprise", "The box makes a round mouth: 'o-o-o!'", "O! O! Dabba hairaan hai! Kya dekha?", "wow", ""),
  ("Want", "", "Use /o/ wali cheez chahiye. {naam}, chalo!", "", ""),
  ("Teach", "🐙 climbs in; an o pops out", "Octopus! O-ctopus. Shuru mein /o/. Dekho — o, gol gol! /o/!", "splash", ""),
  ("More", "🦦 and 🐂 go in", "Otter — /o/. Ox — /o/. O, o!", "splash, moo", ""),
  ("Trouble", "Chintu throws a 🐟; the box spits it out", "Chintu! Fish… /f/ hai! /o/ nahi!", "boing, splash", ""),
  ("Save", "🐙 and 🐟", "Suno: /o/. {naam}, dabba ko kya do? Tap karo!", "", "Right: Haan! O-ctopus! /o/! · Wrong: Fish /f/ se. /o/ wali dhoondo!"),
  ("Win", "A big o. Parent card: Light ka button: on, off! /o/!", "Aaj ki awaaz: /o/ — o! Octopus, otter, ox! Kal dabba gargle karega… g-g-g!", "cheer", ""),
 ]),
 ("L3.4", "g se milo", "Gargle wala dabba", [
  ("Surprise", "The box gargles: g-g-g", "G-g-g-g! Dabba gargle kar raha hai!", "gargle", ""),
  ("Want", "", "Use /g/ wali cheez chahiye. {naam}, dhoondo!", "", ""),
  ("Teach", "🐐 jumps in; a g shaped like the goat pops out", "Goat! G-g-goat. Shuru mein /g/. Dekho — g! /g/!", "bleat", ""),
  ("More", "🎁 and 🍇 go in", "Gift — /g/. Grapes — /g/. G-g-g!", "munch ×2", ""),
  ("Trouble", "Chintu throws a 🐄; the box spits it out", "Chintu! Cow… /c/ hai! /g/ nahi!", "boing, moo", ""),
  ("Save", "🐐 and 🐄", "Suno: /g/. {naam}, dabba ko kya do? Tap karo!", "", "Right: Haan! G-goat! /g/! · Wrong: Cow /c/ se. /g/ wali dhoondo!"),
  ("Win", "A big g. Parent card: Ghar mein /g/: glass, gate.", "Aaj ki awaaz: /g/ — g! Goat, gift, grapes! Shabaash!", "cheer", ""),
 ]),
 # ---------------- Kahani (feelings; Hindi stories) ----------------
 ("S1.1", "Khush aur udaas", "Pari ki patang", [
  ("Surprise", "Pari runs in with a new kite", "Dekho! Pari ko nayi patang mili!", "whoosh", ""),
  ("Want", "Pari flies it, big smile", "Patang upar, upar! Pari ka chehra dekho — muskura raha hai. Pari khush hai!", "", ""),
  ("Teach", "Close-up of Pari's happy face", "{naam}, khush chehra aisa hota hai. Tum bhi muskurao!", "", ""),
  ("Trouble", "The string snaps; the kite flies away", "Arre! Dor toot gayi! Patang ud gayi!", "snap, whoosh", ""),
  ("Teach", "Pari's sad face, a tear", "Ab Pari udaas hai. Aankhon mein aansoo. Udaas chehra aisa hota hai.", "", ""),
  ("Save", "Two faces: happy and sad", "{naam}, Pari ab kaisi hai? Udaas wala chehra tap karo!", "", "Right: Haan, Pari udaas hai. · Wrong: Yeh khush chehra hai. Udaas wala dhoondo."),
  ("Win", "Dadi hugs Pari; Chintu brings the kite back from a tree. Parent card: Aaj khaane pe poocho: aaj kab khush hue, kab udaas?", "Dadi ne gale lagaya, aur Chintu patang le aaya! Pari phir se khush! Kal Golu ki gend kho jaayegi…", "cheer", ""),
 ]),
 ("S1.2", "Udaas ho toh kya karein?", "Golu ki gend kahan gayi?", [
  ("Surprise", "Golu searching everywhere", "Golu ki gend kho gayi! Kahan gayi?", "search", ""),
  ("Want", "Golu sits down sad", "Golu udaas hai. {naam}, jab udaas ho, tab kya karein?", "", ""),
  ("Teach", "Golu goes to Mummy", "Golu ne Mummy ko bataya: 'Meri gend kho gayi, main udaas hoon.' Bataana — pehla kaam!", "", ""),
  ("More", "Mummy hugs Golu; then Golu holds his teddy", "Mummy ne gale lagaya. Aur Golu ne apna teddy pakda. Gale lagna, apna khilauna — yeh bhi madad karte hain.", "", ""),
  ("Trouble", "Up in the tree: Chintu playing with the ball!", "Arre! Gend toh Chintu ke paas hai, ped pe!", "giggle", ""),
  ("Save", "Two choices: telling someone vs hiding alone", "{naam}, udaas ho toh kya karein? Tap karo!", "", "Right: Haan! Kisi apne ko batao. · Wrong: Akele chhupna se dil aur bhaari hota hai. Bataane wala dhoondo."),
  ("Win", "Chintu gives the ball back and says sorry; they play together. Parent card: Ek ishaara tay karo — jab udaas ho, woh ishaara, aur gale lago!", "Gend mil gayi! Udaas ho toh — batao, gale lago. Kal ek bahut zaroori baat!", "cheer", ""),
 ]),
 ("S1.3", "Mera shareer mera hai", "Pari ki suraksha shakti", [
  ("Surprise", "Calm and serious: no jokes, no Chintu. Pari with a gentle glow, like a superhero", "Pari ke paas ek suraksha shakti hai. Tumhare paas bhi hai, {naam}!", "chime", ""),
  ("Want", "Pari points to herself", "Tumhara shareer tumhara hai.", "", ""),
  ("Teach", "Pari holds her hand up: STOP", "Agar koi aise chhue jo achha na lage — zor se bolo: Nahin!", "", ""),
  ("More", "Pari walks away towards Mummy and Papa", "Wahan se chale jao. Aur Mummy-papa ya kisi bharose wale bade ko zaroor batao.", "", ""),
  ("Teach", "Pari with Mummy, calm", "Isme tumhari koi galti nahi hoti. Aur aise raaz kabhi nahi rakhte.", "", ""),
  ("Save", "Two choices: 'Nahin!' and 'Chup rahna'", "{naam}, agar kuch achha na lage, toh kya bologe? Tap karo!", "", "Right: Haan! Nahin! Phir chale jao aur batao. · Wrong: Chup nahi rehna. 'Nahin!' bolo aur batao."),
  ("Win", "Pari smiles, glow. Parent card: Bachche se baat karein: kaunsa chhoona achha hai, kaunsa nahi, aur kise batana hai.", "Nahin bolo, chale jao, batao! Yeh hai tumhari suraksha shakti!", "chime", ""),
 ]),
 ("S2.1", "Gussa kya hai?", "Dhadaam!", [
  ("Surprise", "Golu and Pari stack a tall tower of katoris", "Golu aur Pari katoriyon ka tower bana rahe hain. Upar, upar, upar!", "clink", ""),
  ("Want", "", "Bas ek aur katori, aur tower poora!", "", ""),
  ("Trouble", "Chintu jumps; the tower falls", "Dhadaam! Chintu kooda, aur tower gir gaya!", "crash", ""),
  ("Teach", "Golu angry: red face, tight fists", "Golu ko gussa aaya. Dekho — chehra laal, mutthi tight, saans tez.", "huff", ""),
  ("More", "Mitthu shows his own fist tight", "Gussa aisa lagta hai — andar garam garam. {naam}, kabhi tumhe bhi aata hai?", "", ""),
  ("Save", "Three faces: happy, sad, angry", "{naam}, gusse wala chehra kaun sa hai? Tap karo!", "", "Right: Haan, yeh gussa hai. · Wrong: Yeh ___ hai. Gusse wala dhoondo — chehra laal."),
  ("Win", "Mitthu sits with Golu. Parent card: Baat karein: tumhe kab gussa aata hai? Pehle aap bataiye.", "Gussa aana theek hai. Par phir kya karein? Kal Dadi ek jaadu ki batti batayengi!", "", ""),
 ]),
 ("S2.2", "Traffic light", "Dadi ki jaadu ki batti", [
  ("Surprise", "The tower falls again (Chintu's tail); Golu's fists go tight", "Dhadaam! Tower phir gira! Golu ki mutthi tight!", "crash, huff", ""),
  ("Want", "Dadi holds up a 🚦", "Dadi boli: 'Golu, traffic light yaad karo!'", "", ""),
  ("Teach", "🔴 glows; Golu freezes", "Laal batti: ruko. Kuch mat karo.", "ding", ""),
  ("Teach", "🟡 glows; Golu breathes in and out", "Peeli batti: teen lambi saans. Andar… baahar… {naam}, tum bhi!", "breath", ""),
  ("Teach", "🟢 glows; Golu talks to Chintu", "Hari batti: batao kya hua. 'Mujhe gussa aaya kyonki tower gir gaya.'", "ding", ""),
  ("Save", "The three lights, mixed up", "{naam}, pehle kaunsi batti? Tap karo!", "", "Right: Haan! Laal — pehle ruko. · Wrong: Pehle laal batti — ruko."),
  ("Win", "Chintu says sorry; all three build the tower again, taller. Parent card: Laal, peela, hara kaagaz ghar mein lagao. Gussa aaye to sab bolo: laal batti!", "Chintu ne sorry bola, aur sab ne milkar tower banaya! Laal, peela, hara — ruko, saans lo, batao!", "cheer", ""),
 ]),
]


def rows():
    out = [["Subject", "Lesson", "Title", "Episode", "Beat", "Beat type", "On screen / what happens",
            "Mitthu says (Hinglish)", "Sound", "Tap question: if right / if wrong", "Spoken words (video)"]]
    for lid, title, ep, beats in EPISODES:
        words = sum(len(b[2].replace("{naam}", "naam").split()) for b in beats)
        for i, (bt, scr, say, snd, fb) in enumerate(beats, 1):
            out.append([SUBJ[lid[0]], lid, title, ep, i, bt, scr, say, snd, fb, words if i == 1 else ""])
    return out


if __name__ == "__main__":
    import json, sys
    r = rows()
    if len(sys.argv) > 1:
        json.dump(r, open(sys.argv[1], "w"), ensure_ascii=False)
    for lid, title, ep, beats in EPISODES:
        print(lid, ep, len(beats), "beats,", sum(len(b[2].replace("{naam}", "naam").split()) for b in beats), "words")
    print(len(r) - 1, "rows")
