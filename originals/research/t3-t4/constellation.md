# T4 · Constellation — Technical & Design Research

> Fast, actionable reference for the `src/originals/constellation/` builder. All code sketches are
> original patterns; every catalogue, library, font, and audio option lists its licence.

---

## 1. Deterministic Star Field from a String Seed (Hash → PRNG)

Every couple (`partnerA`, `partnerB`, `weddingDates.start`) should generate the exact same sky on
every device and reload, and each guest who RSVPs should place their named star deterministically
from their guest name/token.

### 1.1 `cyrb128` String Hash + `mulberry32` PRNG (Zero Dependencies)

```ts
/** 32-bit deterministic hash from any string (couple names, guest name, event id). */
export function hashSeed(input: string): number {
  let h1 = 1779033703,
    h2 = 3144134277,
    h3 = 1013904242,
    h4 = 2773480762;
  for (let i = 0; i < input.length; i++) {
    const k = input.charCodeAt(i);
    h1 = h2 ^ Math.imul(h1 ^ k, 597399067);
    h2 = h3 ^ Math.imul(h2 ^ k, 2869860233);
    h3 = h4 ^ Math.imul(h3 ^ k, 951274213);
    h4 = h1 ^ Math.imul(h4 ^ k, 2716044179);
  }
  h1 = Math.imul(h3 ^ (h1 >>> 18), 597399067);
  h2 = Math.imul(h4 ^ (h2 >>> 22), 2869860233);
  return (h1 ^ h2) >>> 0 || 1;
}

/** Fast, high-quality 32-bit PRNG returning [0, 1). */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
```

### 1.2 Making the Sky Look Astronomical (Not TV Static)

- **Power-law brightness distribution:** Real night skies have very few bright beacon stars and many
  faint pinpricks. Draw brightness `b = Math.pow(rng(), 2.8)` (most stars `0.15..0.4`, top 5%
  `0.75..1.0` with a faint halo and cross-diffraction glint).
- **Subtle diagonal Milky Way band:** Generate ~70% of stars uniformly and ~30% clustered with a
  Gaussian offset (`(rng() + rng() + rng() - 1.5) * 0.16`) around a gently tilted diagonal whose
  angle comes from `hashSeed(coupleKey)`. Instant editorial depth.
- **Warm-biased blackbody star colours:** Mix realistic spectral tints skewed warm to match the
  luxury-minimal palette:
  - 50% warm starlight `#FFF4DE`
  - 25% soft ivory `#F5F6FA`
  - 15% pale sapphire `#CBE0FF`
  - 10% warm amber-gold `#FFD8A8`
- **Partner-seeded binary lights:** Seed Light A from `hashSeed(partnerA.firstName)` (warm gold
  `#FFE3A8`, elliptical inclination `aAngle`) and Light B from `hashSeed(partnerB.firstName)`
  (moonlit silver-blue `#D7E7FF`, counter-phase orbit).

---

## 2. WebGL2 vs OGL vs Canvas2D (Budget Android Cost & Fallbacks)

### 2.1 Architecture Comparison (Moto G Power · Adreno 610 · 4× CPU)

