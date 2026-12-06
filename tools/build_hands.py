"""Counting hands 0-5, drawn in a soft cartoon style (peach skin, back of the hand with a wrist, curled fingers,
the thumb wrapped across the fist, light highlights). Our own drawing, after the look of common stock counting hands.
Writes app/design/hands/hand-<n>.svg and a preview PNG. Run: python3 tools/build_hands.py"""
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "app/design/hands"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

SKIN, SHADE, EDGE, LIGHT = "#F6BFA0", "#EEA585", "#E2906E", "#FDE1D2"
# finger slots on the back of a left hand (thumb on the right): little, ring, middle, index
SLOTS = [(37.5, 32), (53, 16), (68.5, 10), (84, 18)]   # (x centre, tip y when raised)
W = 16.5


def capsule(x, y1, y2, w=W, fill=SKIN):
    """A finger: an outlined capsule from y1 (tip) to y2, plus a highlight near the tip."""
    r = w / 2
    return (f'<rect x="{x - r - 1.4}" y="{y1 - 1.4}" width="{w + 2.8}" height="{y2 - y1 + 2.8}" rx="{r + 1.4}" fill="{EDGE}"/>'
            f'<rect x="{x - r}" y="{y1}" width="{w}" height="{y2 - y1}" rx="{r}" fill="{fill}"/>'
            f'<path d="M{x - r + 3.2} {y1 + 9}Q{x - r + 3} {y1 + 4} {x - 1} {y1 + 2.6}" stroke="{LIGHT}" stroke-width="2.6" stroke-linecap="round" fill="none"/>')


def stroke_shape(d, w, fill=SKIN):
    """A thick rounded stroke with an outline (used for the curled thumb)."""
    return (f'<path d="{d}" stroke="{EDGE}" stroke-width="{w + 3}" stroke-linecap="round" fill="none"/>'
            f'<path d="{d}" stroke="{fill}" stroke-width="{w}" stroke-linecap="round" fill="none"/>')


def hand(n):
    up = SLOTS[4 - min(n, 4):] if n else []          # index first, then middle, ring, little
    down = [s for s in SLOTS if s not in up]
    parts = []
    # wrist
    parts.append(f'<path d="M42 112L40 150H86L83 112Z" fill="{SKIN}" stroke="{EDGE}" stroke-width="1.6"/>'
                 f'<path d="M48 124Q49 117 56 117H70Q77 117 77 124V150H48Z" fill="#F9CDB3"/>')
    # raised fingers sit behind the back of the hand
    for x, tip in up:
        parts.append(capsule(x, tip, 86))
    # thumb out to the side for five (behind the palm edge)
    if n >= 5:
        parts.append(stroke_shape("M84 102Q104 96 118 78", 21))
        parts.append(f'<path d="M108 84Q113 80 115 76" stroke="{LIGHT}" stroke-width="2.4" stroke-linecap="round" fill="none"/>')
    # back of the hand
    parts.append(f'<rect x="26" y="54" width="72" height="66" rx="28" fill="{SKIN}" stroke="{EDGE}" stroke-width="1.6"/>'
                 f'<path d="M84 64Q95 84 86 112" stroke="{SHADE}" stroke-width="9" stroke-linecap="round" fill="none" opacity=".7"/>')
    # curled fingers: short rounded knuckles along the top
    for x, _ in down:
        parts.append(capsule(x, 49, 78, w=16))
        parts.append(f'<path d="M{x - 5} 70Q{x} 74 {x + 5} 70" stroke="{SHADE}" stroke-width="2" fill="none" stroke-linecap="round"/>')
    # thumb wraps across the curled fingers (not for five)
    if n < 5:
        parts.append(stroke_shape("M91 104Q98 79 77 75Q60 73 51 84", 18))
        parts.append(f'<path d="M58 79Q66 74 76 74.5" stroke="{LIGHT}" stroke-width="2.4" stroke-linecap="round" fill="none"/>')
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="12 0 116 154">{"".join(parts)}</svg>'


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for n in range(6):
        (OUT / f"hand-{n}.svg").write_text(hand(n))
    page = OUT.parent / "hands-v2-preview.html"
    page.write_text('<!doctype html><meta charset="utf-8"><style>body{margin:0;padding:20px;background:#FFF5E2;font:700 18px system-ui;color:#6B4A2A}'
                    '.r{display:flex;gap:18px}figure{margin:0;text-align:center}img{width:130px;height:180px;background:#fff;border-radius:22px;padding:10px}</style>'
                    '<div class="r">' + "".join(f'<figure><img src="hands/hand-{n}.svg"><figcaption>{n}</figcaption></figure>' for n in range(6)) + '</div>')
    png = OUT.parent / "counting-hands-v2.png"
    subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files", "--window-size=1100,260",
                    "--virtual-time-budget=2000", f"--screenshot={png}", f"file://{page}"], check=True, capture_output=True)
    print(png)


if __name__ == "__main__":
    main()
