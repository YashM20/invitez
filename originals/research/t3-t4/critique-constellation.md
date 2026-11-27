# T4 · Constellation — Visual & UX Critique

## Round 1 (Gate + Hero Starfield & Merge · `2026-11-27`)

Reviewed all 8 Round 1 screenshots in `originals/plan/shots/constellation/`:
`390-gate.jpg`, `1440-gate.jpg`, `390-hero.jpg`, `390-hero-mid.jpg`, `390-hero-merged.jpg`,
`1440-hero.jpg`, `1440-hero-mid.jpg`, `1440-hero-merged.jpg`.

### What's Already Working Really Well

- **Luxury-minimal celestial aesthetic:** `1440-gate.jpg`, `1440-hero.jpg`, and `1440-hero-mid.jpg`
  feel genuinely poetic — Instrument Serif with the warm gold italic `&`, subtle concentric sky
  reticle, deep midnight-navy palette, and warm-gold vs silver-blue binary stars look like a custom
  celestial atlas, not sci-fi.
- **Beautiful starfield distribution:** The WebGL starfield has realistic magnitude variation (few
  luminous beacons, lots of faint pinpricks) and clean astronomical telemetry (`KS · 6748`,
  `24°36'N · 73°40'E`, `RA 10H 53M · DEC +44°35'`).
- **Clear hero choreography:** The 3-stage progression (`hero` → `hero-mid` spiral → `hero-merged`
  conjunction card) tells the _"two lights, one sky"_ story effortlessly.

---

### Ranked Improvements (Fix Before / During Round 2)

#### P0 — Must Fix (Overlap, Contrast & Blown-Out Merge)

1. **Top-right `EN | हि` + audio controls collide with header text (`390-hero.jpg`, `1440-hero.jpg`):**
   - At `390px`, the floating language/audio controls sit directly on top of
     `|| SHRI GANESHAYA NAMAH ||`, covering the middle of the invocation.
   - At `1440px`, the same floating controls sit directly on top of `RA 10H 53M · DEC +44°35'`.
   - **Fix:** Integrate the utility bar cleanly into the header layout (never overlapping text): on
     desktop put `RA/DEC` paired with `KS · 6748` on the left (or bottom corner telemetry) so the
     top-right belongs exclusively to `EN | हि` + audio; on `< 640px`, place `|| SHRI GANESHAYA
     NAMAH ||` on a dedicated centered row below the utility bar (`padding-top: 56px`). Also keep
     the mute/language controls reachable while scrolled (`hero-mid` / `hero-merged`).
2. **Orbiting star flares pass directly behind hero typography and wash out text (`390-hero.jpg`, `1440-hero.jpg`):**
   - In `390-hero.jpg`, the silver-blue star completely washes out `ONE` in `TWO LIGHTS, ONE SKY`,
     and the warm gold star blows out `21` in `19 – 21 FEBRUARY 2027`.
   - In `1440-hero.jpg`, the silver-blue flare sits right over the golden `&`.
   - **Fix:** Start the two lights at a slightly wider initial orbit radius (or vertical offset framing
     above/below the title block on mobile) at `uMerge = 0` so they frame the couple's names rather
     than eclipsing them, and add a subtle soft dark radial scrim behind the text block
     (`rgba(5, 8, 20, 0.5)` fading to transparent) + gentle `text-shadow` for guaranteed readability.
3. **Merged conjunction bloom washes out the mobile sky into flat grey fog (`390-hero-merged.jpg`, `1440-hero-merged.jpg`):**
   - At `uMerge = 1`, the outer halo radius is too wide and desaturated, turning the upper 60% of
     `390-hero-merged.jpg` into flat muddy grey (`#5c5c5d`) and robbing the midnight-navy sky of its
     depth.
   - **Fix:** Tighten the outer Gaussian/exponential falloff (`exp(-d * 8.5)` instead of a wide wash)
     and warm the flare tint (`vec3(1.0, 0.92, 0.75)`) so the conjunction glows like a brilliant
     golden-white jewel surrounded by rich, dark midnight navy.

#### P1 — High-Impact Craft & Legibility Polish

4. **Remove trailing orphan separator dot on wrapped mobile date (`390-hero.jpg`):**
   - `19 – 21 FEBRUARY 2027 ·` leaves a dangling `·` at the end of line 1 above `UDAIPUR, RAJASTHAN`.
   - **Fix:** Stack date and city into two separate centered lines on `< 640px` and hide the `·`
     separator on mobile.
5. **Conjunction card typography & star bleed-through (`390-hero-merged.jpg`, `1440-hero-merged.jpg`):**
   - Separating `"Together with our parents and families"` (H2) from lowercase `"we warmly invite
     you..."` reads as a broken sentence. Capitalize `"We warmly invite you..."` or pair a poetic
     heading (e.g., `"Two Orbits Become One"` / `"19 – 21 February 2027"`) with the complete host +
     invitation sentence below.
   - Faint background stars shine through the card behind words (`families`, `celebration`), looking
     like stray dots. Bump the faux-glass card background alpha to `0.92–0.95` for crisp elder
     legibility.
6. **Add language toggle on Gate & lift legend contrast (`390-gate.jpg`, `390-hero.jpg`):**
   - Add the `EN | हि` toggle to the Gate screen so Hindi-speaking guests can switch language before
     tapping `"Tap to look up"`.
   - Brighten `"Star of Kavya"` / `"Star of Siddharth"` and `"Sound accompanies the night sky"`
     slightly (`#C8D2E6`) for effortless reading on dim mobile screens.

#### P2 — Looking Ahead to Round 2 Shots

- Capture and verify at both `390` and `1440`: Hindi (`?lang=hi`) + guest link (`?g=sharma-family`),
  **Scroll-drawn SVG Constellation Story**, **Events Sky Chart + tapped glass details card**
  (`rises at 7:30 PM`, `.ics`, map), **Orbit Countdown** (before / day-of / after),
  **Telescope-eyepiece Gallery**, **RSVP adding a named guest star** (mock mode), **Footer full sky
  with guest stars**, and **`prefers-reduced-motion`** static sky.
