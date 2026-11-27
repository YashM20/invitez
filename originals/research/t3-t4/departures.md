# T3 · Departures — Technical & Design Research

> Fast, actionable reference for the `src/originals/departures/` builder. All code snippets are
> original pattern sketches; every external library, font, and sound lists its licence.

---

## 1. Split-Flap (Solari) Board Mechanics & Mobile Performance

### 1.1 Physical 4-Layer Flap Anatomy (CSS 3D)

A real Solari Udine module splits every character along a horizontal hinge. To get convincing depth
and lighting on the web without animating shadows or reflowing layout, each flap cell uses **4
stacked halves** inside a perspective container:

| Layer              | Position           | Shows  | Transform during a flip (`curr` → `next`)                                    |
| ------------------ | ------------------ | ------ | ---------------------------------------------------------------------------- |
| 1. `top-static`    | Top 50% (back)     | `next` | Static; revealed as layer 3 falls away                                       |
| 2. `bottom-static` | Bottom 50% (back)  | `curr` | Static; covered as layer 4 lands                                             |
| 3. `top-flap`      | Top 50% (front)    | `curr` | `rotateX(0deg)` → `rotateX(-90deg)`, `transform-origin: 50% 100%`, `ease-in` |
| 4. `bottom-flap`   | Bottom 50% (front) | `next` | `rotateX(90deg)` → `rotateX(0deg)`, `transform-origin: 50% 0%`, `ease-out`   |

**Why two 90° halves instead of one 180° flip?**  
Each half only needs to rotate 90° in sequence (first half: `0 → -90deg` in `0..50%` of flip time;
second half: `90deg → 0` in `50%..100%`). It avoids z-fighting at the midpoint, keeps
`backface-visibility: hidden` glitch-free on iOS Safari, and lets you add a cheap compositor-only
**shading scrim** (`::after` with `background: #000` animating `opacity` only: `0 → 0.45` on the
falling top flap, `0.45 → 0` on the landing bottom flap). Never animate `box-shadow` or `filter`.

```css
.flap-cell {
  position: relative;
  width: var(--flap-w, 1.35ch);
  height: var(--flap-h, 1.45em);
  perspective: 320px;
  contain: layout style paint;
  border-radius: 4px;
  background: #141518;
}

.flap-half {
  position: absolute;
  inset: 0;
  height: 50%;
  overflow: hidden;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  background: linear-gradient(180deg, #1d1f24 0%, #16181c 100%);
}

.flap-half--top {
  top: 0;
  border-radius: 4px 4px 0 0;
  transform-origin: 50% 100%;
  border-bottom: 1px solid rgba(0, 0, 0, 0.72); /* hinge split line */
}

.flap-half--bottom {
  top: 50%;
  border-radius: 0 0 4px 4px;
  transform-origin: 50% 0%;
  background: linear-gradient(180deg, #121418 0%, #191b20 100%);
}

/* Full-height glyph container aligned identically across both halves */
.flap-glyph {
  display: grid;
  place-items: center;
  height: 200%; /* 2× the 50% half = exact cell height */
  line-height: 1;
  font-variant-numeric: tabular-nums;
}
.flap-half--bottom .flap-glyph {
  transform: translateY(-50%);
}

/* Active flip animation (duration: 75–120 ms per step) */
.flap-top-anim {
  z-index: 3;
  will-change: transform;
  animation: flap-top-fall var(--flip-ms, 90ms) cubic-bezier(0.55, 0.05, 0.85, 0.25) forwards;
}
.flap-bottom-anim {
  z-index: 4;
  will-change: transform;
  transform: rotateX(90deg);
  animation: flap-bottom-land var(--flip-ms, 90ms) cubic-bezier(0.15, 0.75, 0.45, 0.95) forwards;
}

@keyframes flap-top-fall {
  0% {
    transform: rotateX(0deg);
  }
  50%,
  100% {
    transform: rotateX(-90deg);
  }
}

@keyframes flap-bottom-land {
  0%,
  50% {
    transform: rotateX(90deg);
  }
  100% {
    transform: rotateX(0deg);
  }
}
```

