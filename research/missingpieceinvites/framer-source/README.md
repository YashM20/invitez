# Framer source (recovered from the site's published source maps)

The whole site ships as one Framer build (site id `3bR6R2YrHoycodLqL6z8ep`, Framer generator `4076eae`, captured 2026-11-24).
Every published `.mjs` chunk has a `.mjs.map` with `sourcesContent`, so the **original Framer-generated React source** of every page and component is here and readable. For an exact recreation, this is the primary source; screenshots and specs are secondary.

- `*.mjs` / `*.mjs.map`: the 111 bundled chunks exactly as served (from `https://framerusercontent.com/sites/3bR6R2YrHoycodLqL6z8ep/`).
- `src/<chunk>/framerusercontent.com/modules/<id>/<ver>/<Name>.js`: 379 original source files from the source maps.
- `routes.json`: route → page chunk → page source file → in-page anchor ids (parsed from the route table in `script_main.*.mjs`).
- `js-index.json`: chunk list with sizes and extracted sources.
- The same full set was also written to every `templates/<slug>/assets/other/js/`. The site has a single build, so all copies are identical; use this folder.

## What a page source file contains
Each page file (e.g. `/demos/city` → `F0lWk6MJJ.js`, 165 KB) is a single generated React component:
- the full JSX layer tree with `data-framer-name` layer names;
- breakpoint variants (Desktop / Tablet / Phone via `useHydratedBreakpointVariants`, with `PropertyOverrides` per breakpoint);
- all CSS as strings passed to `withCSS` (exact positions, sizes, sticky, z-index, fonts, colours);
- motion: `withOptimizedAppearEffect` / `withFX` props (`initial`, `animate`, `transition` springs, scroll-linked `__framer__*` transforms, parallax, sticky);
- image `src`/`srcSet` URLs on framerusercontent.com (map them to local files with each template's `assets-manifest.json`);
- fonts via `addFonts` / `getFonts`;
- imports of reusable canvas components (event cards, ring CTA, Buy pill, watermark, etc.) and code components by URL.

## Dependencies the sources need
- npm: `react`, `react-dom`, `framer-motion`, `lenis`, `@motionone/dom` (only one legacy helper uses it).
- **`framer` runtime library**: Framer's own proprietary runtime. It isn't on npm, but the compiled copy is served as `framer.CkRZfaDr.mjs`. The sources import **57 APIs** from it. By usage count:
  - Core (needed by almost every file): `withCSS`, `addFonts`, `cx`, `useComponentViewport`, `useLocaleInfo`, `RichText`, `useVariantState`, `addPropertyControls`/`ControlType` (editor-only, no-op), `Image`, `getLoadingLazyAtYPosition`, `withFX`, `Link`, `ComponentViewportProvider`, `getFonts`, `Container`.
  - Page-level: `useHydratedBreakpointVariants`, `PropertyOverrides`, `withOptimizedAppearEffect`, `GeneratedComponentContext`, `forwardLoader`, `useCustomCursors`, `useIsOnFramerCanvas`, `useMetadata`, `useRouteElementId`, `getFontsFromSharedStyle`, `useActiveVariantCallback`, `SVG`, `withCodeBoundaryForOverrides`, `fontStore`, `SmartComponentScopedContainer`, `ResolveLinks`, `useRouter`, `useOverlayState`, `runTasksWithYield`.
  - Marketing-only (not needed for templates): CMS (`QueryEngine`, `useQueryData`, `useLoadMorePaginatedQuery`, collection params) and forms (`FormContainer`, `FormPlainTextInput`).
- Local aliases `#framer/local/canvasComponent/<id>`, `#framer/local/css/<id>`, `#framer/local/webPageMetadata/<id>` all resolve to files inside `src/` (search for the id).

## Key code components (hand-written by the author, worth reading first)
| component | file | used for |
|---|---|---|
| SmoothScroll_Prod | `src/SmoothScroll_Prod/.../SmoothScroll_Prod.js` | Lenis smooth scroll on the invites |
| SlideShow | `src/SlideShow/.../SlideShow.js` | pre-wedding photo slideshow |
| Countdown | `src/SlideShow/.../Countdown.js` | footer countdown |
| Audio | `src/SlideShow/.../Audio.js` | background music + play/pause toggle |
| ParticlesBackground_1 | `src/gqfz2vchd/.../ParticlesBackground_1.js` (+ copy in raabta-2 chunk) | falling rose petals (City 3, Raabta 2, Meenaya 2) |
| Location_Currency / GeoPricing | `src/uPJGykgEo/...` | Buy pill local-currency price (demo-only) |
| Video | `src/XFFL57Iyr/.../Video.js` | video player (marketing pages) |

## Route → page source
| route | page source | KB | anchors |
|---|---|---|---|
| `/demos/ayodhya` | `src/igys2CUm39kITUVt4mAiEvP2jdk8CbNQhUUMkAJn8aY/framerusercontent.com/modules/APKZN71QXS1oss0PlvF6/QUp5h6afFL7YXLvhLI6n/dazcvoWKb.js` | 106 KB | location-1, bride-and-groom, invite, location, rsvp, section-1, meet-the-couple, things-to-know |
| `/demos/beach` | `src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/KIeUFKAL6yh9ASi53v5G/X01Aijf2SvsAWz4D5cel/Ui__iBMEi.js` | 185 KB | lantern-8, lantern, lantern-11, bride-and-groom-1, bride-and-groom, 1, lantern-10, lantern-9, lantern-6, lantern-3, location, rsvp, lantern-5, lantern-12, meet-the-couple, things-to-know, lantern-7, invite, lantern-2, instagram, lantern-4, lantern-1 |
| `/demos/city` | `src/ow0mvcsi3h2xLzQbl8Pa6NDkGCvEQbxwHLLko4Oc7YM/framerusercontent.com/modules/z69gQnewZjFMj5K6KulB/b3qSxA1rTqgUNk49TXDd/F0lWk6MJJ.js` | 165 KB | lantern-1, invite, location, rsvp, lantern-9, bride-and-groom, lantern-10, lantern-8, lantern-2, location-1, bride-and-groom-1, lantern-6, lantern-5, things-to-know, instagram, lantern-7, lantern-4, main-container, lantern-3, lantern, lantern-11 |
| `/demos/city-2` | `src/rnnTUOxVq8PHuNJnW02Z-QNi-QQMH82osuPTQxAKcn0/framerusercontent.com/modules/3rO98hA3zNhU2UJEsoQr/Xcxex6Q1XdYprUuPORAw/p2XfxrXvx.js` | 90 KB | location-1, location, footer, things-to-know, bride-and-groom, instagram, section-1, invite, rsvp |
| `/demos/city-3` | `src/Qd2i41PqrT_XtIGiEY9skDN8Rrz2cbsTqUA1pzR5m5Q/framerusercontent.com/modules/yvlGdmXuhr9Myuiy5rPG/gQ027VaWBmjjLOygNDmJ/Z3nUQBeos.js` | 101 KB | bride-and-groom-1, rsvp, instagram, things-to-know, location, invite, bride-and-groom |
| `/demos/laavan` | `src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/hhp9GoWjff9HMAoAmfxn/vUz4oLhCKGHyyjO7Ye4d/v7ioiZkQ5.js` | 187 KB | meet-the-couple, lantern-12, rsvp, lantern-6, lantern-9, 1, lantern-8, lantern-3, bride-and-groom, lantern-10, lantern-7, instagram, lantern, invite, lantern-11, things-to-know, lantern-5, location, lantern-2, lantern-4, lantern-1, bride-and-groom-1 |
| `/demos/meenaya` | `src/-XZpmxfF1qm1oVTXMUajuqutYRzxhY2USEO22jmpgfI/framerusercontent.com/modules/mGinzKa7rLPp2rFADrxC/Xs9hqqyZLo97F8nUeVXO/nKQpHmBXO.js` | 128 KB | location-1, instagram, lantern, lantern-4, lantern-3, location, lantern-2, rsvp, lantern-1, bride-and-groom, invite, lantern-5, things-to-know, bride-and-groom-1 |
| `/demos/meenaya-2` | `src/DoxxSk_KXwXLIn0smBTp07XIWHaZnJOlSteTAmGMO1c/framerusercontent.com/modules/7a8Yg7mZxM4Qz3z5ZVPF/MczQoSzSouTdkKI8px8Z/vuXA8JY3c.js` | 102 KB | location, instagram, rsvp, things-to-know, bride-and-groom-1, invite, bride-and-groom |
| `/demos/mountain` | `src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/Iq8OD5mQqHqVpwn8rciP/XHYqvLQUXRcjGQMcpmWy/bmdQ7AEa3.js` | 147 KB | instagram, location, rsvp, invite, bride-and-groom, things-to-know |
| `/demos/raabta` | `src/bKXkkad3R11VPbbI_CQgPGqCpAB9TMZPsedP0zkIb_Q/framerusercontent.com/modules/e22VsUJJAPvagNwrMWNc/oRmt3zqcxkVi0kAsOeZF/z2hMi6BSQ.js` | 154 KB | lantern-8, lantern-3, lantern, lantern-5, lantern-11, bride-and-groom-1, bride-and-groom, lantern-9, things-to-know, lantern-2, lantern-4, lantern-7, lantern-6, instagram, location, location-1, invite, lantern-1, rsvp, lantern-10 |
| `/demos/raabta-2` | `src/Pqtr4a0vPEu7J67HOEeB4XWzKMPUH-_ga6Kg7PUqN4o/framerusercontent.com/modules/mQqPZSB4zAu09GevRqBR/Q7SImbui7il3cU6e2uTJ/ZQKsydfhZ.js` | 98 KB | bride-and-groom, invite, things-to-know, location, rsvp, bride-and-groom-1, instagram |
| `/demos/savethedate-city2` | `src/fuKaX0xNTpfD20C0tbLCacIHnDkaOiy8nYJMUcwcyJM/framerusercontent.com/modules/cozsW6wVCyfgbxa0tskv/Y23KzZPih9QlziannV6e/AiXqSsjUI.js` | 47 KB | bride-and-groom, footer, section-1 |
| `/demos/thalassa` | `src/JNg5JfSWtq1zLrchWK6nk4vwzB_mBNkzsWbLQ8GZM74/framerusercontent.com/modules/otHYdTTuot84TOalFzlU/p5ZPCs47oUyRAgd2oOQ9/RIzhuPJFx.js` | 186 KB | lantern-3, lantern-1, lantern-4, lantern-12, bride-and-groom, rsvp, lantern-6, location, lantern-9, lantern-11, bride-and-groom-1, lantern-8, things-to-know, lantern-10, 1, lantern-5, meet-the-couple, instagram, lantern-7, lantern, lantern-2 |
| `/demos/whimsical` | `src/-EtV02bq244NJB6hLOLjlLZw0jzJpUma8wXnNdeh1D8/framerusercontent.com/modules/jDrDL62MRClRwTkcTyAY/acbMOs8T94B65iUtFqND/UDi18XZOt.js` | 127 KB | rsvp, instagram, bride-and-groom, location, things-to-know |
| `/` | `src/jTHPtQwk8_Uyp-0MQ9cCvZzMD_-BAUqxj4WQkwL3EM4/framerusercontent.com/modules/gKN9YfEArSLhtpOEF1WH/HPdPrkMc7Y7ynC9HyqzV/NU5gDu6ml.js` | 202 KB | choose-a-template, hero-ticker, testimonials |
| `/about-page` | `src/VXoqSukoJXfbXqe906maZLCo1C8ghTpNbgJ-ZEURO4M/framerusercontent.com/modules/RQAVuuLiv31SsOhw99xq/kV1kFRLDmXTsJJ15QWa6/HR6aM93Mr.js` | 91 KB |  |
| `/blogs/10-reasons-to-choose-missing-piece-over-whatsapp-invites-and-printed-wedding-cards` | `src/vyqAcMKCguQDPUEzIROdD0uxRTQcWJ6K-3T_tHXeVw0/framerusercontent.com/modules/4n2rjWdHz5ITacaJAg1v/ZACiXVDlze5bgJyzQLsh/L3bk35IcK.js` | 114 KB |  |
| `/blogs/blog` | `src/jz7lyNW_oZ9J09ukBsJqfSH5NZIMUIBtzTFtHaSeHMc/framerusercontent.com/modules/3m6pFMs63fX65El0exyp/6un1iUh0Hw1ENEhdmPhz/YCW0Lr1jy.js` | 107 KB |  |
| `/blogs/why-modern-couples-are-choosing-missing-piece-instead-of-traditional-invitations` | `src/IVJ_kwUrtB4WI1hWn4OEGoNcCqxBKV_2saf6JWPG1dI/framerusercontent.com/modules/9s7ZCRUTNhdPBXSfCVir/SwZFySnPuEFUTFErkhzQ/cJacBuqBZ.js` | 120 KB |  |
| `/contact-us` | `src/2DD-wXQlgsBGjLIfZjF_6suaOr7AJTJwiTey_KvC9ZM/framerusercontent.com/modules/I4bhx2ZxQ4yLjoG8uttG/USVhQ6SF4A24kJGe7qsF/FEC8Goujq.js` | 95 KB |  |
| `/privacy-policy` | `src/SyOtfJfb9a2oBWf-sBdSjukVDdJIIywSoJHqtzFP4qo/framerusercontent.com/modules/1DTSQMWHscRCeXPpss5q/8bU4sBeQ1z9Y3EzKxB7W/ZA56ODscC.js` | 76 KB |  |
| `/product-cards/product-card-ayodhya` | `src/ddaEVAUbl8fYJ5aG7aXp9zQLz8oPVW98JDQ7UBkwYKg/framerusercontent.com/modules/K9Lk6oC4VJTAAmS544Jd/D4IYGv1HTLVCyXd8qbSx/g6BNdvnhq.js` | 140 KB | container-2, features |
| `/product-cards/product-card-beach` | `src/EBlrL22b5PqfNJep30oV3tvNabRQOBE_h2VH_veMZ10/framerusercontent.com/modules/P6ASN0BS8aSrlCHyiFqf/1FbyGSNuUjiS75P7RJNY/hPo7KB9jd.js` | 144 KB | features, container-2 |
| `/product-cards/product-card-city` | `src/JHilAKrPXx2Pwnnde7YWo_KM6db-bg2wjPaLj5paFG8/framerusercontent.com/modules/Jn8p3eCcyeVGg58M27p7/qkZa1U6jfBXzFZZfOmtD/Vll1G35mY.js` | 143 KB | features, container-2 |
| `/product-cards/product-card-city-2` | `src/iMNzue0EMCyXv7wz2X9rWp0-yPdwwNymT3Yz5g5VUME/framerusercontent.com/modules/tYUq06z3NQpOMxZtYlAY/hZ3zYE02Ej3jKfQwMta5/a_8M4N26a.js` | 144 KB | features, container-2 |
| `/product-cards/product-card-city-3` | `src/UlmMwvEHA6t5ZQ4lIl2zor681StTYCQQtPvcpEuLrWk/framerusercontent.com/modules/gNfUb1wSnrJ4ed2W2vjg/eF1xzkjjCTtj353MVJNb/q6UvLPjRF.js` | 143 KB | container-2, features |
| `/product-cards/product-card-laavan` | `src/pa91fznLE4ivaD6GXaO41rG0-T7N4_G7_7J6bF47Pow/framerusercontent.com/modules/3Z06wQnsFHNFaNWEpF5Z/Kidtd7yuHJ78g0CkcbxY/omgUP4ceI.js` | 143 KB | container-2, features |
| `/product-cards/product-card-meenaya` | `src/iNrE9SLRUWuT7x7BPf6e1KU0IDCFBVLCJriHyU23pR0/framerusercontent.com/modules/BzYf8PA4llTSMtJsv64i/cIhDr7vjhJtTDKtYuH1K/TqAh3DQzP.js` | 144 KB | container-2, features |
| `/product-cards/product-card-meenaya-2` | `src/3RQEZFpr8I_SE7mHtwz87UbaHLhwYoYs26SbmpZjwMc/framerusercontent.com/modules/Z8NFNvgQHAqr0WGoENuE/805qzefYanVebiukDKUf/YbkYfURP1.js` | 146 KB | container-2, features |
| `/product-cards/product-card-mountain` | `src/QIjiQtYZa9ENzsbw3DBrRDBdgaCntOK8vzb6SFn1DO8/framerusercontent.com/modules/pK2gNSWS4mfHw9wT7niq/dpDnih66o44voVx6mcot/I5RCBTTUN.js` | 144 KB | features, container-2 |
| `/product-cards/product-card-raabta` | `src/BuJWZlyHtF2Zz4SrepcTXNj8EFR6HLUGCePSrTR6fn0/framerusercontent.com/modules/MkdiSVcjEw9eDT5a5Z2P/EXDaJuQLJBckw2BBIlFh/MsQM3UoGN.js` | 142 KB | container-2, features |
| `/product-cards/product-card-raabta-2` | `src/i6VUQTK5bX_xU_fiiY9cg57Vz5bqNwqEhMF7pHfPEFw/framerusercontent.com/modules/4ZSLy5C3VaoU4UMk3yna/ljaZBnmeYcO2LD7DoAsN/JYNGUybPm.js` | 142 KB | features, container-2 |
| `/product-cards/product-card-save-the-date-city-2` | `src/pWWN09KvQ_hFW0QV_ivMbvbaQHprlK67i2-So5-rOzQ/framerusercontent.com/modules/1sdS1oplueFrUpMnVl0K/QdRUNT9NjZM5BVi0lzrH/bt5lUyjLv.js` | 139 KB | container-2, features |
| `/product-cards/product-card-thalassa` | `src/JJSe7IJ85EO_6pCEJBvpGQGegAC1OAs9_FmNmHtwirs/framerusercontent.com/modules/FkI0CspiCS0jO5k2GZyX/mVfVuRZoQ5jkh9i5z63x/wT1pfmFf6.js` | 142 KB | container-2, features |
| `/product-cards/product-card-whimsical` | `src/FXxexuv-7XuMXs8dF21mBZVFWM6jUK4GvFKNekibhPg/framerusercontent.com/modules/8ECPo9Um3SdYh7ynkdQZ/1rv6IcQvp1QCEn5O8TmS/g8zXa9SMR.js` | 142 KB | container-2, features |
| `/refund-policy` | `src/n5BDq-AdJ1NdMrriw5U5_tzzy5wRfDDLs2rX2gqSNvQ/framerusercontent.com/modules/YVZ5ge44NxRfRKquMGa3/7w6hAwgq6KnViGmv65EM/CiiiQJ7Ve.js` | 75 KB |  |
| `/templates` | `src/ycDeEx9kYXVT4UxBBxYjoMtEKsxbXx12nMNkc2hkpkI/framerusercontent.com/modules/TwttzUykrjP07vjYHAlD/TsYbTx9FRrPCUFgLgyNt/ftliO5er3.js` | 148 KB | choose-a-template |
| `/terms` | `src/Q8M9XLpGCU2AK2TlyV0_MtRdQhF_BF32vxNEEqeqFJI/framerusercontent.com/modules/pHZW2ZHLrrIA5CsWuwvC/jB296xL8ubIJpTOz4pvX/yWsprztqQ.js` | 163 KB |  |
