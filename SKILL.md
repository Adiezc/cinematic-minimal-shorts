---
name: cinematic-minimal-shorts
description: Edit a raw talking-head clip into a premium, minimal, philosophical short-form video (9:16) with cinematic two-font captions, classical paintings, blue line animations, glowing graphs, cobalt-blue illustrations, quote cards and subtle sound design. Use when the user wants a "minimal", "premium", "cinematic", "educational", "philosophical" or "Arthur Brooks style" reel/short/TikTok edited from podcast or interview footage, or wants to plan, build, revise or sound-design such an edit with Remotion.
---

# Cinematic Minimal Shorts

Turn a raw talking-head clip (podcast, interview, keynote) into a 30–90 s vertical video in the
**clean, premium, minimal educational style**: calm, artistic, high production, easy to watch.

Method credit: Joseph (*Joseph | Video Editing*, youtube.com/@josephvideoediting) – see `README.md#credits`.

## The one-paragraph version

The speaker's face carries the emotion; visuals carry the meaning. **When a new idea is announced,
stay on the face with captions. When it is described, show it** – as a painting, a line, a graph,
an illustration or a quote card. Every visual uses the same three ingredients: **paper texture,
cobalt blue (#0734EB), and two fonts (Inter + Playfair Display Italic)**. Text is never a subtitle
bar: it is a composed block where the 1–2 key words are huge and the rest are small and tucked
into the gaps. Motion is slow, eased and blurred-in. Nothing bounces.

## Workflow (do the phases in order – never all in one go)

| Phase | You (the AI) | The human | Output |
|---|---|---|---|
| 0. Setup | Check `ffmpeg`, Node ≥ 18, a speech-to-text tool. Copy `remotion/` into the work folder, `npm i`. | Gives raw clip | Ready project |
| 1. Cut | Word-level transcript (ms). Remove silences, keep **30 ms padding**. Remap word times to the cut. | – | `public/aroll.mp4`, `words.json` |
| 2. Plan | Split script into beats. For each beat recommend 1–3 scene types **with a reason** (see `reference/editing-logic.md`). Build the planning doc (`scripts/build_plan.py`). | **Picks scenes, writes notes** (the most important step) | `plan.html` → copied plan |
| 3. Assets | Turn the plan into an asset list. Fetch: paintings (Wikimedia Commons, public domain), b-roll (Pexels/Pixabay), photos, fonts (Google Fonts). Ask if something can't be found. | Supplies anything private | `public/assets/*`, `assets.md` |
| 4. Build | Write `src/edit.json` (captions + scenes). Extend components only when a scene truly needs it. Render. | – | `out/v1.mp4` |
| 5. Revise | Expect v1 to be **60–70 % there**. Apply the human's numbered notes exactly; run `reference/revision-checklist.md` yourself first. | Watches, gives numbered notes | `out/v2.mp4` … |
| 6. Sound | Only after picture lock. Music bed + clicks/whooshes/risers per `reference/sound-design.md`. | Approves | `out/final.mp4` |

Ask before Phase 6: *"Is the picture locked, or are there more revisions?"*

## Golden rules

1. **Face for announcements, visuals for descriptions.** Open on the face (first 1–2 s) so the viewer connects; the first visual must be the strongest hook.
2. **Never more than ~3 s of the same thing** in the first 10 s; never more than ~6 s anywhere.
3. **≤ 5 words on screen at once.** 1–2 big words, the rest small. See `reference/style-guide.md#typography`.
4. **One idea per scene, literal imagery.** If he says "fighting", show someone fighting. Paintings for emotions and life stories; graphs for anything that changes over time; lines for lists, progressions and connected ideas; quote cards for the thesis.
5. **Same textures, edges and colours everywhere** – that is what makes it read as one premium style.
6. **Sync to words.** Each step of a graph, each stop of a line, each big word lands on the spoken word (use the word timestamps).
7. **Restraint.** No emojis, no stickers, no zoom-punches, no shake, no colour except blue/black/white/paper (paintings keep their own palette, slightly desaturated).
8. **Plan before building.** Lazy input → lazy output. Never skip the human planning step unless told to.

## Scene library (details: `reference/scene-library.md`)

| `type` in edit.json | Principle | Use when the speaker… |
|---|---|---|
| captions over A-roll | 1 | introduces a new idea, makes a personal/emotional point, opens or transitions |
| `broll` | 2 | describes a concrete action or situation ("take it down to the studs") |
| `painting` | 3 | tells a human story, an emotion, love, struggle, meaning, history |
| `line` (text stops) | 4 | lists connected ideas / a chain of reasoning ("calling, agility, courage") |
| `line` (image/dot stops) | 5 | shows phases, a journey, progression, cause → effect |
| `quote` | 6 | states the thesis or the closing line |
| `center-illustration` | 7 | names one concept/archetype ("spirals"), a mind/brain idea, a cycle |
| `side-illustration` | 8 | contrasts or pairs two things; a person + a statement |
| `callout` | 9 | refers to one specific person/object/photo ("my dad", "the French horn") |
| `graph` | 10 | talks about numbers, growth, decline, "slow and steady", "up and up" |

## Files

- `reference/style-guide.md` – colours, fonts, sizes, textures, layout grid, motion specs
- `reference/scene-library.md` – every scene: anatomy, timing, props, do/don't
- `reference/editing-logic.md` – how to choose scenes, rhythm, the A-roll/visual pattern, worked example
- `reference/art-direction.md` – painting choices by theme, where to source art and footage legally
- `reference/sound-design.md` – music, SFX map, levels
- `reference/revision-checklist.md` – self-QA before showing a draft
- `reference/reel-study.md` – notes from the original reels: caption size/position, A-roll look, personal-photo scenes
- `reference/training-a-new-style.md` – how this skill was built; reuse it to teach an AI any style
- `prompts/` – copy-paste prompts for each phase (also for chat-only AIs)
- `templates/edit-plan.md`, `templates/plan.html` – planning document
- `scripts/cut_silences.py`, `scripts/build_plan.py` – cutting and planning helpers
- `remotion/` – working Remotion project: all scene types as components, driven by `src/edit.json`

## Quick start for the AI

```bash
cp -r remotion ./my-edit && cd my-edit && npm i
# 1) transcribe (any tool that outputs word timestamps), e.g.:
#    whisper raw.mp4 --model medium --word_timestamps True --output_format json
python3 ../scripts/cut_silences.py raw.mp4 raw.json --pad 0.03 --out public/aroll.mp4 --words-out words.json
python3 ../scripts/build_plan.py words.json --out plan.html          # human plans here
# 2) write src/edit.json from the approved plan, then:
npx remotion studio   # preview
npx remotion render Main out/v1.mp4
```

`npx remotion studio` → composition **Demo** shows every scene type with no footage needed.
