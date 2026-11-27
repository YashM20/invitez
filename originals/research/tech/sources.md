# Sources — originals/research/tech

Retrieved 2026-11-27 via web search and the `modern-web-guidance` skill (skill version `2026_11_10-47b4c80e`; the CLI reported a newer version `2026_11_16-268fb9ea` was available, so re-run before building). Reliability: **P** = primary (vendor/standards/docs), **S** = secondary (blog, comparison site, forum), **V** = vendor marketing. Search results were summaries; where a figure matters it is marked unverified in the docs and should be re-checked on the primary page.

## Platform guidance (modern-web-guidance corpus, P)

Retrieved with `npx modern-web-guidance@latest retrieve "<id>"`. Guide ids used:

- `parallax-scroll-effects`: layer parallax with `view-timeline`, `animation-range`, feature detection with `@supports ((animation-timeline: view()) and (animation-range: entry))`, reduced-motion handling, shorthand ordering. States **Scroll-driven animations Baseline "newly available" since 2026-10-27; Chrome 115, Edge 115, Firefox 159 (Oct 2026), Safari 26 (Sep 2025)**; warns against the `scroll-timeline` polyfill.
- `scroll-entry-exit-effects`: `view()` timelines with `entry`/`exit` ranges, IntersectionObserver fallback.
- `motion`: compositor-only properties; reduced motion (`no-preference` opt-in vs `reduce` parameter change); pause mechanism (WCAG 2.2.2); flash limits; `animationend` does not fire when animations are skipped.
- `defer-rendering-heavy-content`: `content-visibility: auto` with `contain-intrinsic-size`; never above the fold; keyboard reachability check. Baseline newly available since 2025-09-15.
- `efficient-background-processing`: `contentvisibilityautostatechange` to pause canvas/WebGL work; IntersectionObserver fallback.
- Index entries consulted (not retrieved in full): `optimize-image-priority`, `deliver-optimized-decorative-images`, `lazy-load-video-and-audio`, `same-document-transitions`, `cross-document-transitions`, `coordinate-global-events`, `privacy`, `forms`, `performance`, `html`.

## Animation

- **GSAP licence (P/S):** Webflow, "Webflow makes GSAP 100% free": https://webflow.com/blog/gsap-becomes-free ; GSAP Standard "No Charge" licence: https://gsap.com/community/standard-license/ ; licence text mirror: https://open.windriver.com/info/uni-license-list/licenses/gsap-standard-no-charge-2025.html ; ScrollTrigger/GSAP README: https://unpkg.com/gsap@3.13.0/README.md ; pricing page: https://www.gsap.com/pricing/. Key facts: all plugins incl. former Club plugins free for commercial use; effective 2025-04-30; restriction on competing no-code animation tools; Webflow may revise the licence.
- **Lenis (P/S):** README: https://raw.githubusercontent.com/darkroomengineering/lenis/main/README.md ; Motion's Lenis integration notes: https://motion.dev/docs/lenis ; nested-scroll performance and touch discussion: https://github.com/darkroomengineering/lenis/discussions/431 ; community template on native-scroll trade-offs (low authority): https://skill-wiki.github.io/atom/frontend-design/template-lenis-smooth-scroll
- **Motion sizes and scroll (P/S):** https://motion.dev/docs/upgrade-guide ; https://motion.dev/docs/react-reduce-bundle-size ; https://motion.dev/docs/feature-comparison ; https://motion.dev/docs/migrate-from-gsap-to-motion ; web animation performance tier list: https://motion.dev/magazine/web-animation-performance-tier-list . Bundle sizes in our docs are **our own measurements** (see `architecture.md` §0).
- **Scroll-driven animation performance (P):** Chrome, "A case study on scroll-driven animations performance": https://developer.chrome.com/blog/scroll-animation-performance-case-study ; web.dev, "Why are some animations slow?": https://web.dev/articles/animations-overview
- **Rive and dotLottie (P/V/S):** Rive runtime sizes: https://rive.app/docs/runtimes/runtime-sizes.md ; Rive canvas vs WebGL: https://rive.app/docs/runtimes/web/canvas-vs-webgl.md ; Rive as a Lottie alternative: https://rive.app/blog/rive-as-a-lottie-alternative ; Rive WASM preloading: https://rive.app/docs/runtimes/web/preloading-wasm ; dotLottie: https://lottiefiles.com/dotlottie ; dotLottie runtimes and WebGL/WebGPU: https://lottiefiles.com/blog/working-with-lottie-animations/hardware-accelerated-lottie-on-the-web-dotlottie-web-now-ships-webgl-webgpu ; Lottie vs Rive (Callstack): https://callstack.com/blog/lottie-vs-rive-optimizing-mobile-app-animation . Size figures (≈ 261 KB brotli Rive WASM; dotLottie ≈ 150 KB) are vendor or version-specific and **unverified for current releases**.
- **Transparent video (S/P):** Jake Archibald, "Video with alpha transparency on the web": https://jakearchibald.com/2024/video-with-transparency/ ; Rotato, "How to use transparent videos on the web in 2026": https://rotato.app/blog/transparent-videos-for-the-web ; Apple WWDC19 session 506 (HEVC with alpha): https://developer.apple.com/wwdc19/506 ; Babylon.js forum on Safari HEVC alpha issues: https://forum.babylonjs.com/t/safari-hevc-h-265-video-with-transparency-has-black-background/47898 . The "Safari 27 beta adds WebM alpha" claim comes from one guide and is **unverified**.
- **AVIF/WebP decode (S):** Mozilla bug on animated transparent AVIF performance: https://bugzilla.mozilla.org/show_bug.cgi?id=1909646 ; general format comparisons: https://www.gumlet.com/learn/avif-vs-webp/ , https://dev.to/swapfileio/is-avif-ready-for-production-in-2026-browser-support-and-real-trade-offs-4ani , https://modpagespeed.com/blog/avif-vs-webp-2026/ . **No authoritative alpha-decode benchmark was found.**

