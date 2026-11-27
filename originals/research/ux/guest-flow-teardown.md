# Guest-Flow UX Teardown (Global & Indian Wedding Invite Products)

Audited live on **2026-11-27** using a single sequential headless Chromium instance at mobile viewport **390 × 844 (DPR 2, iOS Safari mobile UA)** across public live demos of **Withjoy, Zola, Paperless Post, Riley & Grey, The Knot, Minted**, and Indian web-invite platforms **Saath Studio, MyShaadhi Link, InviteCraze, Invitima, and Missing Piece** (with **Greenvelope** documented from public product sources because its public gallery returned an HTTP 403 Cloudflare Turnstile challenge, which we did not bypass). No accounts were created and no real forms were submitted.

All 22 mobile screenshots live in [`shots/`](shots/) (JPEG, 36–138 KB each). Source URLs are logged in [`sources.md`](sources.md).

---

## 1. Benchmark Matrix: Live Mobile Performance, Accessibility & Guest Utilities

Measured cold on live public pages (390×844 mobile viewport; broadband, not throttled to 4G — expect 2–3× slower LCP on budget Android 4G in India):

| Platform (Page Tested)                  | LCP (ms)        | Load (ms) | CLS       | Reqs    | Transfer      | `lang`   | `<h1>` | Missing `alt` | Small Targets (<40px) | `prefers-reduced-motion` | Maps         | Calendar     | Share / WA     |
| --------------------------------------- | --------------- | --------- | --------- | ------- | ------------- | -------- | ------ | ------------- | --------------------- | ------------------------ | ------------ | ------------ | -------------- |
| **Withjoy** (`/amydave` hero)           | 2,652           | 9,689     | 0.022     | 102     | 1,894 KB      | `en-US`  | 0      | 3/3           | 7/11                  | No                       | 0            | 0            | 0              |
| **Withjoy** (`/amydave/rsvp` gate)      | **9,584**       | 8,674     | 0.000     | 78      | **5,395 KB**  | `en`     | 0      | 2/2           | 2/4                   | No                       | 0            | 0            | 0              |
| **Zola** (`/alexamikegetmarried` home)  | 2,136           | 4,065     | 0.001     | **205** | 394 KB*       | `en`     | 0      | 2/3           | 5/17                  | Yes                      | 0            | 0            | 0              |
| **Zola** (`/event` schedule)            | 2,584           | 2,513     | 0.000     | **200** | 394 KB*       | `en`     | 1      | 1/1           | 5/20                  | Yes                      | 0            | **3**        | 0              |
| **Paperless Post** (card detail)        | 1,296           | 1,869     | 0.002     | 125     | 2,064 KB      | `en`     | 1      | 39/87         | 77/105                | No                       | 0            | 0            | 2              |
| **Riley & Grey** (Aesthete preview)     | **4,320**       | 8,485     | 0.002     | 43      | 495 KB        | `en`     | 1      | 0/1           | 2/2                   | No                       | 0            | 0            | 0              |
| **Minted** (`demos.oursite.minted.com`) | 3,360           | 3,484     | **0.167** | 12      | 21 KB*        | **None** | 2      | 0/1           | 1/1                   | No                       | 0            | 0            | 0              |
| **The Knot** (`/us/samantha-...`)       | 1,848           | 2,857     | 0.000     | **174** | 32 KB*        | **None** | 2      | 2/8           | 9/14                  | No                       | 0            | 0            | 0              |
| **Greenvelope** (public gallery)        | _403 CF_        | —         | —         | —       | —             | —        | —      | —             | —                     | —                        | _Yes (docs)_ | _Yes (docs)_ | _WA/SMS/Email_ |
| **Saath Studio** (`/invites` + `/rsvp`) | **1,240–1,260** | 6,896     | 0.000     | 62–65   | 875 KB        | `en-IN`  | 1      | **152/152**   | 116/179               | **Yes**                  | 0*           | 0            | **WA-native**  |
| **MyShaadhi Link** (live invite demo)   | 1,548           | 2,103     | 0.000     | 62      | 1,351 KB      | `en`     | 1      | **22/22**     | 1/3                   | **Yes**                  | **4**        | **1**        | **3 + WA**     |
| **InviteCraze** (`saat-phere` demo)     | 2,164           | 2,647     | 0.000     | 63      | 2,743 KB      | `en-IN`  | 1      | 16/29         | 85/102                | **Yes**                  | **5**        | 0            | 0              |
| **Invitima** (`royal-lotus` demo)       | **764**         | 938       | 0.000     | 96      | 2,272 KB      | `en-IN`  | 3      | **25/27**     | 44/46                 | **Yes**                  | 0*           | 0            | 0              |
| **Missing Piece** (storefront)          | 1,204           | 2,838     | 0.001     | 94      | **14,308 KB** | `en-US`  | **9**  | 65/80         | 9/37                  | No                       | _Per-event_  | 0            | 0              |

