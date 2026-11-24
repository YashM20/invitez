# About (`/about-page`) — rebuild spec

Sources: `raw/*`, `content.md`, `screenshots/*-contact-sheet.jpg`, `../_tech/js/sources/_page_about.js`.
Height **3,156 px desktop / 3,982 px mobile**. Route id `HR6aM93Mr`. Title "About Missing Piece – Modern Wedding Website Invites". No appear animations (`appear-animations.json` = null), no sticky elements, no ticker — the simplest page on the site.

## Sections
| # | Section | Desktop y | Mobile y | Layout |
|---|---|---|---|---|
| 0 | Nav bar + section-line rule | 0–92 | 0–110 | shared (`../_shared/nav-footer.md`) |
| 1 | Story copy | 202–530 | 114–652 | single text block, left-aligned, max-width ≈ 700 px, starting x≈72 (desktop). Manrope **20/400, line-height 24, letter-spacing −0.6 px**, `#000`; "Missing Piece" in **700**. Three paragraphs separated by blank lines (see below). Then centred black pill CTA "Choose a template" → `/templates` (y≈690 desktop). |
| 2 | FAQ "Questions ? Answers." | 872–2,492 | 898–2,597 | identical accordion to home (24 Q), + "Any other question? Email Us" pill (`mailto:hello@missingpiecedesign.com`) |
| 3 | Subscribe section | ~2,180–2,500 | — | same as `/templates` (shader preset "Pulse", speed 8, radius 29); Framer Form `https://api.framer.com/forms/v1/forms/b3cba50b-27a2-47e1-8412-8fafc4cf04b2/submit` (field `Email`) |
| 4 | Footer | 2,734–3,156 | 2,781–3,982 | shared |

## Copy (verbatim)
> Planning a wedding can often feel overwhelming. Sometimes you’ve chosen the outfits, booked the venue, and finalized the rituals, yet something still feels incomplete. You want a way to bring your love story alive, to share every detail with grace, or maybe you just want to add that final touch of magic. You feel like you have everything in hand but the heart of it is missing… A digital invite that reflects your journey, crafted with care, beauty, and respect for your time and money.
>
> That’s where **Missing Piece** steps in — to complete your puzzle.
>
> Made with love. In India.

(The brand name/puzzle-piece logo is the metaphor: the invite is the "missing piece" of the wedding planning puzzle.)

## Animations / interactions
- None beyond the accordion open/close (Framer variant transition; answer text is in the DOM at `opacity:0`, row expands) and the shader background in the subscribe card.
- Hover probe found no hover effects. Right-click disabled (footer `withoutRightClick` override).

## Rebuild notes
- One `<Prose>` block + `<CTAButton>` + reused `<FAQ>`, `<SubscribeCard>`, `<Footer>` components. No custom assets beyond the shared logo/footer couple illustration (`../_shared/brand/`).
- Mobile: same text at 20/24 px with 16 px side padding; CTA full content width ≈ 160 px centred.
