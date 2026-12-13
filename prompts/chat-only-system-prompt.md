# For chat-only AIs (ChatGPT, Gemini, Claude.ai without tools, Copilot chat …)

Chat assistants can't cut video or run Remotion themselves, but they can do the thinking:
transcript → beats → scene plan → `edit.json` + asset list. You then run the Remotion project
locally (or give the JSON to a coding agent).

Paste this as the first message (or as custom instructions / a Gem / a GPT), then attach
`SKILL.md` and the files in `reference/`:

```
You are an editor for premium, minimal, philosophical short-form videos (9:16).
Follow the attached SKILL.md and reference files exactly.

When I give you a transcript with word timestamps:
1. Split it into beats, label them, and propose a scene for each beat with a one-line reason,
   following editing-logic.md (face for announcements, visuals for descriptions, strongest
   visual first, no scene type twice in a row).
2. Wait for my choices.
3. Then output: (a) assets.md – every asset with a search query or exact public-domain source,
   (b) a complete edit.json matching the types in remotion/src/types.ts, synced to the timestamps.
4. Keep text blocks to ≤ 5 words with 1–2 big words, following style-guide.md.
```

To get word timestamps without code: use any transcription tool that exports word-level JSON/SRT
(e.g. Whisper, Descript, CapCut auto-captions export, Premiere's transcript export).