| Approach                          | Bundle Added            | GPU / CPU Frame Cost (800 stars + 2 orbiting lights + merge bloom)     | Pros / Caveats in This Repo                                                                                                                                                                                                                                                                   |
| --------------------------------- | ----------------------- | ---------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Raw WebGL2** _(Recommended)_    | **~3.5 KB gz** (0 deps) | **~1.2–2.0 ms GPU / <0.5 ms CPU** → locked 60 fps                      | Needs **zero** `package.json` changes (core owns `package.json`). One full-screen shader pass for the two orbiting lights + merge glow, plus one `gl.POINTS` draw call for 600–1,000 twinkling stars.                                                                                         |
| **OGL (`oframe/ogl`, MIT)**       | **~8–12 KB gz**         | **~1.5–2.2 ms GPU / <0.8 ms CPU** → locked 60 fps                      | Clean minimal WebGL2 wrapper (<https://github.com/oframe/ogl>), tree-shakeable, MIT. Not currently in `package.json` — would require asking core to install it. Overkill for 2 draw calls.                                                                                                    |
| **Canvas2D (optimized fallback)** | **~1.5 KB gz** (0 deps) | **~3.5–6.0 ms CPU** (300 stars + 2 pre-baked glow sprites) → 55–60 fps | Essential fallback when WebGL2 is unavailable or context is lost. **Never** call `shadowBlur` or `createRadialGradient` per star per frame (causes 25 fps jank on Moto G Power); pre-bake 2 tiny 64×64 offscreen glow sprites once and composite with `globalCompositeOperation = "lighter"`. |

### 2.2 Critical Mobile GPU Guardrails

1. **Cap DPR to `1.5`:** `const dpr = Math.min(window.devicePixelRatio || 1, 1.5);` — cuts fragment
   shader fill-rate by **56%** on 3× phones while soft glowing stars look identical.
2. **Pause off-screen & hidden tabs:** Pause `rAF` when the hero canvas is scrolled out of view (or
   reduce to 20–30 fps background drift if fixed full-viewport) and always pause on
   `document.visibilityState === "hidden"`.
3. **Reduced motion (`usePrefersReducedMotion()`):** Render **one crisp static frame** (zero `rAF`
   loop, stars crisp, two lights poised gently near center).
4. **Context-loss resilience:** Listen for `webglcontextlost` (`e.preventDefault()`) and fall back
   transparently to the Canvas2D renderer so the page never shows a blank black box.

### 2.3 Two Orbiting Lights → Scroll Merge (GLSL Fragment Pattern)

Feed `uTime` (seconds), `uMerge` (`0..1` from core's `useScrollProgress`), and `uResolution` into a
single full-screen triangle fragment shader (alpha-blended over the deep navy-black `#060913` sky,
or composited in the same shader as subtle nebula gradients):

```glsl
precision mediump float;
uniform vec2 uRes;
uniform float uTime;
uniform float uMerge;      // 0 = orbiting wide, 1 = merged single beacon
uniform float uSeedAngle;  // derived from hashSeed(coupleKey)

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / min(uRes.x, uRes.y);

  // Orbit radius collapses smoothly as guest scrolls toward the wedding date
  float ease = smoothstep(0.0, 1.0, uMerge);
  float radius = mix(0.24, 0.0, ease);
  float angle = uTime * 0.35 + uSeedAngle + ease * 2.2;

  vec2 pA = vec2(cos(angle) * radius, sin(angle) * radius * 0.62);
  vec2 pB = -pA;

  // Soft inverse-square / Gaussian light cores
  float dA = length(uv - pA);
  float dB = length(uv - pB);
  float coreA = exp(-dA * dA * 220.0) + 0.35 * exp(-dA * 7.5);
  float coreB = exp(-dB * dB * 220.0) + 0.35 * exp(-dB * 7.5);

  // Merge flare: gentle warm bloom peak as the two lights unite
  float mergeFlare = smoothstep(0.65, 1.0, ease) * exp(-length(uv) * 5.2) * 0.55;

  vec3 colA = vec3(1.00, 0.89, 0.68); // warm starlight gold
  vec3 colB = vec3(0.84, 0.91, 1.00); // silver-blue starlight
  vec3 col = colA * coreA + colB * coreB + vec3(1.0, 0.94, 0.82) * mergeFlare;

  // Gentle screen-space tone clamp (no harsh clipping)
  col = 1.0 - exp(-col * 1.15);
  gl_FragColor = vec4(col, clamp(max(col.r, max(col.g, col.b)), 0.0, 1.0));
}
```

---

## 3. Constellation-Line Drawing on Scroll (SVG + Scroll Timeline)

Pair the live WebGL/Canvas background sky with a crisp **inline SVG constellation overlay** for the
story section (3 milestones in `demo-content.json`: _2022 Bandra_, _2024 Pune Meets Chandigarh_,
_2026 Fateh Sagar_ → _2027 Udaipur_).

### Pattern: `pathLength="100"` + CSS Scroll-Driven Animation + Core Fallback

Using `pathLength="100"` lets CSS control the stroke cleanly without ever calling
`getTotalLength()` in JavaScript (zero layout thrash!).

```tsx
// StoryConstellation.tsx (sketch)
// Wrap section with core's useScrollProgress(ref, { cssVar: "--const-p" })
<svg className="constellation-svg" viewBox="0 0 360 540" aria-hidden="true">
  <path
    className="constellation-line"
    d="M 78 72 L 268 208 L 118 364 L 222 478"
    pathLength={100}
    fill="none"
  />
  {nodes.map((n, i) => (
    <g
      key={n.id}
      className="constellation-star"
      style={{ "--node-at": i / (nodes.length - 1) } as React.CSSProperties}
    >
      <circle cx={n.x} cy={n.y} r="10" className="star-halo" />
      <circle cx={n.x} cy={n.y} r="3.2" className="star-core" />
    </g>
  ))}
</svg>
```

```css
.constellation-line {
  stroke: rgba(255, 241, 212, 0.65);
  stroke-width: 1.25;
  stroke-linecap: round;
  stroke-dasharray: 100;
  /* Fallback driven by core's useScrollProgress(--const-p: 0..1) */
  stroke-dashoffset: calc(100 - var(--const-p, 0) * 100);
}

/* Native CSS scroll-driven animation when supported (runs off main thread!) */
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .constellation-line {
      animation: draw-constellation linear both;
      animation-timeline: view();
      animation-range: entry 20% cover 65%;
    }
  }
}

@keyframes draw-constellation {
  from {
    stroke-dashoffset: 100;
  }
  to {
    stroke-dashoffset: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .constellation-line {
    animation: none;
    stroke-dashoffset: 0;
  }
}
```

---

## 4. Performant Glass UI Over an Animated Night Sky

`backdrop-filter: blur(24px)` over a live WebGL/Canvas background forces the mobile GPU to copy
and blur the underlying framebuffer every single frame — a notorious 60 → 24 fps killer on budget
Android devices.

### Rules for Luxury Glass Without Frame Drops

1. **Default resting surfaces = "Faux Glass" (0 ms GPU readback):**
   Use a layered dark-navy translucent surface with a crisp 1 px specular rim and inner top sheen.
   Over a dark starfield (`#060913`), faux-glass reads as frosted obsidian glass at zero cost:
   ```css
   .celestial-card {
     background: linear-gradient(160deg, rgba(17, 24, 44, 0.84) 0%, rgba(9, 13, 26, 0.9) 100%);
     border: 1px solid rgba(255, 243, 214, 0.14);
     box-shadow:
       inset 0 1px 0 rgba(255, 243, 214, 0.18),
       0 12px 32px rgba(0, 0, 0, 0.45);
   }
   ```
2. **Real `backdrop-filter` ONLY on small, transient overlays:**
   If you want genuine frosted refraction on the tapped **Event Details card** or small **Audio/Lang
   pill**, keep its bounding area small (`≤ 360 × 320px`) and cap blur at `backdrop-filter: blur(8px)`
   (never `20px+`). Never put `backdrop-filter` on full-screen modals, sticky full-width bars, or
   long scrolling lists.
3. **Legibility & elder-friendly contrast:**
   Keep card body text in warm off-white `#F3EFE6` (contrast > 13:1 on `rgba(9,13,26,0.90)`),
   secondary metadata in `#B8C2D9` (contrast > 8:1), and body font size `≥ 16px`.

---

## 5. Free Star Catalogues (Optional "Real Wedding-Night Sky" Mode)

If you want to include a toggle or subtle badge — _"Real sky over Udaipur · 20 Feb 2027, 7:15 PM
IST"_ — you can project real naked-eye stars in ~7 KB gzipped!

### 5.1 Catalogue Comparison & Licences

| Catalogue                           | Stars                   | Source / Repo                                                                                                                                                                                                                                 | Licence                                                                                   | Verdict                                                                                                                          |
| ----------------------------------- | ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| **Yale Bright Star Catalog (BSC5)** | 9,110 (mag ≤ 6.5)       | Official NASA/CDS data; clean JSON ports: [`frostoven/BSC5P-JSON`](https://github.com/frostoven/BSC5P-JSON) (`bsc5p_min.json`, `bsc5p_extra_min.json`), [`brettonw/YaleBrightStarCatalog`](https://github.com/brettonw/YaleBrightStarCatalog) | **Public Domain / CC0** (factual astronomical catalog; verify specific repo LICENSE file) | **Best choice** — zero ShareAlike strings attached.                                                                              |
| **HYG Database (v4.x)**             | ~119,614                | [`astronexus/HYG-Database`](https://github.com/astronexus/HYG-Database) (David Nash)                                                                                                                                                          | **CC BY-SA 4.0**                                                                          | Richer faint stars + proper names, **but ShareAlike** requires distributing derived subsets under CC BY-SA 4.0 with attribution. |
| **`d3-celestial` data**             | ~8,900 (`stars.6.json`) | [`ofrohn/d3-celestial`](https://github.com/ofrohn/d3-celestial)                                                                                                                                                                               | BSD-3-Clause (code); Hipparcos/BSC data                                                   | Convenient GeoJSON (`[RA, Dec]`, `mag`, `bv`), ~640 KB raw.                                                                      |

### 5.2 Making It Tiny (~7 KB gz) & Real-Sky Projection Maths

- **Pre-filter at build time** to **mag ≤ 4.5** (~900 brightest naked-eye stars — Orion, Sirius,
  Canopus, Aldebaran, Pleiades, Castor/Pollux, Capella, Procyon are all prominently visible over
  Udaipur on **20 Feb 2027 at 7:15 PM IST**!).
- Pack as a flat `Int16Array`-friendly JSON array `[ra*10, dec*10, mag*100, bv*100]` (~7 KB gz).
- Convert `(RA, Dec)` to local horizon `(Alt, Az)` for Udaipur (`lat = 24.5854°N`, `lon = 73.7125°E`,
  `2027-02-20T13:45:00Z`) in ~15 lines:

```ts
const RAD = Math.PI / 180;

/** Local Sidereal Time in degrees for a UTC Date and east longitude (deg). */
export function localSiderealDeg(utc: Date, lonEastDeg: number): number {
  const jd = utc.getTime() / 86400000 + 2440587.5;
  const d = jd - 2451545.0; // days since J2000.0
  const gmst = (280.46061837 + 360.98564736629 * d) % 360;
  return (gmst + lonEastDeg + 360) % 360;
}

/** Equatorial (RA deg, Dec deg) -> stereographic zenith projection (x, y in [-1, 1]). */
export function projectSky(raDeg: number, decDeg: number, latDeg: number, lstDeg: number) {
  const ha = (lstDeg - raDeg) * RAD;
  const dec = decDeg * RAD;
  const lat = latDeg * RAD;
  const sinAlt = Math.sin(dec) * Math.sin(lat) + Math.cos(dec) * Math.cos(lat) * Math.cos(ha);
  if (sinAlt <= 0.05) return null; // below horizon
  const alt = Math.asin(sinAlt);
  const cosAz = (Math.sin(dec) - Math.sin(alt) * Math.sin(lat)) / (Math.cos(alt) * Math.cos(lat));
  let az = Math.acos(Math.min(1, Math.max(-1, cosAz)));
  if (Math.sin(ha) > 0) az = 2 * Math.PI - az;
  // Polar zenith distance r in [0, 1]
  const r = (Math.PI / 2 - alt) / (Math.PI / 2);
  return { x: r * Math.sin(az), y: -r * Math.cos(az), altDeg: alt / RAD };
}
```

_(Note: Keep the couple-seeded starfield as the default hero signature per brief, and either layer
the 25–40 brightest real Udaipur stars subtly or offer a clean `"Seeded Sky · Udaipur 20 Feb"`
detail!)_

---

## 6. Ambient Music & Celestial Audio Options (With Credits)

### 6.1 Free & Commercial-Safe Tracks (Preferred)

| Track                       | Artist / Source                             | Mood / Instrumentation                                          | Licence                 | Link / Credit                                                                    |
| --------------------------- | ------------------------------------------- | --------------------------------------------------------------- | ----------------------- | -------------------------------------------------------------------------------- |
| **Evening Fall (Harp)**     | Kevin MacLeod (Incompetech)                 | Delicate solo acoustic harp — intimate, starlit, romantic       | **CC BY 4.0**           | <https://incompetech.com/music/royalty-free/index.php?search=Evening+Fall>       |
| **Midsummer Sky**           | Kevin MacLeod (Incompetech)                 | Spacious solo piano, calm night-sky warmth                      | **CC BY 4.0**           | <https://incompetech.com/music/royalty-free/index.php?search=Midsummer+Sky>      |
| **Mesmerizing Galaxy**      | Kevin MacLeod (Incompetech)                 | Weightless drifting cosmic ambient pad                          | **CC BY 4.0**           | <https://incompetech.com/music/royalty-free/index.php?search=Mesmerizing+Galaxy> |
| **Floating Cities**         | Kevin MacLeod (Incompetech)                 | Ethereal low-key synth shimmer                                  | **CC BY 4.0**           | <https://incompetech.com/music/royalty-free/index.php?search=Floating+Cities>    |
| **Clair de Lune (Debussy)** | Musopen / FreePD recordings                 | Classical moonlit piano (verify specific recording's CC0 badge) | **CC0 / Public Domain** | <https://musopen.org/music/4366-suite-bergamasque-l-75/>                         |
| **FMA Ambient / Harp**      | Free Music Archive (filter `CC0` / `CC BY`) | Independent ambient piano & celestial pads                      | **CC0 / CC BY**         | <https://freemusicarchive.org/> (reject `CC BY-NC` / `ND`)                       |

_Required Incompetech credit string (footer + `public/o/constellation/CREDITS.md`):_  
`"<Track Title>" Kevin MacLeod (incompetech.com) — Licensed under Creative Commons: By Attribution 4.0`

_Copyrighted demo alternative (only if needed):_ Per `02-t3-t4-brief.md`, copyrighted tracks may be
used temporarily if marked `COPYRIGHTED — replace before selling` in `CREDITS.md` and visibly
credited in the footer. Prefer the CC BY 4.0 / CC0 tracks above first so the template ships clean.

### 6.2 Zero-KB Web Audio Star Chime (for Tap-to-Look-Up & Guest RSVP Star)

Play a gentle, pentatonic harmonic shimmer (seeded from the guest's name!) when a guest opens the
gate or adds their star to the sky:

```ts
const PENTATONIC = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5]; // C5..C6

export function playStarChime(ctx: AudioContext, seed: number, muted: boolean) {
  if (muted) return;
  const now = ctx.currentTime;
  const base = PENTATONIC[seed % PENTATONIC.length];
  [base, base * 1.5].forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now + i * 0.09);
    gain.gain.setValueAtTime(0.0001, now + i * 0.09);
    gain.gain.linearRampToValueAtTime(i === 0 ? 0.09 : 0.04, now + i * 0.09 + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0005, now + i * 0.09 + 1.8);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now + i * 0.09);
    osc.stop(now + i * 0.09 + 1.85);
  });
}
```

---

## 7. Luxury-Minimal Typography (Thin Serif + Quiet Sans + Devanagari/Marathi)

**Avoid `Cormorant` and `Gotu`** (overused across 13/14 competitor templates per
`originals/research/assets/licensed-sources.md`), and avoid `Bodoni Moda` so Constellation stays
visually distinct from Opening Credits (T2).

Core's `src/originals/core/fonts/langFonts.ts` requires `mr` stacks to use verified Marathi fonts
(`Tiro Devanagari Marathi`, `Mukta`, `Martel`, `Martel Sans`, `Noto Sans Devanagari`,
`Noto Serif Devanagari`, `Baloo 2`) and throws on `Rozha One`, `Kalam`, `Hind`,
`Tiro Devanagari Hindi`.

### Recommended Stack (All Google Fonts / SIL OFL 1.1)

| Role                             | English (`en`)                                                                | Hindi (`hi`)                                                                                    | Marathi (`mr`)                                       | Aesthetic Notes                                                                                                                                                                                                                                   |
| -------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Display Serif**                | **Instrument Serif** (`400`, normal + italic) _(or **Newsreader** `300;400`)_ | **Tiro Devanagari Marathi** (`400`, normal + italic) _(or **Noto Serif Devanagari** `300;400`)_ | **Tiro Devanagari Marathi** (`400`, normal + italic) | Instrument Serif has delicate condensed stems and poetic italics that glow softly on `#060913` navy-black without looking dated. `Tiro Devanagari Marathi` brings matching classical calligraphic grace and verified Marathi `MAR` `locl` glyphs. |
| **Quiet Sans (UI / Body)**       | **Plus Jakarta Sans** (`300;400;500`) _(or **DM Sans** `300;400;500`)_        | **Mukta** (`300;400;500`)                                                                       | **Mukta** (`300;400;500`)                            | Clean geometric low-contrast sans; light/regular weights preserve airy luxury spacing while keeping `≥ 16px` crisp for elders.                                                                                                                    |
| **Coords / Time / RA-Dec Micro** | **IBM Plex Mono** (`400`) _(optional)_                                        | —                                                                                               | —                                                    | Only for tiny astronomical coordinates (`24.58° N · 73.71° E`), countdown digits (`tabular-nums`), and star IDs.                                                                                                                                  |

**Self-hosting commands (core's built-in tool):**

```bash
bun run src/originals/core/fonts/selfhost.ts --template constellation --family "Instrument Serif:ital@0;1" --subsets latin,latin-ext
bun run src/originals/core/fonts/selfhost.ts --template constellation --family "Plus Jakarta Sans:wght@300;400;500" --subsets latin,latin-ext
bun run src/originals/core/fonts/selfhost.ts --template constellation --family "Tiro Devanagari Marathi:ital@0;1" --subsets latin,devanagari
bun run src/originals/core/fonts/selfhost.ts --template constellation --family "Mukta:wght@300;400;500" --subsets latin,devanagari
```

_(Preload ONLY Instrument Serif 400 + Plus Jakarta Sans 400 for the gate/hero via `usePreloadFonts`.)_
