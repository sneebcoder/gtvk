"""Scene backdrops in a soft, warm, hand-coloured style (after Irasutoya): wobbly edges, paper grain,
soft blurred light and shade, outlines one shade darker than the fill. 1600x740, landscape.

Writes app/design/backdrop-<name>.svg for each scene (home is hand-made and only read), renders each one to
app/src/img/backdrop-<name>.jpg with headless Chrome (the soft filters are too slow to draw live on a phone),
and lists them in app/src/backdrops.js as G.BACKDROPS. Run: python3 tools/build_backdrops.py
"""
import json
import re
import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DESIGN = ROOT / "app" / "design"


def defs(p):
    return f'''<defs>
<filter id="{p}rough" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="1" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="4" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="{p}grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="9" result="t"/><feColorMatrix in="t" type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.32  0 0 0 0 0.18  0 0 0 0.55 -0.18" result="g"/><feComposite in="g" in2="SourceGraphic" operator="in"/></filter>
<filter id="{p}blotch" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.006" numOctaves="2" seed="2" result="t"/><feColorMatrix in="t" type="matrix" values="0 0 0 0 1  0 0 0 0 0.95  0 0 0 0 0.85  0 0 0 0.9 -0.35" result="g"/><feComposite in="g" in2="SourceGraphic" operator="in"/></filter>
<filter id="{p}soft"><feGaussianBlur stdDeviation="14"/></filter>
<filter id="{p}softer"><feGaussianBlur stdDeviation="28"/></filter>
<clipPath id="{p}all"><rect width="1600" height="740"/></clipPath>
</defs>'''


def wrap(p, body):
    body = body.replace("#R", f"url(#{p}rough)").replace("#S1", f"url(#{p}soft)").replace("#S2", f"url(#{p}softer)")
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 740" preserveAspectRatio="xMidYMid slice">{defs(p)}'
            f'<g clip-path="url(#{p}all)">{body}'
            f'<rect width="1600" height="740" fill="#000" filter="url(#{p}grain)" opacity=".55"/>'
            f'<rect width="1600" height="740" fill="#000" filter="url(#{p}blotch)" opacity=".18" style="mix-blend-mode:soft-light"/>'
            f'</g></svg>')


def tree(x, y, s=1.0, c="#93C46A", d="#76A852"):
    return (f'<g filter="#R" transform="translate({x} {y}) scale({s})">'
            f'<path d="M-14 0V-120H14V0Z" fill="#B98552" stroke="#996A3E" stroke-width="5"/>'
            f'<path d="M0 -290C70 -290 112 -236 104 -180C130 -150 116 -96 70 -92C40 -70 -40 -70 -70 -92C-116 -96 -130 -150 -104 -180C-112 -236 -70 -290 0 -290Z" fill="{c}" stroke="{d}" stroke-width="5"/>'
            f'<path d="M-40 -230Q-10 -250 20 -238" stroke="#B9DC92" stroke-width="12" stroke-linecap="round" fill="none" opacity=".7"/></g>'
            f'<ellipse cx="{x}" cy="{y + 4}" rx="{90 * s}" ry="{14 * s}" fill="#5E8A3A" opacity=".25" filter="#S1"/>')


def cloud(x, y, w):
    return f'<ellipse cx="{x}" cy="{y}" rx="{w}" ry="{w * 0.36}" fill="#FFFFFF" opacity=".9" filter="#S1"/>'


SCENES = {}

