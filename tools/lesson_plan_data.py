"""RETIRED (3 Dec 2026): the Google Sheet "GyanTV Kids – Age 5 Lesson Plan" is now the master copy, and
curriculum/age5-lesson-plan.xlsx is kept identical to it. This file is older than both; running
tools/build_lesson_plan.py would overwrite newer content. Edit the sheet and the .xlsx instead.
"""
"""Age-5 lesson plan data (framework v0.5). Edit here, then run tools/build_lesson_plan.py.

Each unit: id, zone, theme, title, mechanisms, codes, lessons.
Each lesson: (title, objective "The child can...", activities, evidence (period 3, unaided), ghar ka kaam).
"""

ZONES = {
    1: "Mera ghar (my home)",
    2: "Khana (food)",
    3: "Jaanwar (animals)",
    4: "Bazaar (market)",
    5: "Gaadi (vehicles)",
    6: "Khet aur ped (farm and trees)",
    7: "Mausam (weather)",
    8: "Tyohaar aur mela (festivals and fair)",
    9: "School",
}

# ---------------------------------------------------------------- PEHCHAANO
# Every taught word is said in English (framework, 30 Nov 2026); Hindi is only the instruction around it.
PEHCHAANO = [
    dict(id="P1", zone=1, title="Rang, parivaar, sharir, ghar (colours, family, body, home)",
         mech="Three-period lesson, dual coding, active learning, retrieval",
         codes="C-2.1 (colours), C-9.7 (vocabulary), C-11 (L2 listening)",
         lessons=[
             ("Red aur yellow", "recognize red and yellow by their English names", "Tap-along colour song; tap to choose; sort into baskets (red / yellow)", "Hear 'red' or 'yellow', tap the right thing from 3 (3 items)", "Find 3 red things at home; say 'red' together"),
             ("Blue aur green", "recognize blue and green, and tell all 4 colours apart", "Tap to choose; I spy (new); sort into 2 baskets", "Hear a colour in English, tap it from 4", "Point to the sky and leaves: 'blue', 'green'"),
             ("Black aur white", "recognize black and white, and sort 6 colours", "Sort into 3 baskets; match the following (new): colour ↔ thing", "Hear a colour, tap it from 6", "Sort clothes by colour while folding laundry"),
             ("Mera parivaar", "recognize family members in English (mother, father, grandmother, grandfather, brother, sister)", "Tap to choose; match the following (person ↔ English word heard)", "Hear 'grandmother' etc., tap the person (3 items)", "Look at a family photo; parent says 'This is my mother'"),
             ("Mera sharir 1", "point to eyes, ears, nose and mouth when named in English", "Tap-along body song; tap on Pari's body; Mitthu ki galti (taps the wrong part)", "Hear 'Show me the nose', tap it on a new character", "'Touch your nose' game with the parent"),
             ("Mera sharir 2", "point to hands, feet, head and hair, and match parts to what they do", "Tap on body; match the following (eyes ↔ see, ears ↔ hear)", "Hear a part, tap it; match 2 parts to actions", "Parent names a part, child touches it, fast"),
             ("Ghar ki cheezein", "recognize cup, bed, fan, door, chair and mat in English", "I spy in Pari's room; follow the instruction (new): 'Put the cup on the mat'", "Follow 2 instructions; tap 1 object named", "Parent says 'Bring the cup', child brings it"),
             ("Mix aur milestone", "recognize the zone's colours, family, body and home words", "Tap to choose; match the following; sentence–picture match ('This is my bed')", "Unit milestone: 8 mixed items", "Say 'This is my ___' showing your things"),
         ]),
    dict(id="P2", zone=2, title="Phal, sabzi, khana (fruits, vegetables, food)",
         mech="Three-period lesson, sorting and classifying, dual coding, retrieval",
         codes="C-7.1 (categories), C-1.1 (food), C-9.7, C-11",
         lessons=[
             ("Fruits 1: mango, banana, apple", "recognize mango, banana and apple by their English names", "Tap to choose; tap-along fruit song; I spy in Dadi's kitchen", "Hear the English word, tap the fruit (3 items)", "Find a fruit at home and say its English name"),
             ("Fruits 2: grapes, orange, guava", "recognize grapes, orange and guava, and match each fruit to its colour", "Tap to choose; match the following (fruit ↔ colour)", "Hear a fruit, tap it from 6", "Name the colour of each fruit in the house"),
             ("Vegetables 1: potato, tomato, onion", "recognize potato, tomato and onion", "Tap to choose; Mitthu ki galti (calls a tomato an apple)", "Hear a vegetable, tap it (3 items)", "Help Dadi or Mummy pick out the potato and onion, saying their English names"),
             ("Vegetables 2: carrot, ladyfinger, peas", "recognize carrot, okra (lady finger) and peas", "Tap to choose; I spy in the sabzi cart", "Hear a vegetable, tap it from 6", "Count the pea pods while shelling them"),
             ("Fruit ya vegetable?", "sort things into fruits and vegetables", "Sort into baskets; odd one out", "Sort 4 new pictures into 2 baskets", "Sort what's in the kitchen basket: fruit or vegetable"),
             ("Khana-peena", "recognize roti, rice, dal, milk and water, and understand 'I like ___'", "Tap to choose; sentence–picture match ('I like milk')", "Hear 'I like rice', tap the matching picture (3 items)", "At dinner, each person says 'I like ___'"),
             ("Bada aur chhota", "tell big from small", "Tap to choose (the big one); sort into big / small baskets", "Tap the big or small one, as asked (3 items)", "Find a big and a small spoon, a big and a small roti"),
             ("Mix aur milestone", "recognize the zone's fruits, vegetables and food, and sort them", "Sort; match; tap to choose", "Unit milestone: 8 mixed items", "Name 5 things on your plate in English"),
         ]),
    dict(id="P3", zone=3, title="Jaanwar (animals)",
         mech="Three-period lesson, matching, retrieval",
         codes="C-6 (nature), C-7.1, C-9.7, C-11",
         lessons=[
             ("Paltu aur khet ke jaanwar", "recognize dog, cat, cow, buffalo, goat and hen", "Tap to choose; tap-along animal song", "Hear an animal, tap it (3 items)", "Spot animals in the gali and name them"),
             ("Jungle ke jaanwar", "recognize lion, tiger, elephant, monkey and bear", "Tap to choose; odd one out (jungle or home animal)", "Hear an animal, tap it from 6", "Act like an animal; the parent guesses its English name"),
             ("Kaun kya bolta hai, kahan rehta hai?", "match animals to their sounds and homes", "Match the following (animal ↔ sound, animal ↔ home: nest, kennel, jungle, water)", "Match 3 animals to sound or home", "Make an animal sound; the parent names the animal"),
             ("Jaanwar ke bachche, aur mix", "match animals to their babies (puppy, kitten, calf, chick), and understand 'I can see a ___'", "Match the following; sentence–picture match", "Unit milestone: 8 mixed items", "Look out of the window: 'I can see a ___'"),
         ]),
    dict(id="P4", zone=4, title="Shapes aur rang (shapes and more colours)",
         mech="Three-period lesson, transfer to real objects, retrieval",
         codes="C-2.1 (shapes and colours), C-8.8 (shapes), C-11",
         lessons=[
             ("Circle aur square", "recognize circles and squares in everyday things (roti, clock, ludo board)", "Tap to choose; I spy (find the shape in the bazaar); trace the shape", "Tap the circle or square from mixed things (3 items)", "Find 3 round things in the kitchen"),
             ("Triangle aur rectangle", "recognize triangles and rectangles (samosa, phone, door)", "Tap to choose; sort into shape baskets; trace", "Tap the shape named (3 items)", "Find a rectangle and a triangle at home"),
             ("Aur rang", "recognize orange, pink, purple and brown", "Tap to choose; sort by colour (6 colours)", "Hear a colour, tap it from 8", "Name the colours of bangles or bindis at home"),
             ("Dukaan ki cheezein, aur mix", "recognize bag, box, tin, packet and coin, and understand 'I want a ___, please'", "Follow the instruction (shop game); sentence–picture match", "Unit milestone: 8 mixed items", "Play dukaan: 'I want a ___, please'"),
         ]),
    dict(id="P5", zone=5, title="Gaadiyan (vehicles)",
         mech="Three-period lesson, sorting by property, retrieval",
         codes="C-7.1, C-7.3 (tools and technology), C-11",
         lessons=[
             ("Sadak ki gaadiyan", "recognize cycle, auto, bus, car, truck and tractor", "Tap to choose; tap-along 'horn' song", "Hear a vehicle, tap it (3 items)", "On a walk, name the vehicles you see"),
             ("Paani aur aasmaan", "recognize train, boat, ship, plane and helicopter", "Tap to choose; odd one out", "Hear a vehicle, tap it from 6", "Make a paper boat together"),
             ("Kahan chalti hai? Tez ya dheere", "sort vehicles by road, water and sky, and tell fast from slow", "Sort into 3 baskets; tap to choose (the fast one)", "Sort 4 new vehicles", "Race: walk slow like a bullock cart, fast like a bus"),
             ("Mix aur milestone", "recognize and sort the zone's vehicles, and understand 'The ___ is big'", "Sentence–picture match; sort; match", "Unit milestone: 8 mixed items", "Say 'The bus is big' about things you see"),
         ]),
    dict(id="P6", zone=6, title="Ped, chidiya, keede (plants, birds, insects)",
         mech="Three-period lesson, part–whole, position words",
         codes="C-6 (regard for nature), C-7.1, C-11; Cl.1 position words",
         lessons=[
             ("Paudhe ke hisse", "name flower, tree, leaf, root, fruit and seed", "Tap on a plant; put the plant puzzle together (put in order)", "Tap the part named (3 items)", "Look at a plant at home; touch the leaf, the stem"),
             ("Chidiya", "recognize crow, sparrow, parrot, peacock and pigeon", "Tap to choose; match bird ↔ sound", "Hear a bird, tap it (3 items)", "Spot birds outside; which one did you see?"),
             ("Keede, aur chidiya ya keeda?", "recognize ant, bee and butterfly, and sort birds from insects", "Tap to choose; sort into baskets", "Sort 4 new pictures", "Watch ants for a minute; where are they going?"),
             ("Upar, neeche, andar, aur mix", "understand in, on and under ('The bird is on the tree')", "Follow the instruction (drag the bird on / under / in); sentence–picture match", "Unit milestone: 8 mixed items", "Hide a toy in, on or under something; parent says where"),
         ]),
    dict(id="P7", zone=7, title="Mausam aur kapde (weather and clothes)",
         mech="Three-period lesson, transfer, cause and effect",
         codes="C-7.2 (cause and effect), C-1.1 (care), C-11",
         lessons=[
             ("Mausam", "recognize sunny, rainy, windy and cold weather", "Tap to choose; tap-along rain song", "Hear the weather, tap the picture (3 items)", "Look outside: what's the weather today?"),
             ("Kapde", "recognize sweater, raincoat, umbrella, cap and chappal, and pick clothes for the weather", "Drag to dress Pari for the weather (new); tap to choose", "Dress Pari for 2 new weathers", "Choose today's clothes together for the weather"),
             ("Din aur raat; garam aur thanda", "tell day from night and hot from cold", "Sort into baskets; odd one out", "Sort 4 pictures", "Touch something hot (warm cup, carefully) and cold (water)"),
             ("Mix aur milestone", "use the zone's weather and clothes words, and understand 'It is hot / wet / cold'", "Sentence–picture match; sort; tap to choose", "Unit milestone: 8 mixed items", "Each evening: 'It is hot / cold today'"),
         ]),
    dict(id="P8", zone=8, title="Tyohaar, baaje, rang (festivals, instruments, colours)",
         mech="Three-period lesson, multisensory, cause and effect",
         codes="C-12 (arts and culture), C-4.4 (respect), C-2.1, C-11",
         lessons=[
             ("Tyohaar", "recognize what we see at Diwali, Holi, Eid, Christmas and Raksha Bandhan (diya, colours, sewaiyan, star, rakhi)", "Match the following (festival ↔ thing); tap to choose", "Match 3 things to festivals", "Talk about the family's favourite festival"),
             ("Baaje", "recognize dhol, drum, flute and bell by sight and sound", "Match sound ↔ instrument; tap-along song", "Hear an instrument, tap it (3 items)", "Make a drum from a steel dabba and play a beat"),
             ("Rang milao", "predict what two colours make (red + yellow = orange, blue + yellow = green)", "Mix colours by dragging; tap to choose (what will it make?)", "Pick the result for 2 mixes", "Mix two colours of water or paint"),
             ("Khilone, aur mix", "recognize mela toys (top, kite, ball, doll) and understand 'Can I have a ___?'", "Sentence–picture match; follow the instruction", "Unit milestone: 8 mixed items", "Ask for things with 'Can I have a ___?'"),
         ]),
    dict(id="P9", zone=9, title="School aur madadgaar (school, helpers, action words)",
         mech="Three-period lesson, following instructions, cumulative review",
         codes="C-4.3 (interaction), C-9.4 (instructions), C-11; Cl.1 carries out simple instructions",
         lessons=[
             ("School bag", "recognize bag, book, pencil, eraser, bottle and tiffin", "Drag to pack the school bag; tap to choose", "Hear 2 items, pack them", "Pack a bag together for tomorrow"),
             ("Humare madadgaar", "recognize teacher, doctor, police, postman and farmer, and what each uses", "Match the following (helper ↔ tool)", "Match 3 helpers to tools", "Who helped us today? Talk about it"),
             ("Kaam wale shabd", "understand sit, stand, run, jump, eat and sleep", "Follow the instruction (make Pari do it); Mitthu ki galti", "Hear an action, tap the picture (3 items)", "'Simon says' with sit, stand, jump in English"),
             ("Saal ka mix", "recognize words from the whole year, and understand 'My name is ___'", "Mixed tap to choose, match, sort", "Year milestone: 10 mixed items", "Say 'My name is ___' with the parent"),
         ]),
]

