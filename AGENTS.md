# AGENTS.md

This repository is an **AI skill** for editing talking-head clips into cinematic, minimal,
philosophical short-form videos.

If you are an AI agent (Codex, Cursor, Copilot, Gemini CLI, Claude Code, Aider, Windsurf, …):

1. Read `SKILL.md` first. It is the entry point and tells you which reference file to open when.
2. Follow the phased workflow (cut → plan → assets → build → revise → sound). Stop for the human
   after the planning document and after each render.
3. The video is built with the Remotion project in `remotion/`. You mostly edit **data**
   (`remotion/src/edit.json`), not components. Types are in `remotion/src/types.ts`.
4. Run `npx tsc --noEmit` in `remotion/` after any code change, and render a still
   (`npx remotion still Main out/check.jpg --frame=<n>`) to look at your work before rendering the full video.
5. Only use media you are allowed to use (public-domain art, free-licence stock, the user's own footage).
