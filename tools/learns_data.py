"""'What my child learns': one plain-English view of exactly what each subject teaches in the year.
Edit here, then run tools/build_lesson_plan.py. Each topic row matches one unit in lesson_plan_data.py
(lesson counts are taken from there). Words the child learns are written as they are taught: in English.
"""

# (subject, app tile, year summary, [(unit id, topic, exactly what is taught, by the end your child can...)])
LEARNS = [
    ("Maths (Numeracy)", "123",
     "Numbers 0 to 20, one number at a time. For each number the child first learns how many it is and its English name "
     "(\"three\"), then its written numeral, then how to write it. 1, 2 and 3 are learned by seeing them at a glance; from 4 on, "
     "the child counts. Then comparing groups, one more and one less, counting back, and adding and taking away with objects. "
     "Numbers are said in English (one, two, three…), with Hindi around them.",
     [
         ("N1", "Meet 1, 2, 3",
          "One number per lesson: two, then three, each seen at a glance, named in English and shown on fingers · "
          "telling one, two and three apart · the numerals 1, 2, 3 · writing 1, 2, 3",
          "Recognise 1, 2 and 3 things without counting, name them in English, and read and write 1, 2, 3"),
         ("N2", "Meet 4 and 5, and counting",
          "Saying one to five in order and what comes next · four and five: too many to see at once, so we count · "
          "touching each thing once, and the last number tells how many · giving exactly the number asked for · numerals and writing 4 and 5",
          "Count up to 5 things, say how many, hand over that many, and read and write 1 to 5"),
         ("N3", "Meet 6 to 10",
          "Saying one to ten in order · six to ten, each one as 'five and some more' (ten is two full hands) · "
          "counting each one and meeting its numeral · matching 6 to 10 across things, words and numerals",
          "Count up to 10 things and read the numerals 6 to 10"),
         ("N4", "Counting to 10, for real",
          "Writing 6 to 10 (10 is a 1 and a 0) · counting scattered things without losing track · giving exactly 6 to 10 things · "
          "putting 1 to 10 in order and finding a missing number",
          "Count, give, read, write and order numbers to 10"),
         ("N5", "More, less and the same",
          "Which group has more, which has less · making two groups the same by matching one-to-one · "
          "comparing groups up to 10 by counting · comparing by number, not size (3 big balls vs 5 small) · most and least of three groups",
          "Compare two groups up to 10 and say which has more, less, or the same"),
         ("N6", "One more, one less; before and after",
          "One more and one less, within 5 and then within 10 · the number just before, just after and in between, on a 1 to 10 track · "
          "first and last in a line",
          "Say what is one more or one less than any number up to 10, and what comes before and after"),
         ("N7", "Five-frame, counting back, zero",
          "Seeing 4 and 5 at a glance in dice and finger patterns · reading a 5-frame · counting back from 5, then from 10 · "
          "zero means none · the same number stays the same however things are arranged",
          "Recognise up to 5 without counting, count back from 10, and understand 0"),
         ("N8", "Putting together and taking away",
          "Putting two groups together and counting all: totals up to 5, then 7, then 10 · picture story sums (\"3 birds came, 2 more came\") · "
          "taking away within 3, then within 5, and counting what is left · telling whether a story adds or takes away",
          "Add two small groups up to 10 and take away within 5, using objects"),
         ("N9", "Numbers 11 to 20, and the year review",
          "Saying eleven to twenty · counting past 10 using a bundle of 10 · counting up to 20 scattered things · "
          "reading and writing 11 to 20 · a year milestone",
          "Count, read and write numbers up to 20"),
     ]),
    ("English (Literacy)", "Aa",
     "The year of letter sounds. The child learns the sound of every letter (easiest to say first: m, a, t…), each one drawn as a picture "
     "they know (m as a mango), hears which words start with each sound, traces every letter, and ends the year with letter names (ABC), "
     "capitals and their own name. No reading words yet: joining sounds into words is the main skill of age 6. Answers are taps.",
     [
         ("L1", "Letters m, a, t",
          "New sounds and their picture words: m (mango, moon, milk, mouse) · a (apple, ant, arrow, axe) · t (tomato, tiger, teddy, tap) · each letter is drawn as its picture first (m as a mango) · sound match: sound → letter, letter → sound, which word starts with it, sort pictures by first sound · milestone",
          "Know the sounds m, a, t, match each to its letter, and find words that start with them"),
         ("L2", "Letters p, i, n",
          "New sounds and their picture words: p (parrot, pen, pencil, pizza) · i (insect, igloo, ink, injection) · n (nest, nose, net, nine) · each letter is drawn as its picture first (m as a mango) · sound match: sound → letter, letter → sound, which word starts with it, sort pictures by first sound · milestone",
          "Know the sounds p, i, n, match each to its letter, and find words that start with them"),
         ("L3", "Letters d, o, g",
          "New sounds and their picture words: d (duck, door, drum, doll) · o (octopus, otter, ox, olive) · g (goat, gift, grapes, guitar) · each letter is drawn as its picture first (m as a mango) · sound match: sound → letter, letter → sound, which word starts with it, sort pictures by first sound · milestone",
          "Know the sounds d, o, g, match each to its letter, and find words that start with them"),
         ("L4", "Letters c/k, e, h",
          "New sounds and their picture words: c and k, one sound (cat, cup, cake, kite, key) · e (egg, elephant, engine) · h (hat, hen, horse, house) · each letter is drawn as its picture first (m as a mango) · sound match: sound → letter, letter → sound, which word starts with it, sort pictures by first sound · milestone",
          "Know the sounds c/k, e, h, match each to its letter, and find words that start with them"),
         ("L5", "Letters b, u, f",
          "New sounds and their picture words: b (ball, banana, bat, bus) · u (umbrella, up, under) · f (fish, fan, frog, flower) · each letter is drawn as its picture first (m as a mango) · sound match: sound → letter, letter → sound, which word starts with it, sort pictures by first sound · milestone",
          "Know the sounds b, u, f, match each to its letter, and find words that start with them"),
         ("L6", "Letters w, s, l",
          "New sounds and their picture words: w (watch, water, window) · s (sun, snake, sock, spoon) · l (lion, lemon, leaf, lamp) · each letter is drawn as its picture first (m as a mango) · sound match: sound → letter, letter → sound, which word starts with it, sort pictures by first sound · milestone",
          "Know the sounds w, s, l, match each to its letter, and find words that start with them"),
         ("L7", "Letters r, j, v, y",
          "New sounds and their picture words: r (rabbit, rain, rose, ring) · j (jug, jam, jeep) · v (van, vase, violin) and v vs w · y (yo-yo, yak, yellow) · each letter is drawn as its picture first (m as a mango) · sound match: sound → letter, letter → sound, which word starts with it, sort pictures by first sound · milestone",
          "Know the sounds r, j, v, y, match each to its letter, and find words that start with them"),
         ("L8", "Letters x, z, qu, and all 26",
          "New sounds and their picture words: x at the end of words (box, fox, six) · z (zebra, zip, zero) · qu (queen, quilt) · the sound of every letter · each letter is drawn as its picture first · sound match games · milestone",
          "Say the sound of all 26 letters"),
         ("L9", "Letter names, capitals, my name",
          "Letter names a to z (with the alphabet song, linked to the sounds) · capitals A to Z matched to small letters · finding, naming and tracing their own name · how a book works, with an ABC picture book · the \"Ready for 6\" check",
          "Name all 26 letters, match capitals, and find and trace their own name"),
     ]),
    ("My World (Pehchaano)", "🌍",
     "About 150 everyday English words across 9 themes, 9 simple sentence patterns heard and understood "
     "(This is my ___, I like ___, I can see a ___, I want a ___ please, The ___ is big, in/on/under, It is hot, Can I have a ___?, My name is ___), "
     "and following one-step instructions in English. Every word is taught in English; Mitthu's instructions are in Hindi.",
     [
         ("P1", "Colours, family, body, home",
          "Colours: red, yellow, blue, green, black, white · family: mother, father, grandmother, grandfather, brother, sister · "
          "body: eyes, ears, nose, mouth, hands, feet, head, hair · home: cup, bed, fan, door, chair, mat · "
          "sentence: \"This is my ___\" · instruction: \"Put the cup on the mat\"",
          "Point to 6 colours, 6 family members, 8 body parts and 6 home things when named in English"),
         ("P2", "Fruits, vegetables, food",
          "Fruits: mango, banana, apple, grapes, orange, guava · vegetables: potato, tomato, onion, carrot, ladyfinger, peas · "
          "food: roti, rice, dal, milk, water · big and small · sorting fruit from vegetable · sentence: \"I like ___\"",
          "Name and sort common fruits and vegetables, and tell big from small"),
         ("P3", "Animals",
          "Pet and farm: dog, cat, cow, buffalo, goat, hen · jungle: lion, tiger, elephant, monkey, bear · "
          "their sounds and homes (nest, kennel, jungle, water) · babies: puppy, kitten, calf, chick · sentence: \"I can see a ___\"",
          "Recognise 11 animals and match them to their sounds, homes and babies"),
         ("P4", "Shapes and more colours",
          "Shapes: circle, square, triangle, rectangle, found in real things (roti, clock, samosa, phone) · "
          "colours: orange, pink, purple, brown · shop things: bag, box, tin, packet, coin · sentence: \"I want a ___, please\"",
          "Find 4 shapes in everyday things and know 10 colours"),
         ("P5", "Vehicles",
          "Road: cycle, auto, bus, car, truck, tractor · water and sky: train, boat, ship, plane, helicopter · "
          "where each goes (road, water, sky) · fast and slow · sentence: \"The ___ is big\"",
          "Recognise 11 vehicles and sort them by where they go"),
         ("P6", "Plants, birds, insects",
          "Plant parts: flower, tree, leaf, root, fruit, seed · birds: crow, sparrow, parrot, peacock, pigeon · "
          "insects: ant, bee, butterfly · bird or insect? · position words: in, on, under",
          "Name the parts of a plant, recognise common birds and insects, and understand in, on and under"),
         ("P7", "Weather and clothes",
          "Weather: sunny, rainy, windy, cold · clothes: sweater, raincoat, umbrella, cap, chappal · "
          "dressing for the weather · day and night · hot and cold · sentence: \"It is hot / wet / cold\"",
          "Name the weather and pick the right clothes for it"),
         ("P8", "Festivals, instruments, colour mixing",
          "Festivals and what we see: Diwali (diya), Holi (colours), Eid (sewaiyan), Christmas (star), Raksha Bandhan (rakhi) · "
          "instruments: dhol, drum, flute, bell · mixing colours: red + yellow = orange, blue + yellow = green · "
          "toys: top, kite, ball, doll · sentence: \"Can I have a ___?\"",
          "Match things to 5 festivals, know 4 instruments, and predict 2 colour mixes"),
         ("P9", "School, helpers, action words",
          "School things: bag, book, pencil, eraser, bottle, tiffin · helpers: teacher, doctor, police, postman, farmer, and what each uses · "
          "actions: sit, stand, run, jump, eat, sleep · sentence: \"My name is ___\"",
          "Pack a school bag, match helpers to their tools, and follow action words in English"),
     ]),
    ("Feelings & values (Kahaniyan)", "💛",
     "Naming feelings (happy, sad, angry, scared, proud, nervous, envious) and simple things to do about them, "
     "plus kindness, waiting and turns, safety, effort, gratitude, sharing and getting ready for school. "
     "Taught through short stories with Pari, Golu, Dadi and Moti, in Hindi.",
     [
         ("S1", "Happy, sad; my body is mine",
          "Happy and sad faces and what caused them · ways to feel better when sad (a hug, telling someone, a favourite toy) · "
          "my body belongs to me; tell a trusted grown-up if something feels wrong (needs expert review)",
          "Name happy and sad, and know who to tell when something feels wrong"),
         ("S2", "Anger",
          "What anger feels like in the body (hot face, tight fists, fast breath) · the traffic light: red = stop, "
          "yellow = 3 deep breaths, green = say what happened · making up: saying sorry, trying again",
          "Use the traffic light to calm down when angry"),
         ("S3", "Kindness and care",
          "Noticing when someone needs help and sharing · gentle hands with animals and people; asking before touching · "
          "telling how others feel from their face · helping at home",
          "Notice how others feel and choose a kind thing to do"),
         ("S4", "Waiting and taking turns",
          "Waiting in a line (counting to 10) · taking turns in a game · asking before taking · when to say please and thank you",
          "Wait for a turn and use please and thank you"),
         ("S5", "Fear and safety",
          "Naming fear and what helps · road safety: hold a hand, wait, look both ways · no sweets or rides from strangers; tell a parent · "
          "if lost: stay put, ask a shopkeeper or police, say the parent's name",
          "Say what to do on the road, with strangers, and if lost"),
         ("S6", "Pride and effort",
          "Pride comes from effort, not winning · trying again after a mistake · praising effort (\"Tumne koshish ki!\") · "
          "jobs they can do at home (put toys away, fold a towel)",
          "Try again after a mistake and feel proud of effort"),
         ("S7", "Gratitude and care",
          "Saying thank you · noticing what others do for us (farmer, mother, driver) · caring for water and plants · "
          "handwashing steps in order, and when to wash",
          "Say thank you, wash hands in the right steps, and save water"),
         ("S8", "Envy, sharing, winning and losing",
          "Naming envy and a helpful thing to do · sharing toys and snacks · staying calm when losing (\"well played\") · "
          "respecting festivals other families celebrate",
          "Share, lose a game calmly, and respect other families' festivals"),
         ("S9", "Getting ready for school",
          "Feeling nervous and what helps (breathing, a hug, a plan) · making a friend (say your name, ask to play) · "
          "asking the teacher for help · the school-day routine in order (wake, brush, bath, bag, school)",
          "Feel ready for school: make a friend, ask for help, and follow the morning routine"),
     ]),
]