# ---------------------------------------------------------------- GINTI
# Age-5 numeracy (v0.5, 2 Dec 2026). Numbers are said in English ("one, two, three"); Hindi is the glue.
# Order inside each number range (Wynn 1990; Sarnecka & Carey 2008; Benoit et al. 2013):
#   counting song (sequence, runs ahead all year) -> quantity + name, one number at a time -> numeral -> writing.
# 1-3 are met by seeing them at a glance; at 4-5 seeing stops working, so counting arrives with a reason.
# Lesson types: Meet (one number), Number match (tell the numbers met apart), Number ki shakal (numerals),
# Likho (trace), Ginti ka gaana (say and continue the sequence), Milestone. One objective per lesson.
SONG = "Every lesson opens with the counting song, which always goes a little past the numbers being taught."
GINTI = [
    dict(id="N1", zone=1, title="Meet 1, 2, 3",
         mech="Quantity and name together, one number at a time (subitizing); numerals only after the quantities are known. " + SONG,
         codes="C-8.3 (col. A); CS: perceptual subitizer to 3, number-word knower to 3",
         lessons=[
             ("Meet 2", "know 'two': see 2 things at a glance, call it 'two', and show 2 fingers (with 'one' as the contrast)",
              "Video (one question: which plate has two mangoes?); tap and hear pairs (two eyes, two slippers); hear 'two' and tap the group; group to fingers; quick look; I spy two at home",
              "3 items: hear one/two and tap the group; quick look at 2", "Find things that come in two: two eyes, two hands, two slippers"),
             ("Meet 3", "know 'three': see 3 things at a glance, call it 'three', and show 3 fingers",
              "Video (one question: which has three?); tap and hear threes (an auto's three wheels); hear 'three' and tap the group; group to fingers; quick look; I spy three at home",
              "3 items: hear one/two/three and tap the group; quick look at 3", "Count the wheels of an auto: three!"),
             ("Number match 1·2·3", "tell one, two and three apart: hear a number and find that many, and see a group and give its number",
              "Hear and tap the group; group to fingers; quick look 1–3; Mitthu says the wrong number for a group anyone can see; sort plates into one/two/three baskets",
              "4 items: hear and tap, quick look", "'Mujhe two roti do', 'three spoons do'"),
             ("Number ki shakal 1·2·3", "recognise the numerals 1, 2 and 3 and match each to its group",
              "Video: each number gets its written shape (1 a candle, 2 a duck, 3 two bellies); hear a number and tap its numeral; numeral to group; match; pop the 3 bubbles; put cards 1, 2, 3 in order; find 1, 2, 3 on the TV remote",
              "4 items: hear and tap the numeral; numeral to group", "Find 1, 2 and 3 on the remote, calendar or phone"),
             ("Likho 1·2·3", "trace 1, 2 and 3 in the right stroke order",
              "Watch Mitthu write; trace with arrows, then without, for each; hear a number and tap its numeral",
              "Trace 1, 2 and 3 without arrows", "Write 1, 2, 3 in atta or sand with a finger"),
             ("Milestone 1·2·3", "show they know 1, 2 and 3: quantity, name, numeral",
              "Mixed: hear and tap the group, quick look, numeral to group, trace", "Unit milestone: 8 mixed items", "Milestone card: 'I know 1, 2, 3!'"),
         ]),
    dict(id="N2", zone=2, title="Meet 4 and 5, and counting",
         mech="Sequence first, then counting with a reason: 4 and 5 are too many to see at once. Touch each once; the last number tells how many. " + SONG,
         codes="C-8.3 (col. A–B); CS: corresponder, counter to 5, producer to 5",
         lessons=[
             ("Ginti ka gaana 1–5", "say one to five in order, and say what comes next ('one, two, three… four!')",
              "Counting song with taps; what comes next? (hear 'one, two, three…' and tap the next number word); Mitthu skips a number in the song: spot it; climb the stairs counting",
              "3 'what comes next?' items; spot 1 skipped number", "Count the stairs together, one to five"),
             ("Meet 4", "know 'four': see that 4 is too many to tell at a glance, so we count it; show 4 fingers; meet the numeral 4",
              "Video (one question: which has four?); count to know: touch each, one, two, three, four; group to fingers; the numeral 4; I spy four (a table's four legs)",
              "3 items: count and pick four; numeral 4 to its group", "Count the legs of a chair or table: four!"),
             ("Meet 5", "know 'five': one full hand; count 5 things; meet the numeral 5",
              "Video (one question: which hand shows five?); count to know; a full hand is five; the numeral 5; I spy five (five fingers, five toes)",
              "3 items: count and pick five; numeral 5 to its group", "High five! Count fingers and toes"),
             ("Gin ke batao: kitne?", "count up to 5 things, touching each once, and say the last number as 'how many'",
              "Count by touching (the app doesn't count for the child); how many? (the numbers are hidden before asking); Mitthu counts one thing twice: spot it",
              "Count 3 groups (3–5) and say how many", "'Kitne chappal?' Count the slippers at the door"),
             ("Itne do, 5 tak", "make a group of 1 to 5 when asked ('give me four mangoes'), stopping at the right number",
              "Put the asked number on a plate and press 'Ho gaya'; fill customer orders; check Mitthu's plate",
              "Make 3 groups (2–5)", "'Mujhe four spoons do' at mealtime"),
             ("Number match 1–5", "match any of 1–5 across quantity, spoken name and numeral",
              "Hear and tap the numeral; numeral to group; match; quick look; put 1–5 cards in order",
              "4 mixed items", "Find numbers 1–5 on the calendar"),
             ("Likho 4 aur 5", "trace 4 and 5 in the right stroke order",
              "Watch Mitthu write; trace with arrows, then without; write the missing number in 1, 2, 3, _, 5",
              "Trace 4 and 5 without arrows", "Write 1 to 5 in a copy"),
             ("Milestone 1–5", "show they know 1–5: count, say how many, give that many, read and write the numeral",
              "Mixed items from the unit", "Unit milestone: 8 mixed items", "Milestone card: 'I can count to 5!'"),
         ]),
    dict(id="N3", zone=3, title="Meet 6 to 10",
         mech="Sequence first; each number met with 5 as the anchor ('five and one more'); counting, fingers and numeral together. " + SONG,
         codes="C-8.3; CS: counter (10)",
         lessons=[
             ("Ginti ka gaana 1–10", "say one to ten in order, and continue from any number up to 10",
              "Counting song with taps; what comes next?; Mitthu skips a number: spot it; countdown is not taught yet",
              "3 'what comes next?' items (to 10)", "Count 10 steps or 10 jumps"),
             ("Meet 6", "know 'six' as five and one more; count 6 things; meet the numeral 6",
              "Video (one question: which has six?); a full hand and one more; count to know; numeral 6; I spy six",
              "3 items: count and pick six; numeral 6 to its group", "Count 6 rotis: 'five… six!'"),
             ("Meet 7", "know 'seven' as five and two more; count 7 things; meet the numeral 7",
              "Video (one question); five and two more; count to know; numeral 7; I spy seven",
              "3 items: count and pick seven; numeral 7", "Count the days of the week: seven"),
             ("Meet 8", "know 'eight' as five and three more; count 8 things; meet the numeral 8",
              "Video (one question); five and three more; count to know; numeral 8; I spy eight",
              "3 items: count and pick eight; numeral 8", "Count 8 bangles"),
             ("Meet 9", "know 'nine' as five and four more; count 9 things; meet the numeral 9",
              "Video (one question); five and four more; count to know; numeral 9; I spy nine",
              "3 items: count and pick nine; numeral 9", "Count 9 stones in a bowl"),
             ("Meet 10", "know 'ten' as two full hands; count 10 things; meet the numeral 10 (a 1 and a 0)",
              "Video (one question: which shows ten?); two full hands; count to know; numeral 10; I spy ten (ten fingers, ten toes)",
              "3 items: count and pick ten; numeral 10", "Count 10 fingers, then 10 toes"),
             ("Number match 6–10", "match any of 6–10 across quantity, spoken name and numeral",
              "Hear and tap the numeral; numeral to group; match; put 6–10 in order",
              "4 mixed items (6–10)", "Read the numbers on a calendar page"),
             ("Milestone 6–10", "count up to 10 things and match 6–10 to their numerals",
              "Mixed items from the unit", "Unit milestone: 8 mixed items", "Milestone card: 'I can count to 10!'"),
         ]),
    dict(id="N4", zone=4, title="Counting to 10, for real",
         mech="Active learning, self-correction, transfer (bazaar role play), tracing (multisensory). " + SONG,
         codes="C-8.3, C-8.5; CS: counter and producer (10); Cl.1: writes numerals",
         lessons=[
             ("Likho 6 aur 7", "trace 6 and 7 in the right stroke order", "Watch Mitthu write; trace with arrows, then without", "Trace 6 and 7 without arrows", "Write 6 and 7 in a copy or in sand"),
             ("Likho 8 aur 9", "trace 8 and 9 in the right stroke order", "Trace; Mitthu writes 9 backwards: spot it", "Trace 8 and 9 without arrows", "Write 8 and 9 in atta"),
             ("Likho 10", "trace 10, knowing it is a 1 and a 0", "Trace; which is 10? (1, 0, 10)", "Trace 10; pick 10 from 1, 0, 10", "Write 1 to 10 in a row"),
             ("Bikhri cheezein ginna", "count up to 10 scattered things, keeping track of which are counted", "Count by touching (a tick marks each counted one); move counted ones aside", "Count 3 scattered groups (6–10)", "Count scattered stones by moving each one aside"),
             ("Itne do, 10 tak", "make a group of 6 to 10 when asked", "Put the asked number on a plate; shop orders ('seven mangoes dena'); check Mitthu's plate and fix it", "Make 3 groups (6–10)", "Play dukaan with real fruit or toys"),
             ("Line mein lagao 1–10", "put number cards 1–10 in order", "Put in order; number track hop", "Order 6 cards", "Chalk 1–10 on the floor and hop"),
             ("Kaunsa gaayab hai?", "find the missing number in 1–10", "Number track with a gap; which card is missing?", "Find 3 missing numbers", "Parent hides one number card; child finds which"),
             ("Milestone 1–10", "count, make, read, write and order numbers to 10", "Mixed items", "Unit milestone: 8 mixed items", "'Itne do' game with household things"),
         ]),
    dict(id="N5", zone=5, title="More, less, same",
         mech="Modelling, one-to-one matching, feedback, gradual increase in difficulty. " + SONG,
         codes="C-8.4; CS: object corresponder → counting comparer to 10",
         lessons=[
             ("More kahan?", "pick the group with more when the difference is easy to see", "Tap the group with more; song", "3 pairs: tap the group with more", "Which plate has more rotis?"),
             ("Less kahan?", "pick the group with less", "Tap the group with less; odd one out", "3 pairs: tap the group with less", "Which glass has less water?"),
             ("Same", "make two groups the same by matching one-to-one (a cup for every saucer)", "Match cup ↔ saucer; put to make", "3 items: same or not?", "Lay out a spoon for every plate"),
             ("Jod jod ke milao", "compare two groups by matching one-to-one and see which has extra", "Draw lines between two groups; tap the one with extra", "Compare 3 pairs by matching", "Match each family member with a roti: any left over?"),
             ("Gin ke batao", "compare two groups up to 10 by counting", "Count both groups; tap more / less", "Compare 3 pairs (up to 10)", "Count both hands' bangles: which has more?"),
             ("Bade pe mat jao", "compare by number, not by size (3 big balls vs 5 small ones)", "Count; Mitthu picks the bigger things: spot it", "Compare 3 tricky pairs", "Compare 4 big potatoes with 6 small ones"),
             ("Sabse zyada, sabse kam", "pick the group with the most and the least among three", "Tap; put in order (least to most)", "3 sets of three groups", "Whose plate has the most?"),
             ("Milestone: more, less, same", "compare groups up to 10: more, less, same", "Mixed items", "Unit milestone: 8 mixed items", "Compare things at dinner: more or less?"),
         ]),
    dict(id="N6", zone=6, title="One more, one less; before and after",
         mech="Modelling, number track (visual), cumulative review. " + SONG,
         codes="C-8.3, C-8.4; CS: counter (10), ordinal first / last",
         lessons=[
             ("One more, 5 tak", "say how many after one more is added (within 5)", "Add one; how many now?", "3 items: 'one more, ab kitne?' (within 5)", "'One more roti, ab kitni?' at dinner"),
             ("One more, 10 tak", "say how many after one more is added (within 10)", "Add one; Mitthu says one less: spot it", "3 items within 10", "Add one stone at a time and say the new number"),
             ("One less, 5 tak", "say how many after one is taken away (within 5)", "Take away one; how many now?", "3 items within 5", "Eat one grape: how many now?"),
             ("One less, 10 tak", "say how many after one is taken away (within 10)", "Take away one; how many now?", "3 items within 10", "Take one toy away: how many now?"),
             ("Pehle kaun, baad mein kaun?", "say the number just before and after a number, on a number track 1–10", "Hop along the number track; before / after", "3 before / after items", "Hop on numbers chalked on the floor"),
             ("Beech mein kaun?", "say the number between two numbers (within 10)", "Number track; which is in the middle?", "3 'between' items", "Parent says four and six; child says the middle"),
             ("First aur last", "say who is first and last in a queue", "Queue at the shop: tap first, tap last", "3 queue items", "Line up toys: who is first, who is last?"),
             ("Milestone: one more, one less", "use one more, one less, before, after, first and last within 10", "Mixed items", "Unit milestone: 8 mixed items", "Number-track hopping game"),
         ]),
    dict(id="N7", zone=7, title="Five-frame, counting back, zero",
         mech="Quick-look flashes, 5-frame (structured visual), rhythm. " + SONG,
         codes="C-8.3; CS: perceptual subitizer to 5, counter backward from 10; Cl.1: zero",
         lessons=[
             ("Jhat se 4 aur 5", "tell 4 and 5 at a glance in dice and finger patterns", "Quick look; dice ↔ fingers", "3 quick looks (3–5)", "Ludo dice: say the number without counting dots"),
             ("5 ka dabba", "read a 5-frame: how many filled, how many empty", "Fill the 5-frame; how many?", "3 5-frames: how many?", "An egg tray or 5 cups: fill some, say how many"),
             ("Ulti ginti 5 se", "count back from five to one", "Rocket countdown with taps; put 5 to 1 in order", "Count back from 5 (2 items)", "Countdown before a race: five, four, three, two, one, go!"),
             ("Ulti ginti 10 se", "count back from ten to one", "Rocket countdown; Mitthu skips a number: spot it", "Count back from 10", "Countdown from 10 before jumping"),
             ("Meet 0", "know that zero means none, and its numeral 0", "Take away until none are left; which plate has zero?", "3 'zero' items", "Eat the last grape: how many now? Zero!"),
             ("Kitne bache?", "count back as things go away, from 5 to 0", "Birds fly off one by one; how many left?", "3 counting-back stories", "Five birds on a wire, with fingers"),
             ("Alag shakal, wahi number", "know that the same number of things stays the same however it's arranged", "Spread out, bunch up: still the same?", "3 items: same or different?", "Spread out 6 spoons, then bunch them: still six?"),
             ("Milestone: 5-frame, back, zero", "tell up to 5 at a glance, count back from 10, and know zero", "Mixed items", "Unit milestone: 8 mixed items", "Countdown and flash games at home"),
         ]),
    dict(id="N8", zone=8, title="Put together, take away",
         mech="Narrative (story problems), concrete objects, interleaving. " + SONG,
         codes="C-8.6 (col. A–B); CS: find result +/− (count all); Cl.1: addition within 9 with objects",
         lessons=[
             ("Milao, 5 tak", "put two small groups together and count all to find how many (totals to 5)", "Push two groups together; count all", "3 joining items (totals to 5)", "2 laddoos + 1 laddoo: how many?"),
             ("Milao, 7 tak", "put two groups together and count all (totals to 7)", "Push together; count all; Mitthu miscounts: spot it", "3 joining items (to 7)", "Combine two piles of chappals and count"),
             ("Milao, 10 tak", "put two groups together and count all (totals to 10)", "Push together; count all", "3 joining items (to 10)", "Diyas: 4 on one side, 3 on the other, how many?"),
             ("Kahani wale sawaal", "solve joining stories told in pictures ('3 birds came, 2 more came')", "Picture story, then tap how many", "3 picture stories", "Parent tells a 'kitne ho gaye?' story with toys"),
             ("Hatao, 3 tak", "take away from a group within 3 and count what's left", "Take away; how many left?", "3 take-away items (within 3)", "3 bananas, 1 eaten: how many left?"),
             ("Hatao, 5 tak", "take away within 5 and count what's left", "Take away; count what's left; Mitthu miscounts: spot it", "3 take-away items (within 5)", "5 marbles, give 2 away: how many left?"),
             ("Milao ya hatao?", "tell whether a story is putting together or taking away, then solve it", "Story: more or fewer now?; then solve", "4 mixed stories", "Mix 'aaye' (came) and 'gaye' (went) stories at home"),
             ("Milestone: together, away", "put together to 10 and take away within 5, with objects", "Mixed items", "Unit milestone: 8 mixed items", "Story sums with real things"),
         ]),
    dict(id="N9", zone=9, title="11 to 20, and the year",
         mech="Chunking (10 as a landmark, a bundle of ten), cumulative review. " + SONG,
         codes="C-8.3; Cl.1: count to 20",
         lessons=[
             ("Ginti ka gaana 11–20", "say eleven to twenty in order, continuing from ten", "Counting song past ten; what comes next?; Mitthu skips one: spot it", "3 'what comes next?' items (10–20)", "Count 20 jumps"),
             ("10 ke baad: 11 aur 12", "count past 10 to 12, using a bundle of 10 as a landmark", "Bundle of ten + loose sticks; count on from the bundle", "Count 3 groups of 10–12", "Tie 10 sticks with a rubber band; add 1, 2"),
             ("13, 14, 15", "count to 15 using the bundle of 10", "Bundle + loose; Mitthu restarts at 1: spot it", "Count 3 groups of 12–15", "Count 15 steps"),
             ("16 se 20", "count to 20 using the bundle of 10", "Bundle + loose; song", "Count 3 groups of 15–20", "Count 20 grains of rice into a bowl"),
             ("20 tak gino", "count scattered things up to 20", "Count by touching (ticks); move counted ones aside", "Count 3 scattered groups (to 20)", "Count all the chappals in the house"),
             ("11 se 20 ki shakal", "recognise numerals 11–20 and match them to groups", "Match numeral ↔ group; hear and tap the numeral", "Match 3 numerals (11–20)", "Read page numbers 11–20 in a book"),
             ("Likho 11 se 20", "trace numerals 11–20", "Trace; put 11–20 cards in order", "Trace 2 numerals; order 5 cards", "Write 11 to 20 in a copy"),
             ("Saal ka milestone", "show the year's numeracy skills", "Mixed items from N1–N9", "Year milestone: 12 mixed items", "Share the milestone card with family"),
         ]),
]

