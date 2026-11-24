# Save the Date — City 2 (`/demos/savethedate-city2`) — Porting Notes

- **Route / ID:** `/demos/savethedate-city2` (`AiXqSsjUI`)
- **Entry source:** `framer-source/src/fuKaX0xNTpfD20C0tbLCacIHnDkaOiy8nYJMUcwcyJM/framerusercontent.com/modules/cozsW6wVCyfgbxa0tskv/Y23KzZPih9QlziannV6e/AiXqSsjUI.js` (47 KB — smallest page in the repo)
- **Closure size:** 13 resolved files (**11 to port**, 2 demo-only to strip), 12 mapped assets (~13.2 MB total — smallest template overall)
- **Page heights:** Mobile 5,438 px · Tablet (1024) 3,629 px · Desktop 4,389 px

## 1. Source Graph vs City

- **Already ported for City (5 byte-identical modules):**
  - Core code components (4): `Badge.js` (`withoutFramerBadge`), `Combined.js` (`withoutFramerUI` ×2 hashes), `SmoothScroll_Prod.js`
  - Vendor (1): `lenis.mjs`
  - _(Note: NO `Audio.js`, NO `Countdown.js`, NO `SlideShow.js`, NO `Slider.js`, NO `OIjZRBmWDcIE2B6qgG1j/*`, NO `@motionone/*`!)_
- **Shared with other templates, NOT City (1 module):**
  - `siteMetadata.js` (`[2a622453b5]`) — shared with 9 other templates
- **Unique to Save the Date (4 non-page modules):**
  - `jd8hscT2D.js` (`EventCard2`, canvas component, 17.8 KB, `[a8af9063af]`)
  - `waLOL4EMC.js` (`CoupleSNames4`, canvas component, 12.0 KB, `[a6db3a6bf6]`)
  - `IV16t0P77.js` (`sharedStyle`, CSS, 4.7 KB, `[20f44644a1]`)
  - `AiXqSsjUI.js` (`metadataProvider`, metadata, 1.0 KB)

## 2. Framer Shim APIs Beyond City

- **Added vs City:** None.
- **City APIs unused here (8):** `Color`, `MotionValue`, `RenderTarget`, `SmartComponentScopedContainer`, `animate`, `motionValue`, `runTasksWithYield`, `useIsInCurrentNavigationTarget`. (Smallest shim footprint of all 14 templates: 28 APIs total.)

## 3. Special Effects, Scripts & Fonts

- **Hero & footer vintage car animations (reused from `city-2`):**
  - Hero car drive-in on load (`x: -920, y: 340, scale: 2 → rest`; spring stiffness 70, damping 53, mass 1.6) and drive-away on scroll (`→ x: 911, y: -16, scale: 0.2`; 1 `scrollTransform`, 1 `parallax`, 1 `appear`).
  - Footer car arrives on in-view (`scale: 0.13, x: 560, y: -100 → rest`; spring stiffness 34, damping 103, mass 14.1; replays — `styleAppear` ×3).
- **Sticky stacks (5–6 sticky rules):** Hero/footer pins and demo overlays.
- **Smooth scroll:** `SmoothScroll_Prod` (Lenis) intensity `20` (phone) / `16` (desktop/tablet).
- **No Audio/music, no Countdown, no SlideShow, no RSVP/Map/Instagram CTAs, no loops, no particles, no shaders, no lanterns, no Video, no RTL.**
- **Scripts & fonts:** Latin only (no Devanagari/Gurmukhi/Arabic). Families: `Cormorant`, `Aboreto`, `Manrope` (Buy pill only).

## 4. Breakpoints & Extra Media Queries

- Standard 3 Framer page breakpoints:
  - Desktop `19iovep`: `(min-width: 1200px)`
  - Tablet `4ksu2c`: `(min-width: 810px) and (max-width: 1199.98px)`
  - Phone `jwicln`: `(max-width: 809.98px)`
- **Extra CSS text-style media queries** (from `IV16t0P77.js`, `.framer-styles-preset-1fauano`):
  - `@media (max-width:1199px) and (min-width:810px)` and `@media (max-width:809px) and (min-width:0)` (captured at `700x844` and `1024x768` in reference breakpoints).

## 5. Demo-Only Nodes & Links to Strip

- **Files to strip (2):** `KHQgVYK_f.js` (`Watermark`), `LpQMHSxlP.js` (`FloatingButton`, uses `"Buy button - 1999"` variant + dormant 45-country currency price table).
- **Page nodes to strip (11):** Watermark overlays and `Buy button stack` / `FloatingButton`.
- **Demo-only links:** `https://rzp.io/rzp/savethedatecity2`.

## 6. Known Original Bugs (Preserve vs Skip)

- **Skip (demo-only):** Dormant 45-country currency price table on `FloatingButton` — stripped with Buy pill.
- **Preserve (part of original look/copy — DO NOT FIX):**
  - Heading typo `"SAVE THE DATE / FOR THE FOLLWING EVENTS"` (missing `"O"` in FOLLOWING).
  - Card 1 (Mehendi) time field reads `"Dinner"` with an empty venue.

## 7. Reference Captures Available

- **Status:** **INCOMPLETE — missing ALL E2 scroll frames and E3 scrollthrough videos!**
  - Present: Breakpoints `700x844` (7 segs), `1024x768` (5 segs), `breakpoints.json`; Style oracles `390`, `1024`, `1440`; Intro `intro/390` (62), `intro/1440` (62); Interactions (5).
  - **Missing:** `scroll/390`, `scroll/1024`, `scroll/1440`, `scrollthrough-390.webm`, `scrollthrough-1440.webm`.
  - **Action before Phase 3/4 verification:** run `research/missingpieceinvites/_scripts/worker3/capture_reference.py --slugs savethedate-city2` (without `--quick`).

## 8. Porting Risk & Suggested Order

- **Risk:** **Low** — tiniest template by far (47 KB page, 11 files to port, 12 assets, 0 audio/countdown/slideshow). Only blocker for full visual sign-off is generating its deferred E2/E3 captures.
- **Suggested order:** **Phase 3 (Worker 1, alongside `city-2`)** — takes minutes to port; verify breakpoints + intro immediately, then run E2/E3 scroll diff once deferred captures are captured.
