# Recording checklist: Seekho Jr and BabyBillion

The goal: capture what a child actually gets inside each app, so we can test it against the five promises in the ads (right thing on the phone, learning is fun, a visible new skill, school gets easier, topper without tuition).

## Before you start

- **Phone:** Android, on a fresh install of each app (new account, no history).
- **Recorder:** the phone's built-in screen recorder. When it asks about sound, choose **Media** (device audio), not microphone. We need the app's narration, music and effects clean.
- **Turn on Do Not Disturb** so notifications don't cover the screen.
- **Volume up, portrait mode**, and don't talk over the recording. If something strikes you (the voice is too fast, a screen is confusing), write it in a note instead (see "Notes" below).
- **Go slowly.** Pause about 2 seconds on every new screen so the frame grab catches it.
- **Two child profiles per app:** age **4** and age **7**. If the app has age bands (BabyBillion: 1–3, 3–6, 6+), pick the band each age falls in.

## Sessions to record (per app, per profile)

| # | Session | What to do | Rough length |
|---|---|---|---|
| 1 | **First open** | Install → open → every onboarding screen → age selection → trial or payment screens (screens only, you don't need to pay) → first home screen. | 3–5 min |
| 2 | **Library tour** | Visit every tab. Scroll every list all the way to the end, slowly. Open each category once. | 5–10 min |
| 3 | **Videos** | Play 3 videos all the way through: one maths, one English or alphabet, one story or rhyme. After the 3rd, **don't touch anything for 2 minutes** so we see what autoplays next. | 10–15 min |
| 4 | **Games and practice** | Play 4 games all the way through. In each, give **some wrong answers on purpose** to see what happens. Leave one game halfway to see the exit warning and whether progress is saved. | 10–15 min |
| 5 | **Parent side** | Open anything for parents: progress, reports, settings, parent gate, time limits, subscription. Screenshots of any WhatsApp messages, SMS or notifications the app sends over the week. | 3–5 min |
| 6 | **Day 7 return** | Open the app again 7 days later. Record the home screen and what it suggests. Does anything change because the child used it? Repeat 1–2 games from session 4 to see if they got harder. | 5 min |

**Total:** about 40–55 min per profile, so roughly 3–4 hours of recording across both apps and both ages. If time is short, do sessions 1, 3 and 4 for age 4 first.

## Naming and where to put the files

Name each file `app_age_session.mp4`, for example:

- `seekho_age4_s1-first-open.mp4`
- `babybillion_age7_s4-games.mp4`
- `seekho_age4_s6-day7.mp4`

Put them in `recordings/seekho/` or `recordings/babybillion/` in the gyantv kids folder. Screenshots of WhatsApp messages and notifications go in the same folder.

## Notes (optional but useful)

For each recording, a one-line note in `recordings/notes.md` on anything the recording can't show:

- how the voice or music *feels* (calm, shouty, too fast, unclear Hindi)
- anything confusing or annoying while recording
- if a child watched or played: where they got bored, laughed, or asked to stop

## If a real child uses the app

That's even better (the deck flags the child side as the biggest unknown), but:

- get the parent's consent first
- record **the screen only**, never the child's face or voice. Keep the recorder on **Media** audio
- note the child's age and where they stopped paying attention, in `notes.md`

## What happens next

Each recording is run through `tools/process_recording.py`, which produces:

- a frame every 2 seconds, plus a frame at every screen change
- a Hindi/English transcript with timestamps
- a map of the silent stretches

Every item is then scored against the five promises.