### 1.2 Timing, Character Drum, and Organic Settle Order

- **Drum charset:** A physical Solari drum cycles through a fixed alphabet in order, e.g.
  `" ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:&-./"`, so every cell takes a different number of flips to
  reach its target character — that's why real boards sound and look alive instead of mechanical.
- **Step duration:** Real mechanical Solari boards flip at **~60–85 ms/step** (12–16 flaps/sec). On
  the web, **75–110 ms/step** is the sweet spot: fast enough to feel crisp, slow enough that the 3D
  fold reads cleanly on 60 Hz mobile screens.
- **Randomised / weighted settle order (key polish):** Instead of stepping every column through all
  40 drum slots (too long and noisy), cap each cell to **4–14 random intermediate steps** plus a
  deterministic per-cell start delay (`0..420 ms` seeded from row + col), and slow the **final 2
  flaps** slightly (`115 ms` → `145 ms`) so each column clicks into place with physical inertia.
  Total hero settle window: **2.8–4.5 s** (matches the 4–7 s intro budget once gate dismiss + board
  reveal + final status badge blink are included).
- **Important Devanagari rule (`00-plan.md`):** Never split Hindi/Marathi words into per-letter
  split-flap tiles — doing so breaks conjuncts, matras, and the shirorekha headline. For `hi`/`mr`:
  - Keep **IATA codes, flight numbers, dates, times, gates** on single-character flaps (always Latin
    - digits).
  - Flip **couple names and destination/status labels** as **whole-word / full-line Solari slats**
    (real Italian and Indian station boards had wide single-piece destination plates that flipped as
    one bar!).

```ts
// Deterministic settle schedule per cell (no Math.random flicker across renders)
const DRUM = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789&:-./";

export function buildCellSteps(
  target: string,
  seed: number,
  minSteps = 4,
  maxSteps = 12,
): string[] {
  const clean = (target || " ").toUpperCase();
  const h = Math.imul(seed ^ 0x9e3779b9, 0x85ebca6b) >>> 0;
  const count = minSteps + (h % (maxSteps - minSteps + 1));
  const targetIdx = Math.max(0, DRUM.indexOf(clean));
  const steps: string[] = [];
  for (let i = count; i >= 1; i--) {
    steps.push(DRUM[(targetIdx - i + DRUM.length * 4) % DRUM.length]);
  }
  steps.push(clean);
  return steps;
}
```

### 1.3 Mobile Compositor Performance Checklist

- **Only animate `transform` and `opacity`.** Zero `height`, `top`, `box-shadow`, or `filter`
  animations.
- **Remove `will-change: transform` once settled:** Holding `will-change` on 80+ flap cells blows
  mobile GPU tile memory on budget Androids (Moto G Power). Apply `.flap-top-anim` /
  `.flap-bottom-anim` only while `isFlipping === true`, then unmount the two animated layers once
  settled so each idle cell is just 2 static halves.
- **Cap active columns on 390px:** Keep board rows to **14–18 character cells** on mobile (e.g.
  `KAVYA & SIDDHARTH` = 17 chars, or two crisp lines: `KAVYA &` / `SIDDHARTH` + status row
  `NOW BOARDING · UDR`).
- **Pause off-screen & reduced motion:** Wrap any periodic status flip (e.g. `ON TIME` ↔
  `BOARDING`) in core's `<LoopZone>` / `useInView`. Under `prefers-reduced-motion: reduce`, render
  the final settled board immediately with zero flipping.

### 1.4 Open-Source References & Licences

