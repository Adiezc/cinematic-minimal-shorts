# Sound design

Do this **after picture lock**. The goal is "premium and calm": you should feel the sound more
than hear it.

## Music
- One cinematic/ambient track: soft piano, strings, felt piano, slow pads. 60–90 BPM. No vocals.
- Level: **−24 to −20 LUFS under speech** (`musicVolume` 0.08–0.15). Speech peaks around −14 LUFS integrated for the final mix.
- Start with the video; let it swell slightly on the closing quote card; end on a resolved note (fade the last 1.5 s).
- Sources: YouTube Audio Library, Pixabay Music, Uppbeat (check licence for the platform).

## SFX map
| Event | Sound | Level |
|---|---|---|
| Big word / text block appears | soft click, keyboard tick, paper tap | very low (0.25–0.4) |
| Scene entrance (camera slide) | short soft whoosh / air swipe | 0.35–0.5 |
| Graph line drawing / each step | highlighter / marker stroke, or tiny rising tick per step | 0.3–0.45 |
| Line drawing | pen-on-paper scratch, subtle | 0.25–0.35 |
| Painting reveal | low cinematic boom or soft riser into it | 0.3–0.4 |
| Callout reveal / prints dropping | paper shuffle / photo drop | 0.35 |
| Quote card | soft riser 0.5 s before, light impact on arrival | 0.35–0.45 |
| Cycling words | tiny tick per swap | 0.2–0.3 |

Rules: never stack more than two SFX in the same 200 ms; nothing louder than the voice; no cartoon
or meme sounds. Use the reference videos (if provided) to match density: count SFX per 10 s and match it.

In `edit.json`:
```json
"music": "assets/music.mp3", "musicVolume": 0.11,
"sfx": [{"file": "sfx/whoosh-soft.mp3", "at": 2.05, "volume": 0.4}]
```
Free SFX: Pixabay Sound Effects, Mixkit, freesound.org (check licence).