# ---------- kitchen: an Indian home kitchen ----------
SCENES["kitchen"] = '''
<g filter="#R"><rect x="-20" y="-20" width="1640" height="560" fill="#F5E4C0" stroke="#DCC193" stroke-width="4"/></g>
<ellipse cx="800" cy="220" rx="620" ry="230" fill="#FFF6E2" opacity=".55" filter="#S2"/>
<g filter="#R"><rect x="-20" y="300" width="1640" height="150" fill="#FBF6EC" stroke="#DCCDB4" stroke-width="3"/></g>
<g stroke="#E4D9C6" stroke-width="3" fill="none" filter="#R"><path d="M-20 350H1620M-20 400H1620"/>''' + ''.join(f'<path d="M{x} 300V450"/>' for x in range(40, 1620, 80)) + '''</g>
<g filter="#R">
  <rect x="-20" y="440" width="1640" height="34" rx="6" fill="#B8A68E" stroke="#9C8A72" stroke-width="4"/>
  <rect x="-20" y="474" width="1640" height="290" fill="#DDA96E" stroke="#C48B52" stroke-width="4"/>
  <path d="M260 480V760M560 480V760M1040 480V760M1340 480V760" stroke="#C48B52" stroke-width="4"/>
  <g fill="#C48B52"><rect x="225" y="560" width="10" height="40" rx="5"/><rect x="585" y="560" width="10" height="40" rx="5"/><rect x="1005" y="560" width="10" height="40" rx="5"/><rect x="1365" y="560" width="10" height="40" rx="5"/></g>
</g>
<path d="M-20 486H1620" stroke="#8E6A42" stroke-width="20" opacity=".2" filter="#S1"/>
<g filter="#R">
  <rect x="110" y="404" width="300" height="40" rx="10" fill="#7E8A94" stroke="#66717A" stroke-width="4"/>
  <ellipse cx="185" cy="406" rx="46" ry="10" fill="#4C555C"/><ellipse cx="335" cy="406" rx="46" ry="10" fill="#4C555C"/>
  <path d="M290 404V340Q290 318 312 318H360Q382 318 382 340V404Z" fill="#C9D2D8" stroke="#9AA6AE" stroke-width="4"/>
  <path d="M300 318Q336 296 372 318" fill="#B5BFC6" stroke="#9AA6AE" stroke-width="4"/>
  <rect x="330" y="282" width="12" height="20" rx="4" fill="#4C555C"/>
  <path d="M382 336H432" stroke="#4C555C" stroke-width="10" stroke-linecap="round"/>
</g>
<g filter="#R">
  <rect x="1060" y="140" width="420" height="16" rx="6" fill="#B98552" stroke="#996A3E" stroke-width="4"/>
  <path d="M1100 140V70Q1100 58 1112 58H1158Q1170 58 1170 70V140Z" fill="#D3DADF" stroke="#9AA6AE" stroke-width="4"/>
  <path d="M1200 140V84Q1200 72 1212 72H1268Q1280 72 1280 84V140Z" fill="#D3DADF" stroke="#9AA6AE" stroke-width="4"/>
  <path d="M1310 140V64Q1310 52 1322 52H1360Q1372 52 1372 64V140Z" fill="#E9C27A" stroke="#C99E52" stroke-width="4"/>
  <path d="M1400 140V96Q1400 84 1412 84H1450Q1462 84 1462 96V140Z" fill="#E59B6E" stroke="#B76A43" stroke-width="4"/>
  <rect x="1060" y="250" width="420" height="16" rx="6" fill="#B98552" stroke="#996A3E" stroke-width="4"/>
  <circle cx="1130" cy="214" r="34" fill="#D3DADF" stroke="#9AA6AE" stroke-width="4"/><circle cx="1130" cy="214" r="18" fill="#E7ECEF"/>
  <path d="M1210 250V198Q1210 186 1222 186H1270Q1282 186 1282 198V250Z" fill="#F2B3A8" stroke="#D9908A" stroke-width="4"/>
  <path d="M1320 250V206Q1320 194 1332 194H1372Q1384 194 1384 206V250Z" fill="#A9CF80" stroke="#8FB865" stroke-width="4"/>
</g>
<g filter="#R" stroke="#8A949B" stroke-width="5" stroke-linecap="round" fill="none">
  <path d="M640 60H900"/><path d="M680 60V180"/><path d="M760 60V170"/><path d="M840 60V190"/>
</g>
<g filter="#R" fill="#C9D2D8" stroke="#9AA6AE" stroke-width="4">
  <ellipse cx="680" cy="194" rx="22" ry="16"/><path d="M748 170H772L768 210H752Z"/><circle cx="840" cy="204" r="16"/>
</g>
<g filter="#R">
  <rect x="460" y="70" width="130" height="170" rx="10" fill="#FFFDF7" stroke="#CDB28A" stroke-width="5"/>
  <rect x="474" y="84" width="102" height="142" rx="6" fill="#BFE0F0"/>
  <path d="M525 84V226M474 155H576" stroke="#FFFDF7" stroke-width="10"/>
</g>
<g stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" opacity=".7" filter="#R"><path d="M488 130L516 104"/><path d="M536 208L564 182"/></g>
'''

