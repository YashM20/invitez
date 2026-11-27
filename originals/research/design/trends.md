# Trend and inspiration scan (design)

Scan date: 2026-11-27. Links only: nothing here was downloaded, and none of it may be traced, copied or
fed to an image model as a reference image. Use these to calibrate taste and to check that our concepts are
fresh, not to borrow. Most "trend" sources are vendor blogs, so read their claims as marketing.

## 1. Award-level scroll storytelling (craft bar)

| Reference                                                                                                                          | Why it matters to us                                                                                                              |
| ---------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| [Awwwards: Susie & Jay, a journey of love](https://www.awwwards.com/sites/susie-jay-a-journey-of-love)                             | Three.js + GSAP wedding site with a serverless RSVP (Sheets). Proof that a wedding site can be judged as a web piece, not a card. |
| [Awwwards: Just Married Booth](https://www.awwwards.com/sites/just-married-booth)                                                  | Cinematic, sound-led scroll storytelling in the wedding category.                                                                 |
| [Awwwards: Chapter: Bride (Milla Nova)](https://www.awwwards.com/inspiration/story-telling-chapter-bride-by-milla-nova)            | Chaptered storytelling; useful for "act" structure.                                                                               |
| [Awwwards: Desktop wedding magazine](https://www.awwwards.com/inspiration/desktop-wedding-magazine)                                | Editorial/magazine layout applied to weddings.                                                                                    |
| [Awwwards: Paper + Land scroll content](https://www.awwwards.com/inspiration/homepage-scrolling-content-animation-paper-land)      | ScrollTrigger + smooth-scroll pacing reference.                                                                                   |
| [Awwwards: Golden Suisse typography composition](https://www.awwwards.com/inspiration/typography-design-composition-golden-suisse) | Swiss/minimal type-as-image reference for T2.                                                                                     |
| [Codrops scroll demos (tag)](https://tympanus.net/codrops/demos/?tag=scroll)                                                       | Steady stream of reusable techniques; see items below.                                                                            |
| [Codrops 2026/05 archive](https://tympanus.net/codrops/2026/05/)                                                                   | Scroll-driven SVG map (route drawing), scroll-driven Polaroid stack, WebGPU scroll pipeline (Shader.se).                          |
| [Codrops 2026/03 archive](https://tympanus.net/codrops/2026/03/)                                                                   | Fullscreen image reveals through SVG masks (grid/blind patterns); scroll-driven WebGL gallery.                                    |
| [Codrops 2026/02 archive](https://tympanus.net/codrops/2026/02/)                                                                   | On-scroll horizontal parallax gallery (David Faure).                                                                              |
| [Codrops: On-scroll column and row animations](https://tympanus.net/codrops/?p=73182)                                              | Grid choreography for a photo section.                                                                                            |

Platform notes: CSS scroll-driven animations ship in Chromium and Safari 26
([WebKit guide](https://webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/)); Firefox
status is disputed, so wrap in `@supports (animation-timeline: scroll())` with a JS fallback. Chrome 145 adds
scroll-_triggered_ animations ([Chrome blog](https://developer.chrome.com/blog/scroll-triggered-animations)).
That makes off-main-thread scroll parallax cheap on phones, which the references (JS `withFX` on 60+ layers)
do not get.

## 2. Wedding stationery and e-invite trends (2026)

- Editorial typography, minimal luxury, tactile paper, vellum and sculptural die-cut shapes lead the 2026
  stationery lists: [StationeryHQ top 5](https://www.stationeryhq.com/pages/top-5-wedding-invitation-trends-for-2026-design-print-and-production-guide),
  [Paperlust 2026](https://paperlust.co/blog/?p=12758), [The Wed: 10 stationery trends](https://thewed.com/magazine/major-wedding-stationery-signage-trends-for-2026),
  [The Knot](https://www.theknot.com/content/wedding-invitation-trends), [Printed.com 2026](https://www.printed.com/blog/wedding-trends-for-2026/),
  [Design & Paper: tactile, quiet luxury](https://www.designandpaper.com/?p=191074).
- Wider graphic trends: texture, warmth, tactile "rebellion", handmade and folk, naive collage, "future
  medieval": [Creative Bloq 2026](https://www.creativebloq.com/design/graphic-design/texture-warmth-and-tactile-rebellion-the-big-graphic-design-trends-for-2026),
  [It's Nice That Forward Thinking 2026](https://www.itsnicethat.com/features/forward-thinking-graphic-trends-2026-graphic-design-120126),
  [Adobe 2026](https://www.adobe.com/express/learn/blog/graphic-design-trends-2026).
- Indian e-invite market: the WhatsApp video invite is close to standard and is increasingly paired with a
  linked website for multi-event logistics; caricature couples, "cinematic trailers" and AI-animated invites
  are the vendor staples: [InviteCrafter 2026 styles](https://invitecrafter.com/blog/top-10-trending-video-invitation-styles-in-2026-for-weddings-&-events),
  [WedMeGood](https://www.wedmegood.com/blog/invitation-makers-reveal-3-awesome-new-trends-in-wedding-invites),
  [Sakal Times](https://www.sakaltimes.com/art-culture/send-invitation-they-can%E2%80%99t-refuse-37013),
  [WeddingWire India](https://www.weddingwire.in/wedding-tips/how-to-make-wedding-invitation-video-for-whatsapp--c1120).
- Typographic wedding websites (Western market): [Minted Typographical Poster](https://www.minted.com/product/wedding-website/MIN-2TP-DWW/typographical-poster),
  [Minted Bold Type](https://www.minted.com/product/wedding-websites/MIN-MSG-DWW/bold-type). Template-grade, static; a
  baseline to beat, not a target.
- 3D in weddings: [Framer H&P Forever](https://www.framer.com/marketplace/templates/h-p-forever/) (3D rings follow
  the scroll), [Framer Two Rings](https://www.framer.com/marketplace/templates/two-rings/). Rings-in-3D is already a
  template cliché.

## 3. Indian art forms (T1 territory)

Study the _grammar_ (line, fill, border, composition rules), never a specific painting.

| Form                                    | Grammar worth borrowing                                                                                          | Links                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| --------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Pichwai (Nathdwara)                     | Lotus-pond (kamal talai) repetition, cows, night skies, devotional symmetry, deep indigo/green grounds with gold | [Memeraki Pichwai](https://www.memeraki.com/collections/pichwai?page=5), [Asian Art: Shrinathji](https://asianart.com/articles/vora/shrinathji/index.html)                                                                                                                                                                                                                                                                                                                                                          |
| Mughal / Rajput miniature               | Flat perspective, cartouche borders, gold rule frames, rooftop scenes, tiny figures in big architecture          | [Google Arts & Culture: Indian art forms](https://artsandculture.google.com/story/RQXRZsyFzDb-7g?hl=en), [Karachi Collective: miniatures in contemporary art](https://thekarachicollective.com/icons-from-traditional-indian-miniatures-in-contemporary-art/), [Deccan Herald: modernist miniature](https://www.deccanherald.com/india/karnataka/bengaluru/a-modernist-twist-to-miniature-art-807379.html)                                                                                                          |
| Tanjore (Thanjavur)                     | Raised gesso, gold leaf, gem insets, arched frames                                                               | [Memeraki: modern Thanjavur](https://www.memeraki.com/blogs/posts/beyond-tradition-the-modern-story-of-thanjavur-art), [Asian Age: A touch of gold](https://www.asianage.com/life/more-features/251118/a-touch-of-gold.html)                                                                                                                                                                                                                                                                                        |
| Madhubani / Mithila                     | Double-line contours, hatched fills, no empty space, fish and peacock pairs (marriage symbols in kohbar art)     | [Behance: Folktales of India, The Lion's Wedding](https://www.behance.net/gallery/65242747/Folktales-of-India-The-Lions-Wedding)                                                                                                                                                                                                                                                                                                                                                                                    |
| Gond                                    | Dot-and-dash fills, trees of life, animals as pattern containers                                                 | [Memeraki: Gond patterns](https://www.memeraki.com/blogs/posts/signature-patterns-in-gond-art), [Homegrown: Gond typeface + film](https://homegrown.co.in/homegrown-creators/an-indian-multidisciplinary-creative-is-empowering-gond-art-through-type-film), [ShodhKosh: Gond in tourism posters](https://www.granthaalayahpublication.org/Arts-Journal/ShodhKosh/article/view/7375)                                                                                                                                |
| Kalamkari / Phad                        | Scroll-painting narrative (Phad is literally a scroll read in episodes), red/black outline, block-print repeats  | [Dribbble folk-style invitation series](https://dribbble.com/Invitemart)                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Kolam / rangoli                         | Dot-lattice, a single continuous line, threshold drawing, made at dawn                                           | [arXiv: kolam simulation at lattice points](https://arxiv.org/abs/2307.02144v1), [arXiv: Hridaya kolam multi-loop](https://arxiv.org/html/2510.18907v1), [Procedural rangolis](https://amoghpj.github.io/2019/03/02/rangoli-1.html)                                                                                                                                                                                                                                                                                 |
| Bhil / fresco / matchbox animation      | How Indian folk art has been animated well                                                                       | [Homegrown: Bhil animated short](https://homegrown.co.in/homegrown-creators/watch-an-animated-short-film-that-captures-the-powerful-magic-of-bhil-folklore-art), [Kamachi Studios: Mandawa frescos](https://homegrown.co.in/homegrown-creators/how-kamachi-studios-drew-on-mandawas-frescos-to-create-a-vivid-frame-by-frame-animation), [Animation Guild: What makes Indian animation Indian?](https://animatorsguild.com/?p=11906), [Scroll.in: matchbox art animation](https://scroll.in/video/964927/scroll_in) |
| Illustrated Indian invites (status quo) | What the market already sees                                                                                     | [Behance: animated Indian invite](https://www.behance.net/gallery/159940273/Digital-Animated-Indian-Wedding-Invite), [Behance: Tamil + Punjabi wedding](https://www.behance.net/gallery/144728575/Punjabi-Tamil-Wedding), [WeddingBazaar: illustrated invites](https://www.weddingbazaar.com/blog/unique-illustrated-wedding-invitations-that-we-loved)                                                                                                                                                             |

## 4. Non-Indian directions (T2 territory)

| Direction                           | Notes                                                                                             | Links                                                                                                                                                                                                                                                                     |
| ----------------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Risograph / overprint               | 2–3 spot inks, multiply overlaps, misregistration, grain. Cheap on the web (blend modes + noise). | [Design Shack](https://designshack.net/articles/inspiration/risograph-style-backgrounds), [Dribbble riso inspiration](https://www.DRIBBBLE.com/stories/2023/04/24/risograph-inspiration), [CommArts: the rise of riso](https://www.commarts.com/columns/the-rise-of-riso) |
| Swiss / editorial                   | Grid, big grotesk numerals, type as image; matches 2026 "editorial typography" lead               | [Awwwards Golden Suisse](https://www.awwwards.com/inspiration/typography-design-composition-golden-suisse)                                                                                                                                                                |
| Cinematic film titles               | One graphic metaphor, flat colour, cut-paper shapes, title cards and credits                      | [Saul Bass](https://en.wikipedia.org/wiki/Saul_Bass), [IDEO: 5 title designers](https://www.ideo.com/journal/get-inspired-by-5-great-film-title-designers)                                                                                                                |
| 3D / WebGL / WebGPU                 | Shader backgrounds, object-led stories; heavy on phones                                           | [Codrops WebGPU scroll pipeline](https://tympanus.net/codrops/2026/05/), [Creative Bloq: WebGL landing page](https://creativebloq.com/how-to/create-a-webgl-3d-landing-page)                                                                                              |
| Generative                          | Deterministic art seeded by the couple's names/date; every invite unique                          | kolam papers above                                                                                                                                                                                                                                                        |
| Stop-motion paper / handmade        | Frame-stepped (12 fps) motion, visible craft; trending "tactile"                                  | [STIR: stop-motion Rajasthani folktales](https://www.stirworld.com/think-books-and-movies-rajasthani-folktales-meet-stop-motion-animation-in-every-now-and-then-girls), [NN/g: handmade designs](https://nngroup.com/articles/handmade-designs)                           |
| Botanical / pressed flowers, vellum | 2026 stationery lead material; translucency maps well to CSS layering                             | StationeryHQ / Paperlust links above                                                                                                                                                                                                                                      |

## 5. Oversaturated vs fresh

**Oversaturated (avoid as the main idea):**

- Floating sky lanterns, falling rose petals, palace/dome silhouettes rising from the bottom, sailing ships,
  vintage cars; i.e. the reference set's own signatures. Also any watercolour-palace-at-sunset hero.
- Caricature couples and "cinematic trailer" videos (vendor staples in India).
- 3D rings that follow the scroll; gold-foil-on-black "luxury"; Cormorant-everything typography (13/14
  references use Cormorant + Gotu).
- Generic marigold garlands and paisley corner ornaments as filler.
- Sticky circular CTA medallions with a pulse loop (every reference uses one).

**Fresh (room to own):**

- A real Indian _narrative_ form (Phad scroll, Pichwai seasonal cycle, kohbar painting, kolam at dawn) used
  as the page's structure, not as wallpaper.
- Interactions with meaning: drawing a threshold kolam, tying a thread, lighting a lamp; one ritual-like
  gesture per invite.
- Tactile print physics on screen: riso misregistration, vellum overlays, letterpress deboss, stop-motion
  12 fps stepping.
- Editorial and film-title typography for weddings, with Devanagari set as display type, not as a small
  mantra line.
- Generative identity: art seeded from the couple's names and date, so no two invites look the same.
- CSS scroll-driven animation (compositor-thread) as a performance edge over JS parallax.
