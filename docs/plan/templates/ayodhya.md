# Ayodhya (`/demos/ayodhya`) — Porting Notes

- **Route / ID:** `/demos/ayodhya` (`dazcvoWKb`)
- **Entry source:** `framer-source/src/igys2CUm39kITUVt4mAiEvP2jdk8CbNQhUUMkAJn8aY/framerusercontent.com/modules/APKZN71QXS1oss0PlvF6/QUp5h6afFL7YXLvhLI6n/dazcvoWKb.js` (106 KB)
- **Closure size:** 57 resolved files (**55 to port**, 2 demo-only to strip), 51 mapped assets (~42.1 MB total; ~35 MB images + 5.3 MB MP3)
- **Page heights:** Mobile 15,822 px · Tablet (1024) 11,668 px · Desktop 11,676 px

## 1. Source Graph vs City

- **Already ported for City (32 byte-identical modules):**
  - Core code components (6): `Audio.js`, `Combined.js` (`withoutFramerUI`), `Countdown.js`, `SlideShow.js`, `Slider.js`, `SmoothScroll_Prod.js`
  - Shared utilities & vendor (26): `UsePageVisibility.js`, `OIjZRBmWDcIE2B6qgG1j/*` utils (17), `@motionone/*` + `hey-listen` + `tslib` + `lenis.mjs` (8). _(Note: does NOT use `Badge.js`.)_
- **Shared with other templates, NOT City (7 byte-identical modules):**
  - `ATw0jP31y.js` (`BrideSFamilyNames`, `[699c3447b3]`) — shared with `city-2`, `meenaya`, `raabta`
  - `Xr_Hx494q.js` (`GroomSFamilyNames`, `[18c961ac9c]`) — shared with `city-2`, `meenaya`, `raabta`
  - `zy6YBh8Kk.js` (`BrideGroom`, `[c9f9428614]`) — shared with `city-2`, `meenaya`, `raabta`
  - `QgMbyvyd3.js` (`JoinUs`, `[c118444836]`) — shared with `city-2`, `meenaya`
  - `YR50a2vE3.js` (`Mantra2`, `[441fdb80dc]`) — shared with `city-2`, `meenaya`
  - `TfVJaka8I.js` (`Message`, `[b0dc15918f]`) — shared with `beach`, `laavan`, `thalassa`
  - `siteMetadata.js` (`[2a622453b5]`) — shared with 9 other templates
- **Unique to Ayodhya (15 non-page modules):**
  - Canvas components (7, forked stems from City): `EZuXxhgL1.js` (`Button`, `[9c33953952]`), `I34x2gSub.js` (`CoupleSNames3`, `[9187d41590]`), `LaZ7mwlwJ.js` (`CTA1`, `[953c257ffb]`), `OsVK1nfP_.js` (`ThingToKnowInfo`, `[0d80b98396]`), `WI5oxQl6s.js` (`EventCard`, `[1ef44e9194]`), `lvb3P08z7.js` (`WhatsAppLink`, `[438a1e2bf3]`), `uLaYJJx25.js` (`CTA3`, `[87f9281172]`)
  - **WebGL2 shader stack (6, unique to Ayodhya across all 14 templates):** `AnimatedLiquidBackground_Prod.js` (`AnimatedGradientBackground`), `index.js` (`PVl4bshKvCOZO36e3vK1`), `index-uMsj.js@PVl4bshKvCOZO36e3vK1.js`, `shader_mount.js`, `get_shader_color_from_string.js`, `useColors.js`, **plus** transitive shader string `warp.js` (`zIDOp1iaNFIXSAIx7ljo/VX06XYWdAlD95B9usTKm/warp.js` — note: ensure `port.ts` copies `warp.js` since `index.js` re-exports `warpFragmentShader` and `PatternShapes` from it!)
  - CSS & metadata (2): `O_RrSeicO.js` (`[2603990d18]`), `dazcvoWKb.js` (`metadataProvider`)

## 2. Framer Shim APIs Beyond City

- **Added vs City (1):** `useIsStaticRenderer` (used by `AnimatedLiquidBackground_Prod.js` — constant `() => false` in our CSR shim).
- **City APIs unused here (1):** `SmartComponentScopedContainer`.

## 3. Special Effects, Scripts & Fonts