# ---------- garden / park ----------
SCENES["garden"] = (
    '<rect x="-20" y="-20" width="1640" height="560" fill="#CFE8F2"/>'
    '<ellipse cx="1300" cy="110" rx="220" ry="160" fill="#FFF3C8" opacity=".7" filter="#S2"/>'
    '<g filter="#R"><circle cx="1300" cy="110" r="58" fill="#F9D873" stroke="#EDBE52" stroke-width="5"/></g>'
    + cloud(300, 120, 120) + cloud(560, 80, 80) + cloud(980, 150, 100) +
    '<g filter="#R"><path d="M-20 420Q260 300 560 380Q860 300 1160 370Q1420 310 1620 380V560H-20Z" fill="#B9D98E" stroke="#9EC473" stroke-width="5"/></g>'
    '<g filter="#R"><path d="M-20 470Q400 410 800 450Q1200 410 1620 460V760H-20Z" fill="#A6CF73" stroke="#8DB85C" stroke-width="5"/></g>'
    '<g filter="#R"><path d="M700 760Q760 600 820 470Q860 600 1020 760Z" fill="#E8D3A6" stroke="#D2B985" stroke-width="5"/></g>'
    + tree(170, 560, 1.05) + tree(1450, 580, 1.15, "#8CC066", "#71A44E") + tree(1180, 470, 0.6, "#A3CF78", "#86B35C") +
    '<g filter="#R">'
    '<path d="M300 610H520" stroke="#B98552" stroke-width="16" stroke-linecap="round"/><path d="M300 640H520" stroke="#B98552" stroke-width="12" stroke-linecap="round"/>'
    '<path d="M320 610V680M500 610V680" stroke="#996A3E" stroke-width="10" stroke-linecap="round"/></g>'
    + ''.join(f'<g filter="#R"><circle cx="{x}" cy="{y}" r="9" fill="{c}" stroke="#E0A0A0" stroke-width="2"/><circle cx="{x}" cy="{y}" r="3.5" fill="#F7D46A"/></g>'
              for x, y, c in [(120, 700, "#FBD2D6"), (260, 720, "#FFFFFF"), (620, 690, "#F7C6E0"), (1080, 700, "#FFFFFF"), (1260, 720, "#FBD2D6"), (1560, 690, "#F7C6E0"), (940, 640, "#FFFFFF")])
)

# ---------- market: a little Indian bazaar ----------
def stall(x, w, stripe1, stripe2, fruit):
    stripes = ''.join(f'<path d="M{x + i * w / 6} 230H{x + (i + 1) * w / 6}L{x + (i + 1) * w / 6 - 6} 300Q{x + (i + .5) * w / 6} 318 {x + i * w / 6 + 6} 300Z" fill="{stripe1 if i % 2 == 0 else stripe2}" stroke="#C98A7A" stroke-width="3"/>' for i in range(6))
    piles = ''.join(f'<circle cx="{x + 40 + (i % 6) * (w - 80) / 5}" cy="{470 - (i // 6) * 30}" r="24" fill="{fruit[0]}" stroke="{fruit[1]}" stroke-width="4"/>' for i in range(11))
    return (f'<g filter="#R"><path d="M{x + 16} 300V520M{x + w - 16} 300V520" stroke="#A97A4C" stroke-width="12" stroke-linecap="round"/>{stripes}'
            f'<rect x="{x}" y="480" width="{w}" height="70" rx="8" fill="#D9A46A" stroke="#B9844E" stroke-width="5"/>{piles}</g>'
            f'<ellipse cx="{x + w / 2}" cy="556" rx="{w / 2}" ry="16" fill="#8E6A42" opacity=".25" filter="#S1"/>')


