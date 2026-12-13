#!/usr/bin/env python3
"""
Cut silences out of a talking-head clip using word timestamps, keeping a small padding.

Input words: Whisper JSON (segments[].words[]), WhisperX JSON, or a plain list of
{"word"|"text", "start", "end"} in seconds.

    python3 cut_silences.py raw.mp4 raw.json --pad 0.03 --out public/aroll.mp4 --words-out words.json

Outputs the cut video and words.json re-timed to the cut timeline:
    {"duration": 58.42, "words": [{"word": "There's", "start": 0.03, "end": 0.21}, ...],
     "cuts": [[src_start, src_end], ...]}
Requires ffmpeg on PATH.
"""
import argparse
import json
import subprocess
import sys


def load_words(path):
    data = json.load(open(path))
    words = []
    if isinstance(data, dict) and "segments" in data:
        for seg in data["segments"]:
            for w in seg.get("words", []):
                words.append(w)
    elif isinstance(data, dict) and "words" in data:
        words = data["words"]
    elif isinstance(data, list):
        words = data
    out = []
    for w in words:
        if w.get("start") is None or w.get("end") is None:
            continue
        text = (w.get("word") or w.get("text") or "").strip()
        if not text:
            continue
        out.append({"word": text, "start": float(w["start"]), "end": float(w["end"])})
    if not out:
        sys.exit("No timed words found in " + path)
    return sorted(out, key=lambda w: w["start"])


def keep_ranges(words, pad, keep_gap, fillers):
    ranges = []
    for w in words:
        if fillers and w["word"].lower().strip(".,!?") in fillers:
            continue
        s, e = max(0.0, w["start"] - pad), w["end"] + pad
        if ranges and s - ranges[-1][1] <= keep_gap:
            ranges[-1][1] = max(ranges[-1][1], e)
        else:
            ranges.append([s, e])
    return ranges


def remap(words, ranges):
    out, offset = [], 0.0
    for s, e in ranges:
        for w in words:
            if w["start"] >= s - 1e-6 and w["end"] <= e + 1e-6:
                out.append({"word": w["word"], "start": round(w["start"] - s + offset, 3), "end": round(w["end"] - s + offset, 3)})
        offset += e - s
    return out, round(offset, 3)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("words")
    ap.add_argument("--pad", type=float, default=0.03, help="seconds kept before/after each word (default 0.03)")
    ap.add_argument("--keep-gap", type=float, default=0.0,
                    help="pauses shorter than this are kept as they are (default 0 = remove every silence)")
    ap.add_argument("--drop-fillers", action="store_true", help="also remove um/uh/erm")
    ap.add_argument("--out", default="aroll.mp4")
    ap.add_argument("--words-out", default="words.json")
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()

    fillers = {"um", "uh", "erm", "uhm", "hmm", "mm"} if a.drop_fillers else set()
    words = load_words(a.words)
    ranges = keep_ranges(words, a.pad, a.keep_gap, fillers)
    new_words, dur = remap(words, ranges)
    json.dump({"duration": dur, "words": new_words, "cuts": ranges}, open(a.words_out, "w"), indent=1)
    print(f"{len(words)} words → {len(ranges)} kept ranges, new duration {dur:.2f}s → {a.words_out}")
    if a.dry_run:
        return

    parts, labels = [], []
    for i, (s, e) in enumerate(ranges):
        parts.append(f"[0:v]trim=start={s:.3f}:end={e:.3f},setpts=PTS-STARTPTS[v{i}]")
        parts.append(f"[0:a]atrim=start={s:.3f}:end={e:.3f},asetpts=PTS-STARTPTS,"
                     f"afade=t=in:d=0.008,afade=t=out:st={max(0, e - s - 0.008):.3f}:d=0.008[a{i}]")
        labels.append(f"[v{i}][a{i}]")
    parts.append("".join(labels) + f"concat=n={len(ranges)}:v=1:a=1[v][a]")
    script = ";\n".join(parts)
    fpath = a.out + ".filter.txt"
    open(fpath, "w").write(script)
    tail = ["-map", "[v]", "-map", "[a]", "-c:v", "libx264", "-crf", "17", "-preset", "medium",
            "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", a.out]
    base = ["ffmpeg", "-y", "-loglevel", "error", "-i", a.video]
    # ffmpeg >= 7 reads a filter from a file with "-/filter_complex"; older versions use -filter_complex_script
    if subprocess.run(base + ["-/filter_complex", fpath] + tail).returncode != 0:
        subprocess.run(base + ["-filter_complex_script", fpath] + tail, check=True)
    print("wrote", a.out)


if __name__ == "__main__":
    main()
