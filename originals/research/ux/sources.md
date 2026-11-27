# UX & Operations Research Sources

All live pages audited on **2026-11-27** in a single sequential Playwright Chromium session (390×844 mobile viewport, DPR 2, iOS Safari mobile UA). No accounts were created, no real forms were submitted, and no CAPTCHA/Cloudflare gates were bypassed.

---

## 1. Live Public Pages Audited in Headless Chromium

| ID  | Platform           | URL Audited                                                                                                                                                | HTTP / Status                                                                         | Shots Captured                                                                     |
| --- | ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| U1  | **Withjoy**        | `https://withjoy.com/amydave` (hero), `/amydave/rsvp` (password gate), `/amydave/schedule`                                                                 | 200 OK (note: `/scaled-sample-wedding` returned 404)                                  | `g_withjoy_hero.jpg`, `g_withjoy_rsvp.jpg`                                         |
| U2  | **Zola**           | `https://www.zola.com/wedding/alexamikegetmarried`, `/event`, `/rsvp`                                                                                      | 200 OK (note: `/wedding/websites` returned 404)                                       | `g_zola_demo.jpg`, `g_zola_rsvp.jpg`                                               |
| U3  | **Paperless Post** | `https://www.paperlesspost.com/cards/category/wedding-invitations` → `/card/botanical-pressed-wildflower?variant=48839&group=wedding-invitations`          | 200 OK                                                                                | `g_paperlesspost_card.jpg`                                                         |
| U4  | **Greenvelope**    | `https://www.greenvelope.com/wedding-invitations`                                                                                                          | **403 Cloudflare Turnstile** (not bypassed; documented via public docs/reviews below) | None                                                                               |
| U5  | **Riley & Grey**   | `https://www.rileygrey.com/wedding-websites`, `https://www.rileygrey.com/designs/preview/45/270/64`                                                        | 200 OK                                                                                | `g_rileygrey_gallery.jpg`, `g_rileygrey_demo.jpg`                                  |
| U6  | **Minted**         | `https://www.minted.com/wedding-websites`, `https://demos.oursite.minted.com/MIN-JPK-DWW/3437441/l1/`                                                      | 200 OK                                                                                | `g_minted_gallery.jpg`, `g_minted_demo.jpg`                                        |
| U7  | **The Knot**       | `https://www.theknot.com/gs/wedding-websites`, `https://www.theknot.com/us/samantha-and-brandon` (resolved to `samantha-hart-and-brandon-hudson-nov-2017`) | 200 OK (note: `/wedding-websites` returned 404)                                       | `g_theknot_demo.jpg`                                                               |
| U8  | **Saath Studio**   | `https://saath.studio/`, `https://saath.studio/invites`, `https://saath.studio/invites/mehfil#replies`, `https://saath.studio/rsvp`                        | 200 OK                                                                                | `in_saath_home.jpg`, `in_saath_demo.jpg`, `in_saath_rsvp.jpg`                      |
| U9  | **MyShaadhi Link** | `https://myshaadhilink.in/`, `https://myshaadhilink.in/invitation/priya-arjun-wedding?to=Sharma%20Family&demo=true`                                        | 200 OK                                                                                | `in_myshaadhi_home.jpg`, `in_myshaadhi_demo.jpg`, `in_myshaadhi_rsvp.jpg`          |
| U10 | **InviteCraze**    | `https://invitecraze.in/`, `https://invitecraze.in/templates/saat-phere`, `/templates/saat-phere/use`                                                      | 200 OK                                                                                | `in_invitecraze_home.jpg`, `in_invitecraze_demo.jpg`, `in_invitecraze_builder.jpg` |
| U11 | **Invitima**       | `https://invitima.com/`, `https://invitima.com/templates/royal-lotus`                                                                                      | 200 OK                                                                                | `in_invitima_home.jpg`, `in_invitima_demo.jpg`                                     |
| U12 | **Missing Piece**  | `https://www.missingpieceinvites.com/`                                                                                                                     | 200 OK                                                                                | `in_missingpiece_home.jpg`                                                         |