| Project                                 | URL                                                        | Licence | Useful takeaway                                           |
| --------------------------------------- | ---------------------------------------------------------- | ------- | --------------------------------------------------------- |
| `spite/SolariDisplay`                   | <https://github.com/spite/SolariDisplay>                   | MIT     | Classic CSS 3D Solari board mechanics & multi-row cascade |
| `pqina/flip` (Tick)                     | <https://github.com/pqina/flip>                            | MIT     | Clean shading scrims & crisp split-line geometry          |
| `robonyong/react-split-flap-display`    | <https://github.com/robonyong/react-split-flap-display>    | MIT     | React drum-stepping state machine & character sets        |
| `gilles-yvetot/react-split-flap-effect` | <https://github.com/gilles-yvetot/react-split-flap-effect> | MIT     | Minimal React character-array transitions                 |
| `qrion25/splitflap`                     | <https://github.com/qrion25/splitflap>                     | MIT     | Multi-theme board colour palettes & bezel framing         |

_(Build our own ~120-line React + CSS component so we own zero extra bundle bytes and support
full-line Devanagari slats.)_

---

## 2. Boarding-Pass Anatomy & Pure SVG Barcodes

### 2.1 IATA Resolution 792 (BCBP) Layout & Wedding Field Mapping

Real paper boarding passes follow a **two-zone tear-off geometry** (~70% main pass | circular
cut-out notches + dashed perforation | ~30% boarding stub on desktop; stacked top/bottom with side
notches on 390px mobile).

| Real IATA BCBP Field                       | Wedding Invite Mapping (from `useInvite()`)    | Demo Example                      |
| ------------------------------------------ | ---------------------------------------------- | --------------------------------- |
| Carrier / Header                           | Couple monogram + charter line                 | `K&S AIRLINES · WEDDING CHARTER`  |
| `PASSENGER` (up to 20 chars, `LAST/FIRST`) | Guest greeting / family name (`?g=`)           | `SHARMA FAMILY × 4`               |
| `FROM` → `TO` (3-letter IATA)              | Guest origin (default `BOM`) → Wedding airport | `BOM` ✈ `UDR`                     |
| `FLIGHT` (2–3 char carrier + 3–4 digits)   | Overall invite (`KS 2027`) or per-event code   | `MEH 101` / `SGT 202` / `WED 404` |
| `DATE` / `BOARDING`                        | Event date & start time (event TZ)             | `19 FEB` · `13:00 IST`            |
| `GATE`                                     | Venue area / hall                              | `COURTYARD` / `MANDAP`            |
| `SEAT` / `CLASS`                           | Reserved seats & tier / meal badge             | `04 SEATS` · `INNER CIRCLE`       |
| `PNR` / `SEQ`                              | Deterministic 6-char code from guest token     | `KS27SH` · `SEQ 0042`             |
| `BAGGAGE ALLOWANCE` (on event cards)       | Dress code                                     | `SUNLIT PASTELS & EASY PRINTS`    |

**Real IATA barcode standard note:**

- **PDF417** (2D stacked barcode) is the mandatory IATA Resolution 792 default for **printed paper
  boarding passes**; **Aztec / QR** is used on mobile wallet passes.
- **Code 128** (1D linear) is used on IATA **baggage tags** (Res 740), though visually guests
  instantly recognize vertical linear bars on a stub.
- **Best design move:** Put a crisp **Code 128-style vertical barcode** along the tear-off stub edge
  (or bottom of mobile gate card), and optionally a **PDF417-style 2D stacked block** on the
  post-RSVP downloadable boarding pass!

### 2.2 Zero-Dependency Pure SVG Barcode Generators

Both below are deterministic from any string (`pnr + passengerName`), crisp at every DPI with
`shape-rendering="crispEdges"`, and ~0.5 KB total:

