# T3 & T4 — Design References & What Makes Them Feel Premium

> Links only (no images downloaded). Curated award-level sites, real-world design systems, and
> Codrops demos for **T3 · Departures** and **T4 · Constellation**, plus the concrete craft choices
> that separate museum-grade execution from novelty gimmicks.

---

## 1. T3 · Departures (Split-Flap · Swiss Transit · Aviation UI)

### Links

- **Vestaboard (physical & digital Solari board UI):** <https://www.vestaboard.com/> — gold standard
  for fixed-grid typographic restraint, solid colour-block status slats, and crisp mechanical rhythm.
- **Flighty (Apple Design Award-winning aviation UI):** <https://flighty.com/> — the modern
  benchmark for turning raw flight numbers, boarding times, gates, and route maps into warm,
  effortlessly scannable consumer luxury.
- **Swiss Federal Railways (SBB) Passenger Information System:** <https://www.sbb.ch/> &
  <https://www.awwwards.com/websites/swiss-style/> — Josef Müller-Brockmann's modular grid
  discipline: strict tabular alignment, pictogram clarity, and zero ornamental clutter.
- **Awwwards Typography & Kinetic Grid Showcase:** <https://www.awwwards.com/websites/typography/> —
  kinetic type hierarchies, monospaced timetable layouts, and dark/amber editorial grids.
- **Codrops — On-Scroll SVG Path Animations:**
  <https://github.com/codrops/OnScrollPathAnimations> &
  <https://tympanus.net/codrops/2022/06/08/how-to-animate-svg-shapes-on-scroll/> — scroll-linked
  SVG route arcs and milestone reveals.
- **Codrops — Animating SVG Text on a Path on Scroll:**
  <https://tympanus.net/codrops/2020/09/16/animating-svg-text-on-a-path-on-scroll-using-the-intersection-observer-api-and-svg-filters/>
  — relevant for circular passport seal text & route annotations.
- **Open-Source Solari Mechanics (MIT):**
  - `spite/SolariDisplay`: <https://github.com/spite/SolariDisplay>
  - `pqina/flip` (Tick): <https://github.com/pqina/flip>
  - `robonyong/react-split-flap-display`: <https://github.com/robonyong/react-split-flap-display>

### What Makes Airport / Transit Design Feel Premium (Not Cheesy)

1. **Strict tabular grid & micro-alignment:** Every flight code (`MEH 101`), time (`19:30`), and
   gate (`GATE B4`) sits on locked vertical columns with `font-variant-numeric: tabular-nums`.
   Jittering columns immediately break the illusion.
2. **Functional colour, never rainbow:** 90% matte charcoal/obsidian (`#0E1013` / `#16191F`) and
   crisp warm chalk-white (`#F4F2EC`); reserve **Solari amber / Swiss-transit yellow** (`#F5B82E`)
   strictly for live status (`BOARDING`, `FINAL CALL`), destination IATA codes, and primary CTAs.
   Keep `ON TIME` a restrained emerald (`#36B37E`).
3. **Physical hinge lighting & cadence:** On a real Solari board, the horizontal split line is a
   hairline dark groove, the top half catches slightly cooler ambient light than the bottom half,
   and columns finish settling asynchronously (organic mechanical scatter, never a synchronized
   robotic flash).
4. **Tactile paper contrast in the Boarding Pass & Passport:** Contrast the dark matte metal of the
   departures board against warm, thick cotton-stock cream (`#F4EFE3`) for the gate boarding pass
   and passport gallery pages, complete with die-cut semicircular tear notches and `multiply`-blended
   ink stamps.
