# Style guide

Everything here is already encoded in `remotion/src/theme.ts`. Change tokens there, not in scenes.

## Format
- 1080 × 1920, 30 fps, H.264, ~30–90 s.
- Safe area: keep text inside x 8 %–92 %, y 12 %–80 % (platform UI covers the bottom ~18 % and the right edge).

## Colour
| Token | Hex | Use |
|---|---|---|
| Accent blue | `#0734EB` | lines, illustrations, quote backgrounds, highlight boxes, the graph ball (lighter `#2F5BFF` on dark) |
| Paper | `#F3F2EE` → `#EDEBE6` | light backgrounds (radial gradient, lighter in the centre) |
| Night | `#1A1A1D` → `#0A0A0B` | dark backgrounds, graph background |
| Ink | `#0B0B0C` | text on paper |
| White | `#FFFFFF` | text on dark/footage, marker dots, graph line |

The accent was sampled from reference frames (≈ rgb 7, 52, 235). It is the only saturated colour
in the whole video apart from the paintings. Paintings: keep their palette, but `saturate(0.85)`
and a touch of sepia so they sit with the paper.

## Typography

Two fonts, both free on Google Fonts:
- **Inter** – 500 for small words, 800 for big words. Tight tracking (−0.035 em) on big words.
- **Playfair Display Italic** – 700 for big "emotional" words.

### The placement logic (the most important visual rule)
1. Take the line being said. Keep it **≤ 5 words** (split longer sentences).
2. Pick the **1–2 most important words** → big (≈ 104–140 px on a 1080-wide frame).
   - Sans (Inter 800) for facts, nouns, numbers, punchy verbs: *careers.*, *world*, *the place.*
   - Serif italic (Playfair 700) for emotion, abstraction, beauty: *wind down*, *steady.*, *calling*
   - Alternate sans/serif across the video; never both in the same block.
3. The other words → small (≈ 30 % of the big size, min 40 px), Inter 500.
4. Look for the **gap** around the big word and put the small words there: above-left is the default,
   above-right when the big word is short, below-right for trailing words ("…and up **in their**").
   Small words can even sit *between* two big words ("**the** ⁽ᵃˡˡ ᵒᵛᵉʳ⁾ **place.**").
5. End statements with a period on the big word: **careers.** **steady.** — it reads as a full stop.
6. Optional: an accent-blue box behind one big word (max 1–2× per video).
7. On white backgrounds, single small words can be accent blue (`accent: ["write"]`).
8. Numbers: big serif, semi-transparent, next to a small word.

Examples observed in the style:
```
    and to have your day          go up and up in their        slow    and
   wind down                     careers.                     steady.
   (serif, above-left)          (sans, above-left + arrow)   (serif, words around)
```

## Textures
- **Paper grain** on every frame (procedural, `PaperGrain`): 0.03–0.05 on A-roll, ~0.08 on b-roll, ~0.09 on flat backgrounds, 0.16–0.18 on paintings and quote cards ("rough paper").
- **Vignette** on all footage and paintings (0.45–0.6).
- **Edge blur** on b-roll and paintings: sharp centre, blurred edges (`FocusMedia`).
- **Rough paint**: illustrations are noisy, grainy, cobalt-on-paper (duotone), with soft bleeding edges that fade into the page. Never a clean vector with a hard outline.
- **Cloth**: big blue shapes (half circles, profiles) get a soft radial gradient + glow, reading like rough fabric.

## Layout
- Centre-weighted. One focal point per frame.
- Illustrations: lower half, bleeding into the middle. Text uses the top third.
- Side scenes: image on one side (~60 % width), text centred in the other.
- Captions on A-roll: ~50–58 % of frame height (over the chest, below the face). Big words can span 55–70 % of the width. See `reel-study.md`.

## Motion
- Ease: `cubic-bezier(0.22, 1, 0.36, 1)` for everything.
- Word in: 8 frames – opacity 0→1, blur 10→0 px, y +12→0. Words stagger 3 frames.
- Scene in: 14 frames camera slide (up 18 % / sideways 35 % / zoom 1.18→1) with blur 18→0.
- Scene out: hard cut. The next entrance does the work.
- Inside a scene there is always slow movement: push-in 1.04→1.14 on paintings, 1.0→1.07 drift on b-roll, 1→1.06 breathe on illustrations, camera follow on lines and graphs.
- No bounces, no overshoot, no shakes, no spins (except slow rotating ring text).
