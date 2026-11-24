# REBUILD PLAN — a personal Missing-Piece-style wedding-invite platform

> **Superseded scope (2026-11-24):** the actual goal is a small **Vite app with only the templates, recreated exactly with full animations**. See [`D:\MyRepo\invitez\GOAL.md`](../../GOAL.md). The Next.js, editor, RSVP and payments parts below are out of scope; keep this file only for its feature → implementation notes.

Inputs: marketing-site capture `site/` (home/templates/about rebuild specs, `_shared/`, `_tech/`), 14 template captures `templates/<slug>/` (analysis.md, rebuild/rebuild-spec.md, layer-tree, animations.json, **template-data.json** per `templates/_schema.md`), business research `business/`.

> **Licensing first.** Missing Piece's illustrations, photos, 3D icons, testimonial images, copy, template designs and audio are copyrighted (owner: Blue Beryl Enterprise; their terms forbid copying, modification, resale, white-labelling). Using the captured assets is acceptable only for **private study / a personal, non-public prototype**. Before anything is shared publicly (even your own wedding invite sent to guests) replace every illustration, photo, icon and piece of copy with your own, commissioned, or properly licensed material. Fonts (Manrope, Cormorant family, Aboreto, Yaldevi, Gotu, Inter) are Google Fonts under the SIL OFL — free to reuse. Lenis (MIT), vaul (MIT) and Motion (MIT) are fine. Do not reuse their brand name, logo or watermark.

---

## 1. What we are actually rebuilding
| Missing Piece piece | What it really is | Our equivalent |
|---|---|---|
| Marketing site (11 pages) | Framer site, monochrome, Manrope, CMS gallery | Small static site (optional for personal use — a template gallery page is enough) |
| 14 templates | 14 hand-built Framer pages with demo data baked in | **14 JSON-driven React templates** sharing one component library |
| Purchase | Razorpay Payment Page (fixed ₹3,999.0x) | none (personal) — optional Razorpay Payment Link / Checkout later |
| Delivery | Framer remix link + tutorial; buyer edits in Framer | **Our editor**: a form that writes `template-data.json` for an invite |
| Hosting | buyer's Framer free plan `*.framer.website` | one deployment; each invite = `/i/<slug>` (or subdomain/custom domain) |
| RSVP | `wa.me` link | `wa.me` link **plus** an optional real RSVP form + guest list |

## 2. Recommended stack
| layer | choice | why |
|---|---|---|
| Framework | **Next.js 15 (App Router) + React 19 + TypeScript**, SSG for templates/gallery, server actions for editor/RSVP. (Astro + React islands is a valid lighter alternative if you never need the editor/RSVP backend.) | Templates are animation-heavy React; the editor/RSVP need server code; static export per invite is trivial |
| Styling | **Tailwind CSS v4** + CSS variables per template (`--tpl-*` tokens from `design-tokens.json → templates`) | per-template theming without per-template CSS files |
| Animation | **Motion** (`motion/react`, the framer-motion successor — the same engine Framer uses, so spring params map 1:1) | appear effects, text reveals, variants, `useScroll` parallax |
| Smooth scroll | **Lenis** (`lenis/react`), `duration = intensity/10` (1–3 s) on invites only | matches `SmoothScroll_Prod` exactly |
| Carousel / slideshow | **Embla Carousel** (+ autoplay plugin) | replaces Framer `SlideShow` (drag, autoplay, arrows, dots) |
| Marquee | CSS keyframes (duplicated track) | replaces `Ticker` |
| Bottom-sheet menu | **vaul** | the site literally uses vaul inside `Drawer_Prod` |
| Shader background | `@paper-design/shaders-react` (warp/mesh gradient) or a CSS conic/radial gradient fallback | replaces `AnimatedGradientBackground` (it is built on paper-design shaders) |
| Particles (petals) | small `<canvas>` hook (port of `ParticlesBackground_1.js`, 50 sprites, rotation .2) | City 3 / Raabta 2 |
| Data | `template-data.json` (schema `templates/_schema.md`) validated with **Zod**; invites stored as JSON in **SQLite (Drizzle) or Supabase**; assets in local `/public` or **Cloudflare R2 / Supabase Storage** | simple, portable |
| Editor/admin | Next.js route `/admin` protected by a single password (or Auth.js), **react-hook-form + Zod**, live preview iframe | "fill a form" experience they promise |
| Media pipeline | **sharp** at build/upload: AVIF + WebP, widths 480/960/1600/2400, blur placeholder; audio → 128 kbps MP3/AAC; fonts via `@fontsource-variable/*` subset latin+latin-ext (+ devanagari for Gotu) | their PNGs are 0.5–4 MB each |
| Hosting | **Vercel** or **Cloudflare Pages/Workers** (static invites on CDN) | free tier is enough for a few invites |
| Optional payments | **Razorpay Payment Links API** or Standard Checkout + webhook → mark invite paid | same provider they use |
| Analytics | none, or privacy-friendly Plausible/Umami | |

