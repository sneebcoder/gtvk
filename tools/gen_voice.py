"""Record every line Mitthu says with Murf (voice "Neeta", Falcon 2.1, Conversational) and pack them for the app.

Run:  MURF_API_KEY=... python3 tools/gen_voice.py app/voice-lines.json
  - app/voice-lines.json: {"<line key>": {"en": bool, "rate": float|null}, ...}
    (the key is G.audio.voiceKey(segments): the line's pieces joined, exactly as the app looks it up)
  - Recordings are cached in app/voice-cache/ (one .m4a per line, named by a hash of its text), so a rerun
    only records new lines. The API key is read from the environment and never written into the app.
  - Output: app/src/voice/index.json + pack0.mp4, pack1.mp4 … (each recording is a complete AAC file;
    the index gives its pack, byte offset and length, and the app decodes that slice).
One voice everywhere: Neeta speaks Hindi, English words and Hinglish lines (locale en-IN for all-English lines).
"""
import hashlib
import json
import os
import re
import subprocess
import sys
import tempfile
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CACHE = ROOT / "app" / "voice-cache"
OUT = ROOT / "app" / "src" / "voice"
URL = "https://global.api.murf.ai/v1/speech/stream"
VOICE = "hi-IN-neeta"
PACK_MAX = 6 * 1024 * 1024


def spoken_text(key):
    # The child's name isn't known ahead of time: the recording leaves it out (the caption still shows it).
    t = key.replace("{naam}", "")
    t = re.sub(r"\s+([!?।,.:;])", r"\1", t)
    t = re.sub(r"^[\s!?।,.:;…—-]+", "", t)
    return re.sub(r"\s{2,}", " ", t).strip()


def cache_path(text, en, rate):
    h = hashlib.sha1(f"{VOICE}|{en}|{rate}|{text}".encode()).hexdigest()[:20]
    return CACHE / f"{h}.m4a"


def record(text, en, rate, key):
    out = cache_path(text, en, rate)
    if out.exists():
        return out
    body = {"text": text, "voiceId": VOICE, "model": "falcon-2.1", "style": "Conversational",
            "locale": "en-IN" if en else "hi-IN", "format": "MP3", "sampleRate": 24000, "channelType": "MONO"}
    if rate and rate < 1:
        body["rate"] = -25  # letter sounds: a little slower
    for attempt in range(5):
        try:
            # curl (not urllib): uses the system's certificates, and the key goes via a header file, not argv.
            with tempfile.TemporaryDirectory() as d0:
                hdr = Path(d0) / "h"; hdr.write_text(f"api-key: {key}\nContent-Type: application/json\n")
                r = subprocess.run(["curl", "-s", "-m", "60", "-X", "POST", URL, "-H", f"@{hdr}",
                                    "--data-binary", "@-", "-w", "\n%{http_code}"],
                                   input=json.dumps(body).encode(), capture_output=True)
                raw, _, code = r.stdout.rpartition(b"\n")
                if code.strip() != b"200":
                    raise RuntimeError(f"HTTP {code.strip().decode() or r.returncode}: {raw[:200]!r}")
                mp3 = raw
            if len(mp3) < 500:
                raise RuntimeError("short audio")
            with tempfile.TemporaryDirectory() as d:
                src = Path(d) / "a.mp3"
                src.write_bytes(mp3)
                tmp = Path(d) / "a.m4a"
                subprocess.run(["afconvert", "-f", "m4af", "-d", "aac", "-b", "32000", "-c", "1", str(src), str(tmp)],
                               check=True, capture_output=True)
                tmp.replace(out)
            return out
        except Exception as e:  # rate limits / network: back off and retry
            err = e
            time.sleep(2 * (attempt + 1))
    print("FAILED:", text[:60], err, file=sys.stderr)
    return None


def main():
    key = os.environ.get("MURF_API_KEY")
    if not key:
        sys.exit("Set MURF_API_KEY")
    lines = json.loads(Path(sys.argv[1]).read_text())
    CACHE.mkdir(parents=True, exist_ok=True)
    jobs = {}
    for k, v in lines.items():
        text = spoken_text(k)
        if not re.search(r"\w", text):
            continue
        jobs[k] = (text, bool(v.get("en")), v.get("rate"))
    todo = [j for j in jobs.values() if not cache_path(*j).exists()]
    print(f"{len(jobs)} lines, {len(todo)} to record")
    done = 0

    def work(j):
        return record(*j, key)
    with ThreadPoolExecutor(3) as ex:  # Murf plan: 3 requests at a time
        for _ in ex.map(work, list(dict.fromkeys(todo))):
            done += 1
            if done % 50 == 0:
                print(f"  {done}/{len(todo)}", flush=True)

    # Pack: identical recordings are stored once.
    OUT.mkdir(parents=True, exist_ok=True)
    for old in OUT.glob("pack*.mp4"):
        old.unlink()
    packs, clips, where = [], {}, {}
    buf, pi = bytearray(), 0

    def flush():
        nonlocal buf, pi
        if buf:
            name = f"pack{pi}.mp4"
            (OUT / name).write_bytes(buf)
            packs.append(name)
            pi += 1
            buf = bytearray()
    for k, j in sorted(jobs.items()):
        p = cache_path(*j)
        if not p.exists():
            continue
        if p.name not in where:
            data = p.read_bytes()
            if len(buf) + len(data) > PACK_MAX:
                flush()
            where[p.name] = [pi, len(buf), len(data)]
            buf += data
        clips[k] = where[p.name]
    flush()
    (OUT / "index.json").write_text(json.dumps({"voice": "Murf Neeta (falcon-2.1)", "packs": packs, "clips": clips},
                                               ensure_ascii=False, separators=(",", ":")))
    total = sum((OUT / n).stat().st_size for n in packs)
    print(f"{len(clips)} lines in {len(packs)} packs, {total / 1e6:.1f} MB")


if __name__ == "__main__":
    main()
