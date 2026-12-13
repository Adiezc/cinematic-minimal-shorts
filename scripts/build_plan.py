#!/usr/bin/env python3
"""
Build the interactive planning document (plan.html).

    python3 build_plan.py words.json --suggestions suggestions.json --video public/aroll.mp4 --out plan.html

words.json        output of cut_silences.py (or any {"words":[{word,start,end}]})
suggestions.json  written by the AI: {"beats":[{"start":0.0,"end":1.7,"label":"announce",
                   "options":[{"scene":"A-roll + captions","reason":"…","ref":"…"}]}]}
                  If omitted, beats are split automatically and given heuristic suggestions.
--video           optional; plays in the document, clicking a beat seeks to it.

The human picks a scene per beat, writes notes, presses "Copy plan" and pastes it back to the AI.
"""
import argparse
import html
import json
import os
import re

SCENES = [
    "A-roll + captions", "B-roll + text", "Painting", "Line + text", "Line + illustrations",
    "Quote card", "Centre illustration", "Side illustration", "Callout (object/person)", "Graph",
]

HEURISTICS = [
    (r"\b(\d+|percent|%|years?|grow|growth|up|down|more|less|rise|fall|steady|slow)\b", "Graph", "numbers / change over time"),
    (r"\b(love|heart|lonely|alone|grief|died|death|happy|happiness|sad|fear|hope|meaning)\b", "Painting", "emotion / human story"),
    (r"\b(my (dad|mom|mother|father|wife|husband|son|daughter|friend|boss))\b", "Callout (object/person)", "a specific person"),
    (r"\b(first|second|third|then|finally|and the)\b", "Line + text", "a chain / list of ideas"),
    (r"\b(there (are|is)|type|kind|called|pattern)\b", "A-roll + captions", "announcing a new idea → stay on the face"),
    (r"\b(is what it means|the point is|the secret|that's why|the truth)\b", "Quote card", "thesis line"),
]


def load_words(p):
    d = json.load(open(p))
    return d["words"] if isinstance(d, dict) else d


def auto_beats(words, max_words=12, gap=0.35):
    beats, cur = [], []
    for i, w in enumerate(words):
        cur.append(w)
        end_sentence = re.search(r"[.!?]$", w["word"])
        nxt = words[i + 1] if i + 1 < len(words) else None
        long_gap = nxt and nxt["start"] - w["end"] > gap
        if end_sentence or long_gap or len(cur) >= max_words or not nxt:
            beats.append(cur)
            cur = []
    out = []
    for b in beats:
        text = " ".join(w["word"] for w in b)
        opts = []
        for pat, scene, why in HEURISTICS:
            if re.search(pat, text, re.I) and scene not in [o["scene"] for o in opts]:
                opts.append({"scene": scene, "reason": why})
        if not opts:
            opts = [{"scene": "A-roll + captions", "reason": "default – keep the face"}]
        out.append({"start": b[0]["start"], "end": b[-1]["end"], "label": "", "options": opts[:3]})
    if out and out[0]["options"][0]["scene"] != "A-roll + captions":
        out[0]["options"] = [o for o in out[0]["options"] if o["scene"] != "A-roll + captions"]
        out[0]["options"].insert(0, {"scene": "A-roll + captions", "reason": "open on the face so the viewer connects"})
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("words")
    ap.add_argument("--suggestions")
    ap.add_argument("--video")
    ap.add_argument("--title", default="Edit plan")
    ap.add_argument("--out", default="plan.html")
    a = ap.parse_args()
    words = load_words(a.words)
    beats = json.load(open(a.suggestions))["beats"] if a.suggestions else auto_beats(words)
    for b in beats:
        b["text"] = " ".join(w["word"] for w in words if w["start"] >= b["start"] - 1e-3 and w["end"] <= b["end"] + 1e-3)
    tpl = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "templates", "plan.html")).read()
    video = os.path.relpath(os.path.abspath(a.video), os.path.dirname(os.path.abspath(a.out))) if a.video else ""
    page = (tpl.replace("__TITLE__", html.escape(a.title))
               .replace("__DATA__", json.dumps({"beats": beats, "scenes": SCENES, "video": video}).replace("</", "<\\/")))
    open(a.out, "w").write(page)
    print(f"{len(beats)} beats → {a.out}")


if __name__ == "__main__":
    main()