```tsx
/** Deterministic Code 128-style 1D barcode (visual authenticity, zero deps). */
export function BoardingBarcode1D({
  seed,
  width = 220,
  height = 42,
}: {
  seed: string;
  width?: number;
  height?: number;
}) {
  // FNV-1a hash → xorshift32 for reproducible bar/gap widths (1..4 modules)
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  const next = () => {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    return h >>> 0;
  };

  // Quiet zone + Code 128B start guard [2,1,1,2,1,4] + body + stop guard [2,3,3,1,1,1,2]
  const widths: number[] = [2, 1, 1, 2, 1, 4];
  for (let i = 0; i < 36; i++) widths.push(1 + (next() % 4));
  widths.push(2, 3, 3, 1, 1, 1, 2);

  const totalUnits = widths.reduce((a, b) => a + b, 0);
  let x = 0;
  const bars: Array<{ x: number; w: number }> = [];
  widths.forEach((w, idx) => {
    if (idx % 2 === 0) bars.push({ x, w });
    x += w;
  });

  return (
    <svg
      viewBox={`0 0 ${totalUnits} ${height}`}
      width={width}
      height={height}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {bars.map((b, i) => (
        <rect key={i} x={b.x} y={0} width={b.w} height={height} fill="currentColor" />
      ))}
    </svg>
  );
}
```

```tsx
/** Deterministic PDF417-style 2D stacked barcode (paper boarding pass look). */
export function BoardingPdf417({
  seed,
  rows = 8,
  cols = 44,
}: {
  seed: string;
  rows?: number;
  cols?: number;
}) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  const bit = () => {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    return (h >>> 0) & 1;
  };
  const rects: Array<{ x: number; y: number; w: number }> = [];
  for (let r = 0; r < rows; r++) {
    // Classic PDF417 solid start/stop guard bars
    rects.push({ x: 0, y: r, w: 3 }, { x: 4, y: r, w: 1 }, { x: 6, y: r, w: 1 });
    for (let c = 8; c < cols - 7; c++) {
      if (bit()) rects.push({ x: c, y: r, w: 1 });
    }
    rects.push(
      { x: cols - 6, y: r, w: 1 },
      { x: cols - 4, y: r, w: 1 },
      { x: cols - 3, y: r, w: 3 },
    );
  }
  return (
    <svg
      viewBox={`0 0 ${cols} ${rows * 2}`}
      width="100%"
      height={rows * 5}
      preserveAspectRatio="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {rects.map((b, i) => (
        <rect key={i} x={b.x} y={b.y * 2} width={b.w} height={2} fill="currentColor" />
      ))}
    </svg>
  );
}
```

### 2.3 Saving the Personalised Boarding Pass as PNG (Zero Libraries)

For the RSVP confirmation ("Save Boarding Pass"), draw the pass directly onto an offscreen
`HTMLCanvasElement` (`1080 × 540` at 2× DPR) using `document.fonts.ready` + `canvas.toBlob()`, then
trigger `<a download="kavya-siddharth-boarding-pass.png">`. Avoid `html2canvas` (150+ KB).

---

## 3. Airport-Signage Typography (OFL 1.1, Marathi Checked)

Remember core's `src/originals/core/fonts/langFonts.ts`:

- `MARATHI_FONTS` (verified `MAR` `locl` forms for ल, श, eyelash र): `Tiro Devanagari Marathi`,
  `Mukta`, `Martel`, `Martel Sans`, `Noto Sans Devanagari`, `Noto Serif Devanagari`, `Baloo 2`.
- `NO_MARATHI_FORMS` (core **throws** if `mr` starts with these): `Rozha One`, `Kalam`, `Hind`,
  `Tiro Devanagari Hindi`.
- **Never** apply `letter-spacing` on Devanagari (`langAttrs(lang)` sets `data-script="indic"` which
  enforces `letter-spacing: 0`).

### Recommended Stack (All Google Fonts / SIL OFL 1.1)

