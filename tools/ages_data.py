"""Ages 4 to 8: what a child brings to each year, what they learn in it, and what they can do at the end.
Source for the 'What my child learns – Age N' tabs and the 'Age 4–8 journey' tab (Google Sheet + curriculum/age5-lesson-plan.xlsx).
Age 5 detail lives in learns_data.py; this file adds its start and end profile. Ages 4, 6, 7 and 8 are draft plans (Dec 2026).

Year mapping (NCF-FS 2022 / NIPUN Bharat): age 4 = Balvatika 2 (LKG), age 5 = Balvatika 3 (UKG), age 6 = Class 1,
age 7 = Class 2, age 8 = Class 3. Each year's end profile is the next year's start profile.
"""

AREAS = ["Talking and listening", "Numbers", "Letters, sounds and reading", "Hands and writing",
         "Feelings and getting along", "Self-care and safety", "Using the app"]

# What a child shows at the START of each age. AGE n END == AGE n+1 START (kept identical on purpose).
PROFILE = {
    4: [
        "Speaks in 3–4 word sentences in Hindi; follows a one-step instruction (\"bag yahan rakho\"); listens to a short story for 3–5 minutes",
        "Says some number words, often out of order; knows \"ek\" and \"zyada\" for small groups",
        "Enjoys songs and rhymes; may sing parts of an ABC song by heart; likes looking at picture books",
        "Holds a crayon in a fist and scribbles; taps things on a phone screen",
        "Shows feelings mostly through actions; plays next to other children more than with them",
        "Eats and washes hands with help; knows mummy, papa and the people at home by name",
        "Taps a big picture when asked; can sit with the phone for about 5 minutes",
    ],
    5: [
        "Speaks in full sentences in Hindi; follows two-step instructions; understands about 50 everyday English words (colours, body, family, food) when they hear them",
        "Says one to ten in order; sees 1, 2 and 3 at a glance; counts up to 5 things by touching each; shows up to 5 on fingers; sorts by colour, shape and size; continues a simple pattern",
        "Tells sounds apart (animals, vehicles, bells); finishes a rhyme; claps the beats in their name; sings the whole alphabet song; holds a book and turns the pages",
        "Holds a crayon between thumb and finger; draws standing, sleeping and slanting lines, curves and circles; follows a dotted path; drags a picture on a screen",
        "Names happy, sad and angry; uses balloon breathing when upset (with help); shares and waits for a turn with a reminder",
        "Washes hands and brushes teeth in the right order with a little help; knows hot and sharp things are dangerous; knows their body is their own",
        "Plays a 10–12 minute session; taps and drags; waits for Mitthu to finish before answering",
    ],
    6: [
        "Understands about 150 English words and 9 simple sentence patterns (This is my ___, I like ___, Can I have a ___?); follows one-step English instructions",
        "Counts, reads and writes numbers to 20; compares two groups; one more and one less; adds and takes away within 5–10 using objects; knows 0",
        "Knows the sound of all 26 letters; hears the first sound of a word; names all 26 letters and matches capitals; finds their own name; knows how a book works",
        "Traces every letter and the numbers 0–20; writes 1 to 10",
        "Names 7 feelings (happy, sad, angry, scared, proud, nervous, envious); calms down with the traffic light; waits, shares and says sorry",
        "Washes hands in the right steps; knows road, stranger and \"if I get lost\" rules; follows the morning routine for school",
        "Plays a 15-minute session on their own; taps, drags and traces",
    ],
    7: [
        "Speaks in simple English sentences about themselves; asks and answers what and where questions; follows two-step English instructions",
        "Reads, writes and orders numbers to 99; adds and takes away within 20; skip-counts by 2, 5 and 10; knows coins (₹1, 2, 5, 10) and the days of the week",
        "Blends sounds to read 3-letter words (cat, pin, sun); reads short phrases (a red hen); reads about 10 tricky words (the, a, I, is…)",
        "Writes 3-letter words they hear; copies a short sentence with a capital letter, finger spaces and a full stop",
        "Names about 10 feelings; uses their own calming tool; sorts out small fights with words; tells the truth about mistakes",
        "Knows safe and unsafe touch and who to tell; asks a grown-up before opening an app or link; does small jobs at home",
        "Plays 15–20 minutes; reads short instructions with audio help; builds words with letter tiles",
    ],
    8: [
        "Retells a story in English; recites a poem; asks and answers why questions",
        "Reads and writes numbers to 999; adds and takes away within 99 with carrying; knows the 2, 5 and 10 times tables; shares equally; reads a clock to the half hour; gives change within ₹100",
        "Reads short sentences and little books (one sentence a page) slowly, sounding out new words; reads sh, ch, th, ee, oo; about 30 tricky words; answers who and what",
        "Writes a short sentence of their own with a capital letter and a full stop",
        "Understands how others feel; works in a team; says \"I can't do it yet\" instead of giving up; plays fair",
        "Knows fire, water and road safety and simple first aid; is kind online; saves money in a gullak",
        "Plays 20 minutes; reads short instructions, with audio for new words; types single words",
    ],
    9: [  # end of age 8 = end of the foundational stage (NIPUN Bharat Class 3 goals)
        "Describes, explains and gives an opinion in English; presents to family; listens and asks good questions",
        "Reads and writes numbers to 9,999; adds and takes away within 999; knows tables 2 to 10; multiplies a 2-digit by a 1-digit number; divides by sharing; knows half, quarter and three-quarters; tells time to 5 minutes; works with rupees and paise",
        "Reads a short simple story (a page or two) on their own, slowly but with understanding; answers who, what, where and why; reads words with -ing and -ed",
        "Writes 2–3 sentences about a picture or their day, with ? and !",
        "Knows their strengths; sets a small goal and sticks to it; says no to peer pressure; gets help with bullying; respects differences",
        "Handles big feelings on their own; keeps personal details private online; helps at home and in the community",
        "Learns on their own for 20–25 minutes: plans, tries and checks their work",
    ],
}

