# Modern Wave 1 — Actionable Craft Tips

_Design-critic playbook for **Stories**, **Monogram**, and **Weekend** (`2026-11-27`). Grounded in [`05-modern-wave1-brief.md`](../../plan/05-modern-wave1-brief.md), [`modern.md`](../new-concepts/modern.md), `src/originals/core/fonts/langFonts.ts`, and our quality benchmark `src/originals/opening-credits/`._

> **Shared bar across all three:** Modern, sincere, and premium — never generic, never heritage-cliché, never gimmicky. Pass the two-generation test: a couple chooses it for their most important day, and parents proudly forward it on WhatsApp. Never reuse the Tana Bana / Vachan hero photo, never put CSS `letter-spacing` or per-letter splits on Devanagari, and keep all three routes fast on budget 4G Android.

---

## 1. Stories _(Vertical Tap-Through Celebration)_

### Story-Engine UX (Tap Zones, Hold-to-Pause, Progress Timing)

1. **Split tap zones cleanly at 32% / 68% with strict interactive exclusions.**
   - Right `68%` advances to the next chapter; left `32%` restarts the current chapter if a video has played `> 2 s`, otherwise steps back.
   - Distinguish taps (`duration < 180 ms` and pointer travel `< 10 px`) from holds and swipes on `pointerdown`/`pointerup`, and ignore events originating inside `button, a, input, [role="dialog"], [data-story-interactive]` so tapping `Map`, `.ics`, `RSVP`, `Sound`, or `EN | हि | मर` never skips a slide.
2. **Make hold-to-pause feel native without fighting iOS/Android long-press menus.**
   - Set `-webkit-touch-callout: none; user-select: none` on the story media canvas and `touch-action: pan-y` (or controlled pointer handling) so holding `> 180 ms` cleanly pauses both `<video>` and progress without triggering browser "Save Image" popups.
   - Softly dim non-essential chrome (`opacity: 0.25`) after `350 ms` of hold so guests can admire portraits cleanly; resume immediately on `pointerup` / `pointercancel`. Always keep an explicit `≥ 44×44 px` **Play / Pause** button in the top bar for accessibility.
3. **Never rip addresses or RSVP details away with auto-advance.**
   - Animate the active top progress segment strictly on the GPU via `transform: scaleX()` from `transform-origin: left` (never `width`), pinned at `top: calc(env(safe-area-inset-top) + 12px)` at `2.5 px` height.
   - Auto-advance **only** on visual chapters (`Couple`, `Our Story`, `Gallery` — `6 s` stills, `8–10 s` video). **Hard-hold** at `100%` (subtle pulse on the right edge) on `Families`, every `Event` chapter, `Venue/Travel`, and `RSVP` so elders never lose an address mid-read. Under `prefers-reduced-motion: reduce`, disable auto-advance globally.
4. **Lock viewport height to `100dvh` / `100svh` for WhatsApp in-app WebView.**
   - Never use raw `100vh` for full-screen story slides — iOS Safari and WhatsApp's in-app browser toolbar will clip the bottom CTA bar. Use `height: 100svh; height: 100dvh;` with `padding-bottom: calc(env(safe-area-inset-bottom) + 16px)` and verify that captions + 3-pill bars (`Map`, `.ics`, `Details ↑`) never collide at `390×844` or shorter Android viewports.
