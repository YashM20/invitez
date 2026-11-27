# Licensed Sources & Legal Compliance Guide

Researched: `2026-11-27`. Every source below is evaluated against `originals/README.md`: **commercial use allowed, web-embeddable inside a template product, clean provenance, zero files copied from `research/missingpieceinvites/` or `src/templates/`.**

> **Disclaimer:** This document is engineering/licensing research, not formal legal counsel. Re-verify the live licence text on the date an asset is downloaded and save a snapshot in `originals/<slug>/licences/`.

---

## 1. Fonts (Google Fonts / SIL OFL 1.1)

- **Licence:** [SIL Open Font License (OFL) 1.1](https://openfontlicense.org/) via [Google Fonts](https://fonts.google.com/).
- **Commercial & web rights:** Free for commercial projects, websites, self-hosted WOFF2 subsets, and embedding inside commercial templates. You may not sell the font files standalone; keep the `OFL.txt` licence file in `originals/<slug>/licences/`.
- **Design rule (`design/trends.md`):** Avoid `Cormorant` + `Gotu` (used by 13/14 reference templates). Self-host subsetted WOFF2 files (never rely solely on third-party CDN latency in production).

### Indic Script Coverage on Google Fonts (all OFL 1.1)

| Script | Recommended Editorial / Serif / Display | Recommended Clean UI / Sans |
| --- | --- | --- |
| **Devanagari** (Hindi, Marathi, Sanskrit) | `Tiro Devanagari Hindi`, `Tiro Devanagari Marathi`, `Tiro Devanagari Sanskrit`, `Rozha One`, `Yatra One`, `Eczar`, `Noto Serif Devanagari`, `Modak`, `Tillana`, `Kalam` | `Anek Devanagari`, `Mukta`, `Hind`, `Noto Sans Devanagari`, `Martel Sans` |
| **Tamil** | `Tiro Tamil`, `Noto Serif Tamil`, `Kavivanar` | `Anek Tamil`, `Mukta Malar`, `Hind Madurai`, `Noto Sans Tamil` |
| **Telugu** | `Tiro Telugu`, `Noto Serif Telugu`, `Ramabhadra`, `Mandali` | `Anek Telugu`, `Hind Guntur`, `Noto Sans Telugu` |
| **Bengali** | `Tiro Bangla`, `Noto Serif Bengali`, `Galada`, `Mina` | `Anek Bangla`, `Hind Siliguri`, `Noto Sans Bengali` |
| **Gujarati** | `Noto Serif Gujarati`, `Rasa`, `Shrikhand` | `Anek Gujarati`, `Mukta Vaani`, `Hind Vadodara`, `Noto Sans Gujarati` |
| **Gurmukhi** (Punjabi) | `Tiro Gurmukhi`, `Noto Serif Gurmukhi` | `Anek Gurmukhi`, `Mukta Mahee`, `Baloo Paaji 2`, `Noto Sans Gurmukhi` |
| **Kannada / Malayalam** | `Tiro Kannada`, `Noto Serif Kannada`, `Noto Serif Malayalam`, `Gayathri` | `Anek Kannada`, `Anek Malayalam`, `Noto Sans Kannada`, `Noto Sans Malayalam` |

### 10 Candidate Typography Pairings (Zero Cormorant/Gotu)

| # | Template Fit | Display / Heading | Body / UI | Devanagari / Indic Companion | Aesthetic & Notes |
| --- | --- | --- | --- | --- | --- |
| 1 | **T1 (Pichwai / Miniature)** | [Fraunces](https://fonts.google.com/specimen/Fraunces) (Optical Size + Softness) | [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) | [Tiro Devanagari Hindi](https://fonts.google.com/specimen/Tiro+Devanagari+Hindi) | Warm editorial literary serif paired with classical Indian book typography |
| 2 | **T1 (Heritage Royal)** | [Rozha One](https://fonts.google.com/specimen/Rozha+One) (Latin + Devanagari) | [Source Serif 4](https://fonts.google.com/specimen/Source+Serif+4) | `Rozha One` + [Noto Serif Devanagari](https://fonts.google.com/specimen/Noto+Serif+Devanagari) | High-contrast Didone display in **both** Latin & Devanagari — strong bilingual hero |
| 3 | **T1 (Folk / Scroll)** | [Eczar](https://fonts.google.com/specimen/Eczar) (Latin + Devanagari) | [Hind](https://fonts.google.com/specimen/Hind) | `Eczar` + `Hind` | Expressive calligraphic weight modulation; one family unifies English + Hindi |
| 4 | **T1 (Botanical / Vellum)** | [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) | [Newsreader](https://fonts.google.com/specimen/Newsreader) | [Tiro Devanagari Sanskrit](https://fonts.google.com/specimen/Tiro+Devanagari+Sanskrit) | Refined modern editorial serif; airy on cotton-paper backgrounds |
| 5 | **T1 (Intimate / Handwritten)** | [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) | [DM Sans](https://fonts.google.com/specimen/DM+Sans) | [Kalam](https://fonts.google.com/specimen/Kalam) (accents) + [Mukta](https://fonts.google.com/specimen/Mukta) | Warm invitation feel; `Kalam` works well for short handwritten blessings |
| 6 | **T2 (Risograph / Editorial)** | [Syne](https://fonts.google.com/specimen/Syne) (700–800) | [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) | [Anek Devanagari](https://fonts.google.com/specimen/Anek+Devanagari) (variable width) | Bold avant-garde poster numerals & headlines; matches Swiss/Riso T2 |
| 7 | **T2 (Swiss / Film-Title)** | [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque) | [Inter](https://fonts.google.com/specimen/Inter) | [Anek Devanagari](https://fonts.google.com/specimen/Anek+Devanagari) / [Anek Tamil](https://fonts.google.com/specimen/Anek+Tamil) | Playful quirky neo-grotesk with expressive display proportions |
| 8 | **T2 (Indian Street / Poster)** | [Yatra One](https://fonts.google.com/specimen/Yatra+One) (Latin + Devanagari) | [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono) | `Yatra One` + [Noto Sans Devanagari](https://fonts.google.com/specimen/Noto+Sans+Devanagari) | Hand-painted Mumbai signage display paired with crisp editorial mono dates/times |
| 9 | **T2 (Modern Minimalist)** | [Bodoni Moda](https://fonts.google.com/specimen/Bodoni+Moda) (optical) | [Manrope](https://fonts.google.com/specimen/Manrope) | [Rozha One](https://fonts.google.com/specimen/Rozha+One) + [Mukta](https://fonts.google.com/specimen/Mukta) | High-fashion magazine masthead feel; strong numerals for dates/countdowns |
| 10 | **Multi-Script Pan-Indian** | [Young Serif](https://fonts.google.com/specimen/Young+Serif) | [Outfit](https://fonts.google.com/specimen/Outfit) | `Tiro` family (`Tiro Tamil`, `Tiro Telugu`, `Tiro Bangla`, `Tiro Gurmukhi`, `Tiro Devanagari Hindi`) | Consistent classical literary voice across 5+ Indian wedding languages |

---

## 2. Music & Audio (Commercial + Web-Embed Rights)

### Platform Licence Comparison

| Platform / Source | Commercial Web Embed? | Template / Web-App Bundling Caveats | Attribution | Content ID Risk | Verdict |
| --- | --- | --- | --- | --- | --- |
| **Free Music Archive (FMA) — CC0 / CC BY 3.0 & 4.0** ([freemusicarchive.org](https://freemusicarchive.org/)) | **Yes** | Cleanest open-licence path for web templates (check individual track badge; **reject `CC BY-NC` and `CC BY-ND`**). | Mandatory for `CC BY`; none for `CC0` | Low | **Recommended** |
| **Incompetech (Kevin MacLeod)** ([incompetech.com](https://incompetech.com/music/royalty-free/)) | **Yes** (`CC BY 4.0`) | Explicit CC BY 4.0 permits commercial web apps & embeds with footer credit (or paid no-attribution licence). | Mandatory (`CC BY 4.0`) | Low (well-known CC catalog) | **Recommended** |
| **Musopen / FreePD** ([musopen.org](https://musopen.org/), [freepd.com](https://freepd.com/)) | **Yes** (`CC0` / Public Domain) | Cleanest zero-attribution option for acoustic/classical/ambient beds. | None (`CC0`) | Very low | **Recommended** |
| **Wikimedia Commons (`CC0` / `CC BY 4.0`)** ([commons.wikimedia.org](https://commons.wikimedia.org/)) | **Yes** | Check each file page; **reject `CC BY-SA` if you cannot share-alike derivative mixes**; prefer `CC0` or `CC BY`. | Per file licence | Low | **Usable (verify per file)** |
| **Pixabay Music** ([pixabay.com/music](https://pixabay.com/music/)) | **Yes (for page BGM)** | **Caveat:** Pixabay Content License prohibits distributing raw audio files as standalone downloadable assets in a template kit/library. Fine for a hosted invite's BGM; **do not bundle raw Pixabay MP3s inside a resold starter kit** without confirming scope. Always download & archive the per-track Licence Certificate. | Not required | **Medium** (some uploaders register Content ID; cert needed to dispute) | **Use with caution** |
| **Mixkit Free Stock Music** ([mixkit.co/free-stock-music](https://mixkit.co/free-stock-music/)) | **Yes (web/social)** | **Prohibited** in games, TV/radio, or redistributed music-only kits. Limited Indian classical catalog. | Not required | Low–Medium | **Secondary (T2 only)** |
| **Uppbeat** ([uppbeat.io](https://uppbeat.io/)) | Free: only with credit; Pro/Business: yes | Standard tiers target video/social/podcasts; software/app/resold-template distribution requires custom/enterprise clearance. | Mandatory on Free | Low (safelist) | **Avoid for templates** |
| **YouTube Audio Library** ([studio.youtube.com](https://studio.youtube.com/)) | **No (for web apps)** | Licensed for synchronization with video/audio content creations (primarily YouTube), **not** standalone web-app audio embedding. | Varies | None on YT | **Reject** |

### AI Music Generators & Commercial Terms (2025–2026)

| Service | Free Commercial? | Paid Commercial? | Key Restriction / Verdict |
| --- | --- | --- | --- |
| **Suno** ([suno.com](https://suno.com/)) | **No** (Suno owns free outputs; no retroactive upgrade rights) | **Yes** (Pro / Premier) | Only tracks generated **and downloaded** while on an active paid plan carry commercial rights (subject to monthly download caps). Viable for bespoke T1/T2 loops if on Pro. |
| **Udio** ([udio.com](https://www.udio.com/)) | **No** | **No (effectively)** | Following major-label settlements (UMG/WMG), consumer audio/stem downloads were disabled into a walled garden. **Reject.** |
| **Stable Audio** ([stableaudio.com](https://www.stableaudio.com/)) | **Yes** (under $1M annual revenue) | **Yes** (under $1M; Enterprise above) | Best AI option for **short instrumental loops & ambient beds** (shehnai/santoor/lo-fi stems) under clear commercial terms. |
| **Meta MusicGen** ([huggingface.co/facebook/musicgen-large](https://huggingface.co/facebook/musicgen-large)) | **No** (model weights are `CC-BY-NC 4.0`; only code is MIT) | N/A | Non-commercial weight restriction blocks commercial shipping. **Reject.** |

### 10 Shortlisted Candidate Tracks (Traditional Indian + Modern T2)

*Verify each track's live licence badge and archive a snapshot in `originals/<slug>/licences/` before shipping.*

| # | Track Title | Artist | Instrumentation / Vibe | Template Fit | Licence | Link |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **Santoor And Tabla At Assi Ghat, Varanasi** | Samuel Corwin | Santoor, tabla (authentic Varanasi field recording) | T1 (Pichwai / Heritage) | CC BY 4.0 | [Chosic / FMA listing](https://www.chosic.com/track-url/28091/santoor-and-tabla-at-assi-ghat-varanasi-by-samuel-corwin/) |
| 2 | **A Man Approaches with Bowed Sitar, Rishikesh** | Samuel Corwin | Bowed sitar, atmospheric drone | T1 (Twilight courtyard intro) | CC BY 4.0 | [FMA / Samuel Corwin](https://freemusicarchive.org/music/Samuel_Corwin/) |
| 3 | **Vadodora Chill Mix** | Kevin MacLeod | Sitar, bansuri flute, tambura, gentle percussion | T1 (Soft scroll BGM) | CC BY 4.0 | [Incompetech — Vadodora](https://incompetech.com/music/royalty-free/index.php?search=Vadodora) |
| 4 | **Jalandhar** | Kevin MacLeod | Sitar, rhythmic tabla-style percussion, warm bass | T1 (Sangeet / Mehendi section) | CC BY 4.0 | [Incompetech — Jalandhar](https://incompetech.com/music/royalty-free/index.php?search=Jalandhar) |
| 5 | **Dhaka** | Kevin MacLeod | Sarod, dilruba, tanpura drone (North Indian classical) | T1 (Ceremony / Pheras) | CC BY 4.0 | [Incompetech — Dhaka](https://incompetech.com/music/royalty-free/index.php?search=Dhaka) |
| 6 | **Eastern Thought** | Kevin MacLeod | Plucked strings, bells/metals, meditative Indian mood | T1 (Ritual / Botanical) | CC BY 4.0 | [Incompetech — Eastern Thought](https://incompetech.com/music/royalty-free/index.php?search=Eastern+Thought) |
| 7 | **Inspire** | ASHUTOSH | Modern Indian sitar + upbeat contemporary beat | T1 / T2 crossover | CC BY 3.0 | [Chosic — Inspire](https://www.chosic.com/track-url/32333/inspire-by-ashutosh/) |
| 8 | **Bansuri Sample E Bass** *(short motif / intro stinger)* | Wikimedia Commons contributor | Solo bass bansuri flute (tonic E) | T1 (Intro chime / sound bed) | CC0 / Public Domain | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Bansuri_sample_E_bass.ogg) |
| 9 | **Evening Fall (Harp)** | Kevin MacLeod | Delicate solo acoustic harp, airy and romantic | T2 (Botanical / Vellum) | CC BY 4.0 | [Incompetech — Evening Fall](https://incompetech.com/music/royalty-free/index.php?search=Evening+Fall) |
| 10 | **Infinite Perspective** *(or **Floating Cities** / **Porch Swing Days**)* | Kevin MacLeod | Warm 80 BPM modern minimal ambient / indie acoustic | T2 (Risograph / Editorial) | CC BY 4.0 | [Incompetech — Infinite Perspective](https://incompetech.com/music/royalty-free/index.php?search=Infinite+Perspective) |

> **Gap note on solo Shehnai:** Clean, full-length `CC0`/`CC BY 4.0` studio *shehnai* recordings are scarce on FMA/Incompetech (most YouTube/Pixabay shehnai uploads carry unclear sampling or Content ID risk). For an authentic wedding shehnai bed in T1, plan one of: (a) browse & verify a single clean Pixabay Music shehnai track + save its licence certificate (only for hosted invites, not raw kit resale), (b) generate a bespoke 60–90 s seamless shehnai + tanpura loop on **Stable Audio** (commercial-safe under $1M revenue) or **Suno Pro**, or (c) commission a 60-second royalty-free buyout loop from an Indian session musician (~₹3,000–₹8,000 one-time).

---

## 3. Icons

All three libraries are clean, tree-shakeable SVG sets with zero attribution traps for commercial web apps:

| Library | Licence | Exact Requirement | Link |
| --- | --- | --- | --- |
| **Lucide** (`lucide-react`) | **ISC** (with legacy Feather MIT notices) | Retain copyright + permission notice in package/licence bundle. Clean 24px strokes; ideal for RSVP, map, calendar, audio mute UI. | [lucide.dev](https://lucide.dev/) / [GitHub LICENSE](https://github.com/lucide-icons/lucide/blob/main/LICENSE) |
| **Phosphor Icons** (`@phosphor-icons/react`) | **MIT** | Retain MIT notice. Offers 6 weights (`thin`, `light`, `regular`, `bold`, `fill`, `duotone`) — `thin`/`duotone` pair exceptionally well with T1 editorial and T2 risograph. | [phosphoricons.com](https://phosphoricons.com/) / [GitHub LICENSE](https://github.com/phosphor-icons/core/blob/main/LICENSE) |
| **Tabler Icons** (`@tabler/icons-react`) | **MIT** | Retain MIT notice. 5,000+ crisp 2px icons with rich travel/venue/calendar coverage. | [tabler.io/icons](https://tabler.io/icons) / [GitHub LICENSE](https://github.com/tabler/tabler-icons/blob/main/LICENSE) |

---

## 4. Seamless Textures (Paper, Fabric, Stone)

Because AI-generated "seamless" textures exhibit measurable wrap seams (see `pilots/pichwai-palace/prompts.md`), **prefer CC0 seamless PBR/albedo maps** from Poly Haven or ambientCG for base paper/fabric grain:

| Source | Licence | Terms & Commercial Use | Useful Categories for Invites | Link |
| --- | --- | --- | --- | --- |
| **Poly Haven** | **CC0 1.0 Universal** | Public Domain dedication. Commercial use, modification, and bundling inside templates allowed with **zero attribution required**. | Paper, linen fabric, woven silk, sandstone/plaster walls | [polyhaven.com/textures](https://polyhaven.com/textures) · [Licence](https://polyhaven.com/license) |
| **ambientCG** | **CC0 1.0 Universal** | Public Domain dedication. Commercial use, modification, and redistribution inside templates allowed with **zero attribution required**. | `Paper001–006`, `Fabric001–080`, `Plaster`, `Marble` (download `1K-JPG` or `2K-PNG` color map and downscale to 512px AVIF/WebP tile) | [ambientcg.com](https://ambientcg.com/) · [Licence](https://ambientcg.com/about) |

---

## 5. Lottie & Rive (Free-Licence Caveats)

| Format / Platform | Licence | Critical Caveats for Commercial Templates | Recommendation |
| --- | --- | --- | --- |
| **LottieFiles** (public free library) | **Lottie Simple License** ([lottiefiles.com/page/license](https://lottiefiles.com/page/license)) | 1. Commercial use inside a live site/app is allowed without attribution.<br>2. **No raw asset resale:** you cannot resell raw third-party Lottie JSONs as part of a template kit/asset pack.<br>3. **Share-alike / derivative lock:** modified public Lottie files stay under the Lottie Simple License; you cannot impose stricter DRM on them. | **Only use Lottie if authored in-house** (or CSS/SVG + `motion` animations authored by us, which are smaller, zero-runtime-overhead, and 100% ours). |
| **Rive** (editor + community files) | Community files: **CC BY** / creator terms; Free editor tier | 1. **Free-tier splash screen:** exporting `.riv` files on Rive's free tier embeds a Rive splash screen (unacceptable in a luxury wedding invite; requires paid plan to remove).<br>2. Community `.riv` files cannot be repackaged as template-starter assets. | **Skip Rive for T1/T2 v1.** Native CSS scroll-driven animations + `motion` + inline SVG/canvas deliver better bundle size and zero splash-screen lock-in. |

---

## 6. Demo Photos (Unsplash / Pexels Model-Release Caveats)

- **Licences:** [Unsplash License](https://unsplash.com/license) and [Pexels License](https://www.pexels.com/license/) both permit free commercial use without attribution (prohibiting resale of standalone photos or competing stock platforms).
- **CRITICAL CAVEAT — Missing Model & Property Releases:** Neither Unsplash nor Pexels guarantees signed **model releases** for recognizable people (nor property releases for private palaces/venues). Using a real couple's recognizable face from Unsplash/Pexels in a **commercial template demo** or paid product showcase exposes the seller to **right-of-publicity / unauthorized-endorsement claims**.
- **Safe Demo Photo Policy for T1 & T2:**
  1. **Best:** Use **non-identifiable detail photography** from Unsplash/Pexels (mehendi hands, floral mandap details, marigold garlands, brass diyas, silhouettes from behind, blurred bokeh).
  2. **For couple gallery slots in demos:** Use **AI-generated synthetic couple portraits** (zero real-person likeness risk) OR **model-released paid stock** (Adobe Stock / Shutterstock standard commercial licence).
  3. **Production invites:** Buyers upload their own real wedding photos, replacing all demo placeholders.

---

## 7. Legal Status of AI-Generated Images for Commercial Use

### 7.1 Google Gemini / Imagen Terms of Service
- **Ownership & commercial rights:** Under [Google's Generative AI Additional Terms of Service](https://policies.google.com/terms/generative-ai) and Google Cloud / Vertex AI terms, **Google does not claim ownership** over generated outputs. Commercial use is permitted provided you comply with the [Generative AI Prohibited Use Policy](https://policies.google.com/terms/generative-ai/use-policy) (no deceptive impersonation, no infringing third-party IP/trademarks, no unlawful content).
- **Preview / Pre-GA caveat:** Experimental/preview endpoints can carry evaluation-only clauses until General Availability (GA). Always confirm GA status of the specific model/plan used for production batches.

### 7.2 SynthID Watermark & Transparency
- **What it is:** Google embeds **SynthID** — an imperceptible, pixel-level cryptographic watermark — into images generated by Gemini and Imagen ([deepmind.google/technologies/synthid](https://deepmind.google.com/technologies/synthid/)).
- **Durability:** Survives cropping, resizing, color grading, upscaling, and lossy AVIF/WebP/JPEG recompression. Removing optional *visible* UI badges does **not** remove SynthID.
- **Compliance rule:** Never attempt to strip or defeat SynthID. Do not falsely advertise AI illustrations as hand-painted human commissions (risks violating platform terms and emerging AI-transparency rules such as EU AI Act Article 50). Log generation tool & prompt transparently in `PROVENANCE.md`.

### 7.3 Copyrightability (United States & India)
- **United States ([USCO Copyright & AI Report, Part 2 — Jan 2025](https://www.copyright.gov/ai/), *Thaler v. Perlmutter*):**
  - Purely AI-generated images produced from text prompts alone **cannot be copyrighted**, regardless of prompt length or detail — human authorship is mandatory.
  - **Practical consequence:** Raw AI outputs sit in an uncopyrightable commons: *we can sell templates containing them*, and we own copyright in our **original React/CSS/motion code, layout, typography, copy, SVG cleanup, and creative selection/arrangement/compositing**, but we cannot stop a competitor from legally copying a raw unedited AI image file.
- **India (Copyright Act, 1957 §2(d); Indian Copyright Office *DABUS* ruling; Delhi High Court petitions):**
  - Indian law similarly requires a human/legal person as author; an AI system cannot be named as author. While Delhi High Court petitions continue testing AI authorship boundaries, treat raw prompt-only AI illustrations in India identically to the US: **legally safe to monetize commercially, not exclusively protectable as standalone art** unless substantially altered/authored by a human artist.
- **Strategic takeaway for `originals/`:** Our defensible moat is **art direction + interactive choreography + React/CSS/scroll architecture + bespoke human-refined SVG/layout composition**, not copyrighting raw AI PNGs.
