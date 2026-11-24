# Missing Piece (missingpieceinvites.com) — company profile

Research date: 24 Nov 2026. Sources are cited inline; **unknown** = not found, **(inferred)** = reasoned from evidence, not stated anywhere.

## Snapshot
| item | finding | source |
|---|---|---|
| Brand | **Missing Piece** ("Missingpiece®" wordmark, jigsaw-piece logo), tagline "Website Templates for Wedding Invites", "Made with love. In India." | site footer / about page (`../site/about-page/content.md`) |
| Legal entity | **Blue Beryl Enterprise** — named as owner of all templates/IP and as data controller | privacy policy (`../site/privacy-policy/content.md`); Razorpay payment page T&C (`../site/_tech/razorpay/city.json`) |
| Entity type / GSTIN / CIN | **unknown** — "Enterprise" suggests a sole proprietorship/partnership (inferred); no GST/MCA record found by web search | web search "Blue Beryl Enterprise" (no match) |
| Location | **Delhi, India** — "exclusive jurisdiction of Delhi", trademark claims "under Delhi jurisdiction"; Razorpay contact phone +91 95993 86003 (Delhi-NCR mobile series, inferred) | privacy/terms pages |
| Founders / team | **unknown** — no names on the site, Razorpay pages, Instagram bio, or YouTube; no LinkedIn found | web searches (see bottom) |
| Prior incarnation | **Missing Piece Design** — a design studio site at `missingpiecedesign.com` (Framer; archived Dec 2023 – Sep 2024; pages /about, /projects, /contact, project pages *amangani, elephant, jugaad, natara, 2bu*; email contact@missingpiecedesign.com; about copy "You feel like you have everything in hand but something’s missing… That’s where we come in to complete the puzzle" — reused almost verbatim on today's About page). Domain now unresolvable. The FAQ still links `hello@missingpiecedesign.com` and some demos link `https://missingpiecedesign.com/`. | Wayback CDX + `wayback/missingpiecedesign-*.html` |
| Launch of invites business | YouTube channel @MissingPieceInvites joined **21 Jul 2025**; template copyright footers say "© Missing Piece 2025"; Razorpay payment pages for City/Beach/Mountain have the earliest IDs (`pl_RKaz…`, `pl_RKb4…`, `pl_RKbB…`, ≈ autumn 2025 by Razorpay id ordering — inferred); first Wayback capture of missingpieceinvites.com **8 Feb 2026**; CMS items re-created 25 Feb 2026 | YouTube about page; `../site/_tech/commerce-flow.md`; Wayback |
| Platform | Framer (site id `3bR6R2YrHoycodLqL6z8ep`), Razorpay Payment Pages, Framer Forms; GA4, Contentsquare, Meta pixel via PixelFlow | `../site/_tech/framer-runtime.md` |
| Business model | one-time sale of remixable **Framer templates** (buyer edits + hosts on own Framer account); no custom work, no editing service, no refunds | FAQ/terms; `../site/_tech/commerce-flow.md` |

## Catalogue & pricing
- 14 SKUs in the CMS (13 wedding templates + 1 save-the-date): Mountain, Ayodhya, City, City 2, City 3, Meenaya, Laavan, Meenaya 2, Raabta 2, Whimsical, Raabta, Beach, Thalassa (**INR 3,999** each) and Save the date (City 2) (**INR 1,999**). Categories: Hindu (6), Christian (2), Sikh (1), Muslim (2), South-Indian (2), Save the date (1).
- Charged amounts are ₹3,999.01–3,999.14 / ₹1,999.01 (unique paise per template).
- **Pricing history / discounts**
  - Hidden **"₹ 5999"** layer inside the buy-box/product-card components (in Feb-2026 product-card HTML and today) → a strike-through "was ₹5,999" anchor variant exists but is not displayed. (`wayback/product-card-city-20260208.html`; `../site/_tech/js/sources/_comp_uPJGykgEo.js`)
  - Feb 2026 home: prices rendered client-side as "…" (geo-currency component loading). May 2026: "INR 3999 (≈ $43 USD)". Aug–Nov 2026: plain "INR 3999".
  - International price table (GeoPricing, auto by IP): US $42–44, GB £31, CA C$58, AU A$59, NZ NZ$71, SG S$54, AE 152 AED, SA 173 SAR, QA 151 QAR, EU €36, CH 34 CHF, JP ¥6,737 … 45 countries.
  - Footer CTA component has an unused **"Phone - Discount Button"** variant; Feb-2026 hero copy: "Weddings are expensive and hard to manage. We make one part easy. Your invite."
  - Earlier template names in components: "Himalaya", "Mountains"; old route `/demos/mountains`; old product pages at `/product-card-<slug>` (moved to `/product-cards/…` by Apr 2026).
- Launch order (from paise suffix): City → Beach → Mountain → Laavan → Whimsical → Raabta → City 2 → Meenaya → Thalassa → (.10 unused) → Raabta 2 → City 3 → Meenaya 2 → Ayodhya. Wayback first-seen: city-3 & raabta-2 Jun 2026, meenaya-2 Jul 2026, ayodhya Nov 2026.

## Channels & audience size
| channel | handle | size | source |
|---|---|---|---|
| Instagram | **@missingpieceinvites** — "Missing Piece \| Premium Wedding Invites", verified ✓ | **~33K followers**, following 224; bio "Wedding invite website templates. Choose a template → Customize → Share. Available worldwide. Edit yourself in 10…", link missingpieceinvites.com | instagram.com/missingpieceinvites (fetched 24 Nov 2026) |
| YouTube | @MissingPieceInvites ("Missing Piece") | 51 subscribers, 2 videos, joined 21 Jul 2025 | youtube.com/@MissingPieceInvites/about |
| YouTube (old) | @MissingPieceTutorials | 404 (removed) — tutorials now presumably unlisted | footer link in Feb 2026 snapshot |
| Meta ads | PixelFlow-proxied Meta Pixel/CAPI on every page → paid social acquisition (inferred) | – | `framer-runtime.md` §9 |
| Email | hello@missingpieceinvites.com; hello@missingpiecedesign.com | | |
| Phone | +91 95993 86003 (Razorpay only) | | |
| Blog | 2 SEO posts, both dated 14 Aug 2026 | | `../site/blog*` |

## Reviews, testimonials, press
- On-site testimonials (Ticker of photo cards, quotes **baked into the images**): real-looking event photos of couples/relatives holding phones showing their invite, with quotes such as "Where did you get this invite from 😍?" was the most common question", "Honestly, it was *actually* easier than Canva…", "Absolutely loved every detail of this invite…", "Our Invite Went Viral in the Family Group. People Didn't Just RSVP…", "This invite is SO beautiful I'm lowkey jealous…", "My uncle actually called to ask where did you get this invite from?", "…Missing Piece = 100/10". The Framer component props also contain an older set of 7 text testimonials (Siddharth & Shreya, Angad & Guneet, Varun & Tanya, Sameer & Divya, Nikhil & Ambika, Abhishek & Pallavi, Hargun & Anshika) with stock-ish quotes ("…easier than ordering food on Zomato"). Self-published; unverifiable.
- Third-party reviews (Google, Trustpilot, Reddit, Justdial): **none found**.
- Press/media coverage: **none found**.
- Instagram social proof: ~33K followers & verified badge are the main trust signal.
- Mirrors/copies seen in search results: `missingpieceinvites.chaak.in` (dead), `shivamsapna.untitledagency.in` (dead; `untitledagency.in` is a Delhi/Noida brand agency) — relationship unknown; `defiant-pages-612500.framer.app` — a published City template copy.

## Policies (summary)
All sales final (digital product); personal-use licence; no editing service; paid "custom structural requests"; Framer bandwidth/domain costs borne by buyer; watermarks/identifiers may be embedded; Delhi jurisdiction; DPDPA 2023 rights. Details: `../site/_tech/commerce-flow.md` §5.

## Unknowns worth noting
Founders' identity, team size, revenue/units sold (Razorpay pages show `times_paid: 0`, which appears to be a per-item counter not exposed publicly — not usable), exact launch date, GST registration, physical address.

## Searches run (no useful hits unless noted)
"Missing Piece" wedding invite website templates; missingpieceinvites instagram founder; "missingpiecedesign" studio India; "missingpieceinvites.com" (✓ site pages); "framer.website" weds Missingpiece (✓ FAQ/terms snippets); "Missing Piece 2025" weds; site:framer.website weds Mehendi/Haldi; "Blue Beryl Enterprise" (+GST); Missing Piece Framer reviews Reddit; Wayback CDX for both domains (✓).
