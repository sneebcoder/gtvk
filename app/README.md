# GyanTV Kids: browser prototype

A clickable prototype of the full app for testing with parents and children. It contains every screen of the app and **the first 5 lessons of each subject (20 lessons)**. The other dots (204 lessons in all) are visible in the journeys and marked "coming soon".

**The file to share or deploy:** `app/dist/gyantv-kids.html`. It is one self-contained file (about 220 KB) with no other files, server or database needed.

## What's in it

**Kid mode** (built for children who can't read yet: pictures, sound and Mitthu do the work)
- **Start screen and setup:** the parent enters the child's name and age once, then the child picks an animal buddy.
- **Stickers:** each lesson passed for the first time gives a new sticker, kept in the sticker book.
- **Hearing it again:** tap Mitthu (or the 🔊) in any lesson to repeat the instruction. A pointing hand appears if the child hesitates. A pause button replaces the easy-to-hit ✕.
- **Home:** a Kid / Parent toggle at the top, then 4 subject tiles (English, Maths, My World, Kahaniyan) and 2 smaller ones (Khel ghar, Mitthu's tree).
- **Journeys:** a Duolingo-style path for each subject showing every unit and lesson from the lesson plan, with the theme of each unit's zone. Done dots are ticked; the next dot glows with Mitthu on it; later ones are locked. There's a review dot after lesson 3 of each unit and a trophy at each unit's end. Kahaniyan dots are all open (stories aren't gated).
- **Lessons:** warm-up → यह है (introduce) → दिखाओ (do with help) → खुद करो (do alone, scored). Passing needs 2 of 3 right; otherwise the next try is the easier "Ek aur koshish" version. Every answer is a tap, drag or trace; there's no voice input.
- **After a lesson:** next dot, back to the journey, or "Bas, aaj itna", which shows the task at home for the parent.
- **Khel ghar:** 6 endless practice games, each opening after its lesson is passed.
- **Mitthu ka ped:** a tree that grows a fruit for every routine item the parent ticks.
- **Healthy use:** a 45-second movement break after 20 minutes of continuous play; an optional daily limit (off by default).

**Parent mode** (behind a gate: hold for 3 seconds, then pick two numbers that add up to a target)
- **Today:** minutes played, lessons done, and the daily note.
- **Last 7 days:** which days the child played, and the weekly report.
- **Subject cards:** progress, current lesson, what the child can now do, and a "stuck here" note with a home tip.
- **Ghar ka kaam:** home tasks from the lessons played.
- **Routine tracker:** daily ticks that feed Mitthu's tree.
- **What your child will learn:** the full curriculum outline.
- **Settings:** name, daily limit, subtitles, a demo switch that unlocks every lesson for testing, and reset.

## Design system (v2, Dec 2026)

Benchmarked against Khan Academy Kids, Duolingo ABC and Lingokids, and against research on children's apps (Nielsen Norman Group, Google's "Designing for kids", Sesame Workshop, Khan Academy Kids' own testing). All in `src/styles.css` (tokens at the top) and `src/ui.js` (scenery, icons).

**Rules**
- **Every kid screen is a place, not a dashboard:** a sky with clouds, hills, rooms. Home is a sunny field; the path is a road through each zone's colour. Scenery is decoration only and is never tappable.
- **One job per screen.** The only controls are the task itself, pause or back (top-left) and Mitthu (bottom-left).
- **Chunky 3D tappables.** Every button and card sits on a darker bottom edge and sinks when pressed. Lesson answer cards are 118–164 px, path dots 84–100 px, the main play button 112 px. Small fingers need about 2 cm.
- **Pictures and sound before text.** Hindi labels are small and secondary, and tapping speaks them. Icons are literal (house, gift, play), drawn in SVG so they look the same on every phone.
- **Feedback is big and kind.** A right answer turns the card green with a star badge and a bounce. A wrong answer wobbles, then a hint follows; nothing turns red and there's no ✕. Celebrations are short (a fun beat with slow sun rays; confetti only for wins).
- **Calm motion.** Only clouds drift (40–65 s), and the reward rays spin slowly. Nothing flashes, and reduced-motion is respected.
- **Grown-up screens stay plain.** Parent mode keeps simple cards and is behind the hold-to-open gate.

**Components**
| Component | Where | Notes |
|---|---|---|
| Scenery (`G.ui.scenery`) | splash, onboarding, home, tree, home task, break | sun, 3 clouds, 3 layers of hills; options `hills`, `sun`, `short` |
| 3D press (`.d3` and friends) | all tappables | `--edge` height and `--edge-c` colour; `.pressed` sinks it |
| Subject tile | home | full subject colour, white circle icon, star chip once a lesson is passed |
| Dock | home | the games / tree / stickers buttons standing on the grass, with a count badge |
| Speech bubble (`.bubble`, `.caption`) | home, buddy pick, lessons | white with a tail pointing at Mitthu |
| Zone band + road | path | each unit is a band of its zone colour with a wavy top and faint zone props. The road is a thick white path, and the current dot has a ▶ tag and Mitthu |
| Lesson top bar | lessons | pause button; a thick progress bar where Mitthu rides the tip towards a 🎁 (it becomes 🌟 when done) |
| Answer card (`.opt`) | lessons | white with a white rim and bottom edge; states `hl` (yellow), `sel` (blue), `right` (green + star badge), `dim`, `model` |
| Video frame (`.vscene`) | lesson intros | a TV-like white frame with dots for the beats |
| Result | end of lesson | slow sunburst in the subject colour, ribbon title, 3 stars, a die-cut sticker, one big ▶ |

**Landscape, books and flat art (2 Dec 2026).**
- **Landscape only**, the way children hold a phone to play. Held upright, the phone shows a "फ़ोन को घुमाओ!" card. On desktop the frame is a phone lying on its side.
- **Layouts:**
  - Home: scene + Play on the left, subjects on the right.
  - Tabs: a slim rail on the left.
  - Lessons: the question sits beside the answers in one row, the chrome floats over the edges, and the video fills the whole screen.
  - Result: Mitthu | stars and sticker | Play.
  - Sheets are centred cards.
- **Home is the four subject books** (अंग्रेज़ी, गिनती, मेरी दुनिया, कहानियाँ) standing on a table, with Mitthu beside them. The book Mitthu suggests next (Mitthu's round) bounces with a ▶.
- **A subject is one book, and every lesson is a page.**
  - The left page is blank lined paper.
  - The right page has the lesson's picture, its name, one line on what the child learns, and a Play button. Only Play starts the lesson.
  - ◀ ▶ arrows beside the book turn the pages; tapping a page does nothing. The book opens on the child's current page.
  - Finished pages show a white ▶ with a ✓ to replay; locked pages show a lock; review pages ("फिर से खेलो") sit after lesson 3 of each unit.
  - A thin line under the book shows how far through it the child is.
- **Flat art (`src/art.js`):** about 190 hand-drawn flat SVGs replace their emojis everywhere pictures are drawn: fruit, vegetables, animals, everyday things, zone pictures, faces and feelings, family, hands, the sticker set, and the game, routine and subject icons. Any emoji without a drawing still shows as an emoji.

**Sago Mini School look (2 Dec 2026, from the user's screen recordings of Sago Mini School).** Activities are unchanged; only their look changed.
- **Each lesson step sits on its own full-bleed flat colour field**, rotating through yellow, mint, peach, lilac, sky, pink and lime (`FIELDS` in `engine.js`). Content sits straight on it in plain white panels; letters and numbers are big and dark slate.
- **Minimal chrome:** a small see-through house circle and a thin white progress line. Mitthu is small at the bottom left, with captions as a quiet strip.
- **The video fills the screen width** with no frame.
- **Banners are a big word next to Mitthu.** Celebrations have no spinning rays; the win screen is plain yellow.
- **Home's hero is a flat scene** (sky, sun, clouds, hills, a little house, a tree) with Mitthu and a white Play button.
- Sago Mini School itself is landscape; we stay portrait for phones.

**Flat 2D, Sago Mini World direction (2 Dec 2026, user's reference).** No 3D: no raised bottom edges, drop shadows, gloss rings or text shadows anywhere (one override at the end of `styles.css`). Shapes are told apart by flat colour only, with no outlines. Pressing a button squishes it (scale .94). The palette is soft warm pastels: cream `#FCF0DF` paper, white cards, accent green `#4DBF78`, subjects sky blue `#5AA7E8`, coral `#F59A58`, sage `#6CC283` and lilac `#B488DE`. Home and back are small see-through white circles. Screen and step entrances move but never fade, so a stalled animation can't hide content. *(Rules about "chunky 3D" above are superseded.)*

**Calm-down pass (2 Dec 2026, after comparing with Duolingo ABC, Khan Academy Kids, Sago Mini, Lingokids, Kiddopia)**
- **One dominant thing per screen**, on a cream base (`--paper`), with one accent: Mitthu green (`--accent`). Subject colours appear only as small tinted icon chips, never as big painted blocks.
- **Home = Mitthu + one big green Play** (the next stop of the round), with a small chip saying what it is. Below, "या ख़ुद चुनो" with four quiet white subject cards.
- **A real tab bar** at the bottom of home, games, stickers and tree (घर · खेल · स्टिकर · पेड़). The active tab is in colour with a green pill; the others are greyed. The sticker count sits on its tab.
- **Leaving a lesson asks first, in pictures.** The lesson's top-left button is a house. Tapping it shows Mitthu asking "घर जाना है?" with a white 🏠 "घर जाओ" and a bigger, pulsing green ▶ "खेलते रहो" (the default). Tapping outside also keeps playing.

**UX rules (added 2 Dec 2026)**
- **One big Play on home** follows Mitthu's round (framework 3.1): colours → letter → number → colours → letter → story → review, skipping any strand with nothing open. It starts the lesson straight away, and the end-of-lesson ▶ goes on to the next stop. The four subject tiles stay for free choice.
- **Built to the screen.** `#app` is a size container. Every kid screen is exactly the phone's height, and sizes use `min(px, cqh)` so they shrink on short phones (tested at 360×640). Only the path, sticker book, Khel ghar and grown-up screens scroll.
- **Cards wait while Mitthu asks** (dimmed), then wake up with a bounce. A tap during the question gets a soft nudge, not silence.
- **A right answer sends a star to Mitthu** on the progress bar, and he hops.
- **Hear it again:** tap Mitthu, the 🔊, or the speech bubble.
- **Home is a house:** the top-left button on the path, games, tree and stickers is a house icon, because young children don't read a "back" arrow.
- **Screens fade in** and each step slides in from the right, so nothing snaps.
- **Hindi is everyday Hinglish** (framework design rule 13), and punctuation is never sent to the voice on its own.
- **Make-it activities** (`src/make.js`): `make` (Banao / Mitthu ki galti / Laddoo dabba), `raise` (Ungli uthao), `beats` (Suno aur bajao). The child produces the answer and taps a green tick. See `curriculum/age5-activity-types.md` for why, and for the next types (Jasoos, Jagah pe lagao, Rang bharo…).
- **Meri Duniya games** (`src/myworld-games.js`): `paint`, `balloons`, `mix`, `place` (face / photo wall), `hunt` (Jasoos), `simon`.
- **Book navigation:** a lesson started from a book's Play button passes `inBook: true`. It still counts as Mitthu's round stop, but the result's "next" goes to the next page of the same book, never to another subject.
- **All on-screen text is Roman-script Hinglish** ("Ghar jaana hai?", "Number milao"). Content stays written in Devanagari so the hi-IN voice speaks it naturally; `src/roman.js` (`G.roman`) transliterates every text node made by `G.ui.h()` and every caption at display time. Add a word to its `WORDS` table when the automatic spelling looks off.

## Prototype limits

- **Voice.** The prototype uses the browser's built-in text-to-speech. Hindi sounds best in Chrome on Android (Google हिन्दी voice) and Safari on iPhone (Lekha). The real app needs recorded audio: a Hindi narrator, and a phonics-trained English voice for pure sounds (/s/, /m/). Browser voices can't say a pure letter sound (they say the letter's name, "dee"), so the English lessons use rough stand-ins ("duh", "aw", "guh"). Captions show the letter (/d/), not the stand-in. The recorded voice must use clipped sounds ("d", never "duh").
- **Maths (numeracy v0.5).** Unit N1 "Meet 1, 2, 3" is built: N1.1 Meet 2, N1.2 Meet 3, N1.3 Number match 1·2·3, N1.4 Number ki shakal (numerals), N1.5 Likho 1·2·3. Numbers are spoken in English ("one, two, three") by the English voice; Hindi is the glue. Every maths lesson opens with a counting song. Fingers are drawn as a hand. In count-and-tap, the counted numbers disappear before "how many?" so the answer isn't on screen.
- **English is age 5: letter sounds only.** No reading words at age 5 (that's age 6). Built: L1.1 Meet m, L1.2 Meet a, L1.3 Sound match m·a, L1.4 Meet t, L1.5 Sound match m·a·t, plus L3.1/L3.2/L3.4 Meet d, o, g (turn on the demo switch in Settings to open them).
- **Pictures.** Emoji stand in for illustrations. The real app needs the illustrated cast (Mitthu, Pari, Golu, Dadi, Moti) and real Indian objects.
- **Progress.** It is saved in the browser on that phone only (localStorage). Clearing site data resets it.
- **S1.3 "Mera shareer mera hai".** This body-safety lesson is a draft and is marked for child-safety expert review.

## Putting it on Webflow

Webflow's custom-code embed allows at most 50,000 characters, and this file is about 220 KB, so it can't be pasted into an Embed element. There are two ways to do it:

1. **Host the file and embed it with an iframe (simplest).** Upload `dist/gyantv-kids.html` to any static host: Netlify Drop (drag and drop), Vercel, GitHub Pages or Cloudflare Pages. Then add an Embed element to a Webflow page with:
   ```html
   <iframe src="https://YOUR-HOST/gyantv-kids.html" style="width:100%;height:100vh;border:0" allow="autoplay"></iframe>
   ```
   For testing on phones, sharing the hosted link directly works better than the Webflow page.
2. **Webflow Cloud.** Deploy it as a static app if your Webflow plan includes Webflow Cloud.

## Developing

- `app/index.html` loads the source files from `app/src/` one by one (for development).
- `.venv/bin/python tools/build_app.py` rebuilds `app/dist/gyantv-kids.html`. It first regenerates `app/src/curriculum.js` from the lesson plan (`tools/lesson_plan_data.py`), so the journeys always match the lesson plan.
- Run locally: `cd app && python3 -m http.server 5179`, then open http://127.0.0.1:5179/dist/gyantv-kids.html.
- Lessons live in `app/src/content-*.js`, one file per subject. Each lesson is data: `intro`, `practice` and `check` lists of activities, plus an `easier` version, the home task, the daily-note line and the can-do line.
- `app/test/autoplay.js` plays lessons automatically through the real UI, for regression testing. On the app page, run `await GTVTest.runAll()` in the console.

| File | What it does |
|---|---|
| `src/audio.js` | Speech (browser voices) and synthesized sound effects |
| `src/store.js` | Progress, events, time played, routine ticks, settings |
| `src/ui.js` | Element builder, Mitthu, captions, confetti, star bursts, pointing-hand hints |
| `src/chars.js` | Drawn cast (Pari, Golu, Dadi, Moti) with happy, sad, angry, surprised and neutral faces; scene backgrounds (kitchen, garden, room) |
| `src/activities.js` | The activity types: choose, count and tap, flash, match, sort, order, trace, syllables, breathe, scene, tap-along |
| `src/engine.js` | Lesson runner, pass rule, results, review dots |
| `src/content-*.js` | The 20 lessons |
| `src/khel.js` | Khel ghar games |
| `src/screens-kid.js`, `src/screens-parent.js` | All screens |
| `src/main.js` | Start-up, time tracking, break and limit |

## Motion and touch rules (design pass v4, after Emil Kowalski's design-engineering skills)

All of these live at the end of `src/styles.css` ("Design pass v4"). Use the tokens; don't invent new curves.

| Rule | How it's done here |
|---|---|
| One set of curves | `--ease-out` (enter, exit, press), `--ease-in-out` (moving across the screen), `--ease-drawer` (sheets), `--ease-bounce` (celebrations and lesson videos only). Never `ease-in` on UI. |
| Durations | Press 120ms; everyday UI 220ms; sheets 300ms; exits 160ms (exits are faster than entrances). |
| Press feedback on finger-down | `button:active` / `.pressed` → `scale(.95)`, 120ms ease-out. |
| Nothing appears from nothing | Entrances start at `scale(.9)` or a 10–20px offset, never `scale(0)`. |
| One entrance per container | A step slides in as a whole; its children don't also pop in. |
| Frequent motion is quiet | The "now you can answer" nudge is 260ms with non-uniform delays; bounces are kept for rare moments. |
| Sheets | Exit card / lesson start: drawer curve in; a quick fade out via `G.ui.closeSheet()`. |
| Drag | 1:1 with the finger, first finger only, lands from where it was let go, snaps back in 200ms when dropped nowhere (`make.js`, `sort`). |
| Double taps | `G.ui.once()` guards Play, "next" and "leave": one tap starts a thing once. |
| Mobile baseline | No tap flash, `overscroll-behavior: none`, `100dvh`, `theme-color` matches the cream paper, notch-safe insets in landscape, buttons not selectable (grown-up screens stay selectable). |
| Hit targets | At least 44px; small icons get an invisible bigger hit area. |
| Reduced motion | Fewer and gentler, not broken: balloons stand still instead of rising, sheets just fade, confetti is off. |
| Real names | Greetings and the voice use the first name only; long names truncate in the header. |
| Numbers | Counters use `tabular-nums` so they don't jiggle. |

## Activity lab (testing)

`src/lab.js`: one playable question of every activity type (31 tiles, grouped as Ginti make-it games, Meri Duniya games, older answer games, and teach-only steps). Each tile pulls a real step from a real lesson, so it always matches what children see. A toggle switches between **Practice** (hints, two tries) and **Check** (one try, scored); "Sab ek ke baad ek" plays them all in a row.

Open it with `?lab` or `#lab` on the app, from Grown-ups → Settings → "Activity lab", or as its own build: `tools/build_app.py` also writes `dist/lab-artifact.html`, which opens straight on the lab. The test player can drive it too: `GTVTest.runLab()`.

## Look v3 (3 Dec 2026)

- **Mitthu v2**: a flat, round ring-necked parakeet in the Sago Mini style (`MITTHU_INNER` in `src/ui.js`, reused by the flat art). Faces: neutral (dot eyes, small beak), happy (arc eyes, open mouth, no beak), talking (beak and mouth alternate); he blinks now and then.
- **Home**: the four subject books lie on a wooden table in a swipeable carousel. One book is in focus in the middle; the next one peeks in from the side; dots show where you are. Tap a side book to slide it in, tap the middle one to open it.
- **Open book**: drawn as an illustration (`bookArt()` in `screens-kid.js`): curved pages, the subject-coloured cover behind, page edges, a ribbon bookmark.
- **Lesson corner**: Mitthu sits in a soft white corner; his words appear in a speech bubble from his beak while he talks and fade shortly after. Tap him or the bubble to hear it again.

## Pictures: Noto Emoji

Object pictures (fruit, animals, things, faces, family) come from **Google's Noto Emoji** (Apache 2.0, `src/NOTO-LICENSE.txt`), the set shown at icon-sets.iconify.design/noto. `src/noto.js` holds only the emoji the app uses; regenerate it with `python3 tools/build_noto.py` after adding new emoji to content. `G.art` uses Noto first and falls back to our own drawings in `art.js`; Mitthu (🦜), the laddoo (🟠) and the tick stay hand-drawn. Mitthu v2 (Sago-style round parakeet) is in `src/ui.js` (`MITTHU_INNER`).

## Grown-ups' area v2 (3 Dec 2026)

Opened by **holding the lock for 3 seconds** (a ring fills; letting go early resets it). No number puzzle. Three tabs (`screens-parent.js`):
- **Progress** (one glance, single column): a headline that changes with the day — green "kuch naya seekha" with what was learned, yellow "practice ki, kuch naya poora nahi hua", or lilac "abhi tak nahi khela" — plus minutes today and days this week; then "Aaj kya kiya" (each thing done today, tagged Seekh liya / Practice / Khela); "Kahan tak pahunche" (four small subject tiles; tap one for its curriculum); one thing to do at home; and the routine ticks folded away.
- **Curriculum**: pick a subject; a line on how it's taught; every unit and lesson with what it teaches and a status (done, here now, open, coming soon).
- **Settings**: name, daily time limit, subtitles, sound check, and team-testing tools (unlock all, lesson IDs, Activity lab, reset).

## ABC order strand (Dec 2026)

`src/abc.js` adds two short steps near the end of every English lesson's practice: the **ABC song** (letter *names*, in order) and the **ABC train** (`abcTrain`: drag or tap the missing letters into the train's empty cars). The range grows by two letters per lesson in curriculum order — a–c, a–e, a–g … — reaching a–z by the 12th English lesson; after that it stays a–z with four gaps anywhere. The train shows earlier letters already in place; the child places only the newest two plus one older one (never more than four cards). Letter *sounds* remain each lesson's main objective; the ABC steps are not in the check.

## Spaced repetition (Dec 2026)

Every lesson a child passes goes into a **memory box** (`state.memory` in `store.js`, Leitner style). Box 0 comes back after **1 day**, then **3, 7, 21 and 60 days**. Remembered on the first try → next box (longer gap); forgotten → back to box 0 (tomorrow) and counted as a slip.

Due lessons come back in two ways (`engine.js`):
- **"Yaad hai?" round** (`playRecall`): once a day, 3–4 quick questions from due lessons, weakest first and mixed across subjects. Mitthu invites the child on the home screen ("Yaad hai? 2 minute ka khel!"); it is also the review stop in Mitthu's round.
- **Warm-ups**: a lesson's opening question is taken from a due lesson in the same subject (falling back to any subject, then to the lesson's own warm-up).

Each recall question is the lesson's own check question; "remembered" = right on the first try (hints still help after that). Parents see a **Yaad** card on the Progress tab: how many lessons are "pakka yaad" (box 2+), how many are still settling, and which slipped and are coming back.

## Pacing and focus (3 Dec 2026)
- **Silent speech never stalls the app.** A line the browser hasn't started within 1.5 s counts as silent: the caption stays up for its reading time and the lesson moves on. Once speech is known to be dead, lines get a short reading time and a slim "no sound" strip appears at the top for the grown-up. (Before this, a stuck browser engine made every line wait ~18 s.)
- **Idle nudges count from silence.** `idle()` waits until Mitthu has been quiet for the full time, so a question is never repeated right after it is asked.
- **Answer while Mitthu asks.** In `choose`, a tap during the question (after the first 0.7 s) stops Mitthu and counts.
- **Focus in teaching videos.** The room backdrop is always toned down a little. When items are taught it blurs and fades back, and the items sit in a pool of light (`.vscene.focus`).

## Mitthu's voice: recorded with Murf (3 Dec 2026)
- One voice everywhere: **Murf "Neeta"** (`hi-IN-neeta`, model Falcon 2.1, style Conversational). She says Hindi, English words and Hinglish lines; there is no browser voice mixed in.
- Every line is recorded ahead of time by `tools/gen_voice.py` from `app/voice-lines.json` (the line keys, `G.audio.voiceKey`). The packs go in `app/src/voice/` (index.json + pack*.mp4, about 20 MB) and are copied to `dist/voice/`. They're published as artifact files next to the page.
- Re-record after changing lines: `MURF_API_KEY=… python3 tools/gen_voice.py app/voice-lines.json`. Recordings are cached in `app/voice-cache/`, so only new lines cost anything. The Murf plan allows 3 requests at a time. The API key is never stored in the app.
- A new spoken line needs adding to `app/voice-lines.json` (or collect lines again from the running app with `G.audio.voiceKey`). Until it's recorded, the app plays its recorded pieces, or shows the caption silently.
- The child's name (`{naam}`) is left out of recordings (the caption still shows it).

## Grammar, Age 5 (4 Dec 2026)
- `src/grammar.js` (loaded after `abc.js`) adds two steps to the start of practice in each built English lesson. The plan is in the sheet tab "Grammar (Age 4–8)".
  - `sentenceChant`: the child taps each picture, and Mitthu says the whole sentence with that word filled into the strip. Then everyone says them all together once. Unit L1 uses "This is a ___." (with "an" heard naturally); unit L3 uses "I can ___!".
  - A `choose` step where the grammar decides the answer. Unit L1: one or many ("Show me the mangoes." / "Show me an apple."). Unit L3: in / on / under, drawn with `visual({ pos, a })`, a CSS box.
- At age 5 grammar stays implicit: no grammar words, and a/an, he/she and -s are never corrected. Activity Lab tiles: Vaakya gaana, Ek ya bahut, In on under.

## Story episodes (6 Dec 2026)
- Every lesson video is now a short story episode (`src/stories.js`, wording from `curriculum/story_scripts_v2.py` and the sheet tab "Video scripts"). Shape: Surprise → Want → Teach → More → Trouble (Chintu the monkey) → Save (the tap) → Win with a teaser and a parent card.
- `stories.js` loads after the content files and swaps each lesson's video beats; games and checks are unchanged.
- New in the scene player: `pre` (a sound and a move before the line, e.g. a crash or a knock), `act` (hop, shake, spit, wiggle on one item), and `parent` (the end card for grown-ups). New sounds: knock, crash, munch, boing, giggle, splash, hiccup, tick, chime, burp. New character: Chintu (`{ char: 'chintu' }`).
- Hindi is written in Devanagari and English words in Latin script inside one line; Neeta reads that as natural Hinglish. Captions are romanised; `roman.js` now ignores the Hindi full stop when looking words up.

## Shareable link (Vercel)
- Live: https://gyantv-kids.vercel.app (Activity Lab: https://gyantv-kids.vercel.app/lab). Vercel project `gyantv-kids` (team sneebcoders-projects).
- `app/deploy/` is the static site: `index.html` (= dist/gyantv-kids.html), `lab.html`, `img/`, `voice/`, `vercel.json`.
- To update: `python3 tools/build_app.py`, copy `dist/gyantv-kids.html` → `deploy/index.html`, `dist/lab.html` → `deploy/lab.html`, and `dist/img`, `dist/voice` → `deploy/`, then from `app/deploy`: `npx vercel deploy --prod --yes`.
- GitHub repo (not yet pushed or connected): https://github.com/sneeghdha-ctrl/gtvk.
