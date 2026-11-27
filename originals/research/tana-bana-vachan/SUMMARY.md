# Tana Bana & Vachan — Research Summary (Top 10 Actionable Tips Each)

_2026-11-27 · Quick-scan index for builders (`src/originals/tana-bana`, `src/originals/vachan`)._

Full guides: [`tana-bana.md`](tana-bana.md) · [`vachan.md`](vachan.md) · [`references.md`](references.md).

---

## Tana Bana — Top 10 Actionable Tips

1. **Keep zari matte & antique, never chrome yellow:** Use `#9E7432 → #CFA55B → #EDD6A3 → #8E682B` for SVG zari hairlines and borders; on tussar ivory `#F4EDE0`, darken gold text to `#5E4315`–`#8A6526` so contrast stays ≥ 7:1.
2. **Use one monochrome 10 KB CC0 weave tile across all 4 colourways:** Grab Poly Haven [`crepe_satin`](https://polyhaven.com/a/crepe_satin) or ambientCG [`Fabric082A`](https://ambientcg.com/a/Fabric082A) (CC0 1.0), desaturate + normalize to a 320 px AVIF tile in `sharp`, and layer over Banarasi Garnet (`#5A1721`), Kanjivaram Emerald (`#122823`), Kasavu Ivory (`#F7F1E4`), and Paithani Plum (`#32162B`).
3. **Zero `backdrop-filter` and zero live SVG filters:** Skip `blur()` and `<feTurbulence>` completely on silk panels; rely on directional CSS silk gradients + pre-baked micro-weave tiles so budget Android stays locked at 60 fps.
4. **Sweep metallic light with `transform: translateX()`, once on enter:** Never animate `background-position` on large containers. Use an `overflow: clip` pseudo-element translating once (`1.8 s`, `cubic-bezier(0.22, 1, 0.36, 1)`) when a section enters view.
5. **Draw the _tana_/_bana_ seam with `pathLength="1"`:** Animate `stroke-dashoffset: 1 → 0` (`1.1 s`) down the centre seam → bloom the geometric _gathbandhan_ crest → part the two silk drapes laterally via `translateX(±100%)` (`1.4 s`, overdamped cloth curve), then unmount/hide the gate so it uses zero GPU RAM during scroll.
6. **Switch to raw tussar ivory (`#F4EDE0`) for reading sections:** Keep Gate, Hero frame, Countdown, and Closing Fold in deep jewel silk, and switch Family Blessings, Itinerary, Travel, and RSVP to warm tussar ivory (`#1E1315` ink, >13:1 contrast) for instant elder approval.
7. **Keep SVG motifs strictly geometric (_chauk_, _korvai_, _muthu_):** Use 0.75–1.25 px hairline diamonds, temple-teeth border ticks, and beaded dots—zero cartoon peacocks, palaces, or clipart.
8. **Use Marathi-verified fonts (`useLangFonts`):** Pair `Prata` (note: 400 only, no italic!) + `Plus Jakarta Sans` (`en`) with `Noto Serif Devanagari` / `Tiro Devanagari Marathi` + `Noto Sans Devanagari` / `Mukta` (`hi`/`mr`). Keep `letter-spacing: 0` and `line-height >= 1.6` on Devanagari, and keep `--layout-features='*'` when subsetting.
9. **Mount below-the-fold sections after Gate Unfurl + `content-visibility: auto`:** Mirror `opening-credits` (which took TBT from 1,090 ms to 0 ms), pause idle loops off-screen via core `LoopZone`, and grade all demo photos to a shared warm velvet palette (`#1A0E10` shadows, `#F8EFE0` highlights).
10. **Ship clean CC BY 4.0 Indian classical audio today:** Use Kevin MacLeod's _Dhaka_ (sarod/dilruba/tanpura) or Samuel Corwin's _Santoor And Tabla At Assi Ghat, Varanasi_ (both CC BY 4.0, zero Content ID risk), `preload="none"`, faded in over 1.8 s on tap and credited in the Closing Fold + `CREDITS.md`.

---

## Vachan — Top 10 Actionable Tips

1. **FIX THE CONCEPT FONTS IMMEDIATELY (`Laila` & `Amita` fail Marathi):** Both failed our HarfBuzz Marathi check. Replace them with verified `MARATHI_FONTS`: `Playfair` + `Plus Jakarta Sans` (`en`), `Noto Serif Devanagari` / `Tiro Devanagari Marathi` + `Noto Sans Devanagari` / `Mukta` (`hi`/`mr`).
2. **Drive the gold acoustic filament from precomputed `peaks.json` first:** Extract a 15 Hz normalized RMS array (< 1.5 KB JSON) at build time with `ffmpeg`; interpolate against `audio.currentTime` so the filament works 100% reliably on iOS Safari & Android WhatsApp WebView where `AnalyserNode` + `MediaElementAudioSourceNode` often fails or mutes. Layer live `AnalyserNode` only as optional progressive enhancement.
3. **Render the filament as a 2-stroke inline SVG `<path>`, not `<canvas>` or `<feGaussianBlur>`:** Update a 6-point quadratic Bézier spine at 24–30 fps (back `4px` `rgba(217,178,98,0.24)` halo + core `1.2px` `#F0D9A3` stroke). Keep amplitude subtle (`±14px` max) so it feels like a resonant spun-gold thread, never a loud equaliser. Freeze straight when muted, paused, off-screen, or under `prefers-reduced-motion`.
4. **Sync vows by whole poetic phrases (`cues.json`), never per-word Indic splits:** Highlight one complete vow line at a time (`opacity 0.48 → 1.0` + thread knot glow) synced via a lightweight 15 fps `rAF` check on `audio.currentTime`. Add `<track kind="captions">` for native assistive-tech fallback.
5. **Design for muted elders first:** Always show the full vow text and elders' blessing directly on the page (never locked behind Play); include a live `aria-live="polite"` caption bar when playing and a native `<details>` **"Read full transcript"** disclosure under every voice clip. Offer equal-dignity **"Hear Their Promise"** and **"Enter Quietly"** buttons on the Gate.
6. **Label and credit every demo voice clip clearly:** For legally clean Indian-accented Hindi + English TTS use **Indic Parler-TTS** (Apache 2.0) or **Kokoro-82M** (Apache 2.0, English). If using **Edge TTS** (`en-IN-NeerjaNeural` / `hi-IN-SwaraNeural`) for rapid prototyping today, mark it `COPYRIGHTED / NON-COMMERCIAL — replace before selling` in `CREDITS.md` and show a subtle `"Demo voice preview"` badge. Never use `window.speechSynthesis`.
7. **Master demo speech warmly and blend a subtle `-18 dB` tanpura bed:** High-pass at 85 Hz, gentle low-pass at 7.8 kHz, soft compression + `-16 LUFS` loudnorm, encoded as 64 kbps AAC `.m4a` (≤ 180 KB per 20 s clip, `preload="none"`).
8. **Build Banarasi emerald silk with radial candlelight + subtle CC0 jacquard:** Layer Poly Haven [`floral_jacquard`](https://polyhaven.com/a/floral_jacquard) (CC0 1.0, desaturated 320 px AVIF tile ≤ 12 KB) at `7–9%` opacity over deep emerald-obsidian `#0C1816` with warm radial glow (`#1E3E37` + subtle `#D9B262` warmth).
9. **Gate `backdrop-filter` off budget Android:** Default `.vc-silk-card` to rich layered solid/translucent emerald (`rgba(22, 43, 39, 0.94)` with `1px` gold hairline + inset highlight), enable `backdrop-filter: blur(10px)` only under `@media (hover: hover) and (pointer: fine)`, and lock solid `#152825` in Elder Mode (`18px` body, `#F7F2E8` ink).
10. **Protect Devanagari _matras_ on gold-foil text:** Whenever applying `background-clip: text; -webkit-text-fill-color: transparent` to Hindi/Marathi headings, add `padding-block: 0.24em; line-height: 1.5; letter-spacing: 0;` so upper _matras_ and lower _ukars_ never clip! Run gold-foil sheen **once on hero entry** (never an infinite loop), and switch to solid `#F0D9A3` in Elder Mode and `forced-colors`.
