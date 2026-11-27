# UX & Operations Research Summary (T1 & T2)

2026-11-27. Details: [guest-flow-teardown.md](guest-flow-teardown.md) · [couple-flow-teardown.md](couple-flow-teardown.md) · [workflow-options.md](workflow-options.md) · [recommended-v1-ops.md](recommended-v1-ops.md) · [shots/](shots/) (22 mobile JPEGs, 36–138 KB) · [sources.md](sources.md).

Audited **12 live products** on mobile (`390×844`): Withjoy, Zola, Paperless Post, Greenvelope (Cloudflare 403, documented via public docs), Riley & Grey, Minted, The Knot, Saath Studio, MyShaadhi Link, InviteCraze, Invitima, and Missing Piece.

---

## 1. Top Guest-UX Findings (What to Build & What to Avoid)

1. **Zero password walls, zero app installs, zero name-lookup hell:** Withjoy pushed app downloads and hit a **9.6 s LCP / 5.4 MB** password gate; Zola/The Knot name-lookup fails on nicknames. Our self-contained **`?g=<token>`** URL greets the family by name, pre-fills their RSVP party, shows only their invited events, and sets their language (`hi`/`en`) before first paint.
2. **Focal-point hero crops & above-the-fold clarity:** Withjoy's mobile hero literally **sliced the groom's face in half** (`shots/g_withjoy_hero.jpg`); Zola/Minted hid all sections inside corner `☰` icons. Show couple names, date, focal-point-checked art (`ImageRef.focus`), and a clear tap-to-open / scroll cue immediately.
3. **Tap-to-open ritual unlocks audio cleanly:** MyShaadhi, Invitima, and InviteCraze turn browser autoplay blocks into a celebratory reveal with a persistent `♪ Sound` pill. Always keep audio opt-in, visible, and skippable under `prefers-reduced-motion`.
4. **Per-event RSVP headcount + WhatsApp confirmation:** InviteCraze lacks per-event RSVPs; Missing Piece has no RSVP backend at all. Saath's model (headcount per function + WhatsApp reply + caterer totals) is the Indian gold standard.
5. **Beat both Indian & Western rivals on logistics:** Zola had per-event `Add to calendar` but **0 map links**; Indian rivals had 4–5 Google Maps links but almost **0 `.ics` calendar buttons** (except 1 on MyShaadhi). Shipping **per-event `.ics` + Google Maps + Dress Code + canonical WhatsApp Share (stripping `?g=`)** is an instant differentiator.
6. **Clean speed & elder accessibility:** Zola/The Knot fired **174–205 requests** (including DoubleClick ad iframes!); Missing Piece shipped **14.3 MB**; Minted disabled pinch-zoom (`user-scalable=no`) and hit **0.167 CLS**; Indian rivals missed 60–100% of `alt` tags and had 44–116 tiny `<40 px` tap targets. Enforce `LCP < 2.5 s`, zero trackers, `robots: noindex`, `lang`, ≥ 44 px targets, and `prefers-reduced-motion`.

---

## 2. Top Couple-UX Findings

- **Best conversion hook:** Saath Studio's **zero-signup "See every design with your names (+ हिन्दी)"** bar on the homepage beats pay-blind checkout (Missing Piece) and forced registration walls (Invitima, Riley & Grey).
- **Guardrails protect craft:** Bounded palette/typography tokens + section toggles (InviteCraze, Riley & Grey) prevent couples from breaking layouts; laptop-only Framer editing (Missing Piece) is the worst friction in India.
- **Pricing trust:** Flat, GST-inclusive one-time pricing with **free factual edits on the same URL** and a **12-month live + Thank-You keepsake guarantee** beats Paperless Post's coins, Greenvelope's $249/250-guest tiers, and InviteCraze's 10-day deletion cliff.

---

## 3. Recommended v1 Operations Model: **Hybrid (Preview-First Automated DFY + Self-Serve Guest Links & RSVP Sheet)**

Do **not** spend 6–10 weeks building a self-serve editor before validating sales, and do **not** run pure WhatsApp-chat DFY that caps out at ~20 weddings/month.

- **How it works (~20 min studio time/couple; 50–100 weddings/mo capacity; ~₹850/yr fixed cost):**
  1. **Zero-signup live preview:** Client-side `?p1=&p2=&date=` name/date preview on T1 & T2 demos.
  2. **Checkout:** **Razorpay Payment Pages/Links** (UPI + India cards @ 2.36%; NRI international cards/DCC @ 3.54%; add **Dodo Payments** MoR only if EU/UK B2C scales — skip Lemon Squeezy, shutting down Mar 2027).
  3. **Structured intake + photos:** **Fillout** (free: 1,000/mo, **20 MB/file** uncrushed photos, no Google login, Drive sync) → Bun script generates draft `couples/<slug>/invite.json`.
  4. **QA & Deploy (20 min):** Studio checks Indic conjuncts, mobile & 1200×630 OG focal crops, Maps/ICS, runs `bun run build:couple <slug>` → **Cloudflare Pages / Workers Static Assets** (`domain.in/<slug>/`; optional custom domain via **Cloudflare for SaaS**, 100 free hostnames). Staging draft in **≤ 24 h**; 2 design rounds + unlimited factual fixes on the same URL.
  5. **Self-serve RSVP & Guest Links:** Studio clones **Google Sheet RSVP** (live per-event & dietary `Summary`, upserted `Responses`, append-only `History`) + deploys Apps Script/Worker endpoint; couple uses a **static client-side Guest Link Generator** to mint `?g=` URLs + one-tap `wa.me` send links anytime without studio touch.
  6. **Analytics & Post-Wedding:** Cookieless **Umami** read-only link for opens; automatic post-wedding countdown flip + free Thank-You photo switch + 12-month live guarantee + review request.
- **v2 self-serve trigger:** Build a thin editor over the same `InviteConfig` JSON only after sustaining **> 40 paid orders/month** for 2 months or **> 15 edit requests/week**.
