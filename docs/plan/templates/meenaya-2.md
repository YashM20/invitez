# Meenaya 2 (`/demos/meenaya-2`) — Porting Notes

- **Route / ID:** `/demos/meenaya-2` (`vuXA8JY3c`)
- **Entry source:** `framer-source/src/DoxxSk_KXwXLIn0smBTp07XIWHaZnJOlSteTAmGMO1c/framerusercontent.com/modules/7a8Yg7mZxM4Qz3z5ZVPF/MczQoSzSouTdkKI8px8Z/vuXA8JY3c.js` (102 KB)
- **Closure size:** 56 resolved files (**54 to port**, 2 demo-only to strip), 44 mapped assets (~51.3 MB total; 41.6 MB images + 7.4 MB MP3)
- **Page heights (live site incl. leaked shop footer):** Mobile 16,858 px (~15,537 px invite only) · Tablet (1024) 16,128 px · Desktop 16,064 px (~15,522 px invite only)

## 1. Source Graph vs City

- **Already ported for City (30 byte-identical modules):**
  - Core code components (5): `Audio.js`, `Combined.js` (`withoutFramerUI`), `Countdown.js`, `SlideShow.js`, `Slider.js` _(NO `SmoothScroll_Prod.js`, NO `lenis.mjs`, NO `Badge.js`)_
  - Shared utilities & vendor (25): `UsePageVisibility.js`, `OIjZRBmWDcIE2B6qgG1j/*` (17), `@motionone/*` + `hey-listen` + `tslib` (7)
- **Shared with other templates, NOT City (19 byte-identical modules — 18 already ported by `city-3`!):**
  - Shared with `city-3` & `raabta-2` (16): `ClhOBRucY.js`, `DoVf9TWIP.js`, `Fx74wAGLE.js`, `LalpB96kJ.js`, `UdyaGDSE3.js`, `br2HAvaT7.js`, `e3redO9RH.js`, `ftiPQbUw_.js`, `gqfz2vchd.js`, `j34G6PvoD.js`, `kAiZHRdIn.js`, `kDFG8xPG9.js`, `ne2YdLMMv.js`, `twZVr7RBe.js`, `ParticlesBackground_1.js` (`[ea2a62f257]`), `rwZOO6yQ4.js` (`[22473ec180]`)
  - Shared with `city-3` only (1): `J_V2gm_ky.js` (`Mantra3`, `[690c347e59]`)
  - Shared with `raabta-2` only (1): `O_RrSeicO.js` (`sharedStyle`, `[55b132b2fd]`)
  - Shared with 9 templates (1): `siteMetadata.js` (`[2a622453b5]`)
- **Unique to Meenaya 2 (only 4 non-page modules!):**
  - `B2tXiPaVB.js` (`EventCard2`, canvas component, 18.6 KB, `[ec8ddfa974]`)
  - `Y5Bz9B2FY.js` (`CoupleNames`, canvas component, 11.1 KB, `[adf68c64e4]`)
  - `xzrcXWIRo.js` (`Mirror2`, canvas component, 13.1 KB, `[5b2585a3e2]`)
  - `vuXA8JY3c.js` (`metadataProvider`, metadata, 1.1 KB)

## 2. Framer Shim APIs Beyond City

- **Added vs City (1):** `useIsStaticRenderer` (used by `ParticlesBackground_1.js` — constant `() => false`).
- **City APIs unused here (1):** `runTasksWithYield`.

## 3. Special Effects, Scripts & Fonts

- **Falling rose petals canvas (`ParticlesBackground_1.js`):** Identical props to `city-3` and `raabta-2`: `nodeId="PmDSYCcY3"`, `name="DO NOT EDIT | CHANGES IRREVERSIBLE"`, `particleCount: 60` (**Phone `FjHTM2Ghv` override: `30`**), `particleSize: 4`, `speed: 0.5`, `density: 3`, `rotationSpeed: 5`, `fadeDuration: 1`, `backgroundColor: "rgba(0, 0, 0, 0)"`, `petalImage: 0TbeToJpZ0axXLhIwO9c4AInc8.png`. Drops in from `y: -710` (6s spring). _Phase 5 TypeGPU replacement lives in `src/effects/petals/`._
- **On-load appear:** `Sky 2` opacity `0→1` (8.5s spring) sunset→day crossfade; `CoupleNames` rise from `y: 600` (5.2s spring); `Structure` gopuram+peacock garden rises and scales `1.8→1` (phone) / `1.5→1` (desktop/tablet) over 5s.
- **Sailing ships (3):** `onInView` scroll-linked sail-in (`scale: 0.6, x: +440, y: -300 → identity`) + `rotate: 0→1°` rocking loop (1s mirror, paused off-screen); total 4 loops, 6 scroll transforms, 1 parallax (`CoupleNames` speed 50).
- **Sticky stacks (12 sticky rules):** Sticky ring CTAs (`Map`, `RSVP`, `Instagram`).
- **No SmoothScroll / Lenis** — native scroll.
- **No WebGL shaders, no lanterns, no Video, no RTL.**
- **Scripts & fonts:** **No Tamil script** — only Devanagari mantra `"ॐ श्री गणेशाय नम"` in `Gotu`. Families: `Cormorant Infant`, `Cormorant Upright`, `Cormorant`, `Aboreto`, `Yaldevi`, `Gotu`, `Manrope` (Buy pill / leaked footer).

