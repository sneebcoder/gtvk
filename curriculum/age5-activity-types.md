# GyanTV Kids: activity types beyond "tap the right one" (v0.1 proposal)

Status: 2 Dec 2026. **Batch 1 is built** (A, B, F, G, H in `app/src/make.js`) and used in numeracy N1.1–N1.5. Everything else is still a proposal.

## 1. What we have today

Across the 23 lessons there are about 290 practice and check steps. Leaving out the steps with no right answer (fun beats, "dhoondo ghar mein", "har ek ko chhuo", letter sound taps), about **234 steps ask the child something, and 180 of them (77%) are pick-one questions**. These are `choose` (tap one of 2–4 cards) and `flash` (the same thing after a quick look).

| Subject | Lessons | Answer steps that are pick-one |
|---|---|---|
| Pehchaano (P1.1–1.5) | 5 | 28 of 34 |
| Ginti (N1.1–1.5) | 5 | 45 of about 60 |
| English (L1.1–3.4) | 8 | 84 of about 112 |
| SEL (S1.1–2.2) | 5 | 23 of 28 |

Example: **N1.1 Meet 2** has 15 steps. Eleven are pick-one: 4× "hear 2, tap the group", 2× "pick the right hand", 3× flash, and 2 more in the check. The child never *makes* two. They only point at it.

The other mechanics we already have: sort into baskets, match pairs, put in order, trace, bubble pop, tap along, breathe, scene with one question.

## 2. Why this matters, beyond variety

