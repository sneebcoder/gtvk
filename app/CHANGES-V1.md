# Changes V1 (done, 3 Dec 2026)

Feedback from testing every activity type in the Activity Lab, 3 Dec 2026. Parked for now; pick up when we come back to activities.

General direction: **drag and drop is more intuitive for kids than tap-then-tap.** Where a game asks the child to move or put something, make dragging the main way (tap can stay as a backup).

| # | Activity | Problem | Change wanted |
|---|---|---|---|
| 1 | Banao, Number se banao | Dragging a fruit onto the plate doesn't register | Make the drag reliably land on the plate, and make the whole experience feel better |
| 2 | Rang bharo | "Tap the pot first, then tap the thing" is confusing for a child | Make colouring easier to understand: e.g. drag the colour onto the thing |
| 3 | Gubbare phodo | No clear reward on a right pop | Right balloon: a confetti burst from the balloon. Wrong balloon: it just shakes |
| 4 | Chehra banao | Not clear whether to drag the parts to the face | Make it obvious and drag-based |
| 5 | Photo wall | Not clear what to do | Make it obvious and drag-based (same fix as Chehra banao) |
| 6 | Jhat se batao | After the quick look, the cover shows a cloud, so a child may count the cloud and pick 1 | No symbol on the cover |
| 7 | Ginti ka gaana | Only the box lights up | When a box lights up, its number appears on top of it (3, then 4, …) |
| 8 | Har ek ko chhuo | A tick mark appears on each tapped thing | Show the number instead (e.g. "2") |
| 9 | Awaaz chhuo | The sound plays but the letter isn't tied to it | Show the letter (e.g. "m") all the time, and make it throb with each tap |
| 10 | Ghar mein dhoondo | Too crowded and confusing | Simplify and redesign the screen |

Test each fix in the Activity Lab (`?lab`), in both Practice and Check modes.

## What was done

| # | Done |
|---|---|
| 1 | The fruit was locked while Mitthu was still giving the instruction, so an early drag snapped back. Now it can be dragged (or tapped) from the first moment, and the plate / box glows while a fruit is held over it. |
| 2 | Drag a colour from its pot onto the thing (a paint blob follows the finger; the thing glows when you're over it). Tap-pot-then-tap-thing still works. The voice says "Rang ko uthao aur cheez par le jao". |
| 3 | A right balloon bursts into confetti from where it popped; a wrong one just shakes (no voice). |
| 4 | Parts are dragged onto the face; a dashed, gently pulsing outline (with a faint picture of the part) shows exactly where the asked part goes. |
| 5 | Same for the photo wall: the next empty frame is outlined in green; drag the person into it. |
| 6 | The quick-look cover is a plain colour, with no symbol. |
| 7 | Each box in the counting song shows its number on top as it is sung (1, 2, 3…), and the numbers stay. |
| 8 | Groups show their number ("2") instead of a tick once heard. Cards that aren't groups keep the tick. |
| 9 | The letter (e.g. "m") stays on screen beside the picture and throbs with every tap; it can be tapped too. |
| 10 | One white card ("Ghar mein dhoondo" tag + the picture), one big green ✓ "Mil gaya!" button, and a quiet "Abhi nahi". The 👀 is gone. |

Shared helper: `dragFrom()` in `myworld-games.js` (ghost follows the finger 1:1, targets glow, a plain tap or keyboard press still works).