| Role                           | English (`en`)                       | Hindi (`hi`)                                       | Marathi (`mr`)                | Why it works                                                                                                                                                                                                   |
| ------------------------------ | ------------------------------------ | -------------------------------------------------- | ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Display / Board / Signage**  | **Barlow Condensed** (`500;600;700`) | **Khand** (`500;600;700`) or **Mukta** (`600;700`) | **Mukta** (`600;700`)         | Barlow Condensed was designed from California highway/transit plates; crisp uppercase + tabular numerals. Khand matches its boxy condensed geometry for Hindi; Mukta guarantees verified Marathi `locl` forms. |
| **Mono / Codes / Times / PNR** | **IBM Plex Mono** (`400;500;600`)    | **IBM Plex Mono** (for digits/IATA) + **Mukta**    | **IBM Plex Mono** + **Mukta** | Swiss/industrial transit precision; clean zero, distinct `1`/`I`/`l`, pairs cleanly with Barlow.                                                                                                               |
| **Body / UI**                  | **Barlow** (`400;500;600`)           | **Mukta** (`400;600`)                              | **Mukta** (`400;600`)         | Single unified geometric family in English + clean high-legibility Devanagari for elders.                                                                                                                      |

_Alternative Latin display:_ **Oswald** (Alternate Gothic condensed, slightly taller) or **Antonio**
(bolder headline punch). _Alternative Devanagari UI:_ **Noto Sans Devanagari** (also verified in
`MARATHI_FONTS`). Avoid `Anek Devanagari` / `Teko` as the primary `mr` font unless you manually
verify their Marathi `locl` glyphs and update core's allow-list via the coordinator.