_\*Note: TransferSize reports 0 KB for cross-origin resources lacking `Timing-Allow-Origin` headers (notably CDN images on Zola/Minted/The Knot); request counts and LCP expose the real overhead. Saath and Invitima's live interactive invite views load inside gated/interactive scroll stages where map buttons appear on individual event cards._

---

## 2. Step-by-Step Guest Journey Teardown & Friction Audit

### Step 1: Open Link (WhatsApp / SMS Preview & First Load)

- **What works:**
  - Indian specialists (**Saath**, **MyShaadhi**, **Invitima**, **Missing Piece**) all ship explicit `1200×630` `og:image`, `og:title`, and `og:description` tags so WhatsApp renders a rich card. MyShaadhi even routes through a dynamic OG endpoint (`/api/og-image?slug=...`).
  - **Zola**, **Withjoy**, **Minted**, and **The Knot** correctly emit `<meta name="robots" content="noindex">` on couple pages so private weddings don't leak into Google Search.
- **Friction points observed:**
  - **Ad trackers on wedding invites:** Zola fired **205 requests** including a hidden **DoubleClick iframe (`fls.doubleclick.net`)** and Google Ads audience beacons on a guest's personal wedding website! The Knot fired **174 requests** plus a full cookie-consent modal.
  - **Broken subpage OG tags:** Withjoy's `/rsvp` route reverted its `og:title` to `"The only wedding app and website you need"` instead of the couple's names; The Knot's demo had `og:image: ""` (blank preview on WhatsApp).
  - **Heavy first payloads:** Withjoy's RSVP password screen downloaded **5.4 MB** (`LCP 9.6 s`) just to render one text box; Missing Piece's storefront transferred **14.3 MB** with 1 MB+ unoptimised PNGs.

### Step 2: First Impression (Above the Fold & Entry Gate)

- **What's delightful:**
  - **Tap-to-open ritual + audio unlock (`MyShaadhi`, `InviteCraze`, `Invitima`, `Saath`, `Greenvelope`):** Indian invite demos and Greenvelope turn browser autoplay restrictions into a celebratory moment (`OPEN INVITATION` / `TAP TO ENTER` / wax seal / haveli doors). MyShaadhi (`shots/in_myshaadhi_demo.jpg` → `shots/in_myshaadhi_rsvp.jpg`) reveals Ganesha, drifting rose petals, and a crisp persistent bottom-right `♪ SOUND ON` toggle.
  - **Clean editorial hierarchy (`Riley & Grey`, `Minted`, `The Knot`):** Riley & Grey (`shots/g_rileygrey_demo.jpg`) and Minted (`shots/g_minted_demo.jpg`) feel calm and magazine-like with zero ad clutter. The Knot (`shots/g_theknot_demo.jpg`) places couple names, date, city, and a high-contrast **`RSVP` button immediately above the fold**.
