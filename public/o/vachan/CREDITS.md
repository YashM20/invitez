# Vachan — Asset Credits & Licences

Every external, generated, or synthesized asset used by `/o/vachan` is listed here with title,
author, source URL, licence, and replacement status (per `originals/plan/04-tana-bana-vachan-brief.md`).

---

## 1. Spoken Demo Voice Clips (clearly labelled synthetic preview)

| file | title | voice / author | source | licence & status |
| --- | --- | --- | --- | --- |
| `audio/vow-en.m4a` | Couple's Spoken Promise (English demo) | Microsoft Edge Neural TTS (`en-IN-NeerjaNeural`, `en-IN-PrabhatNeural`) via `edge-tts` | <https://github.com/rany2/edge-tts> | **COPYRIGHTED — replace before selling** (consumer TTS preview; replace with couple's own 20 s voice recording or Apache-2.0 Indic Parler-TTS before commercial sale) |
| `audio/vow-hi.m4a` | Couple's Spoken Promise (Hindi demo) | Microsoft Edge Neural TTS (`hi-IN-SwaraNeural`, `hi-IN-MadhurNeural`) via `edge-tts` | <https://github.com/rany2/edge-tts> | **COPYRIGHTED — replace before selling** (consumer TTS preview; replace with couple's own voice recording or Apache-2.0 Indic Parler-TTS before commercial sale) |
| `audio/elder-en.m4a` | Elders' Spoken Blessing (English demo) | Microsoft Edge Neural TTS (`en-IN-PrabhatNeural`) via `edge-tts` | <https://github.com/rany2/edge-tts> | **COPYRIGHTED — replace before selling** (consumer TTS preview; replace with family's real blessing or Apache-2.0 TTS before commercial sale) |
| `audio/elder-hi.m4a` | Elders' Spoken Blessing (Hindi demo) | Microsoft Edge Neural TTS (`hi-IN-MadhurNeural`) via `edge-tts` | <https://github.com/rany2/edge-tts> | **COPYRIGHTED — replace before selling** (consumer TTS preview; replace with family's real blessing or Apache-2.0 TTS before commercial sale) |
| `audio/ambient-tanpura.m4a` | Sanctuary Tanpura Drone (D–A Harmonic Bed) | Original mathematical synthesis (`ffmpeg aevalsrc`) for Vachan | `src/originals/vachan/pipeline/audio.py` | **CC0-1.0** (original, free to use) |

---

## 2. Silk & Brocade Texture

| file | title | author | source | licence |
| --- | --- | --- | --- | --- |
| `textures/silk-weave.webp` | Crepe Satin (processed emerald weave tile) | Poly Haven (Charlotte Baglioni / Poly Haven team) | <https://polyhaven.com/a/crepe_satin> | **CC0 1.0 Universal** |

---

## 3. Self-Hosted Fonts (Google Fonts, SIL OFL 1.1)

Licence texts are stored alongside the `.woff2` files in `public/o/vachan/fonts/`.

| family | author | source | licence |
| --- | --- | --- | --- |
| Playfair Display | Claus Eggers Sørensen | <https://fonts.google.com/specimen/Playfair+Display> | **SIL OFL 1.1** (`OFL-playfairdisplay.txt`) |
| Noto Serif Devanagari | Google / Monotype | <https://fonts.google.com/specimen/Noto+Serif+Devanagari> | **SIL OFL 1.1** (`OFL-notoserifdevanagari.txt`) |
| Plus Jakarta Sans | Tokotype | <https://fonts.google.com/specimen/Plus+Jakarta+Sans> | **SIL OFL 1.1** (`OFL-plusjakartasans.txt`) |
| Noto Sans Devanagari | Google / Monotype | <https://fonts.google.com/specimen/Noto+Sans+Devanagari> | **SIL OFL 1.1** (`OFL-notosansdevanagari.txt`) |

---

## 4. Placeholder Photography (to be replaced by couple photos / generated art)

All placeholder photos live in `public/o/vachan/placeholder/` (see `placeholder/PLACEHOLDERS.md` for
the full per-key table).

- **Pexels photos** (`hero`, `partner-a`, `partner-b`, `story-2`, `story-3`, `event-*`, `venue`,
  `gallery-1..6`): **Pexels License** (free to use, no attribution required; credits preserved in
  `PLACEHOLDERS.md`, authors include Gursher Gill, Tauseef Khaliq, Love Deep, The Visionary Vows,
  Ashraful Raj, Legacy Shots, Rina Islam, and Pexels contributors).
- **Project-generated demo photo** (`story-1`): `originals/research/assets/shootout/agy-plus/06-rooftop-couple.webp`,
  generated with agy (Gemini) for this project.