# ---------------------------------------------------------------- AWAAZ
# ---------------------------------------------------------------- AWAAZ (age 5: letter sounds, no reading)
# Age 5 literacy = know every letter's sound (then its name and capital) and hear sounds at the start of words.
# No blending or reading words: that is age 6. Letters in order of how easy they are to say.
# Unit pattern: Meet, Meet, Sound match, Meet, Sound match, Milestone. One objective per lesson.
LETTER_WORDS = {  # common English words an Indian 5-year-old knows; first one is the picture drawn into the letter
    "m": ("mango", "mango, moon, milk, mouse", "mobile, mirror, mug"),
    "a": ("apple", "apple, ant, arrow, axe", "an apple, the ant on the floor"),
    "t": ("tomato", "tomato, tiger, teddy, tap", "tap, table, tiffin"),
    "p": ("parrot", "parrot, pen, pencil, pizza", "pen, plate, pillow"),
    "i": ("insect", "insect, igloo, ink, injection", "ink, insects in the garden"),
    "n": ("nest", "nest, nose, net, nine", "nose, newspaper, nail"),
    "d": ("drum", "duck, door, drum, doll", "door, doll, dustbin"),
    "o": ("octopus", "octopus, otter, ox, olive", "a light switch: o… on!"),
    "g": ("goat", "goat, gift, grapes, guitar", "glass, gate, gift"),
    "c/k": ("cat", "cat, cup, cake, kite, key", "cup, key, comb"),
    "e": ("egg", "egg, elephant, engine, envelope", "egg, an envelope"),
    "h": ("hat", "hat, hen, horse, house", "hand, hanger, helmet"),
    "b": ("ball", "ball, banana, bat, bus", "bag, bed, bucket"),
    "u": ("umbrella", "umbrella, up, under", "umbrella; point up!"),
    "f": ("fish", "fish, fan, frog, flower", "fan, fork, fridge"),
    "w": ("watch", "watch, water, window, watermelon", "window, watch, water"),
    "s": ("snake", "sun, snake, sock, spoon", "soap, spoon, sofa"),
    "l": ("lion", "lion, lemon, leaf, lamp", "lamp, lock, lemon"),
    "r": ("rabbit", "rabbit, rain, rose, ring", "remote, rope, ring"),
    "j": ("jug", "jug, jam, jeep, jelly", "jug, jar, jam"),
    "v": ("van", "van, vase, violin, vest", "van on the road, vest"),
    "y": ("yo-yo", "yo-yo, yak, yellow, yogurt", "something yellow, yogurt"),
    "x": ("box", "box, fox, six (x is at the END)", "a box; say 'bo-x'"),
    "z": ("zebra", "zebra, zip, zero, zoo", "a zip on a bag"),
    "qu": ("queen", "queen, quilt, question", "a quilt (razai)"),
}
_TIP = {"s": " (a lisp is normal at this age)", "b": " (taught in a different unit from d, so they don't get mixed up)",
        "v": " (v: teeth on lip; different from w)", "c/k": " (c and k make the same sound)", "x": " (x makes /ks/ at the end of words)",
        "qu": " (q always comes with u and says /kw/)"}