## 4. Breakpoints & Extra Media Queries

- **Page breakpoints (`vuXA8JY3c.js`, same `1400px` Desktop threshold as `city-3` / `raabta-2`):**
  - Desktop `nkfgwv`: `(min-width: 1400px)`
  - Tablet `1r8sxvb`: `(min-width: 810px) and (max-width: 1399.98px)`
  - Phone `1qvbx5z`: `(max-width: 809.98px)`
- **CRITICAL QUIRK — Leaked site Layout Template breakpoints in reference captures:**
  - On the live site, Framer accidentally attached the marketing site's Layout Template (`Section 7` white shop footer) around `/demos/meenaya-2`, which injected 3 extra breakpoint hashes (`1e77eq1` `min-width: 1094px`, `32ruxk` `810–1093.98px`, `1k1qxhe` `max-width: 809.98px`) and extra CSS media queries at `709px` / `1199px` (`.framer-w9iVa` / `.framer-59NF7`) into `rebuild/css/` and `screenshots/reference/breakpoints/` (`700x844`, `760x844`, `1024x768`, `1150x768`, `1300x800`).
  - **Confirmed from source:** `vuXA8JY3c.js` itself does **NOT** contain `Section 7` or any `1094px`/`709px` rules! Porting `vuXA8JY3c.js` naturally omits the marketing footer (which is demo-only vendor chrome anyway).
  - **Verification caveat:** When running `scripts/verify.ts` against `meenaya-2`'s reference captures, clip/exclude the bottom leaked marketing footer (1,321 px on 390, 542 px on 1440) because the live reference screenshots include it!

## 5. Demo-Only Nodes & Links to Strip

- **Files to strip (2):** `KHQgVYK_f.js` (`Watermark`), `LpQMHSxlP.js` (`FloatingButton`).
- **Page nodes to strip (18):** Watermark instances/containers and `Buy button stack` / `FloatingButton`.
- **Leaked site footer (`Section 7`):** Absent from `vuXA8JY3c.js` (was injected by Framer's site layout template on live site) — do NOT recreate it.
- **Demo-only links:** `https://rzp.io/rzp/meenaaya` (wrong demo Buy link), `https://rzp.io/rzp/meenaya2`, `https://www.missingpieceinvites.com`, `https://missingpieceinvites.com` (footer credit + Instagram CTA).

## 6. Known Original Bugs (Preserve vs Skip)

- **Skip (demo-only):** Demo Buy pill linking to `rzp.io/rzp/meenaaya` instead of `meenaya2`; leaked missingpieceinvites.com marketing footer (`Section 7`); footer self-promo link.
- **Preserve (part of original look/copy):**
  - Bride spelling mismatch: `"Nithya"` in Hero vs `"Nithiya"` in Invite.
  - Date mismatch: Mehendi `"Monday, 4th Feb 2026 · 9pm"` vs others `"Friday, March 9th 2026"`.
  - Leftover `"#abkan"`, `"Bhola Bhawan"`, `"Mangni"`, Devanagari mantra without visarga, countdown at `00:00:00:00`.

## 7. Reference Captures Available

- **Status:** **COMPLETE** (E1 + E2 + E3 all present in `templates/meenaya-2/screenshots/reference/` — **note bottom height includes leaked `Section 7` marketing footer!**).
  - Breakpoints: `700x844` (21), `760x844` (21), `1024x768` (21), `1150x768` (21), `1300x800` (20) + contact sheets, `breakpoints.json`
  - Style oracles: `390`, `1024`, `1440`
  - Intro timeline: `intro/390` (62 frames), `intro/1440` (62 frames)
  - Interactions: 47 captures
  - E2 scroll frames: `scroll/390` (133), `scroll/1024` (127), `scroll/1440` (125)
  - E3 videos: `scrollthrough-390.webm`, `scrollthrough-1440.webm`

## 8. Porting Risk & Suggested Order

- **Risk:** **Low–Medium** — after `city-3` is ported, **48 of 53 non-page files are already ported** (only 4 unique files + `O_RrSeicO.js`). Main gotcha is handling the leaked marketing footer offset during visual diff verification against reference captures.
- **Suggested order:** **Batch 1 (Worker 2, immediately after `city-3`)** — maximizes reuse of the 18 shared `city-3` modules and already has full reference captures.