SCENES["market"] = (
    '<rect x="-20" y="-20" width="1640" height="560" fill="#D3EAF2"/>'
    + cloud(400, 90, 110) + cloud(1200, 70, 90) +
    '<g filter="#R">'
    '<rect x="-20" y="150" width="380" height="380" fill="#EEC9A0" stroke="#D3AA7E" stroke-width="5"/>'
    '<rect x="330" y="200" width="300" height="330" fill="#F2DDB0" stroke="#D8BD8B" stroke-width="5"/>'
    '<rect x="960" y="170" width="320" height="360" fill="#E9C3B8" stroke="#CFA396" stroke-width="5"/>'
    '<rect x="1250" y="130" width="370" height="400" fill="#F0D6A4" stroke="#D5B57E" stroke-width="5"/>'
    '<g fill="#BFE0F0" stroke="#CDB28A" stroke-width="4"><rect x="60" y="200" width="70" height="80" rx="6"/><rect x="200" y="200" width="70" height="80" rx="6"/><rect x="1040" y="220" width="70" height="80" rx="6"/><rect x="1330" y="190" width="70" height="80" rx="6"/><rect x="1470" y="190" width="70" height="80" rx="6"/></g>'
    '</g>'
    '<g filter="#R"><rect x="-20" y="520" width="1640" height="240" fill="#E9D2A6" stroke="#D2B985" stroke-width="5"/></g>'
    '<path d="M-20 528H1620" stroke="#9C7A4C" stroke-width="24" opacity=".18" filter="#S1"/>'
    + stall(40, 380, "#F2B3A8", "#FFF4E2", ("#F4A93E", "#D98E26")) + stall(1180, 380, "#B9DDB0", "#FFF4E2", ("#E8584A", "#C2443A"))
)

# ---------- classroom ----------
SCENES["classroom"] = '''
<g filter="#R"><rect x="-20" y="-20" width="1640" height="540" fill="#EEF0DC" stroke="#D4D6BC" stroke-width="4"/></g>
<ellipse cx="800" cy="220" rx="620" ry="220" fill="#FBFBEE" opacity=".6" filter="#S2"/>
<g filter="#R">
  <rect x="520" y="60" width="560" height="250" rx="10" fill="#5F8F6E" stroke="#B98552" stroke-width="16"/>
  <path d="M560 330H1040" stroke="#B98552" stroke-width="14" stroke-linecap="round"/>
  <rect x="600" y="314" width="34" height="10" rx="4" fill="#FFFFFF"/><rect x="660" y="314" width="26" height="10" rx="4" fill="#F7D46A"/>
</g>
<g stroke="#E9F2E4" stroke-width="7" stroke-linecap="round" fill="none" opacity=".75" filter="#R">
  <path d="M600 130Q620 110 640 130T680 130"/><path d="M880 140h60M910 110v60"/><circle cx="990" cy="230" r="26"/>
</g>
<g filter="#R">
  <rect x="140" y="110" width="250" height="190" rx="8" fill="#D9B07A" stroke="#B98552" stroke-width="6"/>
  <rect x="164" y="132" width="84" height="64" fill="#F7C6E0"/><rect x="270" y="140" width="92" height="56" fill="#BFE0F0"/>
  <rect x="176" y="214" width="96" height="62" fill="#F7E08A"/><rect x="292" y="212" width="74" height="66" fill="#B9DDB0"/>
  <g fill="#E8584A"><circle cx="206" cy="134" r="6"/><circle cx="316" cy="142" r="6"/><circle cx="224" cy="216" r="6"/><circle cx="330" cy="214" r="6"/></g>
</g>
<g filter="#R">
  <circle cx="1250" cy="120" r="52" fill="#FFFDF7" stroke="#B98552" stroke-width="8"/>
  <path d="M1250 120V86M1250 120L1274 132" stroke="#5A4630" stroke-width="7" stroke-linecap="round"/>
</g>
<g filter="#R">
  <rect x="1340" y="70" width="230" height="290" rx="12" fill="#FFFDF7" stroke="#CDB28A" stroke-width="6"/>
  <rect x="1356" y="86" width="198" height="258" rx="6" fill="#BFE0F0"/>
  <path d="M1455 86V344M1356 215H1554" stroke="#FFFDF7" stroke-width="10"/>
  <path d="M1356 344V286Q1396 252 1450 270V344Z" fill="#A9CF80"/>
</g>
<g stroke="#FFFFFF" stroke-width="12" stroke-linecap="round" opacity=".7" filter="#R"><path d="M1376 150L1420 110"/><path d="M1480 200L1530 150"/></g>
<g filter="#R"><rect x="-20" y="480" width="1640" height="26" fill="#CFC9A4" stroke="#B8B18A" stroke-width="3"/>
<rect x="-20" y="506" width="1640" height="260" fill="#DDA96E" stroke="#C48B52" stroke-width="4"/>
<g stroke="#C48B52" stroke-width="3" fill="none" opacity=".75"><path d="M-20 580H1620M-20 660H1620"/><path d="M300 506V580M900 580V660M500 660V760M1300 506V580M1200 660V760"/></g></g>
<path d="M-20 512H1620" stroke="#8E6A42" stroke-width="20" opacity=".2" filter="#S1"/>
'''


