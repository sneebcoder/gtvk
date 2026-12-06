"""Soft, hand-coloured book covers for the home screen (same style as the backdrops: wobbly edges, paper grain,
soft light, outlines one shade darker). Pictures come from the app's Noto emoji bundle (src/noto.js).
Renders app/src/img/cover-<subject>.png (transparent) with headless Chrome. Run: python3 tools/build_covers.py"""
import json
import re
import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
ART = json.loads(re.search(r"G\.EMOJI_ART = (\{.*\});", (ROOT / "app/src/noto.js").read_text(), re.S).group(1))

# subject: (title, cover, spine/outline, ink, [pictures]) — a picture is an emoji or a short word
BOOKS = {
    "english": ("English", "#BFDDF6", "#7FB2DE", "#3F6F9E", ["Aa", "🍎"]),
    "maths": ("Ginti", "#FBD3B0", "#EAA36F", "#9A5A2A", ["123", "🥭"]),
    "myworld": ("Meri Duniya", "#C9E8C4", "#8CC486", "#3F7A3A", ["🏠", "🌳"]),
    "kahani": ("Kahaniyan", "#E0D2F4", "#B49BDB", "#6A4C9A", ["📖", "⭐"]),
}


def pic(p, x, y, size, ink):
    if p in ART:
        svg = re.sub(r'class="[^"]*"\s*', "", ART[p], count=1)
        return f'<g transform="translate({x - size / 2} {y - size / 2})">{svg.replace("<svg ", f"<svg width=\"{size}\" height=\"{size}\" ", 1)}</g>'
    return f'<text x="{x}" y="{y + size * 0.33}" text-anchor="middle" font-family="&quot;Baloo 2&quot;, sans-serif" font-weight="800" font-size="{size}" fill="{ink}">{p}</text>'


def cover(title, c, d, ink, pics):
    a, b = pics
    big = pic(a, 280, 270, 190, ink) if a in ART else pic(a, 260, 290, 150, ink)
    small = pic(b, 480, 290, 150, ink)
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="680" height="500" viewBox="0 0 680 500">
<defs>
<filter id="r" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="1" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="4" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="g" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="9" result="t"/><feColorMatrix in="t" type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.32  0 0 0 0 0.2  0 0 0 0.5 -0.17" result="k"/><feComposite in="k" in2="SourceGraphic" operator="in"/></filter>
<filter id="s"><feGaussianBlur stdDeviation="16"/></filter>
<clipPath id="book"><path d="M36 30H632Q654 30 654 52V438Q654 460 632 460H36Z"/></clipPath>
</defs>
<ellipse cx="350" cy="470" rx="300" ry="16" fill="#7A4E22" opacity=".22" filter="url(#s)"/>
<g filter="url(#r)">
  <path d="M36 30H632Q654 30 654 52V438Q654 460 632 460H36Z" fill="{c}" stroke="{d}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M36 30H84V460H36Z" fill="{d}"/>
  <path d="M84 418H652V444Q652 458 638 458H84Z" fill="#FFFDF6" stroke="{d}" stroke-width="4"/>
  <path d="M90 428H646M90 437H646M90 446H646" stroke="#E7DECD" stroke-width="2.5"/>
</g>
<g clip-path="url(#book)">
  <ellipse cx="260" cy="120" rx="260" ry="140" fill="#FFFFFF" opacity=".22" filter="url(#s)"/>
  <rect width="680" height="500" fill="#000" filter="url(#g)" opacity=".5"/>
</g>
<text x="368" y="118" text-anchor="middle" font-family="&quot;Baloo 2&quot;, sans-serif" font-weight="800" font-size="66" fill="{ink}">{title}</text>
<g filter="url(#r)">{big}{small}</g>
</svg>'''


def main():
    out = ROOT / "app/src/img"
    out.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        for sid, (title, c, d, ink, pics) in BOOKS.items():
            page = Path(tmp) / f"{sid}.html"
            page.write_text('<!doctype html><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@800&display=block">'
                            '<style>html,body{margin:0;background:transparent}</style>' + cover(title, c, d, ink, pics))
            subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--default-background-color=00000000",
                            "--window-size=680,500", "--virtual-time-budget=6000", f"--screenshot={out / f'cover-{sid}.png'}", f"file://{page}"],
                           check=True, capture_output=True)
            print("cover", sid)


if __name__ == "__main__":
    main()