- **Friction points observed:**
  - **Cropped faces on mobile (`Withjoy`):** On `shots/g_withjoy_hero.jpg`, the landscape engagement photo auto-cropped **Dave's face cleanly in half** at 390 px width because there is no focal-point control!
  - **App-download nag (`Withjoy`):** Withjoy's hero pushes `"Download Joy and join our app using our event handle amydave"` (`App Store` / `Google Play`) right below the couple's names — terrible in India where elders distrust installing apps from wedding links (APK scam fear).
  - **Password walls (`Withjoy`):** On `shots/g_withjoy_rsvp.jpg`, guests hit a cold `"Guest Only Content — Enter the event password"` modal with `SIGN IN / ASK THE HOST`. Asking a 68-year-old uncle to remember an event password + type it on WhatsApp's in-app browser guarantees a phone call to the bride's father.
  - **Platform branding bleeding into the invite:** Invitima (`shots/in_invitima_demo.jpg`) keeps its sticky logo navbar over the top of the invite; The Knot puts `"Getting married? Create your wedding website for free."` at the bottom.

### Step 3: Find the Event (Multi-Day Schedule & Navigation)

- **What works:**
  - **Single-page vertical scroll (`InviteCraze`, `MyShaadhi`, `Invitima`, `Saath`):** Guests simply scroll down through Haldi → Mehendi → Sangeet → Wedding → Reception cards with zero menu hunting. InviteCraze clearly shows Day, Date, Time, Venue, Dress Note (`"Wear yellow!"`), and a `DIRECTIONS` button on every single card.
  - **Inline nav list (`The Knot`):** Shows `Home / Photos / Registry / RSVP` directly on the page rather than hiding everything in a tiny corner icon.
- **Friction points observed:**
  - **Mystery hamburger menus (`Withjoy`, `Zola`, `Minted`):** Zola (`shots/g_zola_rsvp.jpg`), Withjoy (`shots/g_withjoy_hero.jpg`), and Minted (`shots/g_minted_demo.jpg`) hide Schedule, Travel, and RSVP inside a corner `☰` button. Older Indian guests frequently don't recognize hamburger icons and think the site is "just a photo."
  - **Silent dead-end redirects (`Zola`):** Navigating to `/rsvp` when RSVP wasn't enabled silently bounced the guest back to the homepage with zero explanation (`shots/g_zola_rsvp.jpg`).

### Step 4: RSVP Flow (Fields, Multi-Event, Plus-Ones, Meals/Dietary)

- **Global pattern (Name-Lookup vs. Tokenized Link):**
  - **Zola, Withjoy, The Knot, Riley & Grey, Minted** default to **Name Lookup** ("Enter your first and last name to find your invitation"). _Top documented Reddit/guest complaint:_ if the couple entered `"Robert"` and the guest types `"Bob"`, or drops a middle name/maiden name, lookup fails — causing panic ("Am I not invited?") or duplicate ghost entries.
  - **Greenvelope & Paperless Post** eliminate lookup friction with **personalized tokenized links** sent directly to each recipient, loading their exact party, plus-one allowance, meal/dietary choices, and eligible sub-events immediately.
  - **Multi-event & meal logic:** Withjoy, Zola, Riley & Grey, and Greenvelope all support per-event yes/no toggles + per-person meal choice & dietary allergies.
- **Indian pattern (Open Form vs. Per-Family Link + WhatsApp):**
  - **InviteCraze** (`saat-phere` demo): Open form with 4 inputs (`GUEST NAME`, `MOBILE NUMBER`, `NUMBER OF GUESTS`, `A MESSAGE FOR THE COUPLE`) + two big pills (`YES, I'LL BE THERE` / `SORRY, CAN'T MAKE IT`). **Major flaw:** **no per-event breakdown!** A guest attending Reception (4 people) but skipping Haldi (0 people) cannot express that — useless for Indian caterer headcounts.
  - **MyShaadhi Link:** Advertises per-event RSVP + dietary + plus-ones + accommodation, though the Royal demo exposed only `YOUR NAME` + `MESSAGE` in the guestbook/wishes block.
  - **Saath Studio** (`shots/in_saath_demo.jpg`, `shots/in_saath_rsvp.jpg`): Best Indian RSVP mental model — **"Every family, greeted by name → only sees the functions they're invited to → taps headcount per function → reply lands on your WhatsApp + RSVP manager sums caterer headcount."**
  - **Missing Piece:** **No native RSVP backend** — falls back to an external Google Form or WhatsApp link.