## 3. Architecture
```
apps/web (Next.js)
├─ app/(marketing)/            home, /templates (gallery), /templates/[slug] (product page)  [optional]
├─ app/demo/[template]/        renders template with its demo template-data.json (+ "DEMO" watermark)
├─ app/i/[invite]/             renders a saved invite (SSG/ISR; `noindex`)
│   └─ [group]/                optional per-guest-group page (events subset)  — "private event pages"
├─ app/admin/                  list invites, create from template, form editor, asset upload, publish
├─ app/api/rsvp/               POST RSVP → DB (+ optional WhatsApp/email notification)
├─ templates/<slug>/           index.tsx (layout = sections), theme.ts (tokens, fonts), art.ts (asset map), demo.json
├─ components/invite/          shared section & primitive library (below)
├─ components/site/            marketing components (nav, drawer, product card, ticker, FAQ…)
├─ lib/schema.ts               Zod schema mirroring templates/_schema.md
└─ lib/media.ts                sharp pipeline, responsive <Image> helpers
```
- **Template = config + composition.** Each template exports `{ id, name, category, theme, sections: SectionConfig[], art }`; sections are generic components fed by `template-data.json` + the template's art/theme. The 14 Framer pages share ~80 % of structure (hero names, invite block, event cards, map CTA, meet-the-couple slideshow, RSVP CTA, things-to-know, Instagram CTA, countdown footer) — see each `templates/<slug>/rebuild/rebuild-spec.md`.
- **Per-guest-group pages:** `events[].groups: string[]`; `/i/<invite>/<group>` filters events — implements "Invite different guests to different events" without duplicating pages.
- **Edit-after-sharing:** saving in admin revalidates `/i/<invite>` (ISR `revalidatePath`) — same URL, instant update.
- **Personal guest links (improvement):** `/i/<invite>?to=Sharma%20Family` greets the guest by name.

## 4. Framer feature → implementation mapping
| Framer feature (where seen) | Exact values captured | Implementation |
|---|---|---|
| Appear effect (all pages) `data-framer-appear-id` | marketing: opacity .001→1, spring bounce .2, dur .4/1/1.5/2.3, delay .6–.8, y −20 / x −100; templates: **y 400→0, spring bounce 0, dur 5.2–5.6 s** | `<Appear>` wrapper: `motion.div initial={{opacity:0,y}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{type:"spring",bounce,duration,delay}}` — values from `templates/*/rebuild/animations.json` |
| Pre-hydration appear (`animator` WAAPI) | — | not needed; SSR + CSS `@starting-style` or Motion is fine. Avoid flash: render `opacity:0` initial only when JS available |
| Text effect (home hero) | blur(10px)+y10 → 0, per word/char, spring bounce 0 dur 1.5–2, stagger .05 | `<RevealText split="word|char">` with Motion `stagger` |
| Loop effect (hero 3D ring) | rotateY 0→−360, 50 s linear, perspective 800 | CSS keyframes on `preserve-3d` ring; pause offscreen with IntersectionObserver |
| Sticky stacking / parallax (features; 12 sticky frames per template) | `position:sticky; top:50px / 200px` | plain CSS sticky; for illustration parallax use `useScroll` + `useTransform` only where Framer used scroll transforms (check `animations.json`) |
| `SmoothScroll_Prod` (demos) | Lenis `duration: intensity/10` (intensity 10–30) | `<ReactLenis root options={{duration}}>` on invite routes only |
| `SlideShow` (gallery) | autoplay interval, drag, arrows, dots, effects (see `gallery_settings`) | Embla + Autoplay; ornate frame as overlay PNG/SVG |
| `Audio` (music toggle) | loop, user-initiated play (browser autoplay policy) | `<MusicToggle src>` — `<audio loop preload="none">`, floating round button, pauses on `visibilitychange` |
| `CountdownTimer` | days:hours:min:sec to `countdown.target_iso` (zeros after) | `useCountdown(target)` with `requestAnimationFrame`/1 s interval, `Intl` formatting |
| `ParticlesBackground` | 50 rose petals, size, speed, rotation .2, fade 2 s | `<PetalCanvas>` port |
| `Ticker` (testimonials) | speed 50 px/s, gap 10, left | `<Marquee speed={50}>` CSS |
| `Drawer_Prod` (menu) | vaul, overlay rgba(0,0,0,.4), handle 48×6 | vaul `Drawer` |
| `AnimatedGradientBackground` | Mist (speed 36) / Pulse (speed 8), Checks, distortion 12, swirl 80 | paper-design `Warp`/`MeshGradient` or CSS gradient |
| `GeoPricing` / `GeobasedCurrency` | 45-country price table | skip (personal) or `Intl.NumberFormat` + Vercel geo header |
| CMS Templates/Categories + `?category-2=` filter + Load More (9/8/6/4 per page) | schema in `site/_tech/framer-runtime.md §4` | `templates.json` + client filter state (`?category=`), working chips, "Load more" reveal |
| Framer Forms (contact/subscribe) | 4 form ids, honeypots | server action + Resend email / DB; honeypot field |
| Variants per breakpoint (Phone/Desktop frames) | breakpoints 810 / 1200 / 2000 | Tailwind responsive classes; separate `EventCardPhone/Desktop` only where art differs |
| Pulsing double-ring CTA (map/RSVP/IG) | concentric ellipses | `<RingButton>` with CSS `@keyframes pulse` (scale 1→1.4, opacity 1→0) |
| Watermark + "Buy Now" pill (demo only) | full-page repeating "Missingpiece®", fades in ~1.5 s | `<DemoOverlay>` only on `/demo/*` (your own mark) |
| `withoutFramerBadge` / `withoutRightClick` | CSS hide badge; block contextmenu | not needed |
| Smart links | `wa.me/91…`, Google Maps, Instagram | `<SmartLink kind="whatsapp|maps|instagram">` builders with prefilled WhatsApp text |