## Performance

- Core Web Vitals thresholds: https://web.dev/articles/defining-core-web-vitals-thresholds ; PageSpeed Insights methodology: https://developers.google.com/speed/docs/insights/v5/about
- Repo evidence (internal): `docs/plan/08-perf-audit.md` (Lighthouse 13.6.0, Moto G Power, 4× CPU, Slow 4G; CDP scroll trace), `docs/plan/04-typegpu.md` (TypeGPU petals), `src/framer-shim/withFX.tsx` (shared scroll coordinator). Read-only references; nothing copied.

## Audio

- Chrome autoplay policy and Media Engagement Index: https://developer.chrome.com/blog/autoplay ; Chromium autoplay design doc: https://www.chromium.org/audio-video/autoplay ; Web Audio and autoplay: https://developer.chrome.com/blog/web-audio-autoplay
- Safari autoplay behaviour (secondary, Bitmovin): https://bitmovin.com/autoplay-policies-safari-14-chrome-64/ ; WebRTC autoplay restrictions: https://webrtchacks.com/autoplay-restrictions-and-webrtc/ . Apple's own documentation was not among the retrieved results.

## RSVP, data and hosting

- **Apps Script web apps (S):** POST returns a 302, CORS and `no-cors` behaviour, `ContentService`: https://groups.google.com/g/google-apps-script-community/c/WALz_3rw7u4 ; https://tanaikech.github.io/2020/07/01/updated-taking-advantage-of-web-apps-with-google-apps-script ; https://groups.google.com/g/google-apps-script-community/c/zJpevovcFLA . **Apps Script quotas were not retrieved; unverified.**
- **Formspree (S):** free plan 50 submissions/month: https://help.formspree.io/articles/account-management/account-limits ; comparison sites (competitors, treat prices as unverified): https://splitforms.com/formspree-pricing , https://splitforms.com/formspree-free-plan-limits
- **Cloudflare D1/Workers (P):** D1 free-tier limit enforcement from 2026-09-01: https://developers.cloudflare.com/changelog/post/2026-09-01-d1-free-tier-limit-enforcement/ ; D1 limits: https://developers.cloudflare.com/d1/platform/limits ; D1 pricing: https://developers.cloudflare.com/d1/platform/pricing/ ; Workers pricing: https://developers.cloudflare.com/workers/platform/pricing/
- **Cloudflare Pages vs Workers static assets (P/S):** migration guide: https://developers.cloudflare.com/workers/static-assets/migrate-from-pages/ ; compatibility matrix: https://developers.cloudflare.com/workers/static-assets/compatibility-matrix ; Cloudflare blog "Pages and Workers are converging": https://blog.cloudflare.com/pages-and-workers-are-converging-into-one-experience/ ; commentary: https://mecanik.dev/en/posts/cloudflare-pages-vs-workers-which-to-use-in-2026/ . **Official deprecation status not confirmed.**
- **Turnstile (P/S):** plans: https://developers.cloudflare.com/turnstile/plans ; third-party summary (competitor, verify): https://prosopo.io/tools/cloudflare-turnstile-pricing/
- **Supabase (P):** free project pausing after 1 week of inactivity: https://supabase.com/docs/guides/platform/free-project-pausing ; https://supabase.com/kb/faqs/platform/free-project-pausing ; pricing: https://supabase.com/pricing

