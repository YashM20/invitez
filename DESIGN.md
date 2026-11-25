# Design

There are two surfaces, and they follow different rules.

## 1. Templates (the 14 invites): copy, never design

- **The source of truth, in priority order:**
  1. The live site's reference captures: `research/missingpieceinvites/templates/<slug>/screenshots/reference/` (breakpoint shots, scroll frames, intro timeline every 100 ms, interaction states, style oracle).
  2. The recovered Framer source (`research/missingpieceinvites/framer-source/`), plus each template's `rebuild/source-graph`, `asset-map`, `css/` and `inline/`.
  3. The runtime behaviour notes: `framer-source/runtime/API.md`.
- **Breakpoints:** Framer's own. Phone is below 810px, then tablet and desktop. Some templates have extra rules at 1199, 709 and 499px. Never add Tailwind breakpoints to template code.
- **Typography:** the original font files and `@font-face` rules from each template's `font-map.json`, self-hosted, with the same unicode-range subsets and `font-display`.
- **Motion:** the original springs, durations, delays, sticky and scroll transforms, exactly as encoded in the source and appear data. Smooth scroll uses Lenis with the template's own settings.
- **Deliberately dropped:** the "Missingpiece®" watermark, the Buy-now pill, local-currency pricing, links to the vendor's site and checkout, and analytics. Nothing else.
- **Allowed differences:** only invisible ones, such as image formats (AVIF/WebP at identical rendered size), font subsetting and code splitting. GPU effects (TypeGPU) may replace a Canvas2D or DOM effect only if the frames match.

## 2. App shell (the gallery and the frame around a template): ours, minimal

- **Gallery `/`:** a quiet grid of the 14 templates showing cover art, name and category. Opening one goes to `/t/<slug>`, which is the full template with no chrome on top.
- **Look:** near-monochrome, so the templates carry the colour. Dark ink on warm off-white, with one accent at most. Hairline borders, no drop shadows on resting surfaces, and nothing rounder than 12px except pills.
- **Type:** one UI sans (system stack or Inter variable). Tabular numbers. Headings weight 560 with -0.02em tracking.
- **Motion:** use motion.dev. Ease-out-expo for entrances (≤500 ms) and 150–200 ms for hovers. A shared-element transition from gallery card to template is allowed if it doesn't delay the template's own intro. Respect reduced motion everywhere.
- **Components:** use ui-sdk.dev primitives where they fit. Tailwind v4 tokens live in one CSS file, so there are no raw hex values in the shell's components.
- **Shell state (zustand):** global music mute, reduced-motion override, last-viewed template. It never holds template content.
