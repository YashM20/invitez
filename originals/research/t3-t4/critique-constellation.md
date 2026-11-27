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

---

## Round 2 (Hero Polish Check · `2026-11-27`)

Reviewed the 6 updated hero shots (`390-hero.jpg`, `390-hero-mid.jpg`, `390-hero-merged.jpg`,
`1440-hero.jpg`, `1440-hero-mid.jpg`, `1440-hero-merged.jpg`).

### Resolved Since Round 1

- **Top header collision fixed on both 390 and 1440:** `KS · 6748 · RA 10H 53M · DEC +44°35'` now
  sits cleanly top-left on desktop, `|| Shri Ganeshaya Namah ||` is set cleanly in serif on its own
  row on mobile, and `EN | हि` + audio sits unobstructed top-right.
- **Hero text legibility fixed:** Moving the two lights into the upper sky band on `390-hero.jpg`
  and framing the names on `1440-hero.jpg` completely eliminated the flare washout over `ONE`, `21`,
  and `&`. The hero opener now looks genuinely editorial.

### Remaining Ranked Fixes (Before / With Full-Page Round 3)

#### P0 — Must Fix

1. **Mobile conjunction bloom still fogs out the sky (`390-hero-merged.jpg`):**
   - `1440-hero-merged.jpg` looks balanced, but on `390px` portrait the outer halo still turns the
     entire upper half of the screen into flat dusty grey (`#5c5c5d`), washing out the midnight-navy
     sky and weakening contrast behind `|| Shri Ganeshaya Namah ||`.
   - **Fix:** Normalize flare radius to `min(uRes.x, uRes.y)` and steepen the outer exponential
     falloff (`exp(-d * 9.0)`) with a warmer gold-ivory tint so the merged star stays compact and
     luminous on narrow phones while keeping deep `#050814` navy around it.

#### P1 — Polish

2. **Trailing orphan dot on mobile date (`390-hero.jpg`):** `19 – 21 FEBRUARY 2027 ·` still leaves a
   dangling `·` at the end of line 1 above `UDAIPUR, RAJASTHAN`. Hide the dot on `< 640px`.
3. **Keep mute/language controls reachable while scrolled (`hero-mid` / `hero-merged`):** The
   top-right `EN | हि` + audio bar disappears once scrolled past the top of the hero. Keep a light
   fixed audio/lang control visible (and add `EN | हि` to the Gate) so guests can mute or switch
   languages anywhere.
4. **Conjunction card copy & opacity (`390-hero-merged.jpg`, `1440-hero-merged.jpg`):** Capitalize
   `"We warmly invite you..."` (or join the host + invite sentence cleanly) and raise card backdrop
   opacity slightly (`0.93`) so background stars don't dot through the body text.

#### P2 — Round 3 Full-Page Checklist

- Ready to review all remaining sections once captured: Hindi (`?lang=hi`) + guest link, Story SVG
  constellation, Events sky chart + tapped glass card, Orbit Countdown, Telescope Gallery, RSVP
  guest-star addition, Footer full sky, and `prefers-reduced-motion`.

---

## Round 3 (Full-Page Review · `2026-11-27`)

Reviewed all 18 updated 390px and 1440px full-page screenshots (`gate`, `hero`, `hero-mid`,
`hero-merged`, `story`, `events`, `countdown`, `gallery`, `travel`, `rsvp`, `footer`).

### Resolved Since Round 2 & Standout Craft

- **Gate language switcher added (`390-gate.jpg`):** `EN | हि` sits cleanly centered at the top of
  the Gate.
- **Hero mobile date & conjunction card fixed (`390-hero.jpg`, `390-hero-merged.jpg`, `1440-hero-merged.jpg`):**
  Orphan separator dot is gone, `Kavya & Siddharth` + smooth full invite sentence reads cleanly, and
  card opacity prevents background stars from bleeding into body text.