## Sharing

- **WhatsApp link previews (P/S):** Meta WhatsApp Business Platform, link previews (og:image < 600 KB, width > 300 px, ratio ≤ 4:1, markup in first 300 KB): https://developers.facebook.com/documentation/business-messaging/whatsapp/link-previews/ ; community reports of a ≈ 300 KB practical limit and cache behaviour: https://dev.to/ctrlzed/link-preview-not-showing-fix-it-on-whatsapp-x-linkedin-1l25 , https://processwire.com/talk/topic/29831-why-does-whatsapp-not-show-a-preview-image-for-my-site , https://wildandfreetools.com/blog/whatsapp-link-preview-wrong-image-fix
- **Google Calendar event URLs (S):** https://github.com/InteractionDesignFoundation/add-event-to-calendar-docs/blob/master/services/google.md ; https://jifengwu2k.github.io/2025/08/12/Generating-Google-Calendar-Event-URLs . Behaviour without `ctz` is disputed between sources: always send `ctz`. RFC 5545 (iCalendar) was not retrieved; the UTC-times-without-VTIMEZONE approach is standard practice but should be checked against RFC 5545 §3.3.5 in the pilot.

## Fonts and Indic scripts

- Noto Sans Devanagari metadata (OFL, variable `wdth,wght`): https://raw.githubusercontent.com/google/fonts/2796410152d4f9524b68ed46e69c1b60f8e0f7c3/ofl/notosansdevanagari/METADATA.pb ; Fontsource script subsets with per-subset WOFF2: https://fontsource.org/fonts/noto-sans-devanagari/cdn ; Google, "Smaller fonts with WOFF 2.0 and unicode-range": https://developers.googleblog.com/en/smaller-fonts-with-woff-20-and-unicode-range/
- **Gap:** no source found on Devanagari-specific subsetting pitfalls or measured text-subset savings. Our docs treat the savings as an assumption to measure, and require `--layout-features='*'` and conjunct test strings.

## Our own measurements (scratch experiments, 2026-11-27)

`bun build --minify --target=browser` of single-import entry files against the repo's `motion@14.14.0`, `lenis@1.1.9`, `react@19`/`react-dom@19` (production define), gzip default level, output dir in the session scratchpad (not in the repo):

| Entry                                                                           | raw      | gz      |
| ------------------------------------------------------------------------------- | -------- | ------- |
| `motion/mini` `animate`                                                         | 9.2 KB   | 3.5 KB  |
| `motion` `scroll` + `inView`                                                    | 10.1 KB  | 4.4 KB  |
| `motion/mini` `animate` + `motion` `scroll` + `inView`                          | 18.7 KB  | 7.3 KB  |
| `motion` `animate` + `scroll` + `inView` (hybrid)                               | 84.6 KB  | 30.8 KB |
| `lenis` (default export)                                                        | 13.2 KB  | 3.7 KB  |
| `motion/react` `motion` + `useScroll` (+ React core, no react-dom)              | 180.7 KB | 61.1 KB |
| `motion/react` `LazyMotion` + `domAnimation` + `m` (+ React core, no react-dom) | 119.8 KB | 41.9 KB |
| `react` + `react-dom/client` `hydrateRoot`                                      | 212.0 KB | 65.8 KB |

Caveats: a single bundler (Bun) and gzip, not brotli; tree-shaking differences between bundlers can move these by ± 10–20 %; Vite/Rollup output should be re-measured in the spike.