## 5. Shared component library
**Invite primitives:** `ThemeProvider` (tokens/fonts), `Appear`, `RevealText`, `StickyLayer`, `ParallaxLayer`, `ArtImage` (responsive AVIF/WebP), `TextureBand` (damask/colour bands), `Divider/Ornament`, `RingButton`, `SmartLink`, `MusicToggle`, `Countdown`, `PetalCanvas`, `LenisProvider`, `DemoOverlay`.
**Invite sections:** `HeroNames` (caps + script variants), `Invocation` (deity image + mantra, script-aware font), `InviteBlock` (blessings/hosts/request/names/relation lines; `native_script` lines), `EventList` + `EventCard` (phone/desktop, arch frame, date/venue/time/map), `LocationCTA`, `Breaker` (vehicle/illustration transitions), `MeetTheCouple` (message + `GallerySlideshow`), `StoryBlock`, `RSVPCTA` / `RSVPForm`, `ThingsToKnow` (icon tiles: hashtag, weather, staff, parking), `InstagramCTA`, `CountdownFooter`, `SaveTheDate` (hero + events + "formal invite to follow").
**Marketing:** `NavBar` + `TickRule` + `MenuDrawer`, `HeroCarousel3D`, `CategoryChips`, `ProductCard` (MacBook/phone mock), `LoadMore`, `FeatureList` (sticky), `HowItWorks` (video cards), `ComparisonTable`, `TestimonialMarquee`, `FAQAccordion`, `ShaderCard` (IG/subscribe), `Footer`.
**Admin:** `InviteForm` (generated from Zod schema: couple, families, events array w/ drag reorder, gallery uploader, RSVP number, music upload, countdown date, groups), `LivePreview`, `AssetUploader` (sharp), `PublishBar`, `GuestList/RSVP table` (CSV export).

## 6. Data model (extends `templates/_schema.md`)
```ts
Invite { id, slug, templateId, data: TemplateData /* _schema.md */, groups?: {id,name,eventIds[]}[],
         status: "draft"|"published", publishedAt, password?: string, noindex: true, expiresAt? }
Rsvp   { id, inviteId, groupId?, name, phone?, count, eventIds[], dietary?, message?, createdAt }
Asset  { id, inviteId, kind: "image"|"audio", original, variants: {avif:[], webp:[]}, width, height, blurDataURL }
```
Template-level (not user-editable) keys from A/B's extensions — `theme.fonts`, `theme.colors`, `theme.art`, `theme.smooth_scroll`, `effects.falling_petals`, `gallery_settings` — live in `templates/<slug>/theme.ts`, while couple-editable keys live in `Invite.data`.