---

## 2. Secondary Web & Documentation Sources (Ops, Payments, Policies, Gated Platforms)

- **Greenvelope, Paperless Post, Riley & Grey, Minted, Zola, Withjoy, The Knot features & guest friction:**
  - Platform help centres & comparisons: `greenvelope.com/wedding-invitations`, `rileygrey.com/wedding-rsvps`, `minted.com` help center (`.minted.us` lifetime & 1-yr custom URL renewal), `theknot.com` help center (1-year website window), `withjoy.com` (free forever hosting + GoDaddy custom domain), `paperlesspost.zendesk.com` (preview/test send & shareable links).
  - Guest & couple UX friction synthesis (name-lookup failures, multi-event glitches, mobile layout drift, coin-pricing frustration): `r/weddingplanning` discussions & platform reviews surfaced via web search (2025–2026).
- **Payments & Indian/NRI compliance (2025–2026):**
  - **Razorpay India:** `razorpay.com` pricing & Payment Links / Payment Pages docs (2% + 18% GST domestic, ~3% + 18% GST international cards, ₹0 setup/AMC, Instant Refunds, RBI PA-CB & FIRA/FIRC documentation).
  - **Merchant of Record (MoR) options:** **Dodo Payments** (`dodopayments.com`), **Paddle**, and **Lemon Squeezy** shutdown notice (closing payment processing March 31, 2027, migrating to Stripe — making Lemon Squeezy unsuitable for new builds).
- **Intake Forms & Photo Uploads:**
  - **Fillout** (`fillout.com`): free tier 1,000 responses/month, **20 MB/file** upload limit, native Google Drive sync.
  - **Tally.so** (`tally.so`): free tier unlimited responses, **10 MB/file** upload cap.
  - **Google Forms:** forces Google sign-in whenever file upload is enabled and consumes personal 15 GB Drive quota.
- **Hosting, Custom Domains & Privacy Analytics:**
  - **Cloudflare for SaaS** (`cloudflare.com`): **100 free custom hostnames** on Free/Pro/Business plans ($0.10/mo per additional hostname), automated SSL; **Cloudflare Pages / Workers Static Assets** free unlimited static bandwidth.
  - **Cloudflare Web Analytics** (`cloudflare.com`): 100% free, cookieless, no custom events/UTMs.
  - **Umami** (`umami.is`): cookieless, custom events + UTMs, free cloud tier (~100k events/mo) or lightweight self-hosted Docker.
- **WhatsApp Business Pricing & Contact Export (India 2025–2026):**
  - Meta WhatsApp Business Cloud API India per-message list rates (Marketing ₹0.8631, Utility/Auth ₹0.1150, Service first 1,000/mo free + GST + BSP fees) vs free `https://wa.me/<E164>?text=...` click-to-chat links.
- **Indian Digital Invite Studio Operational Norms:**
  - Indian studio refund/revision/turnaround practices (`dsignature.co.in`, `digitalinvites.co.in`, `invitemart.com`, `myshaadhilink.in`, `saath.studio`, `invitecraze.in`).

---

## 3. Sibling Repo Research Cross-Referenced (No Duplication)

- [`originals/README.md`](../../README.md) — binding ground rules.
- [`originals/research/market/SUMMARY.md`](../market/SUMMARY.md), [`landscape.md`](../market/landscape.md), [`pricing.md`](../market/pricing.md), [`features.md`](../market/features.md), [`buyer-voice.md`](../market/buyer-voice.md) — pricing tiers, competitors, buyer pain points.
- [`originals/research/tech/architecture.md`](../tech/architecture.md), [`content-schema.ts`](../tech/content-schema.ts), [`rsvp-and-delivery.md`](../tech/rsvp-and-delivery.md) — static per-couple build, `InviteConfig` JSON, `?g=` guest tokens, Apps Script → Google Sheets RSVP.
- [`originals/research/content/communities.md`](../content/communities.md), [`wording.md`](../content/wording.md) — 14 Indian wedding communities, sensitive host lines, multilingual structure.
