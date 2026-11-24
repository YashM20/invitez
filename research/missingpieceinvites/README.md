# Missing Piece Invites: research and rebuild kit

Source: https://www.missingpieceinvites.com/ (captured Nov 2026, about 2.6 GB).
Purpose: re-engineer the site for **personal use only**. Their art, photos, icons, copy and audio are copyrighted (Blue Beryl Enterprise). Replace them before anything goes public, and that includes an invite you send to guests. See `REBUILD_PLAN.md` §0.

## Start here
0. **[`../../GOAL.md`](../../GOAL.md)**: the actual goal and scope (Vite app, templates only, exact recreation), step status and the recommended approach.
0. **[`EXTRACTION_TODO.md`](EXTRACTION_TODO.md)**: what's still left to extract or reverse-engineer before recreation can start.
0. **`framer-source/`** holds the **original Framer React source** for every page and component, recovered from the site's public source maps, plus `routes.json` (route → page source). This is the primary source for an exact recreation.
1. **`REBUILD_PLAN.md`** is the original broader plan (Next.js, editor, payments), now out of scope. It is still useful for its Framer feature → code mapping.
2. **`templates/_schema.md`** is the shared `template-data.json` schema (everything a couple can edit).
3. **`templates/_groupA_summary.md`** and **`_groupB_summary.md`** compare all 14 templates and list the shared components and template families.
4. **`site/_tech/`** contains `framer-runtime.md` (CMS, routing, animation system, code components), `commerce-flow.md`, `design-system.md`, `design-tokens.json`, Framer JS plus **source maps** in `js/`, and Razorpay captures.
5. **`business/`** contains `company.md`, `competitors.md`, `positioning.md` and Wayback snapshots.

## Layout
```
templates/<slug>/
  raw/                    demo + product-card HTML (plain GET and rendered after scroll)
  screenshots/            mobile 390 @2x + desktop 1440, segments, contact sheets, intro frames/video
  assets/{images,video,audio,fonts,other}   every media file (original resolution) + Framer JS/sources
  assets-manifest.json    url → local path, type, size, where it's used
  content.md, meta.json, analysis.md       all text, metadata/fonts/palette, design and UX teardown
  rebuild/
    layer-tree.{json,md}  Framer layer hierarchy with measured layout/styles (mobile and desktop)
    animations.json       exact motion values (appear springs, sticky/parallax, intro, slideshow, countdown…)
    template-data.json    editable content with demo values (shared schema)
    rebuild-spec.md       section-by-section build guide + "demo-only, drop it" checklist
site/<page>/              same capture format for home, templates, about, contact, blogs, policies, 404
site/_shared/             logo, favicon, fonts, nav/footer, CMS cover images
```

## Templates (14)
| slug | category | price | family |
|---|---|---|---|
| city, city-2, city-3 | Hindu | ₹3999 | City (lantern / palace) |
| savethedate-city2 | Save the date | ₹1999 | City |
| ayodhya | Hindu | ₹3999 | standalone |
| mountain | Hindu | ₹3999 | standalone |
| beach, laavan | Hindu / Sikh | ₹3999 | Beach |
| meenaya, meenaya-2 | South-Indian | ₹3999 | City engine / Raabta-2 |
| raabta, raabta-2 | Muslim | ₹3999 | City engine / Raabta-2 |
| whimsical, thalassa | Christian | ₹3999 | standalone |

## Key findings
- **Platform:** the site is built in Framer, and the Framer CMS has 14 template entries in 6 categories. The templates are hand-built Framer pages with the demo content written straight into the page, with no separate data file. Framer publishes its source maps, so the original source of all the custom code components was recovered.
- **Business model:** a Razorpay payment link per template (₹3,999.0x). The buyer gets a Framer "Remix" link and a tutorial, edits the template themselves, and hosts it free on `*.framer.website`. RSVP is just a `wa.me` link, and there are no refunds.
- **Shared kit:** the template-level pieces that recur are Watermark, Buy pill, SlideShow (with Countdown and music), Lenis smooth scroll, Ring-button CTAs, Event card, the sticky-layer parallax, and the falling-petals canvas. The rest of each template is illustration layers plus one of the shared section layouts.
- **Their bugs, so you don't copy them:** the category filter chips do nothing, the contact form's message box is labelled "Email", some Buy buttons go to another template's checkout, `missingpiecevites.com` links are misspelt, and the Gurmukhi mantra uses a font without Gurmukhi characters.
- **Competitors:** MyShaadhi Link, Saath Studio, InviteCraze, Invifest, Riwaaz and Zola/Joy. Missing Piece is at the top of the do-it-yourself price range and has no RSVP tracking.

## Recommended rebuild (short version)
Next.js 15 + Tailwind v4 + **Motion** (same engine as Framer, so spring values carry over 1:1) + Lenis + Embla. Each template is a JSON-driven React composition of shared sections. An `/admin` form editor writes `template-data.json`, invites live at `/i/<slug>`, and there is an optional real RSVP form. Start with **City** (milestone 2), then generalise.
