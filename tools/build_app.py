"""Bundle the prototype into one self-contained HTML file: app/dist/gyantv-kids.html.

Run: .venv/bin/python tools/build_app.py
(Regenerates app/src/curriculum.js from the lesson plan first.)
"""
import re
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
APP = ROOT / "app"
OUT = APP / "dist" / "gyantv-kids.html"


def main():
    subprocess.run([sys.executable, str(ROOT / "tools" / "build_app_curriculum.py")], check=True)
    html = (APP / "index.html").read_text()
    css = (APP / "src" / "styles.css").read_text()
    html = html.replace('<link rel="stylesheet" href="src/styles.css">', f"<style>\n{css}\n</style>")
    block = re.search(r"<!-- BUILD:SCRIPTS -->(.*?)<!-- /BUILD:SCRIPTS -->", html, re.S)
    srcs = re.findall(r'<script src="([^"]+)"></script>', block.group(1))
    js = "\n".join(f"/* ---- {s} ---- */\n" + (APP / s).read_text().replace("</script", "<\\/script") for s in srcs)
    html = html.replace(block.group(0), f"<script>\n{js}\n</script>")
    OUT.parent.mkdir(parents=True, exist_ok=True)
    # Pictures that are files (backdrops) sit next to the built page in dist/img.
    html = html.replace("<!-- BUILD:IMGBASE -->", '<script>window.GTV_IMG_BASE = "img/";</script>')
    shutil.copytree(APP / "src" / "img", OUT.parent / "img", dirs_exist_ok=True)
    # Mitthu's recorded voice (tools/gen_voice.py) sits next to the page in dist/voice.
    html = html.replace("<!-- BUILD:IMGBASE -->", "")
    html = html.replace('<script>window.GTV_IMG_BASE = "img/";</script>', '<script>window.GTV_IMG_BASE = "img/"; window.GTV_VOICE_BASE = "voice/";</script>')
    if (APP / "src" / "voice").exists():
        shutil.copytree(APP / "src" / "voice", OUT.parent / "voice", dirs_exist_ok=True)
    OUT.write_text(html)
    print(OUT, f"{len(html.encode()) / 1024:.0f} KB")

    # Artifact variant: page content only (the artifact host adds the document skeleton).
    head = re.search(r"<head>(.*?)</head>", html, re.S).group(1)
    body = re.search(r"<body>(.*?)</body>", html, re.S).group(1)
    head = re.sub(r'<meta charset="utf-8">\s*', "", head)
    head = re.sub(r'<meta name="viewport"[^>]*>\s*', "", head)
    art = OUT.parent / "artifact.html"
    art.write_text(head.strip() + "\n" + body.strip() + "\n")
    print(art)

    # Activity lab variant: the same app, opening on the lab (one question of every activity type).
    flag = '<script>window.GTV_LAB = true;</script>\n'
    lab_head = head.replace("<title>GyanTV Kids</title>", "<title>Activity Lab</title>")
    lab = OUT.parent / "lab-artifact.html"
    lab.write_text(lab_head.strip() + "\n" + flag + body.strip() + "\n")
    print(lab)
    # Full-document versions (for publishing from files): the app page itself, and the lab with its flag.
    full_lab = OUT.parent / "lab.html"
    full_lab.write_text(html.replace("<title>GyanTV Kids</title>", "<title>Activity Lab</title>").replace("<body>", "<body>\n" + flag, 1))
    print(full_lab)


if __name__ == "__main__":
    main()
