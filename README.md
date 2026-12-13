# Cinematic Minimal Shorts · an AI skill

**Turn a raw talking-head clip into a premium, minimal, philosophical short:** two-font
cinematic captions, classical paintings, blue line animations, glowing graphs, cobalt
illustrations, quote cards and calm sound design.

Works with **any AI that can read files**: Claude Code, Claude.ai, ChatGPT, Codex, Cursor,
Gemini CLI, Copilot and others. Comes with a **working Remotion project** that has every scene
type ready, so the AI only writes the edit as data instead of building animations from scratch.

![Scene gallery rendered with this skill](examples/scene-gallery.jpg)

<p align="center"><img src="examples/preview.gif" width="240" alt="Preview"></p>

## What's inside

| Path | What it is |
|---|---|
| [`SKILL.md`](SKILL.md) | Entry point for the AI: workflow, golden rules, scene library |
| [`reference/style-guide.md`](reference/style-guide.md) | Colours, fonts, text placement logic, textures, motion specs |
| [`reference/scene-library.md`](reference/scene-library.md) | The 10 scene types: anatomy, timing, props, examples |
| [`reference/editing-logic.md`](reference/editing-logic.md) | How to choose scenes (face for announcements, visuals for descriptions) with a worked example |
| [`reference/art-direction.md`](reference/art-direction.md) | Which painting for which theme, legal sources for art and footage |
| [`reference/sound-design.md`](reference/sound-design.md) | Music, SFX map, levels |
| [`reference/revision-checklist.md`](reference/revision-checklist.md) | Self-QA before showing a draft |
| [`reference/reel-study.md`](reference/reel-study.md) | Notes from studying the original reels |
| [`reference/training-a-new-style.md`](reference/training-a-new-style.md) | The method for teaching an AI any editing style |
| [`prompts/`](prompts) | Copy-paste prompts for each phase, plus a system prompt for chat-only AIs |
| [`scripts/cut_silences.py`](scripts/cut_silences.py) | Removes silences using word timestamps (30 ms padding), re-times the words |
| [`scripts/build_plan.py`](scripts/build_plan.py) | Builds the interactive planning page (`plan.html`) |
| [`remotion/`](remotion) | Remotion project: all scene types as components, driven by `src/edit.json` |

## The workflow

```
raw clip ─► 1. cut silences + transcript ─► 2. planning doc ─► YOU pick scenes ─►
3. assets ─► 4. build (edit.json → render) ─► 5. revise (v1 is ~60–70 % there) ─► 6. sound design
```

The human planning step is the one that matters most: the AI recommends scenes, you choose.

## Use it with your AI

**Claude Code**
```bash
git clone https://github.com/Adiezc/cinematic-minimal-shorts ~/.claude/skills/cinematic-minimal-shorts
```
Then: *"Use the cinematic-minimal-shorts skill to edit raw.mp4."*

**Claude.ai / Claude desktop:** download the repo as a zip and upload it under
Settings → Capabilities → Skills.

**Codex, Cursor, Copilot, Aider, Windsurf, other coding agents:** clone the repo into your project
(or next to it). They read [`AGENTS.md`](AGENTS.md), which points to `SKILL.md`. Cursor also picks up
`.cursor/rules/`. **Gemini CLI** reads [`GEMINI.md`](GEMINI.md).

**ChatGPT, Gemini, other chat apps:** create a custom GPT / Gem / Project, upload `SKILL.md` and
`reference/`, and use [`prompts/chat-only-system-prompt.md`](prompts/chat-only-system-prompt.md) as
the instructions. The chat AI plans and writes `edit.json`; you render it locally.

## Run the Remotion project

Requires Node 18+ and ffmpeg.
```bash
cd remotion
npm install
npx remotion studio            # open "Demo" to see every scene type without footage
npx remotion render Main out/video.mp4
```
Put your cut clip at `remotion/public/aroll.mp4`, assets in `remotion/public/assets/`, and
describe the edit in `remotion/src/edit.json` (types in `src/types.ts`).

## Credits

- **Method and style breakdown:** Joseph ([Joseph | Video Editing on YouTube](https://www.youtube.com/@josephvideoediting),
  [@josephswork](https://www.instagram.com/josephswork/)). This skill is built from his video
  [*How to Edit VIRAL Talking Head Videos Using ONLY Claude! (New Minimal Style)*](https://www.youtube.com/watch?v=g9xoKm5DEeU):
  the 10 principles, the training workflow and the planning approach are his. His own skill files
  are not public; everything here was written from scratch from his explanation. If you want to
  learn the craft properly, check out his course, *Ultimate Editors*.
- **The style** is the one used on Arthur C. Brooks' short-form videos, which Joseph analysed.
  This project is not affiliated with or endorsed by either of them.
- Paintings used in the demo are public domain via Wikimedia Commons (Francesco Hayez, *The Kiss*, 1859;
  Caspar David Friedrich, *Wanderer above the Sea of Fog*, c. 1818).
- Fonts: Inter and Playfair Display (SIL Open Font License). Built with [Remotion](https://www.remotion.dev)
  (check Remotion's licence for commercial use by companies).

## License

MIT for the code and docs in this repo. Media you add stays under its own licence.