## 7. Asset pipeline
1. **Import (study only):** copy `templates/<slug>/assets/**` into `content/reference/<slug>/` (git-ignored) — never into `public/` of a public deployment.
2. **Optimise:** `sharp` → AVIF (q≈50) + WebP (q≈75) at 480/960/1600/2400 w, keep alpha for layered illustrations; generate 16 px blur placeholders; strip metadata. Expect 80–90 % size reduction vs their PNGs (covers are 0.5–4 MB).
3. **Huge illustration layers:** split tall art into viewport-sized tiles or use `loading="lazy"` + `fetchpriority="high"` only for the hero layer.
4. **Fonts:** `@fontsource-variable/manrope`, `@fontsource/cormorant(-upright|-infant)`, `aboreto`, `yaldevi`, `gotu` (devanagari subset only where the mantra is used); `font-display: swap`; preload hero font only. (Framer declared ~100 subsets per page.)
5. **Audio:** normalise to −14 LUFS, 128 kbps MP3, `preload="none"`.
6. **Video (marketing how-to):** H.264 + AV1/WebM, poster frame, ≤1.5 MB.
7. **Replacement track:** keep an `ASSET_REPLACEMENTS.md` checklist per template (every reference asset → your own art) before going public.

## 8. Milestones
| phase | scope | done when |
|---|---|---|
| **0. Setup** (½ day) | Next.js + Tailwind + Motion + Lenis + Zod; import `template-data.json` files; design tokens → CSS vars | `pnpm dev` renders a blank invite page from City JSON |
| **1. Primitives** (2–3 days) | Appear/RevealText/Sticky/Parallax/ArtImage/RingButton/MusicToggle/Countdown/LenisProvider/SmartLink; media pipeline script | Storybook/`/lab` page shows each primitive with captured timings |
| **2. First template — City** (3–4 days) | build all City sections from `templates/city/rebuild/rebuild-spec.md` + `animations.json`; phone + desktop; compare side-by-side with `templates/city/screenshots/*contact-sheet.jpg` | visual diff acceptable at 390 & 1440; Lighthouse ≥ 90 mobile |
| **3. Generalise** (4–6 days) | port remaining Hindu templates (City 2/3, Ayodhya, Mountain, Beach, Laavan), then Meenaya ×2, Raabta ×2 (Urdu/RTL lines), Whimsical, Thalassa, Save-the-date; extract shared sections | all 14 render from their demo JSON at `/demo/<slug>` |
| **4. Editor** (3–4 days) | `/admin`: create invite from template, schema-driven form, uploads via sharp, live preview, publish/unpublish, groups | you can create your own invite in < 15 min on a phone |
| **5. RSVP & sharing** (2 days) | RSVP form (per event, headcount, dietary), guest table + CSV, WhatsApp share text, OG image per invite (`next/og`), `noindex`, optional password | guests can RSVP; you see the list |
| **6. Gallery/marketing (optional)** (2–3 days) | home/templates pages per `site/home|templates/rebuild-spec.md` with working filters + Load More, product pages | browsing & demo flow works end-to-end |
| **7. Payments (optional, only if ever public)** (1–2 days) | Razorpay Payment Links/Checkout + webhook → unlock editor; refund & licence pages of your own | test-mode purchase unlocks an invite |
| **8. De-risk for public use** | replace all Missing Piece art/copy/photos/icons/testimonials; own brand; legal pages | `ASSET_REPLACEMENTS.md` 100 % checked |

## 9. Quality bar / gotchas
- Respect `prefers-reduced-motion` (drop 5 s rises & smooth scroll); keep total JS < 150 KB on invites (Motion `LazyMotion`, no Lenis on reduced-motion).
- Audio must start from a user tap (their terms admit autoplay doesn't work).
- Large sticky stacks + Lenis can jank on low-end Android — test on a real ₹10k phone; use `transform`/`opacity` only.
- Devanagari/Gurmukhi/Urdu text: set `lang` attributes and proper fonts (Gotu for Devanagari; Noto Nastaliq Urdu for Urdu; Mukta/Noto Sans Gurmukhi if you add Punjabi).
- Invites contain personal data (family names, phone numbers, venues): `noindex`, unguessable slugs or password, delete/expire after the wedding.
- Their known bugs to *not* copy: non-functional category chips, contact message field named `Email`, duplicate meta titles, 4 MB PNG covers.

## 10. Where the evidence is
- Marketing pages: `site/<page>/` (raw/rendered HTML, screenshots, `content.md`, `meta.json`, `assets-manifest.json`); specs `site/home|templates|about-page/rebuild-spec.md`; shared chrome `site/_shared/`.
- Platform: `site/_tech/framer-runtime.md` (routes, CMS schema, animation system, code components with sources), `commerce-flow.md`, `design-system.md`, `design-tokens.json`, JS + source maps + decoded CMS in `site/_tech/js/`, Razorpay captures in `site/_tech/razorpay/`.
- Templates: `templates/<slug>/` (Agents A/B) incl. `rebuild/template-data.json`, `rebuild-spec.md`, `animations.json`.
- Business: `business/company.md`, `competitors.md`, `positioning.md`, Wayback snapshots in `business/wayback/`.