_SOUND = {"c/k": "k", "x": "ks", "qu": "kw"}
_NAME = {"c/k": "c and k"}

def _meet(l):
    mn, words, home = LETTER_WORDS[l]
    sd, nm = _SOUND.get(l, l), _NAME.get(l, l)
    return (f"Meet {l}", f"know the sound /{sd}/ and the letter {nm}, and link them{_TIP.get(l, '')}",
            f"Interactive video (1 question); tap the {mn} to hear /{sd}/; all-/{sd}/ pictures ({words}); which {'ends' if l == 'x' else 'starts'} with /{sd}/? ×4; "
            f"the {mn} becomes the letter {nm}; bubble pop; trace {nm} ×2; feed the dino; find something at home",
            f"Hear /{sd}/ → tap {nm} (×2); see {nm} → tap the /{sd}/ picture (×2); does a word {'end' if l == 'x' else 'start'} with /{sd}/? (×1)",
            f"Find /{sd}/ things at home ({home}); touch each and say its {'last' if l == 'x' else 'first'} sound")

def _match(ls, review):
    s = ", ".join(ls); rv = (" + review of " + ", ".join(review)) if review else ""
    return (f"Sound match: {s}", f"tell the sounds {s} apart: match sound to letter, letter to sound, and find which word starts with each sound",
            f"Video (1 question); hear a sound → tap its letter ×4; which word starts with /…/? ×4; see a letter → pick its sound ×2; "
            f"sort pictures into letter baskets; bubble pop{rv}",
            "Sound → letter (×2); which word starts with the sound (×2); letter → sound (×1)",
            f"'I spy' at home with the sounds {s}: parent says a sound, child finds a thing that starts with it")