- **Museum-grade new sections:** **Orbit Countdown** (`85 03 25 02` inside the closing gold-to-silver
  orbital arc), **Telescope Eyepiece Gallery** (top row — circular brass-ticked apertures with
  lat/lon `OBS · 01` captions), and **Desktop Events Sky Chart** (`1440-events.jpg`, ringed
  wedding-ceremony star + crisp faux-glass detail card) all look genuinely award-calibre.

---

### Ranked Improvements (Final Polish)

#### P0 — Must Fix (Visual Bugs)

1. **Neon magenta chroma-key illustrations in Gallery (`1440-gallery.jpg` bottom-left & bottom-right):**
   - Observations 04 and 06 use raw un-keyed `#FF00FF` magenta-background cartoon illustrations from
     the Rann shootout right beside twilight photography. The bright neon-pink rings shatter the
     luxury-minimal midnight-navy mood.
   - **Fix:** Replace both with moody/twilight Pexels/Unsplash wedding photography matching OBS
     01–03 & 05 (e.g. candlelit mandap, mehendi hands, dusk lakeside lights) and credit them in
     `public/o/constellation/CREDITS.md`.
2. **Severe star & label overlaps in Footer Sky (`390-footer.jpg`, `1440-footer.jpg`):**
   - On `390-footer.jpg`, `Kabir Bhatia`'s large opaque yellow circle lands directly on top of the
     central `K & S` monogram, and `Rhea Kulkarni` collides straight over `Harpreet & Rajeev Bh...`.
   - The guest stars render as flat pastel polka-dots rather than luminous stars.
   - **Fix:** Enforce a central exclusion zone (`r ≥ 0.25`) around `K & S` plus deterministic
     golden-angle spiral spacing (`angle = i * 2.39996`, `r = 0.28 + 0.14 * sqrt(i)`) so labels
     never collide at 390px or 1440px, and render guest stars as **crisp glowing pinpoint stars**
     (`3px` core + soft radial halo) matching the hero and story sky.
3. **Mobile Sky Chart tooltip overlaps neighbouring event stars & truncates (`390-events.jpg`):**
   - `Baraat & Wedding Cere... / Rises at 5:00 pm` truncates and covers the Haldi (`03`) and
     Reception (`05`) star dots on 390px.
   - **Fix:** Use a compact mobile badge (`04 · 5:00 pm` or short label) positioned away from adjacent
     nodes since the full title and details card sit right below.
4. **Mobile conjunction bloom still fogs out the upper sky (`390-hero-merged.jpg`):**
   - `1440-hero-merged.jpg` looks luminous and contained, while `390-hero-merged.jpg` still washes
     the top 55% of portrait screens into flat grey-taupe fog. Normalize halo radius to
     `min(uRes.x, uRes.y)` with steeper outer falloff (`exp(-d * 9.5)`) so deep `#050814` navy
     frames the core on mobile too.

#### P1 — High-Impact UX & Layout Polish

5. **RSVP radio inputs look checked in BOTH states (`390-rsvp.jpg`, `1440-rsvp.jpg`):**
   - Unstyled white native radio dots sit inside both `Joyfully attending` and `Regretfully
     declining`, looking like both options are selected simultaneously.
   - **Fix:** Custom-style the radio indicator (`appearance: none`, hollow `1px` starlight ring
     unselected, glowing warm gold core + gold pill border when `:checked`).
6. **Add year/city labels & trim height on mobile Story Constellation (`390-story.jpg`):**
   - On `390px`, the constellation SVG fills an entire 844px viewport with 4 unlabeled dots before
     the first story card appears. Cap mobile SVG height (`~300px`) and add subtle `2022 · 2024 ·
     2026 · 2027` labels beside the stars.
7. **Keep audio/language controls reachable on scroll + verify Hindi & RSVP-star persistence:**
   - Keep a subtle fixed top-right mute/lang pill once scrolled past hero, and verify `?lang=hi`
     (`390` + `1440`), an RSVP-submitted named star appearing in the Footer sky, and
     `prefers-reduced-motion`.