5. **Warmth inside precision:** A wedding invite shouldn't feel like a stressful airport security
   line — soften the industrial UI with affectionate microcopy (_"BAGGAGE ALLOWANCE: SUNLIT PASTELS &
   DANCING SHOES"_, _"NOW BOARDING: FOREVER"_, _"THANK YOU FOR FLYING WITH US"_).

---

## 2. T4 · Constellation (Generative Night Sky · Editorial WebGL)

### Links

- **Night Sky Explorer (Skylit Studio):** <https://skylitstudio.co.uk/night-sky/> — refined
  astronomical typography, subtle star-chart geometry, and effortless zoom/inspection pacing.
- **Stellarium Web Online Star Map:** <https://stellarium-web.org/> — authentic magnitude scaling
  (few bright beacons, thousands of faint pinpricks) and atmospheric horizon glow.
- **NASA ViewSpace:** <https://viewspace.org/> — calm, spacious celestial pacing and quiet
  editorial annotations that never shout over the cosmos.
- **NASA Eyes:** <https://eyes.nasa.gov/> — orbital motion arcs, gentle camera drift, and clean
  floating telemetry labels.
- **Star Atlas (Awwwards SOTD):** <https://staratlas.com/> — atmospheric WebGL lighting, subtle
  bloom discipline, and deep-space contrast control.
- **Codrops — Infinite Circular Gallery with OGL & GLSL Shaders:**
  <https://tympanus.net/codrops/2021/02/23/creating-an-infinite-circular-gallery-using-webgl-with-ogl-and-glsl-shaders/>
  — lightweight `OGL` / custom shader craft with tiny bundle footprint.
- **Codrops — Interactive Particles with Three.js:**
  <https://tympanus.net/codrops/2019/01/17/interactive-particles-with-three-js/> — point-cloud
  shading, soft circular point falloff, and gentle pointer responsiveness.
- **Codrops — Scroll, Refraction & Shader Effects:**
  <https://tympanus.net/codrops/2019/12/16/scroll-refraction-and-shader-effects-in-three-js-and-react/>
  — tying continuous scroll progress smoothly to shader uniforms (`uMerge`).
- **Lightweight WebGL & Star Data References:**
  - `oframe/ogl` (MIT): <https://github.com/oframe/ogl>
  - `frostoven/BSC5P-JSON` (Yale Bright Star Catalog): <https://github.com/frostoven/BSC5P-JSON>
  - `ofrohn/d3-celestial`: <https://github.com/ofrohn/d3-celestial>

### What Makes Night-Sky / Celestial Sites Feel Luxury-Minimal (Not Sci-Fi)

1. **Deep navy-black with a hint of midnight warmth, never pure `#000` neon:** Ground the sky in
   `#050814` → `#0A1126` (subtle radial zenith gradient) and warm starlight (`#FFF4DE`, `#E8C98A`)
   instead of saturated sci-fi cyan/magenta lasers. It should feel like an antique celestial atlas
   come alive, not a gaming HUD.
2. **Power-law star hierarchy + negative space:** If every star is the same size and brightness,
   the sky looks like TV static. Keep 85% of stars whisper-faint (`0.15–0.35` alpha), 10% medium, and
   only 5% luminous beacons — with generous dark breathing room around serif typography.
3. **Slow, unhurried orbital physics:** Celestial motion feels sacred when it moves at **0.2–0.4
   rad/s** (glacially calm), accelerating only in response to the guest's deliberate scroll as the two
   lights spiral inward and unite with a restrained warm flare.
4. **Hairline astronomy rules (`0.75px–1px`) & poetic italics:** Use delicate thin serif headlines
   (`Instrument Serif` / `Tiro Devanagari Marathi`) paired with subtle `1px` hairlines (`rgba(255,
   243, 214, 0.16)`), circular telescope-eyepiece masks for gallery photos, and quiet celestial
   metadata (`RISES AT 7:30 PM`, `24.58° N · 73.71° E`).
5. **Restrained glass, zero visual mud:** Keep detail cards crisp and legible (faux-glass dark navy
   with a 1 px specular top edge, `backdrop-filter: blur(8px)` only on small tapped popovers), so
   elders can read times and venues effortlessly without fighting blurry stars behind the text.