- **WebGL2 Warp Aurora Shader (`AnimatedLiquidBackground_Prod`):** Mounted **twice** (hero `nodeId="glTqJe7nO"` and footer `nodeId="gNKEkny8t"`), both with `preset="Lava"`, `colorMode="custom"`, `color1="rgb(0, 194, 194)"`, `color2="rgb(93, 255, 84)"`, `color3="rgba(194, 89, 180, 0.23)"`, `speed={40}`, `distortion={12}`, `swirl={80}`, `swirlIterations={10}`, `shape="Checks"`, `shapeSize={10}`, `softness={100}`, `proportion={35}`, `scale={1}`, `offset={0}`. Uses `useInView` to set `speed = 0` when off-screen, and WebGL2 (`#version 300 es`) `ShaderMount`. Note: also check `noise` prop (not passed, so no external noise texture).
- **Sticky & 3D perspective stacks (10–16 sticky rules):**
  - `Paper and envelope › Paper CTA`: sticky paper card slides out of a pink brocade envelope on scroll (`scrollTransform` ×2).
  - `Section 3 › Structure › Window display`: 3D CSS `perspective` room with porcelain music-box figurine reveal on scroll.
  - `WhatsAppLink` (`lvb3P08z7.js`): scroll-linked 580° medallion rotation.
- **On-load appear & parallax:** 3 page-level `data-framer-appear-id` groups (hero `y: 520→0, scale: 2→1` over 3.6s; slow 5.2s rises; 1.4s-delayed 3s group); 4 parallax layers; 1 loop (music toggle scale pulse).
- **Smooth scroll:** `SmoothScroll_Prod` (Lenis) with intensity `20` (duration 2.0s) / `0` override.
- **No particles, no lanterns, no Video, no RTL.**
- **Scripts & fonts:** Devanagari mantra `"ॐ श्री गणेशाय नम"` in `Gotu`. Families: `Cormorant Upright`, `Cormorant`, `Cormorant Infant`, `Aboreto`, `Yaldevi`, `Gotu`, `Manrope` (Buy pill only).

## 4. Breakpoints & Extra Media Queries

- Standard 3 Framer breakpoints (same thresholds as City):
  - Desktop `kzhmkl`: `(min-width: 1200px)`
  - Tablet `1re4p6l`: `(min-width: 810px) and (max-width: 1199.98px)`
  - Phone `1coqv81`: `(max-width: 809.98px)`
- No extra custom breakpoint widths (only standard `809.98` / `1199.98` / `1200` in `rebuild/css/`).

## 5. Demo-Only Nodes & Links to Strip

- **Files to strip (2):** `KHQgVYK_f.js` (`Watermark`), `LpQMHSxlP.js` (`FloatingButton`).
- **Page nodes to strip (20):** Watermark containers/instances and `Buy button stack` / `FloatingButton`.
- **Demo-only links:** `https://rzp.io/rzp/ayodhyaa`, `https://rzp.io/rzp/mountain` (wrong phone Buy link), `https://missingpieceinvites.com` (footer `Arroww` credit link "Get your wedding invite — missingpieceinvites.com" — strip/neutralize vendor link per `DESIGN.md`).

## 6. Known Original Bugs (Preserve vs Skip)

- **Skip (demo-only):** Phone Buy button points to `rzp.io/rzp/mountain` instead of `ayodhyaa` — stripped with `FloatingButton`.
- **Preserve (part of original look/copy):**
  - Devanagari mantra rendered without final visarga (`"ॐ श्री गणेशाय नम"`).
  - Generic City demo copy (`Abhishek & Kanika`, `#abkan`, `Bhola Bhawan`) and countdown at `00:00:00:00` (past date).
  - Mobile Buy pill opacity 0 quirk (irrelevant once Buy pill is stripped).

## 7. Reference Captures Available

- **Status:** **COMPLETE** (E1 + E2 + E3 all present in `templates/ayodhya/screenshots/reference/`).
  - Breakpoints: `1024x768` (16 segments + contact sheet), `breakpoints.json`
  - Style oracles: `390`, `1024`, `1440`
  - Intro timeline: `intro/390` (62 frames), `intro/1440` (62 frames)
  - Interactions: 28 captures
  - E2 scroll frames: `scroll/390` (123), `scroll/1024` (91), `scroll/1440` (91)
  - E3 videos: `scrollthrough-390.webm`, `scrollthrough-1440.webm`

## 8. Porting Risk & Suggested Order

- **Risk:** **High** — the only template with a WebGL2 shader (`AnimatedLiquidBackground_Prod` + transitive `warp.js` + `useColors.js`), plus 3D CSS `perspective` window display and envelope slide-out sticky transforms. (Note: `u_time` advances continuously in the WebGL2 aurora, so visual diffs must freeze/seed `u_time` or compare with a fixed clock just like the reference capture.)
- **Suggested order:** **Batch 1 (Worker 1, after `city-2` & `meenaya`)** — reuses the 5 shared City-2/Meenaya family components (`ATw0jP31y`, `Xr_Hx494q`, `zy6YBh8Kk`, `QgMbyvyd3`, `YR50a2vE3`) and `TfVJaka8I` from `beach`, and already has full reference captures ready.