# ---------- table: the wooden table the subject books lie on (home screen) ----------
SCENES["table"] = (
    '<rect x="-20" y="-20" width="1640" height="780" fill="#E2B27A"/>'
    '<g filter="#R">' + ''.join(f'<rect x="-30" y="{y}" width="1660" height="{h}" fill="{c}" stroke="#C99560" stroke-width="4"/>'
                                for y, h, c in [(-20, 170, "#E6B983"), (150, 160, "#E0AF76"), (310, 150, "#E7BB86"), (460, 160, "#DFAD73"), (620, 140, "#E5B680")]) + '</g>'
    '<g stroke="#CC9A63" stroke-width="5" stroke-linecap="round" fill="none" opacity=".7" filter="#R">'
    '<path d="M120 70Q300 56 480 74"/><path d="M820 40Q1000 30 1180 48"/><path d="M300 230Q520 214 700 236"/><path d="M1100 220Q1300 208 1480 226"/>'
    '<path d="M80 380Q260 366 420 384"/><path d="M760 400Q980 386 1160 404"/><path d="M420 540Q620 524 800 546"/><path d="M1200 560Q1380 548 1560 566"/>'
    '<path d="M180 690Q380 676 560 694"/><path d="M980 680Q1160 668 1340 686"/><ellipse cx="1240" cy="120" rx="34" ry="12"/><ellipse cx="560" cy="460" rx="28" ry="10"/></g>'
    '<ellipse cx="800" cy="340" rx="1000" ry="420" fill="#FFF0D2" opacity=".14" filter="#S2"/>'
)

CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"


def render(name):
    """SVG -> 1600x740 JPEG via headless Chrome, then sips (macOS) for the JPEG step."""
    img = ROOT / "app" / "src" / "img"
    img.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        page = Path(tmp) / "p.html"
        page.write_text(f'<!doctype html><style>html,body{{margin:0}}img{{display:block;width:1600px;height:740px}}</style>'
                        f'<img src="file://{DESIGN}/backdrop-{name}.svg">')
        png = Path(tmp) / "p.png"
        subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files",
                        "--window-size=1600,740", "--virtual-time-budget=4000", f"--screenshot={png}", f"file://{page}"],
                       check=True, capture_output=True)
        subprocess.run(["sips", "-s", "format", "jpeg", "-s", "formatOptions", "80", str(png), "--out", str(img / f"backdrop-{name}.jpg")],
                       check=True, capture_output=True)


def main():
    names = ["home"]
    for name, body in SCENES.items():
        (DESIGN / f"backdrop-{name}.svg").write_text(wrap(name + "-", body))
        names.append(name)
    for n in names:
        render(n)
    js = ("/* Scene backdrops: pre-rendered soft images in src/img (made by tools/build_backdrops.py from app/design/backdrop-*.svg). */\n"
          "window.G = window.G || {};\nG.BACKDROPS = " + json.dumps({n: f"backdrop-{n}.jpg" for n in names}) + ";\n"
          "G.IMG_BASE = window.GTV_IMG_BASE || 'src/img/';\n")
    (ROOT / "app" / "src" / "backdrops.js").write_text(js)
    print("backdrops:", ", ".join(names))


if __name__ == "__main__":
    main()