YEARS = {
    4: ("Balvatika 2 (nursery / LKG)", "Listening, sounds and getting ready",
        "The year of getting ready. The child listens and talks (mostly in Hindi, with English words heard), plays with sounds, rhymes and "
        "patterns, sees and counts small groups, sorts things, and builds the hand control for writing. No letters or numerals to read yet."),
    5: ("Balvatika 3 (UKG)", "Letter sounds, numbers to 20, English words",
        "See the full Age 5 plan below: letter sounds, numbers to 20, about 150 English words, and feelings."),
    6: ("Class 1", "Starting to read and write; numbers to 99",
        "The year reading starts, slowly. The child joins sounds into 3-letter words and reads short phrases, writes words and copies a sentence, works with numbers to 99, "
        "adds and takes away within 20, and learns about their body, plants, animals and neighbourhood in simple English."),
    7: ("Class 2", "Reading sentences; numbers to 999; multiplication begins",
        "The year sentences come together. The child reads short sentences and little books slowly, writes a sentence of their own, adds and takes away with "
        "carrying, meets multiplication and sharing, and uses clocks, rulers and money."),
    8: ("Class 3", "Reading short stories; numbers to 9,999; tables and fractions",
        "The last year of the foundational stage. The child reads short simple stories on their own, writes a few sentences, knows tables to 10, divides and "
        "uses simple fractions, reads maps, and manages feelings and friendships more on their own. Maths ends at the NIPUN Bharat Class 3 goals; English reading is set lower, because English is a second language for these children."),
}

SUBJECTS = ["Maths (Numeracy)", "English (Literacy)", "My World (Pehchaano)", "Feelings & values (Kahaniyan)"]

