"""The open subject book, drawn in the soft hand-coloured style (wobbly edges, paper grain, soft light and shade,
outlines a shade darker than the fill), one per subject colour. Renders app/src/img/book-open-<subject>.png
(1600x680, transparent) with headless Chrome. Run: python3 tools/build_book.py

Page areas in the 800x340 drawing (the app lays the page content over these):
  left page  x 52..394,  y 44..290      right page x 406..748, y 44..290      spine x 400
"""
import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

# subject: (cover, cover outline / shade, ribbon)
BOOKS = {
    "english": ("#9CC6EC", "#5F90C0", "#F4B6C6"),
    "maths": ("#F4B386", "#C97F4C", "#9FD0A0"),
    "myworld": ("#A8D6A2", "#6FA769", "#F4B6C6"),
    "kahani": ("#CBB6EA", "#9478C2", "#F7D27A"),
}


def book(cover, ink, ribbon):
    lines = "".join(
        f'<path d="M{90 + (i % 3) * 14} {y + 6}Q{(90 + 360) / 2} {y - 2} {360 - ((i + 1) % 3) * 22} {y + 2}" stroke="#E6DACB" stroke-width="5" stroke-linecap="round" fill="none"/>'
        for i, y in enumerate([78, 112, 146, 180, 214, 248]))
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="680" viewBox="0 0 800 340">
<defs>
<filter id="r" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="1" seed="5" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.4" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="g" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="3" seed="9" result="t"/><feColorMatrix in="t" type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.32  0 0 0 0 0.2  0 0 0 0.5 -0.18" result="k"/><feComposite in="k" in2="SourceGraphic" operator="in"/></filter>
<filter id="s"><feGaussianBlur stdDeviation="8"/></filter>
<clipPath id="pages"><path d="M50 44Q226 16 396 50L396 292Q226 266 50 290Z"/><path d="M404 50Q574 16 750 44L750 290Q574 266 404 292Z"/></clipPath>
<clipPath id="all"><path d="M24 46Q24 22 50 24L392 36Q400 38 408 36L750 24Q776 22 776 46L778 296Q778 320 754 320L428 324Q400 340 372 324L46 320Q22 320 22 296Z"/></clipPath>
</defs>
<ellipse cx="400" cy="326" rx="360" ry="12" fill="#6B4A2A" opacity=".22" filter="url(#s)"/>
<g filter="url(#r)">
  <path d="M24 46Q24 22 50 24L392 36Q400 38 408 36L750 24Q776 22 776 46L778 296Q778 320 754 320L428 324Q400 340 372 324L46 320Q22 320 22 296Z" fill="{cover}" stroke="{ink}" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M50 306Q222 288 396 314L404 314Q578 288 750 306" stroke="{ink}" stroke-width="2.5" fill="none" opacity=".45"/>
  <path d="M48 298Q222 278 396 304L404 304Q578 278 752 298" stroke="{ink}" stroke-width="2.5" fill="#FFF8EC" opacity=".9"/>
  <path d="M50 44Q226 16 396 50L396 292Q226 266 50 290Z" fill="#FFFBF3" stroke="{ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M404 50Q574 16 750 44L750 290Q574 266 404 292Z" fill="#FFFBF3" stroke="{ink}" stroke-width="3" stroke-linejoin="round"/>
  {lines}
</g>
<g clip-path="url(#pages)">
  <path d="M360 40V300" stroke="#C9B79B" stroke-width="60" opacity=".22" filter="url(#s)"/>
  <path d="M440 40V300" stroke="#C9B79B" stroke-width="60" opacity=".22" filter="url(#s)"/>
  <ellipse cx="560" cy="110" rx="160" ry="70" fill="#FFFFFF" opacity=".5" filter="url(#s)"/>
</g>
<path d="M396 50Q400 46 404 50L404 292Q400 300 396 292Z" fill="#E4D6C2" filter="url(#r)"/>
<g filter="url(#r)"><path d="M716 290L716 334L729 324L742 334L742 286Z" fill="{ribbon}" stroke="{ink}" stroke-width="2.5" stroke-linejoin="round"/></g>
<g clip-path="url(#all)"><rect width="800" height="340" fill="#000" filter="url(#g)" opacity=".45"/></g>
</svg>'''


def main():
    out = ROOT / "app/src/img"
    out.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        for sid, (c, ink, rib) in BOOKS.items():
            page = Path(tmp) / f"{sid}.html"
            page.write_text('<!doctype html><style>html,body{margin:0;background:transparent}</style>' + book(c, ink, rib))
            subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--default-background-color=00000000",
                            "--window-size=1600,680", "--virtual-time-budget=3000", f"--screenshot={out / f'book-open-{sid}.png'}", f"file://{page}"],
                           check=True, capture_output=True)
            print("book", sid)


if __name__ == "__main__":
    main()