def _unit(uid, zone, ls, review, title):
    ls_ = list(ls)
    if len(ls_) == 3:
        a, b, c = ls_
        lessons = [_meet(a), _meet(b), _match([a, b], review), _meet(c), _match([a, b, c], review)]
    else:
        a, b, c, d = ls_
        lessons = [_meet(a), _meet(b), _match([a, b], review), _meet(c), _meet(d), _match([a, b, c, d], review)]
    lessons.append(("Mix aur milestone", f"show the sounds {', '.join(ls_)} (and earlier letters) without help",
                    "Catch the letter (mixed with earlier letters); which word starts with…?; sort into letter baskets; unit check",
                    "Unit milestone: 8 mixed items", "Play 'I spy' with all the sounds learned so far"))
    return dict(id=uid, zone=zone, title=title,
                mech="One objective per lesson. Meet: sound first, then the letter drawn as its picture (embedded mnemonic), then link them. "
                     "Sound match: tell this unit's sounds apart, with earlier letters reviewed. No reading words at age 5",
                codes="C-10.2 (letter–sound), C-10.1 (initial sound); Cl.1: associates letters with sounds",
                lessons=lessons)

AWAAZ = [
    _unit("L1", 1, "mat", [], "Akshar m, a, t (letters m, a, t)"),
    _unit("L2", 2, "pin", ["m", "a", "t"], "Akshar p, i, n (letters p, i, n)"),
    _unit("L3", 3, "dog", ["m", "a", "t", "p", "i", "n"], "Akshar d, o, g (letters d, o, g)"),
    _unit("L4", 4, ["c/k", "e", "h"], ["d", "o", "g"], "Akshar c/k, e, h (letters c and k, e, h)"),
    _unit("L5", 5, "buf", ["c/k", "e", "h"], "Akshar b, u, f (letters b, u, f)"),
    _unit("L6", 6, "wsl", ["b", "u", "f"], "Akshar w, s, l (letters w, s, l)"),
    _unit("L7", 7, "rjvy", ["w", "s", "l"], "Akshar r, j, v, y (letters r, j, v, y)"),
    dict(id="L8", zone=8, title="Akshar x, z, qu, aur sab 26 (letters x, z, qu, and all 26)",
         mech="One objective per lesson; cumulative review of all letter sounds",
         codes="C-10.2, C-10.1",
         lessons=[_meet("x"), _meet("z"), _match(["x", "z"], ["r", "j", "v", "y"]), _meet("qu"),
                  ("Sab 26 awaazein", "say the sound for any of the 26 letters", "Letter-sound game: a letter appears, pick its sound; which word starts with…? across all letters",
                   "10 letters", "Point to letters on a packet; child says each sound"),
                  ("Mix aur milestone", "show all letter sounds without help", "Catch the letter; sort into letter baskets; unit check", "Unit milestone: 10 mixed items",
                   "Play 'I spy' with any sound")]),
    dict(id="L9", zone=9, title="Akshar ke naam, bade akshar, mera naam (letter names, capitals, my name)",
         mech="Naming linked to known sounds; capital–small matching; print awareness",
         codes="C-10.1 (letter names), Cl.1: recognises capital and small letters; concepts about print",
         lessons=[
             ("Akshar ke naam: a se m", "name letters a to m (alphabet song, linked to the sounds already known)", "Alphabet song; tap the letter Mitthu names", "Name 5 letters", "Sing the alphabet song together"),
             ("Akshar ke naam: n se z", "name letters n to z", "Alphabet song; tap the letter Mitthu names", "Name 5 letters", "Spot letters on number plates and name them"),
             ("Bade akshar: A se M", "match capitals A–M to small letters", "Match capital ↔ small; find the capital at the start of a name", "Match 5 pairs", "Find capitals on shop signs"),
             ("Bade akshar: N se Z", "match capitals N–Z to small letters", "Match capital ↔ small", "Match 5 pairs", "Find capitals on packets"),
             ("Mera naam", "recognise their own name, name its letters, and trace it", "Find your name among 4 name cards; name the letters; trace it", "Find and trace own name", "Write the child's name big; child traces it with a finger"),
             ("Meri ABC kitaab", "know how a book works (front, left to right) and find known letters in a picture book", "Read-along alphabet book: tap a letter to hear its sound and name; find the letter on the page", "Find 4 letters in the book", "Read an alphabet book together; child points to letters they know"),
             ("Ready for 6", "show the year's skills: sound for any letter, first sound of words, letter names, capitals, own name", "Year check", "Year milestone", "Celebrate: the child shows the family all the letters they know"),
         ]),
]

