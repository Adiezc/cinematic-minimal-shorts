# Art direction: paintings, footage, illustrations

## Paintings – pick by what the sentence *means*

All below are public domain (artist died > 70 years ago) and on Wikimedia Commons.
Download the largest version, crop to 9:16 around the subject, save to `public/assets/`.

| Theme | Paintings that work |
|---|---|
| love, romance, longing | Hayez – *The Kiss*; Klimt – *The Kiss*; Waterhouse – *The Lady of Shalott* |
| solitude, reflection, the future, ambition | Friedrich – *Wanderer above the Sea of Fog*; Friedrich – *Monk by the Sea*; Hammershøi interiors |
| work, labour, duty, steady life | Millet – *The Gleaners*, *The Angelus*; Van Gogh – *The Sower*; Courbet – *The Stone Breakers* |
| struggle, fighting, resistance | Delacroix – *Jacob Wrestling with the Angel*; Géricault – *The Raft of the Medusa*; Goya – *Fight with Cudgels* |
| choice, temptation, crossroads | Cole – *The Voyage of Life* series; Annibale Carracci – *The Choice of Hercules* |
| ageing, time, mortality | Cole – *The Voyage of Life: Old Age*; Böcklin – *Isle of the Dead*; Rembrandt late self-portraits |
| success, power, ego | David – *Napoleon Crossing the Alps*; Cole – *The Course of Empire: Consummation* |
| failure, collapse, starting over | Cole – *The Course of Empire: Destruction / Desolation*; Bruegel – *Fall of Icarus* |
| meaning, faith, awe | Friedrich – *Abbey among Oak Trees*; Turner – *The Fighting Temeraire*; Millet – *The Angelus* |
| happiness, family, rest | Sorolla beach scenes; Renoir – *Luncheon of the Boating Party*; Larsson interiors |
| curiosity, learning | Rembrandt – *The Anatomy Lesson*; Wright of Derby – *A Philosopher Lecturing on the Orrery* |
| anxiety, despair | Munch – *The Scream*, *Melancholy*; Friedrich – *The Sea of Ice* |
| freedom, adventure | Turner seascapes; Aivazovsky – *The Ninth Wave*; Bierstadt landscapes |

Rules: one painting per idea, the subject must be readable on a phone, avoid busy crowd scenes
unless you push in on a detail. Text goes in the painting's quiet area.

## Footage
- Pexels, Pixabay, Mixkit (free licences). Search literally: "man walking alone night", "demolition interior", "hands writing".
- Prefer slow, moody, shallow depth of field; vertical or croppable to 9:16; no logos or faces looking at camera.
- Grade is done by the component (desaturate / B&W + vignette + edge blur). Don't pre-grade.

## Illustrations (the cobalt look)
- Input: photo or cut-out of the subject on a plain light background (remove backgrounds first if needed).
- The `DuotoneImage` component makes it cobalt ink on paper with grain and bleeding edges.
- Good subjects: side profile of a head, a person seen from behind, a figure sitting/reading, hands, a brain (top-down), a chair, a door, a staircase, a single object from the story.
- If you can generate images, prompt: *"monochrome cobalt blue risograph print of <subject>, rough grainy texture, white paper background, minimal, soft bleeding edges, no text"*.
- Simple shapes (spiral, rings, half circles, lines) are drawn in code – no assets needed.

## Photos of real people
Only use photos you have rights to (the user's own, press kits that allow it, Wikimedia Commons
with a compatible licence – check and credit). Never fake a photo of a real person.

## Fonts
Inter and Playfair Display (Google Fonts, OFL). Loaded automatically by `@remotion/google-fonts`.
