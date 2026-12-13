# Study of the original reels (December 2026)

Notes from sampling frames of the speaker's own Instagram reels (@arthurcbrooks) and of the
breakdown video. Screenshots are not included in this repo (they are someone else's work).
Look at the account yourself for current examples.

## Three edit "tiers" on the account

| Tier | How common | What it is |
|---|---|---|
| **Premium minimal** (this skill) | a few per month, best performers | two-font cinematic captions, archive photos, paintings, illustrations, blue lines, graphs |
| **Explainer series** | regular | fully animated deep-navy "space" scenes: glowing orbs (pink = negative, white/blue = positive), constellations, a small title + kicker at the top, serif narration text in the lower third, a small logo. A separate style. |
| **Simple captions** | most clips | podcast clip + one line of bold white sans captions, 2–4 words, centre-low. The baseline you are trying to beat. |

## What the premium reels do (beyond the 10 principles)

**Captions on A-roll**
- Sit near the **vertical centre (≈ 50–58 %)**, over the chest, not at the bottom.
- The big word is **huge**: 55–70 % of the frame width ("not know", "a living", "happiness", "my job at").
- Small words **overlap the corner of the big word** (top-left or bottom-left), sometimes as two
  small lines (one above, one below): `how to make` / **a living** / `that would`.
- A single big word is fine when it is the whole thought: **happiness**, **wind down**.
- Numbers as **big serif in semi-transparent grey** next to a small word ("10" + `every`).
- Words write on one at a time: the next word is a blurred, faint ghost that sharpens as it is spoken.

**A-roll look**
- Dark, moody interview sets: black background with practical lights / bokeh, the speaker in black,
  a **glossy black table that reflects** him. Low key, warm skin, crushed blacks.
- Push-ins and alternating framings (wide / medium / close) instead of jump cuts.

**Personal story scenes**
- White background, **old personal photos scattered and slightly rotated** like prints on a table,
  stacked and revealed one by one, with small black captions where single words are in **accent
  blue** ("I **write** … and **teach**") and one big blue serif word below (**speak**).
- Full-screen **archive photos** (film grain, warm faded colour) with a small caption.
- **Archive film footage** (16 mm look, warm, grain) as b-roll for emotional words ("happiness").
- Literal stock b-roll for metaphors (hands holding a rosary, an empty church) with a small caption.

## What this means for the skill
- Default A-roll caption height is ~58 % (see `ARoll.tsx`), big words 104–140 px, and the
  `accent` prop colours single small words blue.
- `callout` with several `images` = the scattered personal-photo scene.
- Paintings and archive footage share the same treatment: warm, grain, vignette.