KAHANI = [
    dict(id="S1", zone=1, title="Khush, udaas; mera sharir mera hai (happy, sad; my body is mine)",
         mech="Narrative, modelling, story choice",
         codes="C-4.1 (self), C-4.2 (emotions), C-1.4 (safety)",
         lessons=[
             ("Khush aur udaas", "name happy and sad from faces and say what caused them", "Story; tap to choose (face); match the following (event ↔ feeling)", "Pick the face and the cause (3 items)", "At dinner: 'Aaj kab khush hue?'"),
             ("Udaas ho toh kya karein?", "pick ways to feel better when sad (hug, tell someone, a favourite toy)", "Story; story choice", "Pick 2 helpful choices", "Agree on a 'sad hug' signal"),
             ("Mera sharir mera hai", "know that their body belongs to them and to tell a trusted grown-up if something feels wrong (needs expert review)", "Song; story choice (safe / not safe, very simple); tap to choose (who to tell)", "Pick who to tell (2 items)", "Parent handout: talk about safe and unsafe touch"),
         ]),
    dict(id="S2", zone=2, title="Gussa (anger)",
         mech="Narrative, modelling, put in order (routine), retrieval",
         codes="C-4.2 (recognise and regulate emotions)",
         lessons=[
             ("Gussa kya hai?", "name anger and notice it in the body (hot face, tight fists, fast breath)", "Story (the katori tower falls); tap on the body; tap to choose (face)", "Pick the angry face and its body signs", "Talk about a time each person felt angry"),
             ("Traffic light", "use the traffic light: red = stop, yellow = 3 deep breaths, green = tell what happened", "Story; put in order (red, yellow, green); breathe along with the balloon", "Order the lights; pick what to do next (2 items)", "Make a traffic light from paper; use it when angry"),
             ("Gussa aur sorry", "pick how to make up after anger (say sorry, try again together)", "Story choice; match feeling ↔ action", "2 story choices", "Practise saying sorry and making up"),
         ]),
    dict(id="S3", zone=3, title="Daya (kindness and care)",
         mech="Narrative, perspective taking, story choice",
         codes="C-4.4 (kindness to people, animals, plants), C-4.5 (others' needs)",
         lessons=[
             ("Moti ko bhookh lagi", "notice when someone needs help and choose to share", "Story; story choice", "2 story choices", "Put out water for birds or a street dog"),
             ("Dheere haath", "choose gentle hands with animals and people, and ask before touching", "Story; sort (gentle / rough)", "Sort 4 pictures", "Practise gentle hands with a soft toy"),
             ("Unhe kaisa lag raha hai?", "tell how someone else feels from their face and what happened", "Story; tap to choose (face); match", "3 items", "Look at faces in a picture book: how do they feel?"),
             ("Madad karna", "choose ways to help at home", "Story; story choice; tick the routine tracker", "2 choices", "Help with one chore today"),
         ]),
    dict(id="S4", zone=4, title="Intezaar aur baari (waiting and turn-taking)",
         mech="Narrative, modelling, rehearsal",
         codes="C-4.3 (interaction), C-4.6 (norms)",
         lessons=[
             ("Line mein intezaar", "wait in a queue, counting to 10 while waiting", "Story at the kirana shop; story choice; count along while waiting", "2 choices", "Practise waiting: count to 10 before eating a snack"),
             ("Pehle tum, phir main", "take turns in a game", "Story; story choice", "2 choices", "Play a turn-taking game (ludo, catch)"),
             ("Bina poochhe nahi", "ask before taking something", "Story; sort (asked / didn't ask)", "Sort 4 pictures", "Practise 'Kya main le sakta/sakti hoon?'"),
             ("Please aur thank you", "pick when to say please and thank you", "Story at the shop; story choice", "3 items", "Use please and thank you all day"),
         ]),
    dict(id="S5", zone=5, title="Darr aur suraksha (fear and safety)",
         mech="Narrative, rehearsal, story choice",
         codes="C-4.2, C-1.4 (safe movement and safety)",
         lessons=[
             ("Darr lagta hai", "name fear and what helps (holding a hand, a light, telling someone)", "Story; tap to choose (face); story choice", "2 choices", "Talk about what each person is scared of"),
             ("Sadak par haath pakdo", "follow road safety: hold a hand, wait, look both ways", "Story; put in order (stop, look, cross)", "Order 3 steps; 1 choice", "Practise on the next walk"),
             ("Anjaan se cheez nahi", "say no to sweets or rides from strangers and tell a parent", "Story; story choice", "2 choices", "Agree on the family rule about strangers"),
             ("Kho jaayein toh", "know what to do if lost: stay put, ask a shopkeeper or police, say the parent's name", "Story at the mela; put in order", "Order 3 steps", "Practise saying the parent's name and phone number"),
         ]),
    dict(id="S6", zone=6, title="Garv aur mehnat (pride and effort)",
         mech="Narrative, reinforcement of effort, transfer",
         codes="C-4.1 (sense of self), C-5 (productive work)",
         lessons=[
             ("Maine khud kiya", "name pride and link it to effort, not to winning", "Story (Pari's seed grows); tap to choose (face, reason)", "Pick the face and the effort reason", "At dinner: 'Aaj maine khud kya kiya?'"),
             ("Phir se koshish", "choose to try again after a mistake", "Story (Golu's tower); story choice", "2 choices", "Try something hard together, twice"),
             ("Shabaash kehna", "choose words that praise effort ('Tumne koshish ki!')", "Story; tap to choose (kind words)", "2 choices", "Praise one family member's effort"),
             ("Ghar ka kaam mera kaam", "pick jobs they can do at home (put toys away, fold a towel)", "Story; drag to the routine tracker", "Pick 2 jobs", "Do one job every day this week"),
         ]),
    dict(id="S7", zone=7, title="Shukriya aur khayal (gratitude and care)",
         mech="Narrative, perspective taking, routine",
         codes="C-4.4, C-6 (regard for nature), C-1.2 (hygiene)",
         lessons=[
             ("Shukriya", "name gratitude and say thank you", "Story; story choice", "2 choices", "Each person says one thank-you at dinner"),
             ("Kaun kya karta hai humare liye?", "notice what others do for us (farmer, mother, driver)", "Story; match the following (helper ↔ what they do for us)", "Match 3", "Thank someone who helps the family"),
             ("Paani aur ped ka khayal", "choose ways to care for water and plants", "Story; sort (saves / wastes water)", "Sort 4 pictures", "Turn off the tap while brushing"),
             ("Saaf-safai", "put handwashing steps in order and say when to wash", "Story; put in order (steps)", "Order 4 steps", "Wash hands with the 5 steps before eating"),
         ]),
    dict(id="S8", zone=8, title="Jalan, baantna, haar-jeet (envy, sharing, winning and losing)",
         mech="Narrative, story choice, coping rehearsal",
         codes="C-4.2, C-4.3, C-4.4 (respect for others)",
         lessons=[
             ("Jalan", "name envy and pick a helpful thing to do", "Story at the mela; story choice", "2 choices", "Talk: what can we do when we want what others have?"),
             ("Baantna", "choose to share toys and snacks", "Story; story choice", "2 choices", "Share a snack with a sibling or friend"),
             ("Haar-jeet", "stay calm when losing a game (traffic light, 'well played')", "Story; story choice; breathe along", "2 choices", "Play a game; practise saying 'well played'"),
             ("Sab ke tyohaar", "show respect for festivals other families celebrate", "Story; match the following (festival ↔ greeting)", "Match 3", "Learn one greeting for another festival"),
         ]),
    dict(id="S9", zone=9, title="School ki taiyaari (getting ready for school)",
         mech="Narrative, rehearsal, routine",
         codes="C-4.2, C-4.3, C-13 (learning habits)",
         lessons=[
             ("Ghabrahat", "name feeling nervous and what helps (breathing, a hug, a plan)", "Story (Pari's first day); story choice; breathe along", "2 choices", "Talk about the first day of school"),
             ("Dost banana", "pick ways to make a friend (say your name, ask to play)", "Story; story choice", "2 choices", "Practise 'Mera naam ___ hai. Kya hum saath khelein?'"),
             ("Teacher se madad", "know when and how to ask the teacher for help", "Story; story choice", "2 choices", "Role play: child is the student, parent the teacher"),
             ("Mera din", "put the school-day routine in order (wake, brush, bath, bag, school)", "Put in order; drag to the routine tracker", "Order 5 steps", "Make the morning routine chart together"),
         ]),
]