5. **Strip every trace of social-media noise; let editorial scrims carry legibility.**
   - No `@handles`, emoji reactions, countdown stickers, or fake Instagram borders. Use a calibrated 3-stop bottom-weighted scrim (`rgba(14,13,12,0.42)` top → `0.06` mid → `0.82` bottom) so faces stay luminous in the upper/middle frame (`object-position` driven by each asset's focal point) while `#F7F3EC` ivory captions clear `≥ 7:1` contrast.
6. **Build a real Desktop `≥ 768 px` theatre stage — never stretch 9:16.**
   - Centre a `9:16` frame (`max-height: 90vh; aspect-ratio: 9/16; border-radius: 24px; border: 1px solid rgba(255,255,255,0.12)`) over a pre-generated tiny `64 px` blurred ambient canvas (zero live `backdrop-filter: blur(48px)` over video). Flank with `48×48 px` arrows, full keyboard nav (`ArrowLeft`/`ArrowRight`/`Space`/`Escape`), and a quiet right-hand Chapter Rail.
7. **Give "View as one page" Elder Mode and Families Chapter 2 first-class craft.**
   - Put Families & Elders immediately after the Cover (Chapter 2) in serene, generous type.
   - Make `"View as one page"` (`?view=page` / `?elder=1`) unroll every invited chapter into a calm, high-contrast warm-linen document (`#FAF7F2` ground, `#1A1714` ink, `≥ 18 px` body, `≥ 48 px` buttons, static photos, one-tap WhatsApp RSVP) while preserving RSVP state if toggled back.

### Video-Loop Compression, Preloading on 4G & Bilingual Discipline

8. **Encode tight 9:16 silent loops (`≤ 600 KB`, hard cap `750 KB`) with exact-match AVIF posters.**
   - Target `540×960` at `24 fps`, `3–5 s` seamless loops, stripped audio (`-an`, saves ~25–30%), H.264 Main/High `yuv420p` with `-movflags +faststart` (`CRF 28–30`), plus optional VP9 WebM secondary source:
     ```sh
     ffmpeg -i in.mp4 -an -vf "scale=540:960:force_original_aspect_ratio=increase,crop=540:960,fps=24" \
       -c:v libx264 -profile:v main -pix_fmt yuv420p -crf 29 -preset slow -movflags +faststart out.mp4
     ```
   - Export frame 0 as a `≤ 55 KB` AVIF poster (`fetchpriority="high"` on Chapter 0) so LCP lands `< 1.8 s` before video bytes arrive.
9. **Pool hardware decoders: mount `<video>` only for chapter `i` and `i + 1`.**
   - Budget Android WebViews (Redmi/Vivo) hit black frames when >3–4 hardware video decoders stay resident. Render lightweight AVIF posters (`≤ 45 KB`) for all other slides; for chapters `< i - 1`, call `video.pause(); video.removeAttribute("src"); video.load()`.
   - When `navigator.connection?.saveData`, `effectiveType` is `2g`/`slow-2g`, `prefers-reduced-motion: reduce`, or buffering stalls `> 1.2 s`, stay seamlessly on the AVIF poster with GPU Ken Burns `scale(1 → 1.055)` — zero spinners, zero blank frames.
10. **Keep Devanagari/Marathi crisp and unclipped inside vertical cards.**
    - Declare explicit `en`, `hi`, and `mr` stacks via `useLangFonts` (`Instrument Serif` + `Plus Jakarta Sans` for `en`; `Noto Serif Devanagari` + `Mukta` for `hi`/`mr` under `lang="mr"`).
    - Zero `letter-spacing` or character splitting on Indic text; use whole-line `14 px` upward caption reveals (`cubic-bezier(0.22, 1, 0.36, 1)`) and `line-height: 1.35+` with top padding inside any `overflow: hidden` mask so upper _matras_ (`ि`, `ी`, `े`, `ै`) never clip.

### Stories Reference Links

- Google Web Stories (tap-zone ergonomics & segmented progress bar spec): <https://stories.google/>
- Spotify Wrapped (full-bleed 9:16 editorial pacing & shareable finale): <https://www.spotify.com/wrapped/>
- House on the Clouds (contemporary Indian candid grading & rhythm): <https://houseontheclouds.in/>
- web.dev — Fast Playback with Video Preload & `playsinline`: <https://web.dev/articles/fast-playback-with-preload>
- MDN — `NetworkInformation.saveData` & adaptive media loading: <https://developer.mozilla.org/en-US/docs/Web/API/NetworkInformation/saveData>

---

## 2. Monogram _(The Couple as a Modern Fashion House)_

### Monogram Typography Rules (Latin + Devanagari/Marathi)

1. **Classify Latin initial geometry instead of one-size-fits-all stacking.**
   - Bucket `A–Z` into **Diagonal/Triangular** (`A, K, M, N, V, W, X, Y, Z`), **Curved/Bowl** (`B, C, D, G, O, P, Q, R, S, U`), and **Vertical/Open** (`E, F, H, I, J, L, T`).
   - Auto-select **Interlock Axis** for mixed/diagonal pairs (`K+S`, `A+V`), **Diagonal Seal** (`I₁ / I₂` across a `1 px` `45°` hairline slash + `27` corner stamp) for identical initials (`A+A`, `S+S`) or stiff vertical pairs (`I+L`, `H+T`), and **Rule & Counter** (`I₁ | I₂`) for ultra-minimal Aesop styling.
2. **Use an optical kerning lookup + SVG knockout halo where Latin strokes cross.**
   - Apply pair-specific tightening (`-0.06em` to `-0.14em` for `A+V`, `L+A`, `T+A`, `P+A`, `W+M`, `Q+J`) and subtle vertical offset (`+0.12em` on `I₂`) in Interlock mode.
   - Protect crossing serifs with a `3 px` canvas-coloured knockout stroke via SVG `paint-order: stroke fill` so the lockup reads like engraved luxury stationery (`Smythson` / `Rimowa`) rather than colliding letters.
3. **Never extract Devanagari initials with `name[0]` — segment full _aksharas_.**
   - Use `Intl.Segmenter(lang, { granularity: "grapheme" })` plus virama (`्`, `U+094D`) conjunct continuation so `काव्या` → `का`, `सिद्धार्थ` → `सि`, `श्रीया` → `श्री`, `प्रिया` → `प्रि` (allow an optional `InviteConfig` override for bare consonants like `क` + `स`).
   - Never apply Latin knockout overlap or CSS `letter-spacing` to Devanagari glyphs.
4. **Unify Devanagari pairs along an extended _shirorekha_ rail — or switch to Vertical Seal.**
   - For standard pairs, align both _aksharas_ on a shared baseline beneath a clean `1.5 px` extended horizontal _shirorekha_ rule, separated by a centred geometric _bindu_ (`·`) or fine vertical _danda_ (`।`), gliding inward along that rail.
   - Whenever either _akshara_ carries tall/wide _matras_ or stacked conjuncts (`ि`+`ी`, `श्र`+`क्ष`), switch automatically to **Vertical Seal** (`Akshara₁` above a `1 px` hairline rule, `Akshara₂` below, `line-height: 1.45`) under `lang="mr"` with `Tiro Devanagari Marathi` or `Noto Serif Devanagari`.
5. **Verify a 12-pair visual matrix at both `140 px` hero scale and `28 px` header crest scale.**
   - Thin hairlines (`1 px` in a `200×200` viewBox) vanish when scaled down to `28 px`. Use `vector-effect: non-scaling-stroke` (or slightly bolder crest stroke weights) and test `K+S`, `A+A`, `W+M`, `I+L`, `का+सि`, and `श्री+प्रि` at both scales so the pinned header crest stays razor-sharp.
6. **Make the keepsake SVG/PNG export genuinely print-ready.**
   - Render the locked monogram as deterministic inline `<svg>` with explicit dimensions and wait for `document.fonts.ready` before drawing to an offscreen `2048×2048` canvas for transparent PNG export (avoiding blank fallback-serif exports).

### Kinetic Type Performance & Fashion-House Art Direction

7. **Drive the hero kinetic lock-up strictly on compositor properties (`translate3d`, `scale`, `opacity`).**
   - Glide `I₁` and `I₂` inward (`±32vw → 0`) via native CSS `animation-timeline: scroll()` / `view-timeline` with core `useScrollProgress` `--p` fallback, and animate the ligature hairline via `transform: scaleX(0 → 1)` over the final `25%` of the hero track.
   - Never animate `left`, `margin`, `width`, `font-size`, or `letter-spacing` on scroll, and never leave `will-change: transform` permanently on huge off-screen containers.
8. **Lock variable-font axes per role instead of animating `font-variation-settings` every frame.**
   - Self-host `Fraunces` Latin WOFF2 (`~38 KB`, `font-display: swap`) + `DM Sans` (`~26 KB`), and lazy-load `Tiro Devanagari Marathi` / `Noto Sans Devanagari` when `hi`/`mr` is active.
   - Set static optical-size styling (`font-variation-settings: "opsz" 144, "SOFT" 40` for monumental hero initials; `"opsz" 24` for the miniature header crest) — animating variable axes per scroll frame causes expensive glyph re-rasterisation and jank on ₹10–12K Android GPUs.
9. **Protect the hero portrait & execute a clean header-crest handoff.**
   - Keep the couple's faces in the centred `3:4` portrait cleanly legible both at `--p = 0` (split initials) and `--p = 1` (locked crest) — never let giant solid initials stamp across eyes or smiles.
   - Crossfade smoothly into the permanent miniature crest in the sticky header at `--p ≥ 0.92` with zero CLS (`0.00`). Under `prefers-reduced-motion: reduce`, render the monogram pre-locked above the fold.
10. **Hold strict Jacquemus / Aesop editorial restraint across colour-blocked bands.**
    - Let bone (`#F6F2EB`), warm sand (`#EAE2D6`), muted saffron (`#E8D6B3`), deep olive (`#223026`), and espresso (`#191715`) carry the schedule rhythm with `1 px` hairlines (`rgba(24,22,20,0.14)`), generous asymmetric margins, and monospace plate numbers (`FIG. 01–08`).
    - Never place sacred ritual ceremonies (Pheras, Anand Karaj, Nikah) on pure-black bands; never add SaaS status pills, rounded drop-shadow cards, or decorative gold flourishes.

### Monogram Reference Links

- Jacquemus (bold colour-blocking & sculptural fashion-house restraint): <https://www.jacquemus.com/>
- Aesop (architectural hairline grids & calm editorial hierarchy): <https://www.aesop.com/>
- Rimowa (kinetic emblem craft & engineered typographic luxury): <https://www.rimowa.com/>
- MDN — CSS Scroll-Driven Animations (`animation-timeline`, `view-timeline`): <https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations>
- MDN — `Intl.Segmenter` (grapheme-safe Indic text segmentation): <https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter>
- web.dev — Variable Fonts & Rendering Performance: <https://web.dev/articles/variable-fonts>

---

## 3. Weekend _(Boutique Hospitality & Day-to-Night Horizon)_

### Hospitality-Brand Art Direction

1. **Write the complete spec at the top of `README.md` before coding.**
   - `modern.md` only has a concise brief for Weekend. Lock the full section-by-section narrative (8–10 sections), typographic hierarchy, exact Day 01 / Day 02 / Day 03 colour tokens, photography plan, and motion choreography in `src/originals/weekend/README.md` first so every screen speaks one cohesive hospitality language.
2. **Channel Aman & Riley & Grey: architectural calm, generous whitespace, zero hotel-booking clutter.**
   - Lead with sunlit editorial photography, refined serif titles, calm sans body (`≥ 17–18 px` for elders), quiet tracked uppercase section eyebrows (`DAY 02 · CELEBRATION`), and `1 px` warm-stone dividers.
   - Never use SaaS dashboard cards, heavy drop shadows, cute suitcase/plane clipart, or cramped travel-agency badges. Every screen should feel like a printed card slipped onto a linen bedside table at Amanbagh.
3. **Elevate _Atithi Devo Bhava_ through warm family hospitality right below the hero.**
   - Place both families' welcome note and blessings prominently above the schedule (never buried in the footer) so parents immediately recognise warmth and dignity.
   - Group practical out-of-town guest care cleanly: shuttle windows, hotel room-block codes (with one-tap copy), nearest airport transit time, expected weather, hospitality desk WhatsApp, and dress-code fabric strips alongside every ceremony's `.ics` + Google Maps buttons.
4. **Keep the live status ribbon understated and offline-resilient.**
   - Render `Udaipur · Expected 24°C · 14 Days Away` in hairline tabular numerals (`IBM Plex Mono` or `tabular-nums` sans) from couple config + local clock countdown (with automatic before / wedding-day / married-N-days states). Never fetch flaky third-party weather APIs that fail or flash error states in WhatsApp WebView.
5. **Give Weekend its own sunlit lead portrait and bright editorial photo grade.**
   - Pick a fresh lead image from `originals/research/assets/shootout/agy-work-oc/` (never the Tana Bana / Vachan hero) and grade photos with warm sunlit highlights and soft linen shadows — opposite Opening Credits' dark tungsten look. Ensure faces stay clean and well-lit with zero murky green/grey overlays.

### Day-to-Night Palette Interpolation & Multi-Day UX

6. **Interpolate the 3 horizon atmospheres in perceptual `oklch` space so transitions never turn muddy.**
   - Anchor three distinct, refined temperatures:
     - **Day 01 · Arrival (Morning Linen):** `--bg: #F7F3EC`, `--surface: #FFFFFF`, `--ink: #1D1916`, `--muted: #665E56`, `--accent: #9E6B47`
     - **Day 02 · Celebration (Golden-Hour Sandstone):** `--bg: #EFE4D4`, `--surface: #F8F1E7`, `--ink: #221B15`, `--muted: #685B4E`, `--accent: #B36A3C`
     - **Day 03 · Farewell / Evening (Evening Espresso):** `--bg: #1C1917`, `--surface: #26221F`, `--ink: #F5EFE6`, `--muted: #B6ADA2`, `--accent: #D6B47C`
   - When crossfading or interpolating between stops (e.g., via `color-mix(in oklch, ...)` or coordinated root CSS custom properties with `transition: background-color 550ms cubic-bezier(0.22, 1, 0.36, 1), color 550ms cubic-bezier(0.22, 1, 0.36, 1), border-color 550ms`), keep chroma gentle so linen → sandstone → espresso feels like natural twilight settling over Udaipur stone rather than a jarring dark-mode toggle.
7. **Audit contrast and every semantic token across all three horizon states.**
   - Switching to **Day 03 Evening Espresso** must flip every hairline (`rgba(245,239,230,0.14)`), subtle pill fill, dress-code swatch ring, RSVP input border, and photo scrim automatically — never leave dark `#1D1916` text, faint `#665E56` labels, or harsh bright-white form boxes stranded on `#1C1917`. Target `≥ 7:1` for body copy and `≥ 4.5:1` for muted metadata in all three states.
8. **Design the 3-Day Horizon Switcher as a tactile architectural tab rail scoped by `?g=<token>`.**
   - Implement proper `role="tablist"` / `role="tab"` (`aria-selected`, keyboard `ArrowLeft`/`ArrowRight`, `≥ 44 px` tap height) with a subtle GPU-translated underline/pill indicator (`transform: translateX()`).
   - Respect household event filtering (`?g=<token>`): if a guest family is invited only to Day 2 & Day 3, hide uninvited days gracefully and default the active tab to their first invited day — never render an empty day panel.
9. **Keep motion calm, compositor-only, and elder-safe.**
   - Pair the horizon temperature shift with crisp `280 ms` ceremony-list fades (`opacity` + `8 px` `translateY`), lazy `IntersectionObserver` section entrances, and subtle `18–20 s` ambient photo drift inside core `LoopZone`s (paused off-screen). Avoid animating `box-shadow`, `backdrop-filter`, or heavy gradients; under `prefers-reduced-motion: reduce`, make day switches crisp instant colour updates.
10. **Verify bilingual EN / HI / MR hospitality copy and Marathi `locl` fonts at 390 px.**
    - Declare explicit `en`, `hi`, and `mr` stacks in `useLangFonts` using verified `MARATHI_FONTS` (`Tiro Devanagari Marathi` or `Noto Serif Devanagari` for display + `Mukta` or `Noto Sans Devanagari` for body).
    - Zero `letter-spacing` on Devanagari; test the 3-day switcher labels (`दिन 01` / `दिवस 01`) and status ribbon at `390 px` so nothing wraps onto 3 awkward lines or overflows horizontally.

### Weekend Reference Links

- Aman Resorts (sunlit cream editorial grids, serene hospitality pacing & photography): <https://www.aman.com/>
- Riley & Grey (luxury minimalist wedding hospitality UX & multi-day itinerary clarity): <https://www.rileygrey.com/>
- Weekend Max Mara Holiday Edit — Awwwards SOTD (sunlit destination palette shifts & lookbook rhythm): <https://www.awwwards.com/sites/weekend-max-mara-holiday-edit>
- MDN — `color-mix()` & OKLCH perceptual colour interpolation: <https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/color-mix>
- Evil Martians — OKLCH in CSS (why perceptual lightness keeps light-to-dark transitions clean): <https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl>