# Per age: subject -> (year summary, [(topic, exactly what is taught, by the end your child can..., planned lessons)])
PLAN = {
    4: {
        "Maths (Numeracy)": ("Ready for numbers: same and different, sorting, big and small, patterns, shapes, and seeing 1, 2 and 3 at a glance. "
                             "The counting song goes to ten, but counting with fingers on things stays within 5. Number words are in English.", [
            ("Same and different", "Matching pairs · finding the one that is different · same colour, same shape", "Find the matching pair and the odd one out", 6),
            ("Sort it", "Sorting by colour, then by shape, then by size · two baskets, then three", "Sort a mix of things by one rule", 6),
            ("Big and small", "Big and small · tall and short · full and empty · heavy and light (by lifting)", "Compare two things and say which is bigger, taller or fuller", 6),
            ("One and two", "Seeing one and two at a glance · saying \"one\" and \"two\" · showing them on fingers", "Recognise 1 and 2 things without counting", 6),
            ("The counting song", "Saying one to ten in order with a song · touching each thing once while counting to 3, then 5", "Sing one to ten and count up to 5 things", 6),
            ("More and less", "Which plate has more, which has less, when the difference is big · \"zyada\" and \"kam\" in English", "Say which group has more when it's easy to see", 6),
            ("Shapes around me", "Circle, square, triangle · finding them in a roti, a window, a samosa", "Name and find 3 shapes", 6),
            ("Patterns", "Red-blue-red-blue · clap-stamp-clap-stamp · what comes next?", "Continue an AB pattern", 6),
            ("Where is it?", "In, on, under · up and down · first and last", "Put a thing in, on or under something when asked", 6),
        ]),
        "English (Literacy)": ("Ears and hands first: telling sounds apart, rhymes, clapping beats, the alphabet song, listening to stories, "
                               "and the lines and curves that letters are made of. Letters themselves start at age 5.", [
            ("Sounds around me", "Which animal, vehicle or thing made that sound? (cow, dog, horn, bell)", "Name the source of 10 everyday sounds", 6),
            ("Loud, soft, fast, slow", "Loud and soft · fast and slow · same or different sound", "Tell whether two sounds are the same or different", 6),
            ("Rhymes", "Twinkle Twinkle, Johny Johny, Machli jal ki rani · finishing the rhyme", "Finish 5 rhymes and spot words that rhyme", 6),
            ("Clap the beats", "Clapping the beats in names and words (Pa-ri = 2 claps)", "Clap the beats in their own name and in simple words", 6),
            ("The alphabet song", "Singing a to z · noticing letters on signs, packets and the TV", "Sing the whole alphabet song", 6),
            ("Story time", "Picture stories · what happens next? · who is in the story?", "Listen to a 5-minute story and say what happened", 6),
            ("Lines", "Standing, sleeping and slanting lines with a finger and a crayon", "Draw standing, sleeping and slanting lines", 6),
            ("Curves and circles", "Curves, circles, zigzags · joining dots", "Draw curves and circles and follow a dotted path", 6),
            ("Book habits", "Holding a book the right way, turning pages one by one, pointing at pictures · the \"Ready for 5\" check", "Handle a book well", 6),
        ]),
        "My World (Pehchaano)": ("The child's own world, talked about in Hindi with the English word heard each time: me, my family, home, food, "
                                 "animals, colours, vehicles, day and night, and festivals. At age 5 the same themes come back with English names learned.", [
            ("Me", "My name and age · head, hands, feet, eyes · what I can do (run, jump, clap)", "Say their name and age, and point to 6 body parts", 6),
            ("My family", "Who lives at home · mummy, papa, dadi, dada, bhaiya, didi · what each one does", "Point to the people in their family photo", 6),
            ("My home", "Rooms and things: bed, fan, cup, door, TV · what we do where", "Find 6 home things when named", 6),
            ("Food I eat", "Roti, rice, dal, milk · mango, banana, apple · which food is hot or cold", "Name 6 foods they eat", 6),
            ("Animals and their sounds", "Cow, dog, cat, hen, goat · who says moo, bow-wow, meow", "Match 5 animals to their sounds", 6),
            ("Colours", "Red, yellow and blue · finding them at home · matching colours", "Find red, yellow and blue things", 6),
            ("Vehicles", "Bus, car, cycle, auto, train · their sounds · which one is fast", "Name 5 vehicles they see on the road", 6),
            ("Day, night and weather", "Day and night · sun, moon · hot, cold, rain", "Say if it is day or night, hot or cold", 6),
            ("Festivals", "Diwali lights, Holi colours, Eid sewaiyan, Raksha Bandhan rakhi", "Match 4 festivals to what we see", 6),
        ]),
        "Feelings & values (Kahaniyan)": ("Short picture stories about big feelings and small habits: happy, sad, angry, sharing, turns, polite words, "
                                          "washing and brushing, safety at home, and being brave.", [
            ("Happy and sad", "Faces that are happy and sad · what made them feel that way", "Point to the happy and the sad face", 3),
            ("When I'm angry", "What anger feels like · balloon breathing", "Do balloon breathing with a grown-up", 3),
            ("Sharing", "Sharing a toy or a snack · how it feels to share", "Share a toy with a reminder", 3),
            ("My turn, your turn", "Taking turns in a game · waiting", "Wait for a turn with a reminder", 3),
            ("Magic words", "Namaste, please, thank you, sorry", "Use please and thank you", 3),
            ("Clean hands, clean teeth", "Washing hands and brushing teeth, step by step", "Wash hands and brush teeth in order", 3),
            ("Safe at home", "Hot, sharp, stairs, electric points: don't touch", "Say what is not safe to touch", 3),
            ("My body is mine", "My body belongs to me; tell mummy or papa if something feels wrong (needs expert review)", "Know who to tell", 3),
            ("Being brave", "Trying something new · saying bye at the school gate", "Try a new thing with encouragement", 3),
        ]),
    },
    6: {
        "Maths (Numeracy)": ("Numbers to 99 with tens and ones, adding and taking away within 20, skip counting, shapes in 2D and 3D, comparing lengths "
                             "and weights, days of the week and coins. Matches the NIPUN Bharat Class 1 goal (read and write numbers to 99).", [
            ("Tens and ones", "Bundles of ten sticks · counting in tens and ones to 50", "Show a number to 50 as tens and ones", 8),
            ("Numbers to 99", "Reading, writing and ordering to 99 · before, after, between · counting to 100", "Read, write and order numbers to 99", 8),
            ("Adding within 10", "Putting together with objects, then on a number line · story sums", "Add two numbers within 10", 8),
            ("Taking away within 10", "Taking away with objects and on a number line · how many are left?", "Take away within 10", 8),
            ("Adding and taking away within 20", "Making ten · doubles · story sums within 20", "Add and take away within 20", 8),
            ("Shapes, flat and solid", "Circle, square, triangle, rectangle · cube, cuboid, cone, cylinder, sphere in real things", "Name 4 flat and 5 solid shapes", 8),
            ("Comparing and measuring", "Longer and shorter · heavier and lighter · holds more · measuring with hand spans", "Compare two things by length, weight or capacity", 8),
            ("Days and coins", "Morning, afternoon, night · days of the week · coins ₹1, 2, 5, 10 and paying for small things", "Name the days of the week and pay with coins up to ₹20", 8),
            ("Patterns and skip counting", "Counting by 2s, 5s and 10s · number patterns · tally pictures · the \"Ready for 7\" check", "Skip-count by 2, 5 and 10", 8),
        ]),
        "English (Literacy)": ("The year reading starts, slowly: joining sounds into 3-letter words, word families, about 10 tricky words, "
                               "reading short phrases, writing words and copying a short sentence.", [
            ("Joining sounds", "Blending 2 and 3 sounds into words: at, mat, sat, pin", "Read 3-letter words by blending", 8),
            ("All the short vowels", "Short a, e, i, o, u in 3-letter words (cat, hen, pin, dog, sun)", "Read 3-letter words with any short vowel", 8),
            ("Word families", "Rhyming word families: -at, -in, -op, -un (cat, hat, mat)", "Read the words in a word family", 8),
            ("Tricky words", "the, a, I, is, to, my, no, go, we, he", "Read 10 tricky words on sight", 8),
            ("Building words", "Hearing each sound and building the word with letter tiles", "Build 3-letter words they hear", 8),
            ("Reading phrases", "Two- and three-word phrases (a big cat, a red hen) · matching them to pictures", "Read a short phrase and match it to a picture", 8),
            ("Picture-word books", "Little books with one word or phrase a page, read with Mitthu", "Read a picture-word book with help", 8),
            ("Writing words", "Writing 3-letter words they hear", "Write 3-letter words", 8),
            ("Copying a sentence", "Capital letter, finger spaces, full stop · copying a short sentence · the \"Ready for 7\" check", "Copy a short sentence neatly", 8),
        ]),
        "My World (Pehchaano)": ("Learning about the world in simple English sentences: the senses, family, food, plants, animals, water, houses, "
                                 "the neighbourhood and seasons. Speaking: asking and answering what and where questions.", [
            ("My senses", "See, hear, smell, taste, touch · which sense helps here?", "Name the five senses and what each does", 8),
            ("My family tree", "Aunt, uncle, cousin · who is related to whom", "Draw and name a simple family tree", 8),
            ("Good food", "Healthy food and junk food · where food comes from (farm, tree, cow)", "Sort foods into healthy and not healthy", 8),
            ("Plants", "Parts of a plant · what plants need (water, sun, air)", "Name the parts of a plant and what it needs", 8),
            ("Animals", "Pets, farm and wild animals · what they eat · caring for them", "Group animals and say what they eat", 8),
            ("Water", "Where we use water · saving water · clean and dirty water", "Say 3 ways to save water", 8),
            ("Houses", "Kinds of houses (hut, flat, house on stilts) · rooms and their use", "Match houses to places and rooms to uses", 8),
            ("My neighbourhood", "School, hospital, market, post office, police station · the people who work there", "Name places and helpers in the neighbourhood", 8),
            ("Seasons", "Summer, rainy season, winter · clothes for each · describing words (hot, wet, cold)", "Match clothes to the season", 8),
        ]),
        "Feelings & values (Kahaniyan)": ("Stories about new feelings and growing independence: calming down alone, friends, honesty, rules, body "
                                          "safety, phone safety and helping at home.", [
            ("New feelings", "Excited, worried, embarrassed · what each feels like", "Name 10 feelings", 4),
            ("My calming tool", "Breathing, counting to 10, asking for space · choosing my own tool", "Calm down with a chosen tool", 4),
            ("Friends", "Making a friend, keeping a friend, including others", "Ask to play and include others", 4),
            ("Talking it out", "Solving a fight with words instead of hands", "Use words to sort out a small fight", 4),
            ("Telling the truth", "Honesty · owning a mistake", "Own up to a mistake", 4),
            ("Rules", "Why we have rules at home and at school", "Say why a rule is there", 4),
            ("Safe and unsafe touch", "Saying no, getting away, telling a trusted grown-up (needs expert review)", "Know the safe-touch rule", 4),
            ("Phone safety", "Ask before opening apps or links · never share your name or address", "Ask before tapping something new", 4),
            ("My jobs at home", "Small jobs: watering plants, setting plates, keeping shoes in place", "Do one job at home every day", 4),
        ]),
    },
    7: {
        "Maths (Numeracy)": ("Numbers to 999, adding and taking away with carrying, multiplication as equal groups, sharing equally, centimetres "
                             "and kilograms, the clock and money. Matches the NIPUN Bharat Class 2 goal (read and write numbers to 999).", [
            ("Hundreds", "Hundreds, tens and ones · reading, writing and ordering to 999", "Read, write and order numbers to 999", 8),
            ("Adding within 99", "Adding without, then with carrying · adding tens in the head", "Add two 2-digit numbers", 8),
            ("Taking away within 99", "Taking away without, then with borrowing · checking by adding", "Take away within 99", 8),
            ("Equal groups", "Multiplication as equal groups and repeated adding · tables of 2, 5 and 10", "Say the 2, 5 and 10 times tables", 8),
            ("Sharing equally", "Sharing 12 laddoos among 3 · grouping · what is left over", "Share a group equally", 8),
            ("Measuring", "Centimetres and metres with a ruler · kilograms · litres", "Measure with a ruler and compare weights", 8),
            ("Clock and calendar", "Time to the hour and half hour · months of the year · reading a calendar", "Read a clock to the half hour and find a date", 8),
            ("Money", "Notes up to ₹100 · adding prices · giving change within ₹100", "Pay and give change within ₹100", 8),
            ("Shapes and graphs", "Symmetry · tiling patterns · reading pictographs · the \"Ready for 8\" check", "Spot symmetry and read a pictograph", 8),
        ]),
        "English (Literacy)": ("Reading short sentences: letter pairs, first long vowels, more tricky words, -s endings, reading little books "
                               "slowly and answering who and what, and writing a sentence of their own.", [
            ("Letter pairs", "sh, ch, th, ck (ship, chip, thin, duck)", "Read words with sh, ch, th and ck", 8),
            ("First long vowels", "ee, oo, ai (tree, moon, rain)", "Read words with ee, oo and ai", 8),
            ("More tricky words", "was, said, you, are, they, she, her, all, have, come", "Read about 30 tricky words on sight", 8),
            ("One and many", "Adding -s (cat, cats; pen, pens)", "Read and write words with -s", 8),
            ("Reading sentences", "Short sentences (The cat is on the mat.) · matching them to pictures", "Read a short sentence and match it to a picture", 8),
            ("Little books", "Books with one short sentence a page · sounding out new words · re-reading", "Read a little book slowly on their own", 8),
            ("Understanding", "Who and what questions about a sentence or little book", "Answer who and what about what they read", 8),
            ("Writing a sentence", "Capital letter, finger spaces, full stop · a sentence about a picture", "Write a short sentence of their own", 8),
            ("Speaking up", "Answering questions about a story in English · reciting a short poem · the \"Ready for 8\" check", "Answer questions about a story and recite a short poem", 8),
        ]),
        "My World (Pehchaano)": ("Simple science and society in English: the body and food, how plants grow, animal homes, water, the sky, "
                                 "materials, travel then and now, India's festivals and languages, and staying safe.", [
            ("Body and food", "What happens to food · caring for teeth · why we sleep", "Say how food helps the body", 8),
            ("How plants grow", "Seed to plant · growing a plant at home", "Grow a seed and describe the steps", 8),
            ("Animal homes", "Land, water and tree homes · nests, burrows, dens", "Match animals to their homes", 8),
            ("Water and rain", "Where water comes from · rain and clouds", "Explain where rain comes from, simply", 8),
            ("Sun, moon and stars", "Day and night · shapes of the moon · stars", "Describe day, night and the moon's shapes", 8),
            ("What things are made of", "Wood, metal, plastic, cloth, glass · which floats", "Sort things by what they are made of", 8),
            ("Travel and letters", "Travel and messages then and now (bullock cart to train, letter to phone)", "Compare old and new ways to travel", 8),
            ("Festivals and languages of India", "Festivals, foods and languages across India", "Name festivals and languages from 4 states", 8),
            ("Staying safe", "Fire, road and water safety · simple first aid", "Say what to do for a small cut or burn", 8),
        ]),
        "Feelings & values (Kahaniyan)": ("Stories about understanding others and doing hard things: empathy, teamwork, frustration, fair play, "
                                          "saying sorry, money, respect, online kindness and responsibility.", [
            ("How do they feel?", "Empathy: noticing and caring how others feel", "Say how someone else might feel and why", 4),
            ("Team work", "Working together · listening to others' ideas", "Work in a team on a small task", 4),
            ("Not yet!", "Frustration · \"I can't do it yet\" · trying a different way", "Keep trying when something is hard", 4),
            ("Fair play", "Following rules, winning and losing well", "Play fair and lose calmly", 4),
            ("Sorry and forgiving", "Saying sorry and meaning it · forgiving a friend", "Make up after a fight", 4),
            ("My gullak", "Saving and spending money wisely · wants and needs", "Tell wants from needs", 4),
            ("Everyone is different", "Respecting different looks, languages and abilities", "Show respect for differences", 4),
            ("Kind online", "Being kind in messages · not talking to strangers online", "Know the online stranger rule", 4),
            ("My promises", "Responsibility for my things, homework and promises", "Look after their own things", 4),
        ]),
    },
    8: {
        "Maths (Numeracy)": ("Numbers to 9,999, adding and taking away within 999, tables to 10, multiplying and dividing, simple fractions, "
                             "standard units, time to 5 minutes, rupees and paise, and bar graphs. Ends at the NIPUN Bharat Class 3 goals.", [
            ("Thousands", "Place value to 9,999 · comparing and ordering", "Read, write and order numbers to 9,999", 8),
            ("Adding and taking away within 999", "Carrying and borrowing · word problems", "Add and take away within 999", 8),
            ("Tables 2 to 10", "Building tables from equal groups · patterns in tables", "Say tables 2 to 10", 8),
            ("Multiplying", "2-digit by 1-digit numbers · story problems", "Multiply a 2-digit by a 1-digit number", 8),
            ("Dividing", "Sharing and grouping · linking division to tables", "Divide using tables", 8),
            ("Fractions", "Half, quarter, three-quarters of a shape and of a group", "Find half and a quarter of a shape or group", 8),
            ("Measuring", "Length, weight and capacity in standard units · perimeter by counting", "Measure and find the perimeter of a shape", 8),
            ("Time and money", "Time to 5 minutes · calendar · rupees and paise · bills and change", "Tell time to 5 minutes and make a bill", 8),
            ("Shapes and data", "Properties of shapes · bar graphs · the end-of-stage check", "Read a bar graph and describe shapes", 8),
        ]),
        "English (Literacy)": ("Reading short stories on their own: more vowel sounds, -ing and -ed, longer words, understanding who, what, "
                               "where and why, new words, and writing 2–3 sentences.", [
            ("More vowel sounds", "ar, or, ow, oi (car, fork, cow, coin)", "Read words with these vowel sounds", 8),
            ("Word endings", "Endings -ing and -ed (jumping, jumped)", "Read and write words with -ing and -ed", 8),
            ("Longer words", "Compound words (sunflower) and 2-beat words (rabbit)", "Read 2-beat and compound words", 8),
            ("Reading short stories", "Simple stories of a page or two · re-reading with Mitthu", "Read a short story on their own", 8),
            ("Understanding stories", "Who, what, where, why · putting story events in order", "Answer questions about a story", 8),
            ("New words", "Opposites and words for things around them", "Use new words in a sentence", 8),
            ("Kinds of words", "Naming words, action words, describing words", "Sort words into naming, action and describing", 8),
            ("Writing a few sentences", "Writing 2–3 sentences about a picture or my day, with ? and !", "Write 2–3 connected sentences", 8),
            ("Speaking", "Describing a picture · retelling a short story · the end-of-stage check", "Describe a picture and retell a short story", 8),
        ]),
        "My World (Pehchaano)": ("Our wondrous world (NCERT Class 3): life cycles, food, water and the environment, houses and people across "
                                 "India, maps, work and play, light and shadow, the earth, and India's states and languages.", [
            ("Life cycles", "Life cycles of a frog, butterfly and plant", "Describe a life cycle", 8),
            ("Food and nutrition", "A balanced plate · where food comes from", "Plan a balanced plate", 8),
            ("Saving our earth", "Water, electricity and waste · reduce, reuse, recycle", "Say 5 ways to save resources", 8),
            ("Homes across India", "How climate shapes homes · people and their work", "Explain why homes differ", 8),
            ("Maps", "Directions · my route to school · reading a simple map", "Read a simple map", 8),
            ("Work and play", "Jobs people do · games across India", "Match jobs to tools and places", 8),
            ("Light and shadow", "Shadows · hot and cold · simple experiments", "Make and explain a shadow", 8),
            ("Land, water and air", "Our earth · pollution and how to stop it", "Name 3 kinds of pollution", 8),
            ("My India", "States, languages and national symbols", "Name 5 states and their languages", 8),
        ]),
        "Feelings & values (Kahaniyan)": ("Stories about growing up: knowing yourself, goals, peer pressure, bullying, respect, big feelings, online "
                                          "privacy, gratitude and becoming an independent learner.", [
            ("Knowing myself", "My strengths and things I'm still learning", "Name 3 strengths", 4),
            ("Goals", "Setting a small goal and sticking to it", "Set and finish a small goal", 4),
            ("Saying no", "Peer pressure · saying no kindly and firmly", "Say no to something wrong", 4),
            ("Bullying", "What bullying is · standing up and getting help", "Know how to get help", 4),
            ("Respect", "Respecting differences in families, food and beliefs", "Show respect for others' ways", 4),
            ("Big feelings", "Handling big feelings on my own", "Calm down without help", 4),
            ("Private online", "Keeping personal details private · kind messages", "Keep their details private", 4),
            ("Thank you, world", "Gratitude and helping in the community", "Do one helpful thing for others", 4),
            ("I can learn", "Plan, try, check: becoming an independent learner", "Plan and check their own work", 4),
        ]),
    },
}

