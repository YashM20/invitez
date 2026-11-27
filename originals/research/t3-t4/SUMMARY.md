# T3 · Departures & T4 · Constellation — Top 10 Actionable Tips

> One-page executive cheat sheet for both builders. Full specs, code sketches, font commands, and
> licences are in [`departures.md`](departures.md), [`constellation.md`](constellation.md), and
> [`references.md`](references.md).

---

## T3 · Departures (Airport Board & Boarding Passes)

1. **Use 4-layer 90° split-flap halves, not 180° flips:** `top-static (next)` + `bottom-static (curr)` + `top-flap (0 → -90deg, ease-in)` + `bottom-flap (90deg → 0, ease-out)` with `backface-visibility: hidden` and opacity-only shading scrims. Never animate `box-shadow`.
2. **Remove `will-change` after settle & cap mobile columns:** Unmount the two animated flap layers as soon as a cell settles (saves mobile GPU tile memory on 80+ cells) and keep 390px rows to **14–18 chars**.
3. **Organic settle order (75–110 ms/step):** Seed 4–12 drum steps + `0..420 ms` start jitter per cell, slowing the final 2 flaps slightly (`115 → 145 ms`) so columns lock in over 2.8–4.5 s.
4. **Flip Devanagari as whole-line Solari slats, never per-letter:** Splitting Hindi/Marathi into character flaps breaks conjuncts and matras. Keep IATA/flight codes/times on char flaps; flip `hi`/`mr` names & destinations as full-width slats.
5. **Typography (OFL + Marathi-safe):** Self-host **Barlow Condensed** (display/board) + **IBM Plex Mono** (codes/times/PNR, `tabular-nums`) + **Barlow** (UI) + **Mukta** (`hi`/`mr` — verified in core's `MARATHI_FONTS`). Never lead `mr` with `Rozha One`, `Kalam`, `Hind`, or `Tiro Devanagari Hindi`.
6. **True boarding-pass geometry + zero-dep SVG barcodes:** 70/30 tear-off card with circular cut-out notches on desktop (stacked with side notches on 390px), deterministic **Code 128** linear bars on the stub, **PDF417** block on the RSVP confirmation pass, and direct offscreen `<canvas>` PNG download (skip `html2canvas`).
7. **Demo story IATA route with elevated arcs:** `BOM` (Mumbai, 2022 Bandra) → `PNQ` / `IXC` (Pune & Chandigarh, 2024 family lunch) → `UDR` (Udaipur, 2026 proposal & Feb 2027 wedding). Add a subtle perpendicular Bézier lift on short domestic hops and animate an SVG plane along `offset-path` via core's `useScrollProgress`.
8. **Passport gallery contrast & crisp "thunk" stamps:** Contrast the dark matte Solari board with warm cream passport paper (`#F4EFE3`), faint SVG guilloché waves, `mix-blend-mode: multiply` ink stamps (3 shapes: rectangle, circular `<textPath>`, oval), and a 240 ms compositor-only scale+rotate thunk (`useInView`). Skip animated `<feTurbulence>`.
9. **Audio that feels warm, not stressful:** Layer Web Audio synthesized flap clacks (rate-limited ≤ 15/s, ±pitch jitter) + a warm 2-tone boarding chime (`G5 → E5`, or Freesound CC0 IDs `261244` & `674488`) over a soft lounge pad (Kevin MacLeod _Infinite Perspective_, CC BY 4.0). Always obey `AudioGate`.
10. **Strict colour discipline:** 90% matte obsidian (`#0E1013`) and chalk-white (`#F4F2EC`); reserve Solari amber (`#F5B82E`) strictly for live status (`BOARDING`, `FINAL CALL`), IATA codes, and primary actions.

---

## T4 · Constellation (Generative Night Sky)

1. **Deterministic sky from couple names (`cyrb128` → `mulberry32`):** Hash `partnerA + partnerB + weddingDate` so every couple gets a unique, repeatable sky; sub-seed Partner A (warm gold `#FFE3A8`) and Partner B (silver-blue `#D7E7FF`) orbits, plus every RSVP guest's named star.
2. **Make stars look astronomical, not TV static:** Use a power-law brightness curve (`Math.pow(rng(), 2.8)`) so 85% are whisper-faint pinpricks and only 5% glow as beacons, plus 30% gently clustered along a seeded diagonal Milky Way band in warm-biased blackbody hues.
3. **Choose Raw WebGL2 + optimized Canvas2D fallback (zero new deps):** One full-screen shader pass for the two orbiting lights + scroll-driven `uMerge` bloom flare, plus one `gl.POINTS` draw call (~3.5 KB gz, <2 ms GPU on Moto G Power, no `package.json` edits needed). Canvas2D fallback must use pre-baked 64×64 offscreen glow sprites (never per-frame `shadowBlur` or `radialGradient`).
4. **Protect mobile GPU & battery:** Cap `dpr = Math.min(devicePixelRatio, 1.5)`, pause `rAF` off-screen and on hidden tabs, handle `webglcontextlost`, and render one calm static frame under `prefers-reduced-motion: reduce`.
5. **Scroll-drawn SVG constellation with zero layout thrash:** Use `pathLength="100"` on the story `<path>` connecting 2022 → 2024 → 2026 → 2027 with native CSS `animation-timeline: view()` (`stroke-dashoffset: 100 → 0`) and core's `useScrollProgress(--const-p)` as fallback.
6. **Faux-glass over live canvas; cap real blur tightly:** Never put `backdrop-filter` on full-bleed sections or large modals over animated WebGL. Default cards should use dark-navy translucent gradients + `1px` specular top border (0 ms GPU readback); allow `backdrop-filter: blur(8px)` only on small tapped event popovers (`≤ 360×320px`).
7. **Typography (OFL + Marathi-safe, zero Cormorant/Gotu):** Self-host **Instrument Serif** (`400`, normal + italic) + **Plus Jakarta Sans** (`300;400;500`) + **Tiro Devanagari Marathi** + **Mukta** (both verified in core's `MARATHI_FONTS`). Avoid `Bodoni Moda` (used by Opening Credits) and banned `Cormorant`/`Gotu`.
8. **Optional "Real Udaipur Sky" layer in ~7 KB gz:** If adding a real-sky badge/mode for 20 Feb 2027 at 7:15 PM IST (`24.5854°N, 73.7125°E` — Orion & Sirius high overhead!), use **Yale BSC5** (Public Domain / CC0 via `frostoven/BSC5P-JSON`) filtered to mag ≤ 4.5 (~900 stars), NOT HYG (CC BY-SA 4.0 ShareAlike).
9. **Celestial audio + guest-star chime:** Pair a delicate CC BY 4.0 track (Kevin MacLeod _Evening Fall (Harp)_ or _Midsummer Sky_, credited in footer + `CREDITS.md`) or CC0 Debussy _Clair de Lune_ (Musopen) with a zero-KB Web Audio pentatonic star chime seeded from the guest's name on gate tap & RSVP.
10. **Luxury-minimal colour & elder legibility:** Deep midnight navy (`#050814` → `#0A1126`) + warm starlight (`#FFF4DE`), hairline `1px` rules (`rgba(255,243,214,0.16)`), circular telescope-eyepiece frames for gallery photos, and `≥ 16px` warm ivory text (`#F3EFE6`, >13:1 contrast) inside cards.