**Self-hosting commands (core's built-in tool):**

```bash
bun run src/originals/core/fonts/selfhost.ts --template departures --family "Barlow Condensed:wght@500;600;700" --subsets latin,latin-ext
bun run src/originals/core/fonts/selfhost.ts --template departures --family "IBM Plex Mono:wght@400;500;600" --subsets latin,latin-ext
bun run src/originals/core/fonts/selfhost.ts --template departures --family "Barlow:wght@400;500;600" --subsets latin,latin-ext
bun run src/originals/core/fonts/selfhost.ts --template departures --family "Mukta:wght@400;600;700" --subsets latin,devanagari
```

_(Preload ONLY Barlow Condensed 600 + IBM Plex Mono 500 for the hero/gate via `usePreloadFonts`.)_

---

## 4. Great-Circle Arc SVG Maths (Flight-Path Story Map)

### 4.1 Exact Spherical Linear Interpolation (SLERP)

Convert `(lat, lon)` in degrees to 3D unit vectors, interpolate along the great-circle angle `Ω`,
and project into your SVG `viewBox` (equirectangular works cleanly for India `66°E–92°E, 8°N–34°N`,
with cosine-latitude horizontal correction `cos(22°) ≈ 0.927` so India isn't stretched):

```ts
export interface GeoPoint {
  lat: number;
  lon: number;
}

const DEG = Math.PI / 180;

function toUnitVec({ lat, lon }: GeoPoint): [number, number, number] {
  const phi = lat * DEG;
  const lam = lon * DEG;
  return [Math.cos(phi) * Math.cos(lam), Math.cos(phi) * Math.sin(lam), Math.sin(phi)];
}

/** Sample N+1 points along the true great-circle arc between a and b. */
export function greatCirclePoints(a: GeoPoint, b: GeoPoint, segments = 32): GeoPoint[] {
  const [x1, y1, z1] = toUnitVec(a);
  const [x2, y2, z2] = toUnitVec(b);
  const dot = Math.min(1, Math.max(-1, x1 * x2 + y1 * y2 + z1 * z2));
  const omega = Math.acos(dot);
  const sinOmega = Math.sin(omega);

  const out: GeoPoint[] = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    let x: number, y: number, z: number;
    if (sinOmega < 1e-6) {
      x = x1 + (x2 - x1) * t;
      y = y1 + (y2 - y1) * t;
      z = z1 + (z2 - z1) * t;
    } else {
      const w1 = Math.sin((1 - t) * omega) / sinOmega;
      const w2 = Math.sin(t * omega) / sinOmega;
      x = w1 * x1 + w2 * x2;
      y = w1 * y1 + w2 * y2;
      z = w1 * z1 + w2 * z2;
    }
    const lat = Math.atan2(z, Math.hypot(x, y)) / DEG;
    const lon = Math.atan2(y, x) / DEG;
    out.push({ lat, lon });
  }
  return out;
}

/** Project geo coord into an India-framed SVG viewBox (e.g. 600×520). */
export function projectIndia(p: GeoPoint, width = 600, height = 520): [number, number] {
  const minLon = 67.5,
    maxLon = 88.5;
  const minLat = 12.0,
    maxLat = 33.0;
  const x = ((p.lon - minLon) / (maxLon - minLon)) * width;
  const y = ((maxLat - p.lat) / (maxLat - minLat)) * height;
  return [x, y];
}
```

### 4.2 Visual Elevation + Animated Airplane Pattern

Note: Across short domestic hops (e.g. `BOM → PNQ` is only 120 km), a true 2D projected great circle
looks nearly straight. **Design tip:** For short domestic legs, add a small perpendicular **altitude
arch** (quadratic Bézier control point offset by `0.18 * chordLength` perpendicular to the segment)
so every flight path reads as an unmistakable airline route arc!

Animate the dashed trail with `pathLength="100"` on the `<path>` and `stroke-dasharray: 100` /
`stroke-dashoffset: calc(100 - var(--p, 0) * 100)` driven by core's `useScrollProgress`, and orient
a tiny SVG airplane icon along the same path using CSS `offset-path: path("...")` +
`offset-distance: calc(var(--p, 0) * 100%)` + `offset-rotate: auto` (compositor-friendly, supported
in all modern browsers; fall back to hidden/static plane under reduced motion).

---

## 5. Passport-Stamp Design & "Thunk" Animation

### 5.1 Visual Anatomy (Passport Pages Gallery)

- **Page ground:** Warm cream passport paper (`#F4EFE3`) with a low-opacity (`0.07`) repeating
  geometric SVG **guilloché / security wave** pattern and page numbers (`PAGE 14`, `PASSPORT`) in
  micro condensed type.
- **3–4 distinct stamp shapes (pure SVG, crisp vector):**
  1. **Entry Rectangle** (rounded corners `rx="8"`, double outer border `2.5px` + `1px` inner,
     `ARRIVED · BOM`, date `14 AUG 2022`, tiny airplane icon).
  2. **Circular City Seal** (two concentric rings with `<textPath>` curved city name `UDAIPUR · INDIA`
     around top/bottom, central star/emblem + date).
  3. **Octagonal / Oval Visa Stamp** (`ADMITTED · FOREVER`, flight code, border crossing stars).
- **Ink palette & paper realism:**
  - Deep passport indigo `#1F3A60`, immigration crimson `#9B2C2C`, transit teal `#195B4D`,
    amber-ochre `#8F5618`.
  - Use `opacity: 0.84` + `mix-blend-mode: multiply` over the warm cream page so ink visibly soaks
    into the paper texture.
  - **Distressed ink speckles (cheap):** Mask or overlay a tiny static inline SVG noise/speckle
    pattern (or pre-drawn broken dash segments `stroke-dasharray="18 1.5 9 1 24 2"`). Avoid
    `<feTurbulence>` filters on large or animated elements — they force software rasterization on
    mobile.

### 5.2 Satisfying "Thunk" Entrance (Compositor-Only)

Trigger via core's `useInView` (`once: true`) with staggered delays (`0ms, 140ms, 280ms`):

```css
@keyframes stamp-thunk {
  0% {
    opacity: 0;
    transform: translate3d(0, -10px, 0) scale(1.7) rotate(calc(var(--stamp-rot, -8deg) - 7deg));
  }
  58% {
    opacity: 0.92;
    transform: translate3d(0, 1px, 0) scale(0.95) rotate(calc(var(--stamp-rot, -8deg) + 1deg));
  }
  100% {
    opacity: 0.84;
    transform: translate3d(0, 0, 0) scale(1) rotate(var(--stamp-rot, -8deg));
  }
}

.passport-stamp[data-landed="true"] {
  animation: stamp-thunk 240ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
```

---

## 6. Sound Design (Sources, Licences & Zero-KB Web Audio Synth)

Combine **tactile mechanical SFX** (split-flap clack + boarding chime on gate check-in + subtle
stamp thud) with a **warm, unobtrusive lounge/ambient bed** (raw airport crowd noise alone feels
impersonal for a wedding). Always respect `AudioGate`'s unlock-on-tap and mute state!

### 6.1 Free & Licensed Audio Sources

| Cue                       | Track / Sound                                                  | Author                      | Licence                      | Link / Notes                                                                                                         |
| ------------------------- | -------------------------------------------------------------- | --------------------------- | ---------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| **Split-flap clack**      | _Split Flap Display_ (ID `261244`)                             | `ngruber` (Freesound)       | **CC0**                      | <https://freesound.org/people/ngruber/sounds/261244/> — slice a clean 70 ms single-flap hit + 1.5 s cascade          |
| **Boarding / PA chime**   | _Airplane, Seatbelt Sign Beep_ (ID `674488`)                   | `Kinoton` (Freesound)       | **CC0**                      | <https://freesound.org/people/Kinoton/sounds/674488/> — crisp D–B two-tone aircraft chime                            |
| **Alt PA chimes**         | Transport chimes (`Airplane ding`, `D# and F chime`)           | `Sadiquecat` (Freesound)    | **CC0**                      | <https://freesound.org/people/Sadiquecat/search/?q=chime>                                                            |
| **Terminal ambience**     | _Airports and Airplanes_ pack (`2855`)                         | `tim.kahn` (Freesound)      | Check per-file (CC0 / CC BY) | <https://freesound.org/people/tim.kahn/packs/2855/> — mix very low (`-24 dB`) under music pad                        |
| **Warm lounge music pad** | _Infinite Perspective_ or _Floating Cities_                    | Kevin MacLeod (Incompetech) | **CC BY 4.0**                | <https://incompetech.com/music/royalty-free/index.php?search=Infinite+Perspective> — credit in footer + `CREDITS.md` |
| **Pixabay SFX backup**    | Search `"airport chime"`, `"flip clock"`, `"airport terminal"` | Pixabay contributors        | Pixabay Content License      | <https://pixabay.com/sound-effects/> — fine for hosted BGM; archive licence cert in `CREDITS.md`                     |

### 6.2 Instant Zero-KB Web Audio Synthesizer (Clack + Boarding Chime + Stamp Thud)

Because Web Audio runs locally with zero network latency, you can synthesize crisp split-flap clacks
and a warm two-tone boarding chime immediately on `"Check in"` tap (and optionally swap in Freesound
OGG/MP3 buffers later):

```ts
export class DeparturesAudio {
  private ctx: AudioContext | null = null;
  private lastClack = 0;

  unlock() {
    if (!this.ctx) this.ctx = new AudioContext();
    if (this.ctx.state === "suspended") void this.ctx.resume();
  }

  /** Rate-limited mechanical flap clack (max ~15/s, subtle pitch jitter). */
  playClack(muted: boolean) {
    if (muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    if (now - this.lastClack < 0.062) return;
    this.lastClack = now;

    const len = Math.floor(this.ctx.sampleRate * 0.028);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.22));
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 1900 + Math.random() * 700;
    filter.Q.value = 2.2;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.028);

    src.connect(filter).connect(gain).connect(this.ctx.destination);
    src.start(now);
  }

  /** Classic warm 2-tone airport boarding chime (G5 -> E5). */
  playBoardingChime(muted: boolean) {
    if (muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    [783.99, 659.25].forEach((freq, idx) => {
      if (!this.ctx) return;
      const t = now + idx * 0.26;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.11, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.95);
      osc.connect(gain).connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 1.0);
    });
  }
}
```

---

## 7. IATA Codes & Coordinates (Demo Story + Indian / NRI Hubs)

From `originals/research/content/demo-content.json` (**Kavya Kulkarni & Siddharth Bhatia**):

| IATA    | City & Airport                            | Coordinates (`lat, lon`) | Role in Demo Story                                            |
| ------- | ----------------------------------------- | ------------------------ | ------------------------------------------------------------- |
| **BOM** | Mumbai — Chhatrapati Shivaji Maharaj Intl | `19.0896, 72.8656`       | Beat 1 (2022): Monsoon detour in Bandra; couple's home base   |
| **PNQ** | Pune — Pune Airport                       | `18.5822, 73.9197`       | Beat 2 (2024): Kavya's hometown (`Pune Meets Chandigarh`)     |
| **IXC** | Chandigarh — Shaheed Bhagat Singh Intl    | `30.6735, 76.7885`       | Beat 2 (2024): Siddharth's hometown (`Pune Meets Chandigarh`) |
| **UDR** | Udaipur — Maharana Pratap Airport         | `24.6177, 73.8961`       | Beat 3 (2026) & **Wedding Destination** (19–21 Feb 2027)      |

### Extra Common Indian & NRI Wedding Hubs (for config overrides / sample guests)

| IATA          | City                   | Coordinates (`lat, lon`)                | Notes                      |
| ------------- | ---------------------- | --------------------------------------- | -------------------------- |
| **BHJ**       | Bhuj, Gujarat          | `23.2878, 69.6702`                      | Kutch destination weddings |
| **DEL**       | New Delhi (IGI)        | `28.5562, 77.1000`                      | North India hub            |
| **BLR**       | Bengaluru (Kempegowda) | `13.1986, 77.7066`                      | South India / tech hub     |
| **AMD**       | Ahmedabad (SVPI)       | `23.0772, 72.6347`                      | Gujarat hub                |
| **JAI**       | Jaipur                 | `26.8242, 75.8122`                      | Rajasthan destination hub  |
| **GOX / GOI** | Goa (Mopa / Dabolim)   | `15.7313, 73.8682` / `15.3808, 73.8314` | Coastal destination hub    |
| **LHR**       | London Heathrow        | `51.4700, -0.4543`                      | UK NRI corridor            |
| **JFK**       | New York JFK           | `40.6413, -73.7781`                     | US East Coast NRI corridor |
| **SFO**       | San Francisco          | `37.6213, -122.3790`                    | US West Coast NRI corridor |
| **DXB**       | Dubai                  | `25.2532, 55.3657`                      | Middle East hub            |
| **SIN**       | Singapore Changi       | `1.3644, 103.9915`                      | APAC hub                   |

### Suggested Flight Numbers for the 5 Demo Events

| Event ID             | Flight Code | Gate (Venue)            | Boarding | Status Badge               |
| -------------------- | ----------- | ----------------------- | -------- | -------------------------- |
| `welcome-mehendi`    | `MEH 101`   | `GATE A1 · COURTYARD`   | `13:00`  | `ON TIME` (green)          |
| `sangeet-cocktail`   | `SGT 202`   | `GATE B4 · DARBAR HALL` | `19:30`  | `BOARDING` (amber)         |
| `haldi-chooda`       | `HLD 303`   | `GATE C2 · POOL DECK`   | `10:00`  | `ON TIME` (green)          |
| `baraat-pheras`      | `WED 404`   | `GATE M1 · MANDAP`      | `17:00`  | `FINAL CALL` (amber pulse) |
| `farewell-reception` | `RCP 505`   | `GATE D3 · VERANDAH`    | `11:30`  | `SCHEDULED` (cool grey)    |