### Step 5: Add to Calendar, Venue Maps & Sharing

- **Add to Calendar:**
  - **Zola (`/event`)** is the gold standard among tested live demos: **3 dedicated `Add to calendar` buttons** (one per event: Ceremony, Cocktail hour, Reception) with pre-populated start/end/location fields.
  - **MyShaadhi Link** included **1 calendar button** inside the opened demo.
  - **Missing on almost everyone else:** **0 calendar links/buttons** detected on live demos of **Saath, InviteCraze, Invitima, Missing Piece, Minted, Riley & Grey, The Knot, and Withjoy** (locked). Huge easy differentiator for us (per-event `.ics` + Google Calendar deep link + "Add all my events").
- **Venue Maps:**
  - **Indian sites beat Western sites here:** InviteCraze had **5 Google Maps deep links** (`maps/search/?api=1&query=...`), one per event; MyShaadhi had **4 Google Maps links**.
  - **Zola's `/event` page had 0 map links** on its 3 events!
- **Sharing & Forwarding:**
  - Almost no Western site provides a native **"Share / Forward on WhatsApp"** button or **"Share venue location on WhatsApp"** (essential in India when a guest forwards the venue pin to their driver or spouse).
  - _Critical personalisation trap:_ If a guest forwards their personalised `?g=<token>` link directly from the browser URL bar, the recipient sees someone else's name! A dedicated **"Share invite"** button must strip `?g=` and share the canonical URL (or let them share just the venue Maps pin).

---

## 3. Accessibility & Elder-Friendliness Audit