STRANDS = [
    ("Pehchaano", "P", PEHCHAANO),
    ("Numeracy (Ginti)", "N", GINTI),
    ("Literacy (Awaaz)", "L", AWAAZ),
    ("SEL (Kahani)", "S", KAHANI),
]

ACTIVITIES = [
    ("Tap to choose", "Pick 1 of 2–4 pictures, numerals, letters or faces", "Every strand", "All three periods"),
    ("Match the following", "Drag a line or a card between pairs (dots ↔ numeral, letter ↔ picture, animal ↔ baby)", "Pehchaano, Ginti, Awaaz", "Dikhao, Yeh kya hai"),
    ("Count and tap", "Touch each object once while Mitthu counts; the last number lights up", "Ginti", "Yeh hai, Dikhao"),
    ("Drag to make", "Put the asked number of things on a plate or shelf; press 'Ho gaya'", "Ginti", "Dikhao, Yeh kya hai"),
    ("Quick-look flash", "A group shows for 1.5–2 s; tap how many", "Ginti", "Dikhao, Yeh kya hai"),
    ("Trace", "Trace a numeral, letter or shape with stroke arrows; then without arrows", "Ginti, Awaaz, Pehchaano (shapes)", "Dikhao"),
    ("Sort into baskets", "Drag things into 2–3 baskets by a rule (colour, fruit or vegetable, first sound)", "Pehchaano, Awaaz, Ginti, Kahani", "Dikhao"),
    ("Odd one out", "Tap the one that doesn't belong", "Pehchaano, Awaaz", "Dikhao, Yeh kya hai"),
    ("Sound train", "Drag the engine so sounds slide together into a word, then pick the word or picture", "Awaaz", "Yeh hai, Dikhao"),
    ("Letter tiles", "Build or change a heard word with movable letter tiles", "Awaaz", "Dikhao, Yeh kya hai"),
    ("Put in order", "Drag cards into order (numbers, story steps, routines, traffic-light colours)", "Ginti, Kahani, Awaaz", "Dikhao"),
    ("Follow the instruction", "Hear an instruction ('Put the cat on the bed') and drag", "Pehchaano (English)", "Dikhao, Yeh kya hai"),
    ("Mitthu ki galti", "Mitthu does it wrong; the child taps 👎 and fixes it", "Every strand", "Dikhao"),
    ("I spy", "Find the thing in a busy scene ('something round and red')", "Pehchaano, Awaaz", "Dikhao"),
    ("Story choice", "Pick what the character should do next", "Kahani", "Dikhao, Yeh kya hai"),
    ("Tap-along song", "A short song; tap the drum or the object when it's named (no singing input)", "Pehchaano, Ginti, Awaaz", "Warm-up, Yeh hai"),
    ("Sentence–picture match", "Hear an English sentence and tap the matching picture", "Pehchaano", "Dikhao, Yeh kya hai"),
    ("Memory pairs", "Flip cards to find pairs", "Khel ghar only", "Practice"),
]