ZONES9 = ["Mera ghar (my home)", "Khana (food)", "Jaanwar (animals)", "Bazaar (market)", "Gaadi (vehicles)",
          "Khet aur ped (farm and trees)", "Mausam (weather)", "Tyohaar aur mela (festivals and fair)", "School"]

# The journey tab: one row per skill thread; each cell = what the child can do at the END of that age.
JOURNEY_TOP = [
    ("School year (NCF-FS / NIPUN Bharat)", [YEARS[a][0] for a in (4, 5, 6, 7, 8)]),
    ("Big focus of the year", [YEARS[a][1] for a in (4, 5, 6, 7, 8)]),
    ("Hindi and English", ["Mostly Hindi; English words heard", "Hindi around the taught English words",
                           "Simple English sentences, Hindi support", "Mostly English, Hindi for new ideas", "English; Hindi when asked"]),
    ("Daily time in the app", ["About 10 minutes", "15 minutes", "15–20 minutes", "20 minutes", "20–25 minutes"]),
]
JOURNEY = [
    ("Maths", "Numbers", ["Sees 1–3 at a glance; counts to 5; sings to 10", "Counts, reads and writes to 20", "Reads and writes to 99", "Reads and writes to 999", "Reads and writes to 9,999"]),
    ("Maths", "Adding and taking away", ["Says which group has more", "With objects, within 5–10", "Within 20", "Within 99, with carrying", "Within 999; word problems"]),
    ("Maths", "Multiplying, dividing, fractions", ["—", "—", "Skip-counts by 2, 5, 10", "Tables of 2, 5, 10; shares equally", "Tables 2–10; 2-digit × 1-digit; divides; half and quarter"]),
    ("Maths", "Shapes and space", ["Circle, square, triangle; in, on, under", "4 shapes in real things", "Flat and solid shapes", "Symmetry and tiling", "Properties of shapes; perimeter"]),
    ("Maths", "Measuring, time, money", ["Big and small, tall and short", "Compares groups by number", "Compares length and weight; days of the week; coins", "cm, kg, litres; clock to the half hour; change within ₹100", "Standard units; time to 5 minutes; rupees and paise"]),
    ("Maths", "Patterns and data", ["AB patterns", "Sorting and matching", "Number patterns; tally pictures", "Pictographs", "Bar graphs"]),
    ("English", "Listening and speaking", ["About 50 English words heard; rhymes", "About 150 words; 9 sentence patterns; one-step instructions", "Simple sentences; what and where questions", "Retells a story; recites a poem", "Describes, explains, gives opinions"]),
    ("English", "Sounds and phonics", ["Tells sounds apart; claps beats", "Sound of all 26 letters; first sounds", "Blends 3-letter words; word families", "sh ch th ck; ee oo ai; -s", "ar or ow oi; -ing -ed"]),
    ("English", "Reading", ["Holds a book; turns pages", "Knows how a book works; finds own name", "Reads 3-letter words and short phrases; 10 tricky words", "Reads short sentences and little books, slowly", "Reads short stories on their own; who, what, where, why"]),
    ("English", "Writing", ["Lines, curves and circles", "Traces every letter; writes 1–10", "Writes 3-letter words; copies a sentence", "Writes a sentence of their own", "Writes 2–3 sentences"]),
    ("My World", "Me, family and health", ["Body, family, home (in Hindi)", "The same in English, plus food", "Senses; family tree; healthy food", "Body and food; teeth; sleep", "Balanced plate"]),
    ("My World", "Nature", ["Animals and sounds; 3 colours", "Fruits, vegetables, animals, plants, birds; 10 colours", "Plants' needs; animal groups; water", "Seed to plant; animal homes; rain; sun and moon", "Life cycles; saving resources; pollution"]),
    ("My World", "People and places", ["Vehicles; festivals", "Vehicles; helpers; school", "Neighbourhood places and helpers; houses", "Travel then and now; India's festivals and languages", "Homes across India; maps; states and languages"]),
    ("My World", "How things work", ["Day and night; hot and cold", "Weather and clothes; colour mixing", "Seasons", "What things are made of", "Light and shadow; simple experiments"]),
    ("Feelings & values", "Knowing feelings", ["Happy, sad, angry", "Adds scared, proud, nervous, envious", "About 10 feelings", "How others feel (empathy)", "Own strengths"]),
    ("Feelings & values", "Calming down and trying", ["Balloon breathing with help", "Traffic light; tries again", "Own calming tool", "\"Not yet\" instead of giving up", "Goals; big feelings on their own"]),
    ("Feelings & values", "Getting along", ["Shares and waits with a reminder", "Kindness, turns, please, sorry", "Friends; talks out fights; honesty", "Teamwork; fair play; forgiving", "Says no to peer pressure; handles bullying; respect"]),
    ("Feelings & values", "Safety and habits", ["Hot and sharp; body is mine; handwashing", "Road, strangers, getting lost", "Safe touch; phone safety; home jobs", "Fire, water, first aid; online kindness; saving money", "Privacy online; community help; learns on their own"]),
]
JOINING = ("Joining at any age", "A child can start in any year. The 6-minute \"Mitthu se milo\" placement game checks each subject on its own "
           "and starts it at the right unit, so a 7-year-old who reads well but finds numbers hard starts Age 7 English and Age 6 maths.")