| Issue Found Live                                                 | Where Seen                                                                       | Impact on Guests (Especially Indian Elders 60+)                                                     | Our Non-Negotiable Rule                                                                            |
| ---------------------------------------------------------------- | -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| **Pinch-to-zoom disabled** (`maximum-scale=1, user-scalable=no`) | Minted gallery                                                                   | Elders literally cannot zoom in to read dates or addresses.                                         | Never restrict viewport zoom (`width=device-width, initial-scale=1`).                              |
| **Missing `alt` attributes**                                     | Saath (152/152), MyShaadhi (22/22), Invitima (25/27), Paperless Post (39/87)     | Screen readers announce raw filenames or skip key invitation graphics.                              | Build gate requires `alt` on every content `<img>` (`alt=""` only for decorative art).             |
| **Tiny tap targets (`<40×40 px`)**                               | InviteCraze (85/102), Saath (116/179), Invitima (44/46), Paperless Post (77/105) | Mis-taps on budget Android screens with larger thumbs.                                              | Minimum **44×44 px** hit area on every interactive control (audio, language, map, RSVP, calendar). |
| **No `prefers-reduced-motion` support**                          | Withjoy, Paperless Post, Riley & Grey, Minted, The Knot, Missing Piece           | Falling petals, parallax, and door swings trigger vestibular discomfort and jank on low-end phones. | Respect `prefers-reduced-motion: reduce` + build-time Playwright check (`--motion: 0`).            |
| **Missing `lang` attribute / multiple `<h1>`s**                  | Minted (`lang=None`), The Knot (`lang=None`), Missing Piece (9 `<h1>`s)          | Breaks Indic script shaping/hyphens and screen-reader navigation.                                   | Always set `lang` on `<html>` and on switched Indic text nodes; exactly one `<h1>`.                |
| **Auto-cropped hero photos**                                     | Withjoy (`shots/g_withjoy_hero.jpg` sliced Dave's face)                          | Embarrassing first impression on mobile.                                                            | Mandatory `focus: { x, y }` focal point checked at 390 px + 1200×630 OG crop.                      |

---

## 4. Per-Guest Event Visibility & Personalised Links Compared

| Approach                                        | Used By                                                 | Guest Experience                                                                                                                                                                                                                                              | Pros / Cons                                                                                                                                                          |
| ----------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1. Name-lookup + guest-group tags**           | Withjoy, Zola, Riley & Grey ("Advanced mode"), The Knot | Guest enters name → matched against couple's backend list → only eligible events render.                                                                                                                                                                      | True hiding of private events, **but** high lookup friction (nicknames/spellings fail) and requires a hosted guest-list database.                                    |
| **2. Email/SMS tokenized personal link**        | Greenvelope, Paperless Post                             | Guest clicks unique link → already identified, pre-filled party, exact eligible events.                                                                                                                                                                       | **Lowest guest friction**; expensive per-guest/per-mailing pricing ($99–$249+).                                                                                      |
| **3. `?to=Name` query param (display only)**    | MyShaadhi Link                                          | URL carries `?to=Sharma%20Family`. _(Note: on MyShaadhi's live demo `?to=Sharma%20Family` did not even render on the splash or hero!)_                                                                                                                        | Easy to share on WhatsApp, **but** doesn't scope events or prefill RSVP party.                                                                                       |
| **4. Per-family scoped link + WhatsApp RSVP**   | Saath Studio                                            | Each family receives their own link showing their name + only their invited functions.                                                                                                                                                                        | Best fit for Indian multi-event weddings (Haldi for close family, Reception for 400 colleagues).                                                                     |
| **5. Our planned `?g=<base64url>.<mac>` token** | Our v1 (`architecture.md §2.4`)                         | Self-contained URL token greets `"Dear Sharma Family"`, pre-fills RSVP party names, filters visible events (`tags`/`bitmask`), sets preferred language (`en`/`hi`), and keys RSVP rows — **zero name-lookup friction, zero login, zero backend roster leak.** | Combines Greenvelope's zero-friction UX with Saath's Indian multi-event scoping at ₹0 hosting cost. _(For truly secret events, ship a separate private slug build.)_ |

---

## 5. Top 7 Guest-UX Lessons to Build Into T1 & T2

1. **Zero login, zero password wall, zero app install:** Open straight from WhatsApp into the invitation. Never ask for an event password or app download.
2. **Hero must show Couple Names + Date + clear Entry/Scroll cue above the fold** — with focal-point cropping so faces are never sliced on 390 px mobile.
3. **Single-page vertical scroll + sticky quick-jump / visible RSVP CTA** (no mystery hamburger menu hiding the schedule or RSVP from elders).
4. **Personalised `?g=` token bypasses name-lookup hell:** Greet the family by name, pre-fill their party, show only their invited events, and switch to their language (`hi`/`en`) before first paint.
5. **Per-event RSVP headcount + WhatsApp fallback:** Let a guest pick exact headcount per function (e.g., 2 for Sangeet, 4 for Reception, 0 for Haldi) + dietary preference, and offer a one-tap WhatsApp confirmation (`wa.me`) for elders who prefer chat.
6. **Every event card = Date/Time (with IST/local zone) + Dress Code + 1-tap Google/Apple Maps + 1-tap `.ics` Add-to-Calendar** — beats both Indian rivals (no `.ics`) and Western rivals (no Maps/WhatsApp share).
7. **Speed & respect:** Target **LCP < 2.5 s on 4G**, zero ad-tech iframes, `robots: noindex`, visible `♪ Sound` toggle unlocked by the tap-to-open ritual, `prefers-reduced-motion` support, and ≥ 44 px tap targets.
