"""Turn a screen recording into material Claude can analyze.

Usage:
    .venv/bin/python tools/process_recording.py path/to/recording.mp4 [--every 2]

Writes research/processed/<recording name>/:
    frames/         one frame every N seconds (default 2), named by timestamp
    scenes/         an extra frame at every big screen change
    audio.wav       16 kHz mono audio
    transcript.json Whisper segments with start/end times (Hindi/English auto-detected)
    transcript.txt  readable "[mm:ss] text" lines
    sound.txt       silence periods (where there is no music, speech or effects)
    summary.txt     duration, frame counts, detected language
"""
import argparse
import json
import os
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FFMPEG = str(ROOT / ".venv" / "bin" / "ffmpeg")
MODEL = "mlx-community/whisper-large-v3-turbo"
os.environ["PATH"] = str(ROOT / ".venv" / "bin") + os.pathsep + os.environ.get("PATH", "")


def run(args):
    return subprocess.run(args, capture_output=True, text=True)


def mmss(t):
    return f"{int(t // 60):02d}:{t % 60:04.1f}"


def duration(path):
    out = run([FFMPEG, "-i", str(path)]).stderr
    m = re.search(r"Duration: (\d+):(\d+):([\d.]+)", out)
    return int(m[1]) * 3600 + int(m[2]) * 60 + float(m[3]) if m else 0.0


def transcribe(out, language):
    import mlx_whisper
    kw = {} if language == "auto" else {"language": language}
    res = mlx_whisper.transcribe(str(out / "audio.wav"), path_or_hf_repo=MODEL, word_timestamps=False,
                                 condition_on_previous_text=False,
                                 no_speech_threshold=0.6, hallucination_silence_threshold=2.0, **kw)
    # Drop the classic silence hallucinations.
    junk = {"thank you.", "thank you", "you", "oh", "."}
    segs = [{"start": round(s["start"], 1), "end": round(s["end"], 1), "text": s["text"].strip()}
            for s in res["segments"] if s["text"].strip().lower() not in junk and s["text"].strip()]
    (out / "transcript.json").write_text(json.dumps({"language": res.get("language"), "segments": segs},
                                                    ensure_ascii=False, indent=1))
    (out / "transcript.txt").write_text(
        "\n".join(f"[{mmss(s['start'])}] {s['text']}" for s in segs) + "\n")
    return res, segs


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("--every", type=float, default=2.0, help="seconds between regular frames")
    ap.add_argument("--scene", type=float, default=0.15, help="scene-change sensitivity (lower = more frames)")
    ap.add_argument("--language", default="hi",
                    help="speech language; 'hi' also handles Hindi-English mix. Use 'auto' to detect "
                         "(unreliable when the recording starts silent)")
    ap.add_argument("--transcript-only", action="store_true", help="redo only the transcript")
    a = ap.parse_args()

    video = Path(a.video).resolve()
    out = ROOT / "research" / "processed" / video.stem
    (out / "frames").mkdir(parents=True, exist_ok=True)
    (out / "scenes").mkdir(parents=True, exist_ok=True)
    dur = duration(video)
    if a.transcript_only:
        transcribe(out, a.language)
        return

    # Regular frames, scaled to 720px tall to keep them light.
    run([FFMPEG, "-y", "-i", str(video), "-vf", f"fps=1/{a.every},scale=-2:720",
         "-q:v", "4", str(out / "frames" / "f_%04d.jpg")])
    for i, f in enumerate(sorted((out / "frames").glob("f_*.jpg"))):
        f.rename(f.with_name(f"t{i * a.every:07.1f}s.jpg"))

    # Scene-change frames with their timestamps.
    r = run([FFMPEG, "-y", "-i", str(video), "-vf",
             f"select='gt(scene,{a.scene})',showinfo,scale=-2:720",
             "-fps_mode", "vfr", "-q:v", "4", str(out / "scenes" / "s_%04d.jpg")])
    times = [float(x) for x in re.findall(r"pts_time:([\d.]+)", r.stderr)]
    last = -10.0
    for f, t in zip(sorted((out / "scenes").glob("s_*.jpg")), times):
        if t - last < 1.0:  # keep one frame per burst of changes
            f.unlink()
            continue
        f.rename(f.with_name(f"t{t:07.1f}s.jpg"))
        last = t

    # Audio + silence map.
    run([FFMPEG, "-y", "-i", str(video), "-ac", "1", "-ar", "16000", str(out / "audio.wav")])
    r = run([FFMPEG, "-i", str(out / "audio.wav"), "-af", "silencedetect=n=-40dB:d=0.7", "-f", "null", "-"])
    starts = re.findall(r"silence_start: ([\d.]+)", r.stderr)
    ends = re.findall(r"silence_end: ([\d.]+)", r.stderr)
    with open(out / "sound.txt", "w") as fh:
        fh.write("Silent stretches (below -40 dB for 0.7s+):\n")
        for s, e in zip(starts, ends + [str(dur)] * (len(starts) - len(ends))):
            fh.write(f"  {mmss(float(s))} - {mmss(float(e))}\n")
        if not starts:
            fh.write("  none: sound plays the whole time\n")

    res, segs = transcribe(out, a.language)

    (out / "summary.txt").write_text(
        f"video: {video.name}\nduration: {mmss(dur)}\nlanguage: {res.get('language')}\n"
        f"regular frames: {len(list((out / 'frames').iterdir()))} (every {a.every}s)\n"
        f"scene-change frames: {len(list((out / 'scenes').iterdir()))}\n"
        f"transcript segments: {len(segs)}\n")
    print((out / "summary.txt").read_text())
    print(f"output: {out}")


if __name__ == "__main__":
    sys.exit(main())
