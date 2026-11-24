# City 2 (`/demos/city-2`) — Porting Notes

- **Route / ID:** `/demos/city-2` (`p2XfxrXvx`)
- **Entry source:** `framer-source/src/rnnTUOxVq8PHuNJnW02Z-QNi-QQMH82osuPTQxAKcn0/framerusercontent.com/modules/3rO98hA3zNhU2UJEsoQr/Xcxex6Q1XdYprUuPORAw/p2XfxrXvx.js` (90 KB)
- **Closure size:** 54 resolved files (**52 to port**, 2 demo-only to strip), 36 mapped assets (~24.1 MB total — lightest full template)
- **Page heights:** Mobile 12,983 px · Tablet (1024) 10,932 px · Desktop 11,288 px

## 1. Source Graph vs City

- **Already ported for City (37 byte-identical modules):**
  - Canvas components (4): `LaZ7mwlwJ.js` (`CTA1`), `bMSELzOfJ.js` (`CTA2`), `uLaYJJx25.js` (`CTA3`), `zqB219G43.js` (`CTAInstagram`)
  - Core code components (7): `Audio.js`, `Badge.js` (`withoutFramerBadge`), `Combined.js` (`withoutFramerUI`), `Countdown.js`, `SlideShow.js`, `Slider.js`, `SmoothScroll_Prod.js`
  - Shared utilities & vendor (26): `UsePageVisibility.js`, `OIjZRBmWDcIE2B6qgG1j/*` (17), `@motionone/*` + `hey-listen` + `tslib` + `lenis.mjs` (8)
- **Shared with other templates, NOT City (12 byte-identical modules — City-2/Meenaya/Raabta fork of City's canvas kit):**
  - `ATw0jP31y.js` (`BrideSFamilyNames`, `[699c3447b3]`) — shared with `ayodhya`, `meenaya`, `raabta`
  - `Xr_Hx494q.js` (`GroomSFamilyNames`, `[18c961ac9c]`) — shared with `ayodhya`, `meenaya`, `raabta`
  - `zy6YBh8Kk.js` (`BrideGroom`, `[c9f9428614]`) — shared with `ayodhya`, `meenaya`, `raabta`
  - `EZuXxhgL1.js` (`Button`, `[ee5a0dec5e]`) — shared with `meenaya`, `raabta`
  - `EwMieS7LX.js` (`CoupleSMessage`, `[a1ed64d028]`) — shared with `meenaya`, `raabta`
  - `OsVK1nfP_.js` (`ThingToKnowInfo`, `[47e90791fc]`) — shared with `meenaya`, `raabta`
  - `LLOdYO6e3.js` (`sharedStyle`, `[c34d36a06f]`) — shared with `meenaya`, `raabta`
  - `QgMbyvyd3.js` (`JoinUs`, `[c118444836]`) — shared with `ayodhya`, `meenaya`
  - `YR50a2vE3.js` (`Mantra2`, `[441fdb80dc]`) — shared with `ayodhya`, `meenaya`
  - `WI5oxQl6s.js` (`EventCard`, `[e1bb2c933e]`) — shared with `meenaya`
  - `a_Q6oz22n.js` (`Mirror`, `[1f1b28153a]`) — shared with `raabta`
  - `siteMetadata.js` (`[2a622453b5]`) — shared with 9 other templates
- **Unique to City 2 (only 2 non-page modules!):**
  - `k93GxDdn1.js` (`CoupleSNames3`, canvas component, 11.2 KB, `[c9ddea60c2]`)
  - `p2XfxrXvx.js` (`metadataProvider`, metadata, 1.2 KB)

## 2. Framer Shim APIs Beyond City

- **Added vs City:** None.
- **City APIs unused here (1):** `runTasksWithYield`.

## 3. Special Effects, Scripts & Fonts

- **Hero vintage-car drive-in & drive-away:** No lantern stack; instead the teal `"SAVE THE DATE"` Mercedes drives in on load (`x: -920, y: 340, scale: 2 → rest`; spring stiffness 70, damping 53, mass 1.6) and drives away on scroll (`scrollTransform` ×5, `styleAppear` ×8, `parallax` ×1).
- **Sticky stacks (11–14 sticky rules):** Vintage cars overlap band transitions; sticky ring CTAs (`CTA1`/`CTA2`/`CTA3`/`CTAInstagram`) linger over scroll spacers just like City.
- **Loops:** 1 page-level loop (music toggle scale pulse) + CTA ring pulse inside `Button` (`EZuXxhgL1.js`).
- **Smooth scroll:** `SmoothScroll_Prod` (Lenis) intensity `20` (phone) / `17` (desktop/tablet).
- **No particles, no WebGL shaders, no Video, no RTL.**
- **Scripts & fonts:** Devanagari mantra `"ॐ श्री गणेशाय नम"` in `Gotu`. Families identical to City: `Yaldevi`, `Cormorant`, `Cormorant Upright`, `Cormorant Infant`, `Aboreto`, `Gotu`, `Manrope` (Buy pill only).

## 4. Breakpoints & Extra Media Queries

- Standard 3 Framer breakpoints (same thresholds as City):
  - Desktop `140rle5`: `(min-width: 1200px)`
  - Tablet `17nwvis`: `(min-width: 810px) and (max-width: 1199.98px)`
  - Phone `5yvtkz`: `(max-width: 809.98px)`
- No extra custom breakpoint widths.

## 5. Demo-Only Nodes & Links to Strip

- **Files to strip (2):** `KHQgVYK_f.js` (`Watermark`), `LpQMHSxlP.js` (`FloatingButton`).
- **Page nodes to strip (12):** Watermark instances/containers and `Buy button stack` / `FloatingButton`.
- **Demo-only links:** `https://rzp.io/rzp/city2`, `https://missingpieceinvites.com`, and typo link `https://missingpiecevites.com` on the Map CTA (strip/neutralize vendor links per `DESIGN.md`).

## 6. Known Original Bugs (Preserve vs Skip)

- **Skip (demo-only):** Typo domain `https://missingpiecevites.com` on the Map CTA (vendor placeholder link anyway).
- **Preserve (part of original look/copy):**
  - Text-only cream arch event cards (no ceremony paintings, unlike City).
  - Devanagari mantra without visarga (`"ॐ श्री गणेशाय नम"`), countdown at `00:00:00:00`.

## 7. Reference Captures Available

- **Status:** **COMPLETE** (E1 + E2 + E3 all present in `templates/city-2/screenshots/reference/`).
  - Breakpoints: `1024x768` (15 segments + contact sheet), `breakpoints.json`
  - Style oracles: `390`, `1024`, `1440`
  - Intro timeline: `intro/390` (62 frames), `intro/1440` (62 frames)
  - Interactions: 33 captures
  - E2 scroll frames: `scroll/390` (101), `scroll/1024` (85), `scroll/1440` (87)
  - E3 videos: `scrollthrough-390.webm`, `scrollthrough-1440.webm`

## 8. Porting Risk & Suggested Order

- **Risk:** **Low** — zero new shim APIs, only 2 unique files, lightest full asset payload (24 MB), and directly unlocks 12 shared modules for `meenaya`, `raabta`, and `ayodhya`.
- **Suggested order:** **Phase 3, first template (Worker 1)** — fastest win after City and unblocks the entire City-2/Meenaya/Raabta cluster.
