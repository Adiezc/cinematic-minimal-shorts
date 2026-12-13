# Editing logic: choosing what goes where

The animations are easy. **The plan is what makes the edit good.** An AI left alone picks safe,
repetitive scenes; a good plan balances them so the video flows and stays fun to watch.

## The core pattern

```
ANNOUNCE  → face + captions        ("There are three kinds of …", "The second type is …")
DESCRIBE  → visual                 (the example, the image, the number, the story)
ANNOUNCE  → face + captions
DESCRIBE  → visual
…
THESIS    → line+text or quote card
LAST LINE → quote card (or face, if it's personal)
```

Seeing the face again at every new idea resets attention and builds trust; showing the
description makes the idea concrete.

## Step by step

1. **Beat the script.** Split the transcript into beats of one idea each (usually 1.5–4 s).
   Mark each beat: `announce`, `describe`, `example`, `number`, `story`, `list`, `thesis`, `joke`.
2. **Hook.** The first 1–2 s stay on the face with a strong caption. The **first visual** must be
   the most satisfying one (a graph synced to words, a painting). It is the hook.
3. **Map beat → scene** with this table, then fix repetition:

| Beat | First choice | Alternatives |
|---|---|---|
| announce / transition | captions on A-roll | – |
| emotion, love, loss, life story | painting | b-roll (B&W) |
| concrete action / situation | b-roll + text | painting |
| number, growth, decline, "over time", "steady" | graph (sync beats to words) | line |
| list / chain / qualities | line + text | side illustration |
| phases / journey | line + illustrations (zigzag) | graph zigzag |
| one concept / archetype | centre illustration | callout |
| two things at once / contrast | side illustration | line |
| specific person / object / photo | callout | centre illustration |
| options / possibilities ("maybe X or Y") | centre illustration + `cycle` | line with dots |
| thesis / closing line | quote card | line + text |
| personal confession / joke | A-roll | callout with photos |

4. **Balance.** Never the same scene type twice in a row. Mix dark (graph, line), white
   (illustration, callout), blue (quote) and full-image (painting, b-roll) backgrounds so the
   video has visual rhythm. Aim for ~55–70 % of the runtime covered by visuals, the rest face.
5. **Split long beats.** A sentence can start on the face and switch to a visual halfway
   ("There are what's called experts… [graph] slow and steady").
6. **Sync.** Put scene cuts on word starts, not in silence. Put big words on the spoken word.
   Graph steps and line stops land on the matching words.
7. **Hold.** Give the key visual of the video a bit more time than you think (≥ 2.5 s).

## Worked example (from the reference edit, ~60 s, "four career patterns")

| Script (paraphrased) | Beat | Scene |
|---|---|---|
| There are four career patterns | announce | A-roll + captions (connect with the speaker) |
| Linears go up and up and up | describe | **Graph, steps** – one step per "up" (the hook) |
| Transitories skip around | announce | A-roll + captions |
| "I'll be a barista, I fell in love in San Diego" | example | **Painting** (a romantic classical painting) |
| Experts – slow and steady | announce → describe | A-roll, then **graph, flat** halfway through |
| My dad had the same job for 42 years | example (person) | **Callout** of a character |
| A lot of people are spirals, every 7–12 years | concept | **Centre illustration: spiral** |
| …take their career down to the studs | concrete action | **B-roll + text** |
| My first turn: leaving music to become a scientist | personal story | **Callout** with photos of him |
| Maybe in 10 years I'll be a clown or a firefighter | options / joke | **Centre illustration** of him + cycling options |
| …pursuing your calling with agility and courage | list / thesis | **Line + text** through the three words |
| …an entrepreneur in the business of life | closing line | **Quote card** with quotation marks |

Notice: every new type → face; every description → visual; no scene type repeats back-to-back;
dark/white/blue/image backgrounds alternate.

## The planning document

`scripts/build_plan.py` generates `plan.html`: script on the right (each beat with its time code),
and on the left, for every beat, 1–3 recommended scenes with a one-line reason, a dropdown to pick
and a notes box. The human picks, writes notes, clicks **Copy plan**, and pastes it back to you.
Treat the pasted plan as the spec for `edit.json`.