1. **Making beats pointing.** Pointing at the right answer is recognition. Making the answer (putting 2 mangoes on a plate, raising 2 fingers) is production, and it is a stronger test of understanding. The standard test of whether a child really understands a number is the *give-N task*: "give me 2". Our lessons never ask it.
2. **The gesture should match the idea.** In a 2024 study of 5–6-year-olds, children who *dragged* to answer a number task did better on hard items than children who tapped. The researchers' explanation: the drag matched the action the task was about ([study](https://pesquisa.bvsalud.org/bvsvs/resource/es/mdl-38889478)).
3. **Board games teach number size.** Playing a simple linear number board game (a straight 1–10 track) for four 15-minute sessions closed the number-sense gap between low-income and better-off preschoolers ([Siegler & Ramani 2008](https://pubmed.ncbi.nlm.nih.gov/18801120/), [2009](https://www.cmu.edu/dietrich/psychology/cs/research-teaching/docs/SieglerBoardGamesCDPerp2009.pdf)). Indian kids already know Ludo and Saanp-Seedhi.
4. **Five-year-olds can drag, with large targets.** 4–5-year-olds can drag and drop. 5-year-olds do clearly better than 4-year-olds, and drop targets must be large ([MNSU thesis](https://cornerstone.lib.mnsu.edu/etds/354), [Nacher et al.](https://riunet.upv.es/bitstream/handle/10251/64752/IJHCS-Nacher.pdf?sequence=2)). Our children are "Indian 5 ≈ 4 elsewhere" (rule 7), so every drag also accepts tap-to-pick, then tap-to-place, and everything snaps.

## 3. The proposed activity types

Each type is one reusable engine in `activities.js`, configured per lesson like the current types. "Cost" is build effort: S (a day or less, reuses what exists), M (a few days), L (a week, or needs new art).

### Works in every subject

| # | Name (on screen) | What the child does | What it teaches | Gesture | Cost |
|---|---|---|---|---|---|
| A | **Banao** (make it) | Puts items onto a plate, tray or basket until it is right, then taps the big tick. Nothing stops them at the right number. | Producing the answer instead of spotting it | drag or tap-to-move, then tap the tick | M |
| B | **Mitthu ki galti** (fix it) | Mitthu got it wrong (3 mangoes when Dadi asked for 2). The child fixes it by acting: takes one away, adds one, or swaps the wrong colour. | Error-spotting plus "one more / one less" | drag off or tap to remove | S (a mode of A) |
| C | **Jasoos** (find in the picture) | A full-screen flat scene (kitchen, market, park). "Find every red thing" or "find all the pairs". Found things glow, and a counter fills up. | Using the idea in a busy, real-looking place | tap | M, plus one scene of art per setting |
| D | **Jagah pe lagao** (put it in place) | Drags pieces to where they belong: eyes and nose onto a face, a cap on the head, letter strokes into a letter. | Parts and where they go | drag with snap | M |
| E | **Rang bharo** (paint) | Taps a paint pot, then taps parts of a picture. "Banana ko yellow karo." | Producing a colour, or colour-by-letter | tap, tap | M |
| F | **Suno aur bajao** (hear and copy) | Mitthu beats the dhol 2 times, and the child beats it 2 times back, then taps the tick. The same mechanic works as clapping for syllables later. | Numbers aren't only objects: 2 beats is also "two" | tap | S |

### Numeracy only

| # | Name | What the child does | Teaches | Cost |
|---|---|---|---|---|
| G | **Ungli uthao** (raise fingers) | A big flat hand with folded fingers. The child taps fingers to raise them until it shows 3. | Showing a number on the body, made by the child, not picked from pictures | S |
| H | **Laddoo dabba** (5-cup box) | Fills a mithai box of 5 cups. "3 laddoos rakho." Seeing 3 filled and 2 empty builds "3 and 2 make 5". (Was "anda tray"; the cream eggs were hard to see.) | Structured quantity; the base for "how many more?" | S (a layout of A) |
| I | **Saanp-seedhi track** | Rolls a dot dice, and the token hops along a straight 1–10 track, saying each number. Whoever reaches the mango first wins (no losing; Mitthu races too). | Number order and size (the Siegler–Ramani game) | M |

### English (letter sounds) only

| # | Name | What the child does | Teaches | Cost |
|---|---|---|---|---|
| J | **Akshar banao** (build the letter) | Drags 2–3 sticks and curves into the shape of m, a or t. | How the letter is put together, before tracing | S (a layout of D) |
| K | **Mitthu bolega** (say it, Mitthu repeats) | Child presses the mic and says "mmm"; Mitthu plays it back in a parrot voice. Nothing is scored, nothing is uploaded. Off unless a parent turns on the mic. | Saying the sound out loud | M |
| — | Jasoos (C) | "Market mein mmm wali cheezein dhoondo": mango, monkey, mobile. | Hearing the first sound in real things | (C) |

### Pehchaano and SEL

| # | Name | What the child does | Teaches | Cost |
|---|---|---|---|---|
| L | **Rang milao** (colour mixing) | Pours blue into yellow and green appears. Used once in P1.2 as a "wow" moment. | Green comes from blue and yellow | S |
| M | **Chehra banao** (make the face) | In a story moment, picks a mouth and eyebrows to make the character's face: happy, sad or angry. | Showing a feeling, not just naming it | S (a layout of D) |
| N | **Gussa meter** (feelings meter) | Drags a slider: how big is the anger, small or big? Then "breathe" brings it down. | Feelings have sizes, and they can come down | S |
| O | **Mitthu kehta hai** (Simon says) | "Apni naak chhuo!" The child does it in real life, then taps the tick. | Body parts with the whole body | S (like `lookAround`) |

**Left out on purpose:**
- **Camera.** Privacy: a child's face should never be captured.
- **Speech scoring.** It is unreliable for 5-year-olds' accents, and a wrong "galat" would hurt.
- **Free drawing as an answer.** It can't be checked well, so it is kept only for tracing and play.
- **Word building and blending.** Rule 7 says not at age 5.

## 4. A rule for the mix in every lesson

- At most about **1 in 3 answer steps** is pick-one.
- At least **one "make" step** (A, B, G, H, J, M) in practice and **one in the check**. The check should test making, not only spotting.
- At least **one real-world or body step** (O, `lookAround`) per lesson.
- **No more than 2 of the same type in a row.**
- Every type must pass rule 6: an adult watching can say what it teaches.

## 5. Example: N1.1 Meet 2, before and after

| | Before (15 steps) | After (about 14 steps) |
|---|---|---|
| Explore | har ek ko chhuo | same |
| Practice | 4× hear-and-tap, 2× pick a hand, 2× flash, look around | **Banao**: give Mitthu 2 aam → hear-and-tap ×1 → **Ungli uthao** 2 → fun beat → **Mitthu ki galti**: 3 on the plate, make it 2 → **Suno aur bajao**: 2 beats → flash ×1 → **Jasoos**: find all the pairs in the room → look around at home |
| Check | hear-and-tap ×2, flash | **Banao** 2 (give-N) → hear-and-tap ×1 → flash ×1 |
| Pick-one steps | 11 | **3** |

## 6. Suggested build order

1. **Banao + Mitthu ki galti + Ungli uthao + Anda tray** (A, B, G, H). These are one engine with layouts, and they change all of numeracy at once.
2. **Jasoos** (C), with 3 scenes (kitchen, market, park) built from the existing flat art. It works for every subject.
3. **Jagah pe lagao** (D), which also gives Akshar banao (J) and Chehra banao (M).
4. **Rang bharo + Rang milao** (E, L) for the colour lessons.
5. **Suno aur bajao, Gussa meter, Mitthu kehta hai** (F, N, O): small ones.
6. **Saanp-seedhi track** (I), for when numeracy reaches 1–10.
7. **Mitthu bolega** (K): last, because it needs mic permission behind the parent gate.

Then re-plan each lesson against the mix rule in section 4, and update the test player (`app/test/autoplay.js`) so it can play every new type.

## 7. Built so far (batch 1)

| Type | Engine | How a lesson asks for it |
|---|---|---|
| Banao (A) | `make` | `give(n, T.mango)`: "Mitthu ko two mangoes do". Mitthu sits by the plate. `numGive(n, t)` puts the numeral on the plate instead. |
| Mitthu ki galti (B) | `make` with `start` | `fixIt(n, start, t)`: "Dadi ne maange two, Mitthu ne rakhe three. Theek karo!" |
| Laddoo dabba (H) | `make` with `mode: 'tray'` | `box(n)` |
| Ungli uthao (G) | `raise` | `fingersUp(n, t)` (from a group), `fingersNum(n)` (from a numeral), `fingersHear(n)` (from the voice). Tap the hand to raise the next finger; tap a raised finger to lower it. |
| Suno aur bajao (F) | `beats` | `drum(n)`. Mitthu beats the dhol; the child beats it back; red dots show their beats (tap the dots to undo). |

All five share one flow: the child taps the green tick when they think it's right. In practice: miss 1 gives a hint ("Plate par hain three. Chahiye sirf two."), miss 2 shows the answer, then the child taps the tick. In the check: one try. Each item can be dragged or just tapped, and every item has its own fixed spot in the supply, so nothing shifts under the child's finger.

**Pick-one steps in numeracy, before → after:**

| Lesson | Before | After |
|---|---|---|
| N1.1 Meet 2 | 11 of 11 answer steps | 3 of 10 |
| N1.2 Meet 3 | 11 of 11 | 3 of 10 |
| N1.3 Number match | 12 of 13 | 4 of 12 |
| N1.4 Numbers 1, 2, 3 | 9 of 12 | 4 of 12 |
| N1.5 Write 1, 2, 3 | 2 of 11 | 1 of 11 |

(Answer steps leave out fun beats, "har ek ko chhuo" and "ghar mein dhoondo". Pick-one = `choose` and `flash`.)

## 8. Built: Meri Duniya games (batch 2, 2 Dec 2026)

All in `app/src/myworld-games.js`, used in P1.1–P1.5. Kahaniyan is untouched.

| Game | Engine | Where | What the child does |
|---|---|---|---|
| Rang bharo (E) | `paint` | P1.1, P1.2, P1.3 (practice and check) | Taps a paint pot, then paints the thing Mitthu names. Real things (tomato, banana, whale) start grey; shapes (kite, balloon, cap, shirt, umbrella, car, cat) start as dashed outlines. A wrong colour splashes, then fades with a hint. In practice it ends in free painting. |
| Gubbare phodo | `balloons` | P1.1, P1.2, P1.3 | Balloons float up; pop only the named colour (5 in practice, 3 in the check). A wrong balloon wobbles and says its own colour. |
| Rang milao (L) | `mix` | P1.2 | "Pehle blue daalo", then "ab yellow daalo"; the bowl swirls into green. |
| Chehra banao (M/D) | `place`, base `face` | P1.5 | Puts eyes, nose, mouth and ears on a blank face as each is named. The check asks for 2 parts. |
| Photo wall (D) | `place`, base `wall` | P1.4 | Puts mother, father, grandmother and grandfather into the photo frames. The check asks for sister and father. |
| Jasoos (C) | `hunt` | P1.1 (yellow things), P1.2 (blue things), P1.4 (brother and sister) | Finds every named thing on plain shelves (or people standing in a row), so nothing in the backdrop looks like an answer. |
| Mitthu kehta hai (O) | `simon` | P1.5 | "Touch your nose!" with their own body, then the green tick. |

Art fixes made along the way: father has a moustache, mother has a bindi, and brother and sister are drawn smaller (sister has pigtails), so a child can tell grown-ups from children.

Pick-one answer steps in Meri Duniya went from 26 of 34 to 11 of 35 (P1.1 2/7, P1.2 2/8, P1.3 2/8, P1.4 2/6, P1.5 3/6).
