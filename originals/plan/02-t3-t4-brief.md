# 02 — T3 and T4 brief (code-native templates)

**User direction (2026-11-27):** the user liked Opening Credits much more than the illustrated Rann style.
They want **two more templates, different from illustration-led art**, in styles a code model is good at.
Creative freedom is full. Public resources may be used, **including copyrighted ones, as long as they're
credited**.

Everything in [`01-build-brief.md`](01-build-brief.md) still applies: ownership, core usage, never
importing from the recreations, the quality bar, performance, commits, ports, one browser, and no
subagents. Read it first, plus `00-plan.md` section 2 and the core README (`src/originals/core/README.md`).

## Concepts (seeded; the owning builder may refine them and must justify changes in its README)

### T3 · **Departures**: the wedding as a journey you're booked on

The invite is an airport and travel experience, rendered entirely in type and UI. It suits destination
weddings and NRI families.

- **Gate:** a boarding pass for the guest family (`?g=`): "PASSENGER: MEHTA FAMILY × 4", a barcode, and
  a "Check in" button that unlocks audio.
- **Hero signature:** a **split-flap departures board** (Solari) that clacks through random characters and
  settles on the couple's names, "NOW BOARDING: FOREVER", the date and the destination. Use real 3D
  flap flips, compositor-only (transform/backface), with optional clack sound.
- **Story:** the "flight path" of the relationship: city codes on an animated great-circle arc map (SVG),
  with layovers as story beats.
- **Events:** **flights**. Each has a flight number (e.g. `MEH 101` Mehendi), a gate (the venue), a
  boarding time, a dress code as the "baggage allowance", and .ics, map and RSVP.
- **Countdown:** "Departs in". On the day: "Boarding now". After: "Landed: married N days".
- **Gallery:** passport pages with ink-stamped photos; stamps land with a satisfying thunk.
- **RSVP:** **check-in**: seats are the headcount, plus a meal preference. The confirmation is a
  personalised boarding pass that can be saved as an image or .ics.
- **Footer:** "Thank you for flying with us".
- **Look:** airport signage. Black and amber or Swiss-transit yellow, crisp condensed grotesk plus
  monospace, Devanagari via a matching sans (Mukta, Anek, Baloo 2 — check Marathi support if `mr`).

### T4 · **Constellation**: two lights, one sky

A generative, real-time night sky, drawn by code and seeded from the couple's names, so every couple's
sky is unique.

- **Gate:** black. A single point of light breathes; "Tap to look up" unlocks audio.
- **Hero signature:** two lights, seeded from each partner's name, drift in slow orbits. As you scroll they
  draw closer and **merge into one** at the wedding date. Behind them, a star field generated
  deterministically from both names (a WebGL2 shader or a small library like OGL; Canvas2D fallback;
  pause off-screen; reduced motion gives a static sky).
- **Story:** scrolling draws a **constellation** connecting the story beats (stars with labels). Lines
  draw on as you scroll.
- **Events:** each event is a star or planet on a sky chart, with its time shown as "rises at 7:30 PM".
  Tap for the details card (glass UI) with .ics, map and RSVP.
- **Countdown:** orbit-based (an arc closing). On the day: "Tonight". After: "N days of starlight".
- **Gallery:** photos appear as softly glowing "observations" in a telescope-eyepiece frame.
- **RSVP:** each guest who RSVPs **adds a named star** to the sky. It persists locally and is visible in
  mock mode.
- **Footer:** the full sky with every guest's star.
- **Look:** deep navy-black, warm starlight, a thin elegant serif plus a quiet sans, and generous space.
  Luxury-minimal.

## Ownership

| path                                                          | owner                                     |
| ------------------------------------------------------------- | ----------------------------------------- |
| `originals/research/t3-t4/**`                                 | research agent                            |
| `src/originals/departures/**`, `public/o/departures/**`       | departures builder                        |
| `src/originals/constellation/**`, `public/o/constellation/**` | constellation builder                     |
| `src/originals/core/**`, `src/router.tsx`, `vite.config.ts`   | core agent only (ask via the coordinator) |

Routes come for free: core's router loads `src/originals/<slug>/index.tsx` via `import.meta.glob`, at
`/o/departures` and `/o/constellation`. If the gallery list needs a name entry, tell the coordinator.

## Resources and credits

- Free sources come first: Google Fonts (OFL), Pexels/Unsplash photos, Freesound CC0/CC-BY sounds,
  and FMA, Pixabay or Incompetech music.
- **Copyrighted material is allowed for now, with credits.** List every asset in
  `public/o/<slug>/CREDITS.md` with title, author, source URL and licence. Mark any non-free item
  `COPYRIGHTED — replace before selling`, and also credit it visibly in the template's footer or
  credits.
- Demo content is shared: `originals/research/content/demo-content.json`, through core's `useInvite()`.
  Override locally if the concept needs it, e.g. airport codes.
