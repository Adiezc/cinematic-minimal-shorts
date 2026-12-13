# Scene library

All times in `edit.json` are **seconds on the cut timeline**. Scene `start`/`end` cover the A-roll;
audio keeps playing from the A-roll underneath. Props are typed in `remotion/src/types.ts`.

---

## 1 · Captions over A-roll
**Anatomy:** graded talking head (saturate 0.78, contrast 1.06, vignette, fine grain) + one
cinematic text block at ~58 % height.
**Timing:** one block per ≤ 5-word phrase. `start` = first word, `end` = last word + ~0.15 s.
Small words appear at `smallAt`, big words at `bigAt` (seconds into the block), ideally on the spoken word.
**Use:** opening line, announcing a new idea/type, personal or emotional moments, and between
visuals so the viewer sees the face again.
```json
{"start": 0.0, "end": 1.7, "small": "there's four", "big": "career patterns", "serif": true, "bigAt": 0.45}
```

## 2 · B-roll + text — `broll`
**Anatomy:** literal footage → desaturated (or `bw`), edges blurred, dark vignette, light grain,
cinematic text on top describing the scene.
**Find footage** by literal keywords from the line (Pexels/Pixabay). Slow, moody, shallow depth of
field, people seen from behind or in silhouette work best.
```json
{"type":"broll","start":21.3,"end":24.1,"props":{"file":"assets/renovation.mp4","bw":true,
 "text":{"small":"take their career","big":"down to the studs","serif":true},"textY":52}}
```

## 3 · Painting — `painting`
**Anatomy:** classical painting, rough paper + paint texture, edge blur, vignette; text in the empty
area next to the main subject; quick camera slide-in, then a slow push toward the subject.
**Pick the painting** whose subject *is* the sentence (see `art-direction.md`). Set `focusX/focusY`
to the subject, put the text where the painting is empty (sky, wall, dark background).
```json
{"type":"painting","start":7.2,"end":10.0,"props":{"image":"assets/hayez-the-kiss.jpg","focusX":45,"focusY":38,
 "text":{"small":"I fell in love","big":"in San Diego.","serif":true},"textX":62,"textY":20}}
```

## 4 · Line + text — `line` with text stops
**Anatomy:** black (or white) paper; an accent-blue line travels; each stop is a text block that
*interrupts* the line (the line stops short, text sits in the gap, line continues). Camera follows the tip.
**Timing:** `at` of each stop = when that word is spoken.
**Use:** a chain of related words: "calling → agility → courage", "first… then… finally".
Place stops diagonally/zigzag in world pixels (first stop at 540,960) so the camera moves.

## 5 · Line + illustrations — `line` with dot/image stops
Same line, now leading to things:
- horizontal line + white **dot** at each object, text above, illustration below → items in a row
- **zigzag** + pans to objects on both sides → phases of a journey
- line rising straight **up to a subject** → "this all leads to …"
Image stops take `image` (rendered as blue duotone), `imageW/H`, `imageDx/Dy`.

## 6 · Text-centric quote — `quote`
**Anatomy:** blue (or white) rough paper, big serif “ ” around the centre, 1–3 lines written out.
**Use:** thesis line, closing line. Often the last scene of the video.

## 7 · Centre illustration — `center-illustration`
**Anatomy:** white paper; cobalt rough illustration takes the lower half and bleeds into the middle;
text in the top third. Variants: `shape: "spiral"` (drawn on), `shape: "rings"` (thin rotating
circles), any `image` (photo/cut-out → blue duotone), `cycle` (words swapping, e.g. options).
**Use:** naming one concept or archetype; a mind/brain idea; a person thinking; a cycle.
**Tip:** cut-outs of people/objects on plain backgrounds look best. Side profiles of heads,
top-down brains and thin-line circular patterns are signature choices.

## 8 · Side illustration + text — `side-illustration`
**Anatomy:** illustration on one side, text on the other; or a cloth-textured blue half circle on
the edge with words rotating around it (`halfCircle`).
**Use:** two elements at once: a person + what they believe, a cause + effect, a time span.

## 9 · Callout — `callout`
**Anatomy:** one element revealed with a rough circular wipe; label + thin hand-drawn arrow.
Several `images` = prints dropped on a table, staggered and slightly rotated.
`duotone: true` for the illustration look; default = textured B&W photo prints.
**Use:** "my dad", "the French horn", a specific person, an object in the story.

## 10 · Graph — `graph`
**Anatomy:** flat dark textured background, thin glowing grid, white line drawn by a glowing blue
ball, camera follows the ball, label with an arrow pointing to the ball.
**Presets:** `steps` (go up and up), `flat` (slow and steady), `rise`, `fall`, `zigzag`, or custom
`points`. Use `beats` (seconds, one per point) to land each step on a spoken word.
```json
{"type":"graph","start":2.1,"end":6.4,"props":{"preset":"steps","steps":5,
 "beats":[0,0.4,0.55,0.9,1.05,1.4,1.55,1.9,2.05,2.4,2.55],
 "labels":[{"point":10,"small":"go up and up in their","big":"careers."}]}}
```

---

### Rarely / never
- Split screens, picture-in-picture, emoji, stickers, meme zooms, glitch transitions, colourful
  subtitles, word-by-word karaoke highlighting, progress bars.
