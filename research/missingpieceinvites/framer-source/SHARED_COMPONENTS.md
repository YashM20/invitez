# Shared vs Unique Components Across the 14 Templates

Generated from recursive import-graph resolution of all 14 `/demos/<slug>` template closures in `framer-source/src/`.

> **Demo-only note**: Every `/demos/<slug>` template imports `KHQgVYK_f.js` (`Watermark`) and `LpQMHSxlP.js` (`FloatingButton` Buy-now pill), both of which should be stripped in step 2 along with demo `missingpieceinvites.com` / `rzp.io` links. `GeoPricing` / `Location_Currency` (`uPJGykgEo`) is only imported on marketing/product-card pages, not on any `/demos/<slug>` template page.

## Summary

- **Templates analyzed**: 14
- **Byte-identical shared modules (used by ≥2 templates)**: 81 (of which 79 to port, 2 demo-only to strip)
- **Template-unique modules (used by 1 template, excl. page entry)**: 112
- **Multi-variant component stems (same Framer component ID/name, customized per template or template family)**: 38
- **Total distinct `framer` runtime APIs across all 14 template closures**: 37

## 1. Byte-Identical Shared Modules (Port Once, Reuse Everywhere)

These modules have identical SHA-256 content across multiple templates. Port each non-demo-only module **once** into a shared location (e.g. `src/components/shared/`) and import it from every template that uses it.

| # | Component / Imported As | Role | Templates | Port / Strip | Canonical File (under `framer-source/`) |
|---:|---|---|---:|---|---|
| 1 | `KHQgVYK_f.js` — Watermark | `canvas_component` | 14 (ALL 14) | **STRIP (demo-only)** | `src/KHQgVYK_f/framerusercontent.com/modules/9385S7VAUetG1ggUmXL4/hGAkpfybG30whn3MqLVP/KHQgVYK_f.js` |
| 2 | `LpQMHSxlP.js` — Floating button (FloatingButton) | `canvas_component` | 14 (ALL 14) | **STRIP (demo-only)** | `src/LpQMHSxlP/framerusercontent.com/modules/EKd50zxPNo2T6wjYZo90/9v2Dq260MavxErwySvDN/LpQMHSxlP.js` |
| 3 | `Audio.js` — Audio | `code_component` | 13 (ayodhya, beach, city, city-2, city-3, laavan, meenaya, meenaya-2, mountain, raabta, raabta-2, thalassa, whimsical) | Port once | `src/SlideShow/framerusercontent.com/modules/NRKVbMFYrBaqL0rx532t/o1XmI0MqgEIlgDIKXNDR/Audio.js` |
| 4 | `Countdown.js` — Countdown | `code_component` | 13 (ayodhya, beach, city, city-2, city-3, laavan, meenaya, meenaya-2, mountain, raabta, raabta-2, thalassa, whimsical) | Port once | `src/SlideShow/framerusercontent.com/modules/YA3iK3Afo27kYzYjpTSi/LbfyNKjmoEsUNmmvdFOc/Countdown.js` |
| 5 | `SlideShow.js` — Slideshow | `code_component` | 13 (ayodhya, beach, city, city-2, city-3, laavan, meenaya, meenaya-2, mountain, raabta, raabta-2, thalassa, whimsical) | Port once | `src/SlideShow/framerusercontent.com/modules/zvkTOpMSuRzRhLzZZIwG/vzgdvq3ezmf3RWurtT17/SlideShow.js` |
| 6 | `Slider.js` — Slider | `code_component` | 13 (ayodhya, beach, city, city-2, city-3, laavan, meenaya, meenaya-2, mountain, raabta, raabta-2, thalassa, whimsical) | Port once | `src/SlideShow/framerusercontent.com/modules/AHY1z1xp5QsxaZBkEL9H/7Qvf2RhlgA8L1UHMchaV/Slider.js` |
| 7 | `UsePageVisibility.js` — usePageVisibility | `util` | 13 (ayodhya, beach, city, city-2, city-3, laavan, meenaya, meenaya-2, mountain, raabta, raabta-2, thalassa, whimsical) | Port once | `src/SlideShow/framerusercontent.com/modules/V9ryrjN5Am9WM1dJeyyJ/GzHgU466IQmt8g4qOKj8/UsePageVisibility.js` |
| 8 | `colorFromToken.js` — colorFromToken | `util` | 13 (ayodhya, beach, city, city-2, city-3, laavan, meenaya, meenaya-2, mountain, raabta, raabta-2, thalassa, whimsical) | Port once | `src/OIjZRBmWDcIE2B6qgG1j/framerusercontent.com/modules/D2Lz5CmnNVPZFFiZXalt/QaCzPbriZBfXWZIIycFI/colorFromToken.js` |
| 9 | `constants.js` — constants | `util` | 13 (ayodhya, beach, city, city-2, city-3, laavan, meenaya, meenaya-2, mountain, raabta, raabta-2, thalassa, whimsical) | Port once | `src/OIjZRBmWDcIE2B6qgG1j/framerusercontent.com/modules/VTUDdizacRHpwbkOamr7/AykinQJbgwl92LvMGZwu/constants.js` |
| 10 | `default-utils.js@^0.45.0.js` — default-utils.js@^0.45.0 | `util` | 13 (ayodhya, beach, city, city-2, city-3, laavan, meenaya, meenaya-2, mountain, raabta, raabta-2, thalassa, whimsical) | Port once | `src/SlideShow/framer.com/m/framer/default-utils.js@^0.45.0.js` |
| 11 | `index.js` — index (*) | `util` | 13 (ayodhya, beach, city, city-2, city-3, laavan, meenaya, meenaya-2, mountain, raabta, raabta-2, thalassa, whimsical) | Port once | `src/OIjZRBmWDcIE2B6qgG1j/framerusercontent.com/modules/G4IfyjvwmaeSBpdb4TWu/OIjZRBmWDcIE2B6qgG1j/index.js` |
| 12 | `isBrowser.js` — isBrowser | `util` | 13 (ayodhya, beach, city, city-2, city-3, laavan, meenaya, meenaya-2, mountain, raabta, raabta-2, thalassa, whimsical) | Port once | `src/OIjZRBmWDcIE2B6qgG1j/framerusercontent.com/modules/eMBrwoqQK7h6mEeGQUH8/GuplvPJVjmxpk9zqOTcb/isBrowser.js` |
| 13 | `isMotionValue.js` — isMotionValue | `util` | 13 (ayodhya, beach, city, city-2, city-3, laavan, meenaya, meenaya-2, mountain, raabta, raabta-2, thalassa, whimsical) | Port once | `src/OIjZRBmWDcIE2B6qgG1j/framerusercontent.com/modules/3mKFSGQqKHV82uOV1eBc/5fbRLvOpxZC0JOXugvwm/isMotionValue.js` |
| 14 | `propUtils.js` — useRadius | `util` | 13 (ayodhya, beach, city, city-2, city-3, laavan, meenaya, meenaya-2, mountain, raabta, raabta-2, thalassa, whimsical) | Port once | `src/OIjZRBmWDcIE2B6qgG1j/framerusercontent.com/modules/5SM58HxZHxjjv7aLMOgQ/WXz9i6mVki0bBCrKdqB3/propUtils.js` |
| 15 | `time.js` — mstoMinAndSec | `util` | 13 (ayodhya, beach, city, city-2, city-3, laavan, meenaya, meenaya-2, mountain, raabta, raabta-2, thalassa, whimsical) | Port once | `src/OIjZRBmWDcIE2B6qgG1j/framerusercontent.com/modules/4zHZnO5JojN1PrIbu2jm/revv9QCWpkh8lPzi2jje/time.js` |
| 16 | `useAutoMotionValue.js` — useAutoMotionValue | `util` | 13 (ayodhya, beach, city, city-2, city-3, laavan, meenaya, meenaya-2, mountain, raabta, raabta-2, thalassa, whimsical) | Port once | `src/OIjZRBmWDcIE2B6qgG1j/framerusercontent.com/modules/kNDwabfjDEb3vUxkQlZS/fSIr3AOAYbGlfSPgXpYu/useAutoMotionValue.js` |
| 17 | `useConstant.js` — useConstant | `util` | 13 (ayodhya, beach, city, city-2, city-3, laavan, meenaya, meenaya-2, mountain, raabta, raabta-2, thalassa, whimsical) | Port once | `src/OIjZRBmWDcIE2B6qgG1j/framerusercontent.com/modules/ExNgrA7EJTKUPpH6vIlN/eiOrSJ2Ab5M9jPCvVwUz/useConstant.js` |
| 18 | `useControlledState.js` — useControlledState | `util` | 13 (ayodhya, beach, city, city-2, city-3, laavan, meenaya, meenaya-2, mountain, raabta, raabta-2, thalassa, whimsical) | Port once | `src/OIjZRBmWDcIE2B6qgG1j/framerusercontent.com/modules/zGkoP8tPDCkoBzMdt5uq/0zFSjxIYliHxrQQnryFX/useControlledState.js` |
| 19 | `useFontControls.js` — useFontControls | `util` | 13 (ayodhya, beach, city, city-2, city-3, laavan, meenaya, meenaya-2, mountain, raabta, raabta-2, thalassa, whimsical) | Port once | `src/OIjZRBmWDcIE2B6qgG1j/framerusercontent.com/modules/cuQH4dmpDnV8YK1mSgQX/KqRXqunFjE6ufhpc7ZRu/useFontControls.js` |
| 20 | `useOnChange.js` — useOnChange | `util` | 13 (ayodhya, beach, city, city-2, city-3, laavan, meenaya, meenaya-2, mountain, raabta, raabta-2, thalassa, whimsical) | Port once | `src/OIjZRBmWDcIE2B6qgG1j/framerusercontent.com/modules/v9AWX2URmiYsHf7GbctE/XxKAZ9KlhWqf5x1JMyyF/useOnChange.js` |
| 21 | `useOnNavigationTargetChange.js` — useOnEnter | `util` | 13 (ayodhya, beach, city, city-2, city-3, laavan, meenaya, meenaya-2, mountain, raabta, raabta-2, thalassa, whimsical) | Port once | `src/OIjZRBmWDcIE2B6qgG1j/framerusercontent.com/modules/D4TWeLfcxT6Tysr2BlYg/iZjmqdxVx1EOiM3k1FaW/useOnNavigationTargetChange.js` |
| 22 | `useRenderTarget.js` — useRenderTarget | `util` | 13 (ayodhya, beach, city, city-2, city-3, laavan, meenaya, meenaya-2, mountain, raabta, raabta-2, thalassa, whimsical) | Port once | `src/OIjZRBmWDcIE2B6qgG1j/framerusercontent.com/modules/afBE9Yx1W6bY5q32qPxe/m3q7puE2tbo1S2C0s0CT/useRenderTarget.js` |
| 23 | `useUniqueClassName.js` — useUniqueClassName | `util` | 13 (ayodhya, beach, city, city-2, city-3, laavan, meenaya, meenaya-2, mountain, raabta, raabta-2, thalassa, whimsical) | Port once | `src/OIjZRBmWDcIE2B6qgG1j/framerusercontent.com/modules/xDiQsqBGXzmMsv7AlEVy/uhunpMiNsbXxzjlXsg1y/useUniqueClassName.js` |
| 24 | `variantUtils.js` — getVariantControls | `util` | 13 (ayodhya, beach, city, city-2, city-3, laavan, meenaya, meenaya-2, mountain, raabta, raabta-2, thalassa, whimsical) | Port once | `src/OIjZRBmWDcIE2B6qgG1j/framerusercontent.com/modules/ETACN5BJyFTSo0VVDJfu/NHRqowOiXkF9UwOzczF7/variantUtils.js` |
| 25 | `index.es.js` — index.es | `vendor` | 13 (ayodhya, beach, city, city-2, city-3, laavan, meenaya, meenaya-2, mountain, raabta, raabta-2, thalassa, whimsical) | Port once | `src/index/ga.jspm.io/npm_@motionone/dom@10.12.0/dist/index.es.js` |
| 26 | `index.es.js` — index.es | `vendor` | 13 (ayodhya, beach, city, city-2, city-3, laavan, meenaya, meenaya-2, mountain, raabta, raabta-2, thalassa, whimsical) | Port once | `src/index/ga.jspm.io/npm_@motionone/utils@10.14.0/dist/index.es.js` |
| 27 | `index.es.js` — index.es | `vendor` | 13 (ayodhya, beach, city, city-2, city-3, laavan, meenaya, meenaya-2, mountain, raabta, raabta-2, thalassa, whimsical) | Port once | `src/index/ga.jspm.io/npm_@motionone/animation@10.12.0/dist/index.es.js` |
| 28 | `index.es.js` — index.es | `vendor` | 13 (ayodhya, beach, city, city-2, city-3, laavan, meenaya, meenaya-2, mountain, raabta, raabta-2, thalassa, whimsical) | Port once | `src/index/ga.jspm.io/npm_@motionone/generators@10.12.0/dist/index.es.js` |
| 29 | `index.es.js` — index.es | `vendor` | 13 (ayodhya, beach, city, city-2, city-3, laavan, meenaya, meenaya-2, mountain, raabta, raabta-2, thalassa, whimsical) | Port once | `src/index/ga.jspm.io/npm_@motionone/easing@10.12.0/dist/index.es.js` |
| 30 | `index.js` — index | `vendor` | 13 (ayodhya, beach, city, city-2, city-3, laavan, meenaya, meenaya-2, mountain, raabta, raabta-2, thalassa, whimsical) | Port once | `src/index/ga.jspm.io/npm_hey-listen@1.0.8/dist/index.js` |
| 31 | `tslib.es6.js` — tslib.es6 | `vendor` | 13 (ayodhya, beach, city, city-2, city-3, laavan, meenaya, meenaya-2, mountain, raabta, raabta-2, thalassa, whimsical) | Port once | `src/index/ga.jspm.io/npm_tslib@2.4.0/tslib.es6.js` |
| 32 | `Combined.js` — withoutFramerUI | `code_component` | 12 (ayodhya, beach, city, city-2, city-3, laavan, meenaya, meenaya-2, raabta, raabta-2, savethedate-city2, thalassa) | Port once | `src/-XZpmxfF1qm1oVTXMUajuqutYRzxhY2USEO22jmpgfI/framerusercontent.com/modules/gOrmZvoQ2yVNGssHDnBr/ffYudfUwyO4OnlesfVwH/Combined.js` |
| 33 | `SmoothScroll_Prod.js` — Smooth Scroll (SmoothScroll) | `code_component` | 11 (ayodhya, beach, city, city-2, laavan, meenaya, mountain, raabta, savethedate-city2, thalassa, whimsical) | Port once | `src/SmoothScroll_Prod/framerusercontent.com/modules/Yppqt3Cs3Y8TZqvASnXl/PGrowqBrgWCViHduGfsA/SmoothScroll_Prod.js` |
| 34 | `lenis.mjs` — lenis (Lenis) | `vendor` | 11 (ayodhya, beach, city, city-2, laavan, meenaya, mountain, raabta, savethedate-city2, thalassa, whimsical) | Port once | `src/SmoothScroll_Prod/ga.jspm.io/npm_lenis@1.1.9/dist/lenis.mjs` |
| 35 | `Badge.js` — withoutFramerBadge | `code_component` | 10 (beach, city, city-2, laavan, meenaya, mountain, raabta, savethedate-city2, thalassa, whimsical) | Port once | `src/Badge/framerusercontent.com/modules/VYwjUw0JbT5Xc6oJafh8/AoLWWVDKeyme3FruyPQ5/Badge.js` |
| 36 | `siteMetadata.js` — metadata (siteMetadata) | `metadata` | 10 (ayodhya, city-2, city-3, meenaya, meenaya-2, raabta, raabta-2, savethedate-city2, thalassa, whimsical) | Port once | `src/siteMetadata/framerusercontent.com/modules/zxW7uTDQCU5UYUcSUmbQ/x5B3OJr9aDhNs52xL2D8/siteMetadata.js` |
| 37 | `ATw0jP31y.js` — BrideSFamilyNames | `canvas_component` | 4 (ayodhya, city-2, meenaya, raabta) | Port once | `src/-XZpmxfF1qm1oVTXMUajuqutYRzxhY2USEO22jmpgfI/framerusercontent.com/modules/oPOD47scIhJzjLTE3wwi/vQK4UqCFfHRlTplsSlAy/ATw0jP31y.js` |
| 38 | `LaZ7mwlwJ.js` — CTA - 1 (CTA1) | `canvas_component` | 4 (city, city-2, meenaya, raabta) | Port once | `src/-XZpmxfF1qm1oVTXMUajuqutYRzxhY2USEO22jmpgfI/framerusercontent.com/modules/zy2ULIMERxBpzShJxH1x/DlXa854lxr1BbM1KF6zf/LaZ7mwlwJ.js` |
| 39 | `TfVJaka8I.js` — Message | `canvas_component` | 4 (ayodhya, beach, laavan, thalassa) | Port once | `src/JNg5JfSWtq1zLrchWK6nk4vwzB_mBNkzsWbLQ8GZM74/framerusercontent.com/modules/q6W7kvlX1esGi6H3weox/YFxUs8fdTsoXq9xUbT8Q/TfVJaka8I.js` |
| 40 | `Xr_Hx494q.js` — GroomSFamilyNames | `canvas_component` | 4 (ayodhya, city-2, meenaya, raabta) | Port once | `src/-XZpmxfF1qm1oVTXMUajuqutYRzxhY2USEO22jmpgfI/framerusercontent.com/modules/sPuhPqKUcscSQr1lBbsv/x0FRmTvgCGbXP13SZoGv/Xr_Hx494q.js` |
| 41 | `bMSELzOfJ.js` — CTA - 2 (CTA2) | `canvas_component` | 4 (city, city-2, meenaya, raabta) | Port once | `src/bMSELzOfJ/framerusercontent.com/modules/CAYlJEtsdIJh39cSI95x/9npA7VwvCKleSurPfUCE/bMSELzOfJ.js` |
| 42 | `uLaYJJx25.js` — CTA - 3 (CTA3) | `canvas_component` | 4 (city, city-2, meenaya, raabta) | Port once | `src/-XZpmxfF1qm1oVTXMUajuqutYRzxhY2USEO22jmpgfI/framerusercontent.com/modules/tqBTjiht5x2YBsHBrnXh/7DY5YYtNLylZpNN05pM1/uLaYJJx25.js` |
| 43 | `zqB219G43.js` — CTA - Instagram (CTAInstagram) | `canvas_component` | 4 (city, city-2, meenaya, raabta) | Port once | `src/-XZpmxfF1qm1oVTXMUajuqutYRzxhY2USEO22jmpgfI/framerusercontent.com/modules/qdJYhskgW4Dal1KZ6JsW/7krivoCnG7gCNpFdjFuZ/zqB219G43.js` |
| 44 | `zy6YBh8Kk.js` — Bride & Groom (BrideGroom) | `canvas_component` | 4 (ayodhya, city-2, meenaya, raabta) | Port once | `src/-XZpmxfF1qm1oVTXMUajuqutYRzxhY2USEO22jmpgfI/framerusercontent.com/modules/dGtHQE0CAhMjvpNIWPB4/BY2cCQj73NBjPn3fcHPp/zy6YBh8Kk.js` |
| 45 | `ClhOBRucY.js` — Thing to know - Info 2 (ThingToKnowInfo2) | `canvas_component` | 3 (city-3, meenaya-2, raabta-2) | Port once | `src/Pqtr4a0vPEu7J67HOEeB4XWzKMPUH-_ga6Kg7PUqN4o/framerusercontent.com/modules/9kwByt5LbzRG1AT1LqAY/EXgWIRC6t3HeWZlRdNd5/ClhOBRucY.js` |
| 46 | `DoVf9TWIP.js` — CTA - 4 (CTA4) | `canvas_component` | 3 (city-3, meenaya-2, raabta-2) | Port once | `src/Pqtr4a0vPEu7J67HOEeB4XWzKMPUH-_ga6Kg7PUqN4o/framerusercontent.com/modules/AmvWIfHvXziEWcKM1Q9y/1kzrHcmy1nJ9w13HEIpI/DoVf9TWIP.js` |
| 47 | `DvdUC6gqM.js` — Family message (FamilyMessage) | `canvas_component` | 3 (beach, laavan, thalassa) | Port once | `src/JNg5JfSWtq1zLrchWK6nk4vwzB_mBNkzsWbLQ8GZM74/framerusercontent.com/modules/4B1xAIyoCRhuA0Whm5Cf/hsb3KsaU4Htgnc8nM2Q6/DvdUC6gqM.js` |
| 48 | `EZuXxhgL1.js` — Button | `canvas_component` | 3 (city-2, meenaya, raabta) | Port once | `src/-XZpmxfF1qm1oVTXMUajuqutYRzxhY2USEO22jmpgfI/framerusercontent.com/modules/3VMpZ4KbeDuLKWwACkJU/XS5UB22kiHLCHcHOS4qf/EZuXxhgL1.js` |
| 49 | `EwMieS7LX.js` — CoupleSMessage | `canvas_component` | 3 (city-2, meenaya, raabta) | Port once | `src/-XZpmxfF1qm1oVTXMUajuqutYRzxhY2USEO22jmpgfI/framerusercontent.com/modules/brNO0DlnIn6nUjj8EmF3/MPSNfa65lH1v5S5J5DYd/EwMieS7LX.js` |
| 50 | `Fx74wAGLE.js` — CTA - 5 (CTA5) | `canvas_component` | 3 (city-3, meenaya-2, raabta-2) | Port once | `src/Fx74wAGLE/framerusercontent.com/modules/bGC8reWHKacWXhSAz3H4/6wQmHiojION5gAv66KLE/Fx74wAGLE.js` |
| 51 | `LalpB96kJ.js` — Button 2 (Button2) | `canvas_component` | 3 (city-3, meenaya-2, raabta-2) | Port once | `src/Pqtr4a0vPEu7J67HOEeB4XWzKMPUH-_ga6Kg7PUqN4o/framerusercontent.com/modules/hrZ1WZ6WyDAQrPv6FMfK/UQQEiYAVhwjVPSYdOaR2/LalpB96kJ.js` |
| 52 | `OsVK1nfP_.js` — Thing to know - Info (ThingToKnowInfo) | `canvas_component` | 3 (city-2, meenaya, raabta) | Port once | `src/-XZpmxfF1qm1oVTXMUajuqutYRzxhY2USEO22jmpgfI/framerusercontent.com/modules/lpPbh2hTKOejdtsdyXkS/Ex7ZFL1TB78eRqVI3XPQ/OsVK1nfP_.js` |
| 53 | `QgMbyvyd3.js` — Join us (JoinUs) | `canvas_component` | 3 (ayodhya, city-2, meenaya) | Port once | `src/-XZpmxfF1qm1oVTXMUajuqutYRzxhY2USEO22jmpgfI/framerusercontent.com/modules/uwvtRQ4I6j1UPNBGkjmV/hNEVdP1JMeLkVuxaW6nO/QgMbyvyd3.js` |
| 54 | `UdyaGDSE3.js` — Family names (FamilyNames) | `canvas_component` | 3 (city-3, meenaya-2, raabta-2) | Port once | `src/Pqtr4a0vPEu7J67HOEeB4XWzKMPUH-_ga6Kg7PUqN4o/framerusercontent.com/modules/1BMcZEPPxGbMkQ9zPOEv/gFsMvEbI2eS3pN9GFwZb/UdyaGDSE3.js` |
| 55 | `XAS76Wlzw.js` — Family message (FamilyMessage) | `canvas_component` | 3 (city, meenaya, raabta) | Port once | `src/-XZpmxfF1qm1oVTXMUajuqutYRzxhY2USEO22jmpgfI/framerusercontent.com/modules/usiW3wyc6XvDl6E0cvCx/g3w6PwaRGAA9MsVWr0O9/XAS76Wlzw.js` |
| 56 | `YR50a2vE3.js` — Mantra 2 (Mantra2) | `canvas_component` | 3 (ayodhya, city-2, meenaya) | Port once | `src/-XZpmxfF1qm1oVTXMUajuqutYRzxhY2USEO22jmpgfI/framerusercontent.com/modules/gMzIJujyuOCHZzs2QQie/tUN6rRUUUU6nDYEkpVCd/YR50a2vE3.js` |
| 57 | `ZRbsVaPgC.js` — Thing to know - Info (ThingToKnowInfo) | `canvas_component` | 3 (beach, laavan, thalassa) | Port once | `src/JNg5JfSWtq1zLrchWK6nk4vwzB_mBNkzsWbLQ8GZM74/framerusercontent.com/modules/x6vb0UgP03FmYXg3KpQz/9AfDU31r7zaglHtVf7n4/ZRbsVaPgC.js` |
| 58 | `br2HAvaT7.js` — CTA - Instagram 2 (CTAInstagram2) | `canvas_component` | 3 (city-3, meenaya-2, raabta-2) | Port once | `src/Pqtr4a0vPEu7J67HOEeB4XWzKMPUH-_ga6Kg7PUqN4o/framerusercontent.com/modules/kJTV09XUQN43yE9y5fOj/DJcPEVlpVBLOoG4RhZSY/br2HAvaT7.js` |
| 59 | `e3redO9RH.js` — Join us 2 (JoinUs2) | `canvas_component` | 3 (city-3, meenaya-2, raabta-2) | Port once | `src/Pqtr4a0vPEu7J67HOEeB4XWzKMPUH-_ga6Kg7PUqN4o/framerusercontent.com/modules/1jOn68DvNxslqIIxENhJ/roRV5SiA7ci4OVU2pUuZ/e3redO9RH.js` |
| 60 | `ftiPQbUw_.js` — Button 3 (Button3) | `canvas_component` | 3 (city-3, meenaya-2, raabta-2) | Port once | `src/Pqtr4a0vPEu7J67HOEeB4XWzKMPUH-_ga6Kg7PUqN4o/framerusercontent.com/modules/nS9Ck5NmUA9sWdwYUHNd/eNEOW3a6FjVwElCVUFtV/ftiPQbUw_.js` |
| 61 | `gqfz2vchd.js` — Button 4 (Button4) | `canvas_component` | 3 (city-3, meenaya-2, raabta-2) | Port once | `src/Pqtr4a0vPEu7J67HOEeB4XWzKMPUH-_ga6Kg7PUqN4o/framerusercontent.com/modules/7VRRWO6MvflqgMu6EVpN/4Qgy1l0KbOIBbA0CQ6B5/gqfz2vchd.js` |
| 62 | `j34G6PvoD.js` — CTA - 6 (CTA6) | `canvas_component` | 3 (city-3, meenaya-2, raabta-2) | Port once | `src/Pqtr4a0vPEu7J67HOEeB4XWzKMPUH-_ga6Kg7PUqN4o/framerusercontent.com/modules/dn7a4U5KSE4S2KGJ5L3e/IIx8zaRYptxpb75Ncb2c/j34G6PvoD.js` |
| 63 | `kAiZHRdIn.js` — CoupleSMessage2 | `canvas_component` | 3 (city-3, meenaya-2, raabta-2) | Port once | `src/Pqtr4a0vPEu7J67HOEeB4XWzKMPUH-_ga6Kg7PUqN4o/framerusercontent.com/modules/hepksoDKAsRU8pENNbyT/pHgkfInqwMgYUT8xIYWr/kAiZHRdIn.js` |
| 64 | `kDFG8xPG9.js` — CoupleSNames2 | `canvas_component` | 3 (city-3, meenaya-2, raabta-2) | Port once | `src/Pqtr4a0vPEu7J67HOEeB4XWzKMPUH-_ga6Kg7PUqN4o/framerusercontent.com/modules/1k7j3LiRaJef6CTNIWCe/3ugIsLH8oYcHGlcBVzUv/kDFG8xPG9.js` |
| 65 | `ne2YdLMMv.js` — ParentSNames | `canvas_component` | 3 (city-3, meenaya-2, raabta-2) | Port once | `src/Pqtr4a0vPEu7J67HOEeB4XWzKMPUH-_ga6Kg7PUqN4o/framerusercontent.com/modules/6augvX1MfoCaepz6nIWl/cNOkKsz34fqqSvWlqin6/ne2YdLMMv.js` |
| 66 | `twZVr7RBe.js` — Family message 2 (FamilyMessage2) | `canvas_component` | 3 (city-3, meenaya-2, raabta-2) | Port once | `src/Pqtr4a0vPEu7J67HOEeB4XWzKMPUH-_ga6Kg7PUqN4o/framerusercontent.com/modules/azK00HAYmvNqUv58mjfN/STssnjHwC1IJT1JSbcNM/twZVr7RBe.js` |
| 67 | `ParticlesBackground_1.js` — ParticlesBackground | `code_component` | 3 (city-3, meenaya-2, raabta-2) | Port once | `src/Pqtr4a0vPEu7J67HOEeB4XWzKMPUH-_ga6Kg7PUqN4o/framerusercontent.com/modules/5rq7oXOzVvbGYNcgcdmd/8PJZQqXXTLteEFNEXZkL/ParticlesBackground_1.js` |
| 68 | `LLOdYO6e3.js` — LLOdYO6e3 (*as sharedStyle) | `css` | 3 (city-2, meenaya, raabta) | Port once | `src/LLOdYO6e3/framerusercontent.com/modules/oujaBZAKzhTq9rh4WOvX/AV2TFPAYsBDdiccRTHV8/LLOdYO6e3.js` |
| 69 | `rwZOO6yQ4.js` — rwZOO6yQ4 (*as sharedStyle) | `css` | 3 (city-3, meenaya-2, raabta-2) | Port once | `src/rwZOO6yQ4/framerusercontent.com/modules/AKQSauPkl7syVkxXdasT/riOajvzODwuJcM9WKn1c/rwZOO6yQ4.js` |
| 70 | `JP1lk4ZGx.js` — ParentSNames | `canvas_component` | 2 (laavan, thalassa) | Port once | `src/JNg5JfSWtq1zLrchWK6nk4vwzB_mBNkzsWbLQ8GZM74/framerusercontent.com/modules/sPPisxmtjZ0HcReNunOQ/xWNBzRuAskmU2rLQWqm5/JP1lk4ZGx.js` |
| 71 | `J_V2gm_ky.js` — Mantra 3 (Mantra3) | `canvas_component` | 2 (city-3, meenaya-2) | Port once | `src/gqfz2vchd/framerusercontent.com/modules/4vS622qw5omtNDQ2SByX/1nU7netFgTqXqkqPmTjg/J_V2gm_ky.js` |
| 72 | `WI5oxQl6s.js` — Event Card (EventCard) | `canvas_component` | 2 (city-2, meenaya) | Port once | `src/-XZpmxfF1qm1oVTXMUajuqutYRzxhY2USEO22jmpgfI/framerusercontent.com/modules/qQ5D1IAU39jgT2simCmZ/3YiSdhB9yHkfx5LKZnmT/WI5oxQl6s.js` |
| 73 | `Y5Bz9B2FY.js` — Couple names (CoupleNames) | `canvas_component` | 2 (city-3, raabta-2) | Port once | `src/Pqtr4a0vPEu7J67HOEeB4XWzKMPUH-_ga6Kg7PUqN4o/framerusercontent.com/modules/9KpeafxmHyvXvd9a5s8k/kIGcNWUEVND3SspwxzU3/Y5Bz9B2FY.js` |
| 74 | `a_Q6oz22n.js` — Mirror | `canvas_component` | 2 (city-2, raabta) | Port once | `src/bKXkkad3R11VPbbI_CQgPGqCpAB9TMZPsedP0zkIb_Q/framerusercontent.com/modules/cBW33sb3dcvORR2rNH2i/H9FApPdwxuiBCHZ2iHXL/a_Q6oz22n.js` |
| 75 | `ewDP9LSUQ.js` — Family message (FamilyMessage) | `canvas_component` | 2 (mountain, whimsical) | Port once | `src/-EtV02bq244NJB6hLOLjlLZw0jzJpUma8wXnNdeh1D8/framerusercontent.com/modules/g7HHzz7EdNVb5E60ltzc/CtSWgMsB1iHlqMTOCY5X/ewDP9LSUQ.js` |
| 76 | `fTpkHQ_TJ.js` — CoupleSName | `canvas_component` | 2 (laavan, thalassa) | Port once | `src/JNg5JfSWtq1zLrchWK6nk4vwzB_mBNkzsWbLQ8GZM74/framerusercontent.com/modules/qTn3O0h0BKM4dB21SDtZ/ue35zvwUyxAC1HQEAdt7/fTpkHQ_TJ.js` |
| 77 | `r2lOaxLNK.js` — Moon | `canvas_component` | 2 (laavan, thalassa) | Port once | `src/JNg5JfSWtq1zLrchWK6nk4vwzB_mBNkzsWbLQ8GZM74/framerusercontent.com/modules/9Sqan16xryTctQg3hYWw/G5A0kaxGvNqrc41ThKPU/r2lOaxLNK.js` |
| 78 | `xzrcXWIRo.js` — Mirror 2 (Mirror2) | `canvas_component` | 2 (city-3, raabta-2) | Port once | `src/Pqtr4a0vPEu7J67HOEeB4XWzKMPUH-_ga6Kg7PUqN4o/framerusercontent.com/modules/3rcQNjxhto90A5OO6IEQ/l6CcdTxHsdUjDgm2lLJX/xzrcXWIRo.js` |
| 79 | `Combines.js` — withoutFramerUI | `code_component` | 2 (mountain, whimsical) | Port once | `src/-EtV02bq244NJB6hLOLjlLZw0jzJpUma8wXnNdeh1D8/framerusercontent.com/modules/kaLWAreEtbQaqmoIfAx4/BRubqhznyCMaXnbC4vJy/Combines.js` |
| 80 | `O_RrSeicO.js` — O_RrSeicO (*as sharedStyle) | `css` | 2 (meenaya-2, raabta-2) | Port once | `src/O_RrSeicO/framerusercontent.com/modules/t3yKiHyC8JzFP5ic0Tms/qFfuzAx1eLwgG2tJBpnb/O_RrSeicO.js` |
| 81 | `rq8ScqC49.js` — rq8ScqC49 (*as sharedStyle1) | `css` | 2 (laavan, thalassa) | Port once | `src/JNg5JfSWtq1zLrchWK6nk4vwzB_mBNkzsWbLQ8GZM74/framerusercontent.com/modules/PBVbi8FYXvBvnr7xOaxX/CvlWXZPKU6A6XDyCvtLR/rq8ScqC49.js` |

## 2. Multi-Variant Components (Same Filename/Stem, Different Implementations by Template/Family)

Framer assigns the same component filename (e.g., `WI5oxQl6s.js` for `EventCard`) when templates were forked from a common base, but each template (or family) has a different module ID / version with its own fonts, colors, or layout tweaks. Each distinct SHA-256 variant must be ported separately (or parameterized cleanly if verified pixel-identical).

### `O_RrSeicO.js` — *as sharedStyle, O_RrSeicO (5 variants across 6 templates)
- `55b132b2fd` (2 templates: meenaya-2, raabta-2): `src/O_RrSeicO/framerusercontent.com/modules/t3yKiHyC8JzFP5ic0Tms/qFfuzAx1eLwgG2tJBpnb/O_RrSeicO.js`
- `2603990d18` (1 templates: ayodhya): `src/igys2CUm39kITUVt4mAiEvP2jdk8CbNQhUUMkAJn8aY/framerusercontent.com/modules/slesSBzffGIwlMmYalGI/emxxYyzgfNmXZE0hjxXI/O_RrSeicO.js`
- `b96ca7b96c` (1 templates: beach): `src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/ObwW49yG8fy1HMWNyiJA/8zsDcbfvnCnN9MfrZZSl/O_RrSeicO.js`
- `7f29fb2ee7` (1 templates: laavan): `src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/XUjJKbIIG3Lv1W2wHikk/zXsgrQrdQryG3SvCptj0/O_RrSeicO.js`
- `715c50406c` (1 templates: thalassa): `src/JNg5JfSWtq1zLrchWK6nk4vwzB_mBNkzsWbLQ8GZM74/framerusercontent.com/modules/w8MfF2Xb5sf1NWbphZFp/ZNHiT0zqjvyARwvWTbk8/O_RrSeicO.js`

### `ATw0jP31y.js` — Bride, BrideSFamilyNames (2 variants across 5 templates)
- `699c3447b3` (4 templates: ayodhya, city-2, meenaya, raabta): `src/igys2CUm39kITUVt4mAiEvP2jdk8CbNQhUUMkAJn8aY/framerusercontent.com/modules/BN48kMn1XWPb30CS9IWC/ypi6yubeah0E0FG2zYfh/ATw0jP31y.js`
- `65a2afcdf0` (1 templates: city): `src/ow0mvcsi3h2xLzQbl8Pa6NDkGCvEQbxwHLLko4Oc7YM/framerusercontent.com/modules/BN48kMn1XWPb30CS9IWC/lRqIYmPNGf7cv39WGbfl/ATw0jP31y.js`

### `EZuXxhgL1.js` — Button (3 variants across 5 templates)
- `ee5a0dec5e` (3 templates: city-2, meenaya, raabta): `src/rnnTUOxVq8PHuNJnW02Z-QNi-QQMH82osuPTQxAKcn0/framerusercontent.com/modules/3hGMPhPSvAu5LMALezCl/9zZ3pDSWm7qNhrDfaYFj/EZuXxhgL1.js`
- `9c33953952` (1 templates: ayodhya): `src/igys2CUm39kITUVt4mAiEvP2jdk8CbNQhUUMkAJn8aY/framerusercontent.com/modules/zY3Zu4ItpHvbw9MytMg9/Bs5Q3UxIR07MjMYZiw6P/EZuXxhgL1.js`
- `ac8f17229f` (1 templates: city): `src/ow0mvcsi3h2xLzQbl8Pa6NDkGCvEQbxwHLLko4Oc7YM/framerusercontent.com/modules/Px3e6tyv6LsJ09vXvc2G/Zj9aHcmxTXwIFtOJQ7ps/EZuXxhgL1.js`

### `LaZ7mwlwJ.js` — CTA - 1, CTA1 (2 variants across 5 templates)
- `be89e48650` (4 templates: city, city-2, meenaya, raabta): `src/ow0mvcsi3h2xLzQbl8Pa6NDkGCvEQbxwHLLko4Oc7YM/framerusercontent.com/modules/Ha3lXmQqY0rJU7cfZD5V/PSTQqmlpJdP8XfNo7osu/LaZ7mwlwJ.js`
- `953c257ffb` (1 templates: ayodhya): `src/igys2CUm39kITUVt4mAiEvP2jdk8CbNQhUUMkAJn8aY/framerusercontent.com/modules/y7lZAeYvuNnyyhgFDdHU/YrvcosOf57rr3k2hiUJY/LaZ7mwlwJ.js`

### `OsVK1nfP_.js` — Thing to know - Info, ThingToKnowInfo (3 variants across 5 templates)
- `47e90791fc` (3 templates: city-2, meenaya, raabta): `src/rnnTUOxVq8PHuNJnW02Z-QNi-QQMH82osuPTQxAKcn0/framerusercontent.com/modules/AuOiKIYLdchWvTD9o7K6/uED3qvESM3fH6ZdmeKGt/OsVK1nfP_.js`
- `0d80b98396` (1 templates: ayodhya): `src/igys2CUm39kITUVt4mAiEvP2jdk8CbNQhUUMkAJn8aY/framerusercontent.com/modules/qNqSpEU7waXCIk5OvP7e/0d6YDVydeLLtLburTMYI/OsVK1nfP_.js`
- `57a414152f` (1 templates: city): `src/ow0mvcsi3h2xLzQbl8Pa6NDkGCvEQbxwHLLko4Oc7YM/framerusercontent.com/modules/X2HSxUlBXDJXrvwdkzuT/p0g4J0D7ITW3ofM7i2wW/OsVK1nfP_.js`

### `WI5oxQl6s.js` — Event Card, EventCard (4 variants across 5 templates)
- `e1bb2c933e` (2 templates: city-2, meenaya): `src/rnnTUOxVq8PHuNJnW02Z-QNi-QQMH82osuPTQxAKcn0/framerusercontent.com/modules/gjcUzREGaPh2jC43bgRS/ZZ17pH4mEDYYaN0XtEmB/WI5oxQl6s.js`
- `1ef44e9194` (1 templates: ayodhya): `src/igys2CUm39kITUVt4mAiEvP2jdk8CbNQhUUMkAJn8aY/framerusercontent.com/modules/mZUBSwmaq03oooQLqf18/AxHiGOfbofvICmbQuiHU/WI5oxQl6s.js`
- `a57dd6c5e2` (1 templates: city): `src/ow0mvcsi3h2xLzQbl8Pa6NDkGCvEQbxwHLLko4Oc7YM/framerusercontent.com/modules/brUFgZnbkTu8PCM2qDTG/SHyYbAt3SHMgTUDTQ8e7/WI5oxQl6s.js`
- `d919c91c90` (1 templates: raabta): `src/bKXkkad3R11VPbbI_CQgPGqCpAB9TMZPsedP0zkIb_Q/framerusercontent.com/modules/zRCjQXkOGrfhnPDew9x6/04Y0LahxZgGA8TVwQPXO/WI5oxQl6s.js`

### `YR50a2vE3.js` — Mantra 2, Mantra2 (3 variants across 5 templates)
- `441fdb80dc` (3 templates: ayodhya, city-2, meenaya): `src/igys2CUm39kITUVt4mAiEvP2jdk8CbNQhUUMkAJn8aY/framerusercontent.com/modules/HeV83KyWePEoDT7geuDk/zXzyWKbMQCttkeprtn6t/YR50a2vE3.js`
- `df322ff157` (1 templates: city): `src/ow0mvcsi3h2xLzQbl8Pa6NDkGCvEQbxwHLLko4Oc7YM/framerusercontent.com/modules/HeV83KyWePEoDT7geuDk/2MVSH6qJvZA8WgBSQZ2m/YR50a2vE3.js`
- `bef2840375` (1 templates: raabta): `src/bKXkkad3R11VPbbI_CQgPGqCpAB9TMZPsedP0zkIb_Q/framerusercontent.com/modules/1wPqb9geO4zfGkPrW1Xp/YuaPmijnVOOpkAm6O2sm/YR50a2vE3.js`

### `uLaYJJx25.js` — CTA - 3, CTA3 (2 variants across 5 templates)
- `ad35dd35c8` (4 templates: city, city-2, meenaya, raabta): `src/ow0mvcsi3h2xLzQbl8Pa6NDkGCvEQbxwHLLko4Oc7YM/framerusercontent.com/modules/ESR8Oo84NVAzYfXC6SGv/stzcLiforN3r60DOsprq/uLaYJJx25.js`
- `87f9281172` (1 templates: ayodhya): `src/igys2CUm39kITUVt4mAiEvP2jdk8CbNQhUUMkAJn8aY/framerusercontent.com/modules/ykOHDzX6ibJe6mXSLTZD/fHYn1ZbY3Z42t41x2HN7/uLaYJJx25.js`

### `zy6YBh8Kk.js` — Bride & Groom, BrideGroom (2 variants across 5 templates)
- `c9f9428614` (4 templates: ayodhya, city-2, meenaya, raabta): `src/igys2CUm39kITUVt4mAiEvP2jdk8CbNQhUUMkAJn8aY/framerusercontent.com/modules/i22s5ayFQn0qk5Nxrt77/RzJ3eLaHzQHDnGQZdDBA/zy6YBh8Kk.js`
- `a9531b432e` (1 templates: city): `src/ow0mvcsi3h2xLzQbl8Pa6NDkGCvEQbxwHLLko4Oc7YM/framerusercontent.com/modules/i22s5ayFQn0qk5Nxrt77/TzUQLn4NxM5EDHiOFSWs/zy6YBh8Kk.js`

### `EwMieS7LX.js` — Couple, CoupleSMessage (2 variants across 4 templates)
- `a1ed64d028` (3 templates: city-2, meenaya, raabta): `src/rnnTUOxVq8PHuNJnW02Z-QNi-QQMH82osuPTQxAKcn0/framerusercontent.com/modules/hdON2lKAKFiWmxNNc46b/GoWgjoNtpTr2dvMN08jV/EwMieS7LX.js`
- `7cf312a29a` (1 templates: city): `src/ow0mvcsi3h2xLzQbl8Pa6NDkGCvEQbxwHLLko4Oc7YM/framerusercontent.com/modules/cdZ5Sdzt92f4U1sgbRuC/ujZDDGjyRQKBfiZCKafW/EwMieS7LX.js`

### `LLOdYO6e3.js` — *as sharedStyle, LLOdYO6e3 (2 variants across 4 templates)
- `c34d36a06f` (3 templates: city-2, meenaya, raabta): `src/LLOdYO6e3/framerusercontent.com/modules/oujaBZAKzhTq9rh4WOvX/AV2TFPAYsBDdiccRTHV8/LLOdYO6e3.js`
- `eebee47ee1` (1 templates: city): `src/ow0mvcsi3h2xLzQbl8Pa6NDkGCvEQbxwHLLko4Oc7YM/framerusercontent.com/modules/oujaBZAKzhTq9rh4WOvX/vsNLRuc1dzh79Eff5Aty/LLOdYO6e3.js`

### `QgMbyvyd3.js` — Join us, JoinUs (2 variants across 4 templates)
- `c118444836` (3 templates: ayodhya, city-2, meenaya): `src/igys2CUm39kITUVt4mAiEvP2jdk8CbNQhUUMkAJn8aY/framerusercontent.com/modules/k9sLHZeMsSYJvyFSN8VL/URrfiUM05LQ3E9LevgCA/QgMbyvyd3.js`
- `f2eef2849d` (1 templates: raabta): `src/bKXkkad3R11VPbbI_CQgPGqCpAB9TMZPsedP0zkIb_Q/framerusercontent.com/modules/8GkdKPydlyddSBcHpxLO/AKTpIfiCNPdvEQu6D7cJ/QgMbyvyd3.js`

### `a_Q6oz22n.js` — Mirror (3 variants across 4 templates)
- `1f1b28153a` (2 templates: city-2, raabta): `src/rnnTUOxVq8PHuNJnW02Z-QNi-QQMH82osuPTQxAKcn0/framerusercontent.com/modules/5OyWF56VxJQYqiWTgnQa/HPcd19offGyWYNIkNlBx/a_Q6oz22n.js`
- `86a87dd09e` (1 templates: city): `src/ow0mvcsi3h2xLzQbl8Pa6NDkGCvEQbxwHLLko4Oc7YM/framerusercontent.com/modules/H8w2035B5WSFYKVXU2Qi/RQZQW5pv9EmNk5kicPSa/a_Q6oz22n.js`
- `ccee7021ed` (1 templates: meenaya): `src/-XZpmxfF1qm1oVTXMUajuqutYRzxhY2USEO22jmpgfI/framerusercontent.com/modules/6ivVeBrLahc2F3GtSoUk/tYlZ8mj63wnLi9iR7scz/a_Q6oz22n.js`

### `JP1lk4ZGx.js` — Parent, ParentSNames (2 variants across 3 templates)
- `d0b7150e3a` (2 templates: laavan, thalassa): `src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/44wt1XtjlcdHuuNLifwA/nzysrP2eaqq3q4SJjB45/JP1lk4ZGx.js`
- `7793d2e468` (1 templates: beach): `src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/0YusnLNK8yW1kU0meLQx/4jYUOp9fYWREoXNXs4d6/JP1lk4ZGx.js`

### `J_V2gm_ky.js` — Mantra 3, Mantra3 (2 variants across 3 templates)
- `690c347e59` (2 templates: city-3, meenaya-2): `src/gqfz2vchd/framerusercontent.com/modules/4vS622qw5omtNDQ2SByX/1nU7netFgTqXqkqPmTjg/J_V2gm_ky.js`
- `f52caeee71` (1 templates: raabta-2): `src/Pqtr4a0vPEu7J67HOEeB4XWzKMPUH-_ga6Kg7PUqN4o/framerusercontent.com/modules/gsefB7k1qyUKeLCfj2R2/kFjIQrE3hGcjQ0M28MJy/J_V2gm_ky.js`

### `TY5o_js_2.js` — Couple, CoupleSNames2 (3 variants across 3 templates)
- `5d7838a8a1` (1 templates: beach): `src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/sXlmhalLAaQ7xSQSwnM0/6XY6rtQ47wFkg9VgeayJ/TY5o_js_2.js`
- `8bf0666fb4` (1 templates: laavan): `src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/4QFS04K8sZ69QUOkjOhf/9YmZchsTokTXBFrVjHA4/TY5o_js_2.js`
- `5f95f42f2a` (1 templates: thalassa): `src/JNg5JfSWtq1zLrchWK6nk4vwzB_mBNkzsWbLQ8GZM74/framerusercontent.com/modules/484ZBCC8eLJvdaPbSVnR/ZtsjuqgmHfy4ZkiuXqNg/TY5o_js_2.js`

### `Y5Bz9B2FY.js` — Couple names, CoupleNames (2 variants across 3 templates)
- `776a4bab02` (2 templates: city-3, raabta-2): `src/Qd2i41PqrT_XtIGiEY9skDN8Rrz2cbsTqUA1pzR5m5Q/framerusercontent.com/modules/vSqktDH7C4E4ziYr6XzQ/kHCqfT6cL7ELbVo5xHWO/Y5Bz9B2FY.js`
- `adf68c64e4` (1 templates: meenaya-2): `src/DoxxSk_KXwXLIn0smBTp07XIWHaZnJOlSteTAmGMO1c/framerusercontent.com/modules/nYUsvacW0aAsxdUDTRjv/2zQdiq3lDbGgMY53UCXc/Y5Bz9B2FY.js`

### `dnS84hjFr.js` — WhatsApp link, WhatsAppLink (3 variants across 3 templates)
- `14d562046d` (1 templates: beach): `src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/JzhED4gEQquMibgDiuNt/ZftdCQnxw5YBKCIobrS6/dnS84hjFr.js`
- `28ba0e3449` (1 templates: laavan): `src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/5kQWeZArOlOm6lvR36rv/M7rHPknZDhTzKRgoo1B4/dnS84hjFr.js`
- `6b78325ebe` (1 templates: thalassa): `src/JNg5JfSWtq1zLrchWK6nk4vwzB_mBNkzsWbLQ8GZM74/framerusercontent.com/modules/zIieNrkuIbJzqKON0mPO/QYoNvugb0prD495reDQt/dnS84hjFr.js`

### `fTpkHQ_TJ.js` — Couple, CoupleSName (2 variants across 3 templates)
- `6a2ead4cd3` (2 templates: laavan, thalassa): `src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/uYrIRbiuzvz6Hz7uKVhP/7hMBhtNWfHrc1T28EAjp/fTpkHQ_TJ.js`
- `120b2abc5e` (1 templates: beach): `src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/45dz4q5Nd1mJquaYHhDO/0dJytacUr8nl0DkWVgqh/fTpkHQ_TJ.js`

### `jQWVylDLi.js` — See the route, SeeTheRoute (3 variants across 3 templates)
- `44cd6e2ae9` (1 templates: beach): `src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/Hg6Iciswk73vdOBF9exf/78C2wmyXfgmC2FVyw4OI/jQWVylDLi.js`
- `ace3a993d6` (1 templates: laavan): `src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/kNlTb1zZ0aJYJuJQZ7Fn/QQJJqMJgxroPlLStXXHo/jQWVylDLi.js`
- `572f4d7b43` (1 templates: thalassa): `src/JNg5JfSWtq1zLrchWK6nk4vwzB_mBNkzsWbLQ8GZM74/framerusercontent.com/modules/dqnMtUa3JcwHoZ6qaRrB/IVntNIiz52C0fimcKvzX/jQWVylDLi.js`

### `r2lOaxLNK.js` — Moon (2 variants across 3 templates)
- `3b3427439a` (2 templates: laavan, thalassa): `src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/nZCbxdyrHjZQi80i05I4/8YETxBqlAk2hSajekDcw/r2lOaxLNK.js`
- `d98f9c1f67` (1 templates: beach): `src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/zObKrVtiVHvtIqEXGYDh/jhPWQ3VXDAQIzAT9yVwY/r2lOaxLNK.js`

### `xzrcXWIRo.js` — Mirror 2, Mirror2 (2 variants across 3 templates)
- `271bc84ffd` (2 templates: city-3, raabta-2): `src/Qd2i41PqrT_XtIGiEY9skDN8Rrz2cbsTqUA1pzR5m5Q/framerusercontent.com/modules/WuvYGU6kMS40DAhQxQ6K/jWSDFK51SHxRl1amPe0i/xzrcXWIRo.js`
- `5b2585a3e2` (1 templates: meenaya-2): `src/DoxxSk_KXwXLIn0smBTp07XIWHaZnJOlSteTAmGMO1c/framerusercontent.com/modules/fv2eEwS3cxIvS8hFean3/aFzLWjWYp3IGzF3rHeyt/xzrcXWIRo.js`

### `A0vD4GNIg.js` — Couple, CoupleSNames2 (2 variants across 2 templates)
- `3ba83086fe` (1 templates: mountain): `src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/CnBJCRh4y62r4xwm4BFt/g9wEad5QhuKhzioyLrrq/A0vD4GNIg.js`
- `3faad2faf6` (1 templates: whimsical): `src/-EtV02bq244NJB6hLOLjlLZw0jzJpUma8wXnNdeh1D8/framerusercontent.com/modules/wK7APFE20qOr8JXsTSN2/BTK58cEypSAGWqIJ3H4c/A0vD4GNIg.js`

### `B2tXiPaVB.js` — Event Card 2, EventCard2 (2 variants across 2 templates)
- `ec8ddfa974` (1 templates: meenaya-2): `src/DoxxSk_KXwXLIn0smBTp07XIWHaZnJOlSteTAmGMO1c/framerusercontent.com/modules/KGGWFGlRdPrpBNWepr8t/GhkrWGDNnefAzYJofxzH/B2tXiPaVB.js`
- `7947936785` (1 templates: raabta-2): `src/Pqtr4a0vPEu7J67HOEeB4XWzKMPUH-_ga6Kg7PUqN4o/framerusercontent.com/modules/hzKPVkHRY3XI2Ke8ze7t/gOTk5pYbAe9js5f9bKzJ/B2tXiPaVB.js`

### `CWUYi2ik8.js` — Couple, CoupleSMessage (2 variants across 2 templates)
- `71fb6bf172` (1 templates: mountain): `src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/ul9CnOUu4Qphpg1PHT9a/rxctZzwM0lV1kz1bE8rq/CWUYi2ik8.js`
- `ca37a575ef` (1 templates: whimsical): `src/-EtV02bq244NJB6hLOLjlLZw0jzJpUma8wXnNdeh1D8/framerusercontent.com/modules/tSBIicXwbj2TRYODBLlA/LAqdvHM6lSXHoXQtZAwq/CWUYi2ik8.js`

### `DtOkRSoak.js` — Family names, FamilyNames (2 variants across 2 templates)
- `ae31b10b2b` (1 templates: laavan): `src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/vTzWoHw3UsvFm7tpx1xS/W6XD4tmTKbecgcFkaxjb/DtOkRSoak.js`
- `29db7b756d` (1 templates: thalassa): `src/JNg5JfSWtq1zLrchWK6nk4vwzB_mBNkzsWbLQ8GZM74/framerusercontent.com/modules/t59MzCwFFHkWqFnwGA7o/g9qFlaPYhLVUJEEo2zIK/DtOkRSoak.js`

### `EbleDXkVB.js` — Pendant (2 variants across 2 templates)
- `4de92a2507` (1 templates: mountain): `src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/rQN9pigkb2gJMTiTcq5I/zCKLRgHUQqmikYXGCRc0/EbleDXkVB.js`
- `ff095e9406` (1 templates: whimsical): `src/-EtV02bq244NJB6hLOLjlLZw0jzJpUma8wXnNdeh1D8/framerusercontent.com/modules/qOpDlccUjUpTGmy4npkI/xedUCmYI1Kwq5FwQhq51/EbleDXkVB.js`

### `GIpJshyu2.js` — CTA (2 variants across 2 templates)
- `1fc2461da8` (1 templates: mountain): `src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/bwVDTxuBSmffXptcChRc/CXJtMSGOQEFShKBdkusD/GIpJshyu2.js`
- `6b7240b09d` (1 templates: whimsical): `src/-EtV02bq244NJB6hLOLjlLZw0jzJpUma8wXnNdeh1D8/framerusercontent.com/modules/gfMLqtqkD6H65aIJfSEe/4cKBzYw2Kps3Ciwt8KEc/GIpJshyu2.js`

### `JzSnxiEfg.js` — Thing to know - Info, ThingToKnowInfo (2 variants across 2 templates)
- `d1e8321889` (1 templates: mountain): `src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/j17ZvLEuUOLpG3DscbGt/0RwGY2bVMiVMbaDaXheE/JzSnxiEfg.js`
- `c608659647` (1 templates: whimsical): `src/-EtV02bq244NJB6hLOLjlLZw0jzJpUma8wXnNdeh1D8/framerusercontent.com/modules/9LRjCO3TZpy0tMws92w8/aIiIiT4Wpb4NgsdhaOww/JzSnxiEfg.js`

### `RRPdHuubF.js` — Names (2 variants across 2 templates)
- `eeec4e169d` (1 templates: laavan): `src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/3yvbhAq7vpwTJ8SVh3EV/qZbKQDWHIBwShHw262uG/RRPdHuubF.js`
- `10abc9dc0c` (1 templates: thalassa): `src/JNg5JfSWtq1zLrchWK6nk4vwzB_mBNkzsWbLQ8GZM74/framerusercontent.com/modules/v8LDb17OyPLRv2zgQt4Z/J1P7dGwragU49djLNQhH/RRPdHuubF.js`

### `XR3AGVIPl.js` — CTA 3, CTA3 (2 variants across 2 templates)
- `c466b09e84` (1 templates: mountain): `src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/QurFyIH2jeyo9gQomiFv/hE1Sj9euL7rgFjE3OlHa/XR3AGVIPl.js`
- `94c7403478` (1 templates: whimsical): `src/-EtV02bq244NJB6hLOLjlLZw0jzJpUma8wXnNdeh1D8/framerusercontent.com/modules/gF2zSCyI2lUi2z1wkDBR/xOJUEQGBdOsVii1fQEBO/XR3AGVIPl.js`

### `Yt_9XCLfK.js` — *as sharedStyle, Yt_9XCLfK (2 variants across 2 templates)
- `73e385a7dc` (1 templates: mountain): `src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/UiN86NjWbCSpc3kmTlUm/q1Spmxhobal2KBAZJjls/Yt_9XCLfK.js`
- `1ef776dc24` (1 templates: whimsical): `src/-EtV02bq244NJB6hLOLjlLZw0jzJpUma8wXnNdeh1D8/framerusercontent.com/modules/bXNwNj7dQYgfLQvaUauO/rriTvllcoGT5cZ8UtqFR/Yt_9XCLfK.js`

### `ZtWvFM0rV.js` — Family names 2, FamilyNames2 (2 variants across 2 templates)
- `76c4395acf` (1 templates: mountain): `src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/YTw2HfXl7b7Y5rMmTIDp/GyCgOFEhbuQp9XA8xWiD/ZtWvFM0rV.js`
- `8dd4ec440c` (1 templates: whimsical): `src/-EtV02bq244NJB6hLOLjlLZw0jzJpUma8wXnNdeh1D8/framerusercontent.com/modules/jSTDsUV5UaHxKeG39oLE/wRzQlq5bOXNVfaciydzg/ZtWvFM0rV.js`

### `aK3fHxEtT.js` — Event Card, EventCard (2 variants across 2 templates)
- `e203b43829` (1 templates: laavan): `src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/oRo0Ij6QtlKBw6TdvPt2/OnBovecqGzRcdfTIu7ns/aK3fHxEtT.js`
- `8fc8ad0cb0` (1 templates: thalassa): `src/JNg5JfSWtq1zLrchWK6nk4vwzB_mBNkzsWbLQ8GZM74/framerusercontent.com/modules/3gwLBHfuz2ECaGuHhZxt/4RfqM28Htfm7ojnvScOC/aK3fHxEtT.js`

### `lc2fnjqyN.js` — Bride and Groom, BrideAndGroomSNames (2 variants across 2 templates)
- `bdef58d3c7` (1 templates: mountain): `src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/huvah29N4LJKvjIGNw7z/jex59MKsdB993grhxxSW/lc2fnjqyN.js`
- `f06d71bf49` (1 templates: whimsical): `src/-EtV02bq244NJB6hLOLjlLZw0jzJpUma8wXnNdeh1D8/framerusercontent.com/modules/oH8HJ08ySVx6elMkwMTI/8bWMIOUKFlY3TdZAfBGz/lc2fnjqyN.js`

### `pFbPMbKug.js` — *as sharedStyle, pFbPMbKug (2 variants across 2 templates)
- `33776d42b4` (1 templates: laavan): `src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/3hKN56Nhwn4oJwqPl0b4/RAeKDD1tfpnM0179zAPk/pFbPMbKug.js`
- `e57a486e78` (1 templates: thalassa): `src/JNg5JfSWtq1zLrchWK6nk4vwzB_mBNkzsWbLQ8GZM74/framerusercontent.com/modules/u2mBQYE65ld1MKU3iQ3Q/yvw3azNrWVpb3aCUXaoW/pFbPMbKug.js`

### `qW0bAXyVu.js` — Mantra 2, Mantra2 (2 variants across 2 templates)
- `c4adfa8015` (1 templates: beach): `src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/Ckw05akzs7HTK2cqTGlm/u0OkcghRZb4rneDKpnhO/qW0bAXyVu.js`
- `f80370f569` (1 templates: laavan): `src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/zVagNTti05gobMvcZAk3/4DXjGXeRB6gnSd9lev6J/qW0bAXyVu.js`

### `zGcOoJ4TF.js` — CTA 2, CTA2 (2 variants across 2 templates)
- `d3a5f712a0` (1 templates: mountain): `src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/CmKxT0DaxzhbLgJY2wAL/H2fgcZoxQOnYI2vo6MxD/zGcOoJ4TF.js`
- `8abc68e869` (1 templates: whimsical): `src/-EtV02bq244NJB6hLOLjlLZw0jzJpUma8wXnNdeh1D8/framerusercontent.com/modules/611KzTzNKDTeZqexpS3i/wv5VOleVeWx8rLw3NoT6/zGcOoJ4TF.js`

## 3. Template-Unique Non-Page Modules (Used by Only 1 Template)

| Template | Role | Component / Imported As | File (under `framer-source/`) | Size |
|---|---|---|---|---:|
| `ayodhya` | `canvas_component` | `EZuXxhgL1.js` (Button) | `src/igys2CUm39kITUVt4mAiEvP2jdk8CbNQhUUMkAJn8aY/framerusercontent.com/modules/zY3Zu4ItpHvbw9MytMg9/Bs5Q3UxIR07MjMYZiw6P/EZuXxhgL1.js` | 7.4 KB |
| `ayodhya` | `canvas_component` | `I34x2gSub.js` (CoupleSNames3) | `src/igys2CUm39kITUVt4mAiEvP2jdk8CbNQhUUMkAJn8aY/framerusercontent.com/modules/dtrP5QgHcTlZgUsLOalJ/eRhJSY8luzXNX56Zq8mJ/I34x2gSub.js` | 11.3 KB |
| `ayodhya` | `canvas_component` | `LaZ7mwlwJ.js` (CTA1) | `src/igys2CUm39kITUVt4mAiEvP2jdk8CbNQhUUMkAJn8aY/framerusercontent.com/modules/y7lZAeYvuNnyyhgFDdHU/YrvcosOf57rr3k2hiUJY/LaZ7mwlwJ.js` | 10.0 KB |
| `ayodhya` | `canvas_component` | `OsVK1nfP_.js` (ThingToKnowInfo) | `src/igys2CUm39kITUVt4mAiEvP2jdk8CbNQhUUMkAJn8aY/framerusercontent.com/modules/qNqSpEU7waXCIk5OvP7e/0d6YDVydeLLtLburTMYI/OsVK1nfP_.js` | 12.2 KB |
| `ayodhya` | `canvas_component` | `WI5oxQl6s.js` (EventCard) | `src/igys2CUm39kITUVt4mAiEvP2jdk8CbNQhUUMkAJn8aY/framerusercontent.com/modules/mZUBSwmaq03oooQLqf18/AxHiGOfbofvICmbQuiHU/WI5oxQl6s.js` | 18.9 KB |
| `ayodhya` | `canvas_component` | `lvb3P08z7.js` (WhatsAppLink) | `src/igys2CUm39kITUVt4mAiEvP2jdk8CbNQhUUMkAJn8aY/framerusercontent.com/modules/zfO33XHWW5OtJyel2tY1/51PSapffpvjEWdVDIuQW/lvb3P08z7.js` | 9.5 KB |
| `ayodhya` | `canvas_component` | `uLaYJJx25.js` (CTA3) | `src/igys2CUm39kITUVt4mAiEvP2jdk8CbNQhUUMkAJn8aY/framerusercontent.com/modules/ykOHDzX6ibJe6mXSLTZD/fHYn1ZbY3Z42t41x2HN7/uLaYJJx25.js` | 12.7 KB |
| `ayodhya` | `code_component` | `AnimatedLiquidBackground_Prod.js` (AnimatedGradientBackground) | `src/AnimatedLiquidBackground_Prod/framerusercontent.com/modules/xx99X8dO7V1Egbc8GwnH/ghH1aHLmGZ0iE7qXDFVk/AnimatedLiquidBackground_Prod.js` | 8.7 KB |
| `ayodhya` | `code_component` | `index.js` (*) | `src/AnimatedLiquidBackground_Prod/framerusercontent.com/modules/q3nWgGXMhG0Ina6vgRVz/PVl4bshKvCOZO36e3vK1/index.js` | 1.4 KB |
| `ayodhya` | `css` | `O_RrSeicO.js` (*as sharedStyle) | `src/igys2CUm39kITUVt4mAiEvP2jdk8CbNQhUUMkAJn8aY/framerusercontent.com/modules/slesSBzffGIwlMmYalGI/emxxYyzgfNmXZE0hjxXI/O_RrSeicO.js` | 0.7 KB |
| `ayodhya` | `metadata` | `dazcvoWKb.js` (metadataProvider) | `src/dazcvoWKb/framerusercontent.com/modules/ugQPAS2Zapu4Wfmch4Nu/FIvBRl9MNK3SzqKXldT0/dazcvoWKb.js` | 1.1 KB |
| `ayodhya` | `util` | `get_shader_color_from_string.js` (getShaderColorFromString) | `src/AnimatedLiquidBackground_Prod/framerusercontent.com/modules/r591zLdRh7n2CKaaHRG7/PCYxubr6wk68eTxKLhEH/get_shader_color_from_string.js` | 3.0 KB |
| `ayodhya` | `util` | `index-uMsj.js@PVl4bshKvCOZO36e3vK1.js` (index-uMsj.js@PVl4bshKvCOZO36e3vK1) | `src/AnimatedLiquidBackground_Prod/framer.com/m/index-uMsj.js@PVl4bshKvCOZO36e3vK1.js` | 0.3 KB |
| `ayodhya` | `util` | `shader_mount.js` (shader_mount) | `src/AnimatedLiquidBackground_Prod/framerusercontent.com/modules/NLpw4UPElXpirDfZ8gK3/pnnblFdmCm84r7TGjG3U/shader_mount.js` | 9.4 KB |
| `ayodhya` | `util` | `useColors.js` (useColors) | `src/AnimatedLiquidBackground_Prod/framerusercontent.com/modules/k76epLFsVsF4jlsF5pgg/vhK3G0ntf62fqS2tFDno/useColors.js` | 5.7 KB |
| `beach` | `canvas_component` | `JP1lk4ZGx.js` (ParentSNames) | `src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/0YusnLNK8yW1kU0meLQx/4jYUOp9fYWREoXNXs4d6/JP1lk4ZGx.js` | 10.2 KB |
| `beach` | `canvas_component` | `TY5o_js_2.js` (CoupleSNames2) | `src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/sXlmhalLAaQ7xSQSwnM0/6XY6rtQ47wFkg9VgeayJ/TY5o_js_2.js` | 9.6 KB |
| `beach` | `canvas_component` | `WWcA4xoYs.js` (Names) | `src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/I4GA5SzXtlnIM52lgll9/BaJTJlHZOlFJiwcnxnMH/WWcA4xoYs.js` | 11.1 KB |
| `beach` | `canvas_component` | `dnS84hjFr.js` (WhatsAppLink) | `src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/JzhED4gEQquMibgDiuNt/ZftdCQnxw5YBKCIobrS6/dnS84hjFr.js` | 8.2 KB |
| `beach` | `canvas_component` | `fTpkHQ_TJ.js` (CoupleSName) | `src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/45dz4q5Nd1mJquaYHhDO/0dJytacUr8nl0DkWVgqh/fTpkHQ_TJ.js` | 9.2 KB |
| `beach` | `canvas_component` | `jQWVylDLi.js` (SeeTheRoute) | `src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/Hg6Iciswk73vdOBF9exf/78C2wmyXfgmC2FVyw4OI/jQWVylDLi.js` | 10.9 KB |
| `beach` | `canvas_component` | `qW0bAXyVu.js` (Mantra2) | `src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/Ckw05akzs7HTK2cqTGlm/u0OkcghRZb4rneDKpnhO/qW0bAXyVu.js` | 6.0 KB |
| `beach` | `canvas_component` | `r2lOaxLNK.js` (Moon) | `src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/zObKrVtiVHvtIqEXGYDh/jhPWQ3VXDAQIzAT9yVwY/r2lOaxLNK.js` | 10.7 KB |
| `beach` | `canvas_component` | `sFD5X5Hsy.js` (FamilyNames2) | `src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/fQnnzLFZbWOCfriEjnEx/M0E6pVfqGlJOJKasSWGM/sFD5X5Hsy.js` | 11.7 KB |
| `beach` | `canvas_component` | `vdZO2iG_9.js` (EventCard) | `src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/tZJHjcvZ7BzUu3eU1xYc/Oab4oF8kCbvv1FewGsVx/vdZO2iG_9.js` | 31.0 KB |
| `beach` | `css` | `O_RrSeicO.js` (*as sharedStyle) | `src/s7VVVL2vcScGUiNfwNwqmCAMt59i8Da1Cikiodoh3pk/framerusercontent.com/modules/ObwW49yG8fy1HMWNyiJA/8zsDcbfvnCnN9MfrZZSl/O_RrSeicO.js` | 0.7 KB |
| `beach` | `metadata` | `Ui__iBMEi.js` (metadataProvider) | `src/Ui__iBMEi/framerusercontent.com/modules/faxPQuuxhxTF8FKI0pqa/eZqJM4Timmw0IOQcYNea/Ui__iBMEi.js` | 1.5 KB |
| `city` | `canvas_component` | `ATw0jP31y.js` (BrideSFamilyNames) | `src/ow0mvcsi3h2xLzQbl8Pa6NDkGCvEQbxwHLLko4Oc7YM/framerusercontent.com/modules/BN48kMn1XWPb30CS9IWC/lRqIYmPNGf7cv39WGbfl/ATw0jP31y.js` | 10.4 KB |
| `city` | `canvas_component` | `BclWdeL5p.js` (GroomSFamilyNames) | `src/ow0mvcsi3h2xLzQbl8Pa6NDkGCvEQbxwHLLko4Oc7YM/framerusercontent.com/modules/Y5NRqhRb7lyT59dzrh3Z/C5Jr2gKhsuuGfBdqm0Om/BclWdeL5p.js` | 12.2 KB |
| `city` | `canvas_component` | `EZuXxhgL1.js` (Button) | `src/ow0mvcsi3h2xLzQbl8Pa6NDkGCvEQbxwHLLko4Oc7YM/framerusercontent.com/modules/Px3e6tyv6LsJ09vXvc2G/Zj9aHcmxTXwIFtOJQ7ps/EZuXxhgL1.js` | 7.7 KB |
| `city` | `canvas_component` | `EwMieS7LX.js` (CoupleSMessage) | `src/ow0mvcsi3h2xLzQbl8Pa6NDkGCvEQbxwHLLko4Oc7YM/framerusercontent.com/modules/cdZ5Sdzt92f4U1sgbRuC/ujZDDGjyRQKBfiZCKafW/EwMieS7LX.js` | 8.2 KB |
| `city` | `canvas_component` | `OsVK1nfP_.js` (ThingToKnowInfo) | `src/ow0mvcsi3h2xLzQbl8Pa6NDkGCvEQbxwHLLko4Oc7YM/framerusercontent.com/modules/X2HSxUlBXDJXrvwdkzuT/p0g4J0D7ITW3ofM7i2wW/OsVK1nfP_.js` | 11.6 KB |
| `city` | `canvas_component` | `WI5oxQl6s.js` (EventCard) | `src/ow0mvcsi3h2xLzQbl8Pa6NDkGCvEQbxwHLLko4Oc7YM/framerusercontent.com/modules/brUFgZnbkTu8PCM2qDTG/SHyYbAt3SHMgTUDTQ8e7/WI5oxQl6s.js` | 26.0 KB |
| `city` | `canvas_component` | `YR50a2vE3.js` (Mantra2) | `src/ow0mvcsi3h2xLzQbl8Pa6NDkGCvEQbxwHLLko4Oc7YM/framerusercontent.com/modules/HeV83KyWePEoDT7geuDk/2MVSH6qJvZA8WgBSQZ2m/YR50a2vE3.js` | 6.0 KB |
| `city` | `canvas_component` | `a_Q6oz22n.js` (Mirror) | `src/ow0mvcsi3h2xLzQbl8Pa6NDkGCvEQbxwHLLko4Oc7YM/framerusercontent.com/modules/H8w2035B5WSFYKVXU2Qi/RQZQW5pv9EmNk5kicPSa/a_Q6oz22n.js` | 12.5 KB |
| `city` | `canvas_component` | `zvIaNCbKi.js` (CoupleSNames) | `src/ow0mvcsi3h2xLzQbl8Pa6NDkGCvEQbxwHLLko4Oc7YM/framerusercontent.com/modules/leNXHEkANBc8SmusuxDN/hQH6u7Y2QRfdOZaYNAom/zvIaNCbKi.js` | 11.1 KB |
| `city` | `canvas_component` | `zy6YBh8Kk.js` (BrideGroom) | `src/ow0mvcsi3h2xLzQbl8Pa6NDkGCvEQbxwHLLko4Oc7YM/framerusercontent.com/modules/i22s5ayFQn0qk5Nxrt77/TzUQLn4NxM5EDHiOFSWs/zy6YBh8Kk.js` | 9.9 KB |
| `city` | `css` | `LLOdYO6e3.js` (*as sharedStyle) | `src/ow0mvcsi3h2xLzQbl8Pa6NDkGCvEQbxwHLLko4Oc7YM/framerusercontent.com/modules/oujaBZAKzhTq9rh4WOvX/vsNLRuc1dzh79Eff5Aty/LLOdYO6e3.js` | 0.7 KB |
| `city` | `metadata` | `F0lWk6MJJ.js` (metadataProvider) | `src/F0lWk6MJJ/framerusercontent.com/modules/anmLtrjE3dtphp5MUBKf/QmFBFsQHpjZeaBoSDH7B/F0lWk6MJJ.js` | 1.4 KB |
| `city-2` | `canvas_component` | `k93GxDdn1.js` (CoupleSNames3) | `src/rnnTUOxVq8PHuNJnW02Z-QNi-QQMH82osuPTQxAKcn0/framerusercontent.com/modules/zyX0DZlmDtgot9zz7Zhi/sJAO83V0dx5DavBvLQRx/k93GxDdn1.js` | 11.2 KB |
| `city-2` | `metadata` | `p2XfxrXvx.js` (metadataProvider) | `src/p2XfxrXvx/framerusercontent.com/modules/zgwwsUrEF39Jxy7Dpz6Q/IRZIl5Mov87AmqvwhTap/p2XfxrXvx.js` | 1.2 KB |
| `city-3` | `canvas_component` | `bhMr0UrCJ.js` (EventCard4) | `src/Qd2i41PqrT_XtIGiEY9skDN8Rrz2cbsTqUA1pzR5m5Q/framerusercontent.com/modules/msn45T8vUDr2dLBY5IQ2/UWKGMJg6HqNaNrfbiaR0/bhMr0UrCJ.js` | 18.5 KB |
| `city-3` | `css` | `g7ZbE6h0_.js` (*as sharedStyle) | `src/Qd2i41PqrT_XtIGiEY9skDN8Rrz2cbsTqUA1pzR5m5Q/framerusercontent.com/modules/x0Lo3VJhcWPZD203KDKM/yR2VWmqlhycM2Hdf00H5/g7ZbE6h0_.js` | 0.7 KB |
| `city-3` | `metadata` | `Z3nUQBeos.js` (metadataProvider) | `src/Z3nUQBeos/framerusercontent.com/modules/N2YdjuPPt6PYo369Ta6C/AF5BbG6RG7Q9mVidVWoA/Z3nUQBeos.js` | 1.1 KB |
| `laavan` | `canvas_component` | `DtOkRSoak.js` (FamilyNames) | `src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/vTzWoHw3UsvFm7tpx1xS/W6XD4tmTKbecgcFkaxjb/DtOkRSoak.js` | 11.7 KB |
| `laavan` | `canvas_component` | `H6x490qUt.js` (JoinUs) | `src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/8dmRZH4jzBdz22YaYDTb/iEbhcDN9TdT0ADz899vp/H6x490qUt.js` | 6.8 KB |
| `laavan` | `canvas_component` | `RRPdHuubF.js` (Names) | `src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/3yvbhAq7vpwTJ8SVh3EV/qZbKQDWHIBwShHw262uG/RRPdHuubF.js` | 10.6 KB |
| `laavan` | `canvas_component` | `TY5o_js_2.js` (CoupleSNames2) | `src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/4QFS04K8sZ69QUOkjOhf/9YmZchsTokTXBFrVjHA4/TY5o_js_2.js` | 9.8 KB |
| `laavan` | `canvas_component` | `aK3fHxEtT.js` (EventCard) | `src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/oRo0Ij6QtlKBw6TdvPt2/OnBovecqGzRcdfTIu7ns/aK3fHxEtT.js` | 31.2 KB |
| `laavan` | `canvas_component` | `dnS84hjFr.js` (WhatsAppLink) | `src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/5kQWeZArOlOm6lvR36rv/M7rHPknZDhTzKRgoo1B4/dnS84hjFr.js` | 8.2 KB |
| `laavan` | `canvas_component` | `jQWVylDLi.js` (SeeTheRoute) | `src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/kNlTb1zZ0aJYJuJQZ7Fn/QQJJqMJgxroPlLStXXHo/jQWVylDLi.js` | 11.0 KB |
| `laavan` | `canvas_component` | `qW0bAXyVu.js` (Mantra2) | `src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/zVagNTti05gobMvcZAk3/4DXjGXeRB6gnSd9lev6J/qW0bAXyVu.js` | 6.0 KB |
| `laavan` | `css` | `O_RrSeicO.js` (*as sharedStyle) | `src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/XUjJKbIIG3Lv1W2wHikk/zXsgrQrdQryG3SvCptj0/O_RrSeicO.js` | 0.7 KB |
| `laavan` | `css` | `pFbPMbKug.js` (*as sharedStyle) | `src/SFvnsYUfDR0SKEAM-Zzn9fuq9pYkjxyzccCY2WPkFNA/framerusercontent.com/modules/3hKN56Nhwn4oJwqPl0b4/RAeKDD1tfpnM0179zAPk/pFbPMbKug.js` | 4.7 KB |
| `laavan` | `metadata` | `v7ioiZkQ5.js` (metadataProvider) | `src/v7ioiZkQ5/framerusercontent.com/modules/jMMchRL9iRwci1TDXY02/SlMX3RxQoeqspcItLCyL/v7ioiZkQ5.js` | 1.5 KB |
| `meenaya` | `canvas_component` | `a_Q6oz22n.js` (Mirror) | `src/-XZpmxfF1qm1oVTXMUajuqutYRzxhY2USEO22jmpgfI/framerusercontent.com/modules/6ivVeBrLahc2F3GtSoUk/tYlZ8mj63wnLi9iR7scz/a_Q6oz22n.js` | 12.3 KB |
| `meenaya` | `canvas_component` | `ykp_6Qqjq.js` (CoupleSNames) | `src/-XZpmxfF1qm1oVTXMUajuqutYRzxhY2USEO22jmpgfI/framerusercontent.com/modules/kMMEYtsndqgsBxGUgkXU/bpW1xp2ZayHJBRXVri1z/ykp_6Qqjq.js` | 11.5 KB |
| `meenaya` | `css` | `BlJD2usrt.js` (*as sharedStyle) | `src/-XZpmxfF1qm1oVTXMUajuqutYRzxhY2USEO22jmpgfI/framerusercontent.com/modules/xIdCWBJkwffV9con21b4/o2wRdstCLxPneFPX0Dki/BlJD2usrt.js` | 4.7 KB |
| `meenaya` | `metadata` | `nKQpHmBXO.js` (metadataProvider) | `src/nKQpHmBXO/framerusercontent.com/modules/p1I0ozLAWmGHqUm22CfH/2LQzZx23SkJ6hq2vtxuS/nKQpHmBXO.js` | 1.3 KB |
| `meenaya-2` | `canvas_component` | `B2tXiPaVB.js` (EventCard2) | `src/DoxxSk_KXwXLIn0smBTp07XIWHaZnJOlSteTAmGMO1c/framerusercontent.com/modules/KGGWFGlRdPrpBNWepr8t/GhkrWGDNnefAzYJofxzH/B2tXiPaVB.js` | 18.6 KB |
| `meenaya-2` | `canvas_component` | `Y5Bz9B2FY.js` (CoupleNames) | `src/DoxxSk_KXwXLIn0smBTp07XIWHaZnJOlSteTAmGMO1c/framerusercontent.com/modules/nYUsvacW0aAsxdUDTRjv/2zQdiq3lDbGgMY53UCXc/Y5Bz9B2FY.js` | 11.1 KB |
| `meenaya-2` | `canvas_component` | `xzrcXWIRo.js` (Mirror2) | `src/DoxxSk_KXwXLIn0smBTp07XIWHaZnJOlSteTAmGMO1c/framerusercontent.com/modules/fv2eEwS3cxIvS8hFean3/aFzLWjWYp3IGzF3rHeyt/xzrcXWIRo.js` | 13.1 KB |
| `meenaya-2` | `metadata` | `vuXA8JY3c.js` (metadataProvider) | `src/vuXA8JY3c/framerusercontent.com/modules/9da97WvHlRACn85yRAPQ/n12pR00HfSxk4hNYCZz5/vuXA8JY3c.js` | 1.1 KB |
| `mountain` | `canvas_component` | `A0vD4GNIg.js` (CoupleSNames2) | `src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/CnBJCRh4y62r4xwm4BFt/g9wEad5QhuKhzioyLrrq/A0vD4GNIg.js` | 9.6 KB |
| `mountain` | `canvas_component` | `CWUYi2ik8.js` (CoupleSMessage) | `src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/ul9CnOUu4Qphpg1PHT9a/rxctZzwM0lV1kz1bE8rq/CWUYi2ik8.js` | 8.5 KB |
| `mountain` | `canvas_component` | `EbleDXkVB.js` (Pendant) | `src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/rQN9pigkb2gJMTiTcq5I/zCKLRgHUQqmikYXGCRc0/EbleDXkVB.js` | 9.7 KB |
| `mountain` | `canvas_component` | `GIpJshyu2.js` (CTA) | `src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/bwVDTxuBSmffXptcChRc/CXJtMSGOQEFShKBdkusD/GIpJshyu2.js` | 18.9 KB |
| `mountain` | `canvas_component` | `JzSnxiEfg.js` (ThingToKnowInfo) | `src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/j17ZvLEuUOLpG3DscbGt/0RwGY2bVMiVMbaDaXheE/JzSnxiEfg.js` | 10.9 KB |
| `mountain` | `canvas_component` | `XR3AGVIPl.js` (CTA3) | `src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/QurFyIH2jeyo9gQomiFv/hE1Sj9euL7rgFjE3OlHa/XR3AGVIPl.js` | 13.2 KB |
| `mountain` | `canvas_component` | `ZtWvFM0rV.js` (FamilyNames2) | `src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/YTw2HfXl7b7Y5rMmTIDp/GyCgOFEhbuQp9XA8xWiD/ZtWvFM0rV.js` | 10.1 KB |
| `mountain` | `canvas_component` | `fJW8kJ0eZ.js` (Mantra) | `src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/l4GVhsnZIPJbWHE7DR9f/R76Ug8DBmfG0wgn7XIgS/fJW8kJ0eZ.js` | 6.0 KB |
| `mountain` | `canvas_component` | `g8IzCUhnO.js` (FamilyNames) | `src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/6DO3ZqaXHXO9kIVVS8eP/kIUwtYCVmzJPnKB9iXVS/g8IzCUhnO.js` | 11.7 KB |
| `mountain` | `canvas_component` | `lc2fnjqyN.js` (BrideAndGroomSNames) | `src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/huvah29N4LJKvjIGNw7z/jex59MKsdB993grhxxSW/lc2fnjqyN.js` | 10.5 KB |
| `mountain` | `canvas_component` | `qwfLMyoac.js` (EventCard2) | `src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/50Eo6LCbE1tk7xV7QxIN/Y8beHzfvZc1Vfp1Pc5lu/qwfLMyoac.js` | 18.8 KB |
| `mountain` | `canvas_component` | `zGcOoJ4TF.js` (CTA2) | `src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/CmKxT0DaxzhbLgJY2wAL/H2fgcZoxQOnYI2vo6MxD/zGcOoJ4TF.js` | 12.8 KB |
| `mountain` | `css` | `Yt_9XCLfK.js` (*as sharedStyle) | `src/hqNM7U84M61_RTDZsiA198mRGGxeRzovJMjTLXWJYLY/framerusercontent.com/modules/UiN86NjWbCSpc3kmTlUm/q1Spmxhobal2KBAZJjls/Yt_9XCLfK.js` | 0.7 KB |
| `mountain` | `metadata` | `bmdQ7AEa3.js` (metadataProvider) | `src/bmdQ7AEa3/framerusercontent.com/modules/pBrU2rxzMU2weE4hrKhD/ur0ATbCRl5HHWW2AGpJy/bmdQ7AEa3.js` | 1.1 KB |
| `raabta` | `canvas_component` | `CWRlgQpy9.js` (CoupleSNames2) | `src/bKXkkad3R11VPbbI_CQgPGqCpAB9TMZPsedP0zkIb_Q/framerusercontent.com/modules/vik5jeNbkO31PGe0k30s/MKssZEgYTpZznePULrPf/CWRlgQpy9.js` | 11.2 KB |
| `raabta` | `canvas_component` | `QgMbyvyd3.js` (JoinUs) | `src/bKXkkad3R11VPbbI_CQgPGqCpAB9TMZPsedP0zkIb_Q/framerusercontent.com/modules/8GkdKPydlyddSBcHpxLO/AKTpIfiCNPdvEQu6D7cJ/QgMbyvyd3.js` | 6.8 KB |
| `raabta` | `canvas_component` | `WI5oxQl6s.js` (EventCard) | `src/bKXkkad3R11VPbbI_CQgPGqCpAB9TMZPsedP0zkIb_Q/framerusercontent.com/modules/zRCjQXkOGrfhnPDew9x6/04Y0LahxZgGA8TVwQPXO/WI5oxQl6s.js` | 26.2 KB |
| `raabta` | `canvas_component` | `YR50a2vE3.js` (Mantra2) | `src/bKXkkad3R11VPbbI_CQgPGqCpAB9TMZPsedP0zkIb_Q/framerusercontent.com/modules/1wPqb9geO4zfGkPrW1Xp/YuaPmijnVOOpkAm6O2sm/YR50a2vE3.js` | 6.0 KB |
| `raabta` | `metadata` | `z2hMi6BSQ.js` (metadataProvider) | `src/z2hMi6BSQ/framerusercontent.com/modules/QPMiKn5DjnuEEs4rY8UB/kwc2ahXtur0KGcpHXzIY/z2hMi6BSQ.js` | 1.4 KB |
| `raabta-2` | `canvas_component` | `B2tXiPaVB.js` (EventCard2) | `src/Pqtr4a0vPEu7J67HOEeB4XWzKMPUH-_ga6Kg7PUqN4o/framerusercontent.com/modules/hzKPVkHRY3XI2Ke8ze7t/gOTk5pYbAe9js5f9bKzJ/B2tXiPaVB.js` | 19.1 KB |
| `raabta-2` | `canvas_component` | `J_V2gm_ky.js` (Mantra3) | `src/Pqtr4a0vPEu7J67HOEeB4XWzKMPUH-_ga6Kg7PUqN4o/framerusercontent.com/modules/gsefB7k1qyUKeLCfj2R2/kFjIQrE3hGcjQ0M28MJy/J_V2gm_ky.js` | 6.0 KB |
| `raabta-2` | `metadata` | `ZQKsydfhZ.js` (metadataProvider) | `src/ZQKsydfhZ/framerusercontent.com/modules/Uzv5LIMDskNhyTeywDMV/LBNewotzvpn41NdqnB3L/ZQKsydfhZ.js` | 1.1 KB |
| `savethedate-city2` | `canvas_component` | `jd8hscT2D.js` (EventCard2) | `src/fuKaX0xNTpfD20C0tbLCacIHnDkaOiy8nYJMUcwcyJM/framerusercontent.com/modules/ytkLUi3nX1uleOCG07Nn/rmDnmvLDeZTpwJ6Gj21c/jd8hscT2D.js` | 17.8 KB |
| `savethedate-city2` | `canvas_component` | `waLOL4EMC.js` (CoupleSNames4) | `src/fuKaX0xNTpfD20C0tbLCacIHnDkaOiy8nYJMUcwcyJM/framerusercontent.com/modules/BMo7OLBKPyUDUpYcvwd8/VRBSI3s6aiBFUNXtcb1J/waLOL4EMC.js` | 12.0 KB |
| `savethedate-city2` | `css` | `IV16t0P77.js` (*as sharedStyle) | `src/fuKaX0xNTpfD20C0tbLCacIHnDkaOiy8nYJMUcwcyJM/framerusercontent.com/modules/WrUaTfgYAWEqAQFdKBNZ/CEK9rjbwcuRuDP2sk32G/IV16t0P77.js` | 4.7 KB |
| `savethedate-city2` | `metadata` | `AiXqSsjUI.js` (metadataProvider) | `src/AiXqSsjUI/framerusercontent.com/modules/uDV60pnzNIIm5zDHAUDz/v1mhqWnNiVtaXFL1fLDn/AiXqSsjUI.js` | 1.0 KB |
| `thalassa` | `canvas_component` | `DtOkRSoak.js` (FamilyNames) | `src/JNg5JfSWtq1zLrchWK6nk4vwzB_mBNkzsWbLQ8GZM74/framerusercontent.com/modules/t59MzCwFFHkWqFnwGA7o/g9qFlaPYhLVUJEEo2zIK/DtOkRSoak.js` | 10.5 KB |
| `thalassa` | `canvas_component` | `RRPdHuubF.js` (Names) | `src/JNg5JfSWtq1zLrchWK6nk4vwzB_mBNkzsWbLQ8GZM74/framerusercontent.com/modules/v8LDb17OyPLRv2zgQt4Z/J1P7dGwragU49djLNQhH/RRPdHuubF.js` | 10.6 KB |
| `thalassa` | `canvas_component` | `TY5o_js_2.js` (CoupleSNames2) | `src/JNg5JfSWtq1zLrchWK6nk4vwzB_mBNkzsWbLQ8GZM74/framerusercontent.com/modules/484ZBCC8eLJvdaPbSVnR/ZtsjuqgmHfy4ZkiuXqNg/TY5o_js_2.js` | 9.7 KB |
| `thalassa` | `canvas_component` | `aK3fHxEtT.js` (EventCard) | `src/JNg5JfSWtq1zLrchWK6nk4vwzB_mBNkzsWbLQ8GZM74/framerusercontent.com/modules/3gwLBHfuz2ECaGuHhZxt/4RfqM28Htfm7ojnvScOC/aK3fHxEtT.js` | 33.4 KB |
| `thalassa` | `canvas_component` | `dnS84hjFr.js` (WhatsAppLink) | `src/JNg5JfSWtq1zLrchWK6nk4vwzB_mBNkzsWbLQ8GZM74/framerusercontent.com/modules/zIieNrkuIbJzqKON0mPO/QYoNvugb0prD495reDQt/dnS84hjFr.js` | 8.2 KB |
| `thalassa` | `canvas_component` | `jQWVylDLi.js` (SeeTheRoute) | `src/JNg5JfSWtq1zLrchWK6nk4vwzB_mBNkzsWbLQ8GZM74/framerusercontent.com/modules/dqnMtUa3JcwHoZ6qaRrB/IVntNIiz52C0fimcKvzX/jQWVylDLi.js` | 11.0 KB |
| `thalassa` | `css` | `O_RrSeicO.js` (*as sharedStyle) | `src/JNg5JfSWtq1zLrchWK6nk4vwzB_mBNkzsWbLQ8GZM74/framerusercontent.com/modules/w8MfF2Xb5sf1NWbphZFp/ZNHiT0zqjvyARwvWTbk8/O_RrSeicO.js` | 0.7 KB |
| `thalassa` | `css` | `pFbPMbKug.js` (*as sharedStyle) | `src/JNg5JfSWtq1zLrchWK6nk4vwzB_mBNkzsWbLQ8GZM74/framerusercontent.com/modules/u2mBQYE65ld1MKU3iQ3Q/yvw3azNrWVpb3aCUXaoW/pFbPMbKug.js` | 4.6 KB |
| `thalassa` | `css` | `pZtFgdZoW.js` (*as sharedStyle) | `src/JNg5JfSWtq1zLrchWK6nk4vwzB_mBNkzsWbLQ8GZM74/framerusercontent.com/modules/giJg68eRtT4jhWDHE3fR/mw6uhCKwLaw6RPGKxXN0/pZtFgdZoW.js` | 0.7 KB |
| `thalassa` | `metadata` | `RIzhuPJFx.js` (metadataProvider) | `src/RIzhuPJFx/framerusercontent.com/modules/EymbTccP9SJAN7gDaYOZ/PgeDPc7NHjCfCOOC5F8n/RIzhuPJFx.js` | 1.4 KB |
| `whimsical` | `canvas_component` | `A0vD4GNIg.js` (CoupleSNames2) | `src/-EtV02bq244NJB6hLOLjlLZw0jzJpUma8wXnNdeh1D8/framerusercontent.com/modules/wK7APFE20qOr8JXsTSN2/BTK58cEypSAGWqIJ3H4c/A0vD4GNIg.js` | 9.7 KB |
| `whimsical` | `canvas_component` | `CWUYi2ik8.js` (CoupleSMessage) | `src/-EtV02bq244NJB6hLOLjlLZw0jzJpUma8wXnNdeh1D8/framerusercontent.com/modules/tSBIicXwbj2TRYODBLlA/LAqdvHM6lSXHoXQtZAwq/CWUYi2ik8.js` | 9.3 KB |
| `whimsical` | `canvas_component` | `EbleDXkVB.js` (Pendant) | `src/-EtV02bq244NJB6hLOLjlLZw0jzJpUma8wXnNdeh1D8/framerusercontent.com/modules/qOpDlccUjUpTGmy4npkI/xedUCmYI1Kwq5FwQhq51/EbleDXkVB.js` | 9.7 KB |
| `whimsical` | `canvas_component` | `GIpJshyu2.js` (CTA) | `src/-EtV02bq244NJB6hLOLjlLZw0jzJpUma8wXnNdeh1D8/framerusercontent.com/modules/gfMLqtqkD6H65aIJfSEe/4cKBzYw2Kps3Ciwt8KEc/GIpJshyu2.js` | 19.1 KB |
| `whimsical` | `canvas_component` | `JzSnxiEfg.js` (ThingToKnowInfo) | `src/-EtV02bq244NJB6hLOLjlLZw0jzJpUma8wXnNdeh1D8/framerusercontent.com/modules/9LRjCO3TZpy0tMws92w8/aIiIiT4Wpb4NgsdhaOww/JzSnxiEfg.js` | 11.0 KB |
| `whimsical` | `canvas_component` | `XR3AGVIPl.js` (CTA3) | `src/-EtV02bq244NJB6hLOLjlLZw0jzJpUma8wXnNdeh1D8/framerusercontent.com/modules/gF2zSCyI2lUi2z1wkDBR/xOJUEQGBdOsVii1fQEBO/XR3AGVIPl.js` | 13.3 KB |
| `whimsical` | `canvas_component` | `ZtWvFM0rV.js` (FamilyNames2) | `src/-EtV02bq244NJB6hLOLjlLZw0jzJpUma8wXnNdeh1D8/framerusercontent.com/modules/jSTDsUV5UaHxKeG39oLE/wRzQlq5bOXNVfaciydzg/ZtWvFM0rV.js` | 10.2 KB |
| `whimsical` | `canvas_component` | `f0Wy1MK7k.js` (FamilyNames) | `src/-EtV02bq244NJB6hLOLjlLZw0jzJpUma8wXnNdeh1D8/framerusercontent.com/modules/n6NxCyVex3HhQIZ4SkYF/s8IEsPwh8h1z68AcJnWi/f0Wy1MK7k.js` | 10.0 KB |
| `whimsical` | `canvas_component` | `lc2fnjqyN.js` (BrideAndGroomSNames) | `src/-EtV02bq244NJB6hLOLjlLZw0jzJpUma8wXnNdeh1D8/framerusercontent.com/modules/oH8HJ08ySVx6elMkwMTI/8bWMIOUKFlY3TdZAfBGz/lc2fnjqyN.js` | 10.7 KB |
| `whimsical` | `canvas_component` | `mCeRK9wPT.js` (EventCard) | `src/-EtV02bq244NJB6hLOLjlLZw0jzJpUma8wXnNdeh1D8/framerusercontent.com/modules/lcaj40E2BGMaVswfXAmz/fdguUGOE22mYAVogTqD3/mCeRK9wPT.js` | 20.2 KB |
| `whimsical` | `canvas_component` | `zGcOoJ4TF.js` (CTA2) | `src/-EtV02bq244NJB6hLOLjlLZw0jzJpUma8wXnNdeh1D8/framerusercontent.com/modules/611KzTzNKDTeZqexpS3i/wv5VOleVeWx8rLw3NoT6/zGcOoJ4TF.js` | 12.9 KB |
| `whimsical` | `css` | `Yt_9XCLfK.js` (*as sharedStyle) | `src/-EtV02bq244NJB6hLOLjlLZw0jzJpUma8wXnNdeh1D8/framerusercontent.com/modules/bXNwNj7dQYgfLQvaUauO/rriTvllcoGT5cZ8UtqFR/Yt_9XCLfK.js` | 0.7 KB |
| `whimsical` | `metadata` | `UDi18XZOt.js` (metadataProvider) | `src/UDi18XZOt/framerusercontent.com/modules/aXSccpu0HTxfyq65LlxF/0djTblqsnlQTaNNl3ftf/UDi18XZOt.js` | 1.1 KB |

## 4. Per-Template Summary Matrix

| Template | Total Files | To Port | Demo-Only Files | Unresolved | Framer APIs |
|---|---:|---:|---:|---:|---:|
| `ayodhya` | 57 | 55 | 2 | 2 | 36 |
| `beach` | 51 | 49 | 2 | 2 | 34 |
| `city` | 54 | 52 | 2 | 2 | 36 |
| `city-2` | 54 | 52 | 2 | 2 | 35 |
| `city-3` | 56 | 54 | 2 | 2 | 36 |
| `laavan` | 54 | 52 | 2 | 2 | 34 |
| `meenaya` | 56 | 54 | 2 | 2 | 35 |
| `meenaya-2` | 56 | 54 | 2 | 2 | 36 |
| `mountain` | 51 | 49 | 2 | 2 | 35 |
| `raabta` | 55 | 53 | 2 | 2 | 34 |
| `raabta-2` | 56 | 54 | 2 | 2 | 36 |
| `savethedate-city2` | 13 | 11 | 2 | 0 | 28 |
| `thalassa` | 54 | 52 | 2 | 2 | 34 |
| `whimsical` | 51 | 49 | 2 | 2 | 34 |

## 5. `framer` Runtime APIs Used Across the 14 Template Closures

| API | Templates Using It |
|---|---:|
| `ComponentViewportProvider` | 14/14 |
| `Container` | 14/14 |
| `ControlType` | 14/14 |
| `GeneratedComponentContext` | 14/14 |
| `Image` | 14/14 |
| `Link` | 14/14 |
| `PropertyOverrides` | 14/14 |
| `RichText` | 14/14 |
| `addFonts` | 14/14 |
| `addPropertyControls` | 14/14 |
| `cx` | 14/14 |
| `fontStore` | 14/14 |
| `getFonts` | 14/14 |
| `getFontsFromSharedStyle` | 14/14 |
| `getLoadingLazyAtYPosition` | 14/14 |
| `useComponentViewport` | 14/14 |
| `useCustomCursors` | 14/14 |
| `useHydratedBreakpointVariants` | 14/14 |
| `useIsOnFramerCanvas` | 14/14 |
| `useLocaleInfo` | 14/14 |
| `useMetadata` | 14/14 |
| `useRouteElementId` | 14/14 |
| `useVariantState` | 14/14 |
| `withCSS` | 14/14 |
| `withCodeBoundaryForOverrides` | 14/14 |
| `withFX` | 14/14 |
| `withOptimizedAppearEffect` | 14/14 |
| `Color` | 13/14 |
| `MotionValue` | 13/14 |
| `RenderTarget` | 13/14 |
| `animate` | 13/14 |
| `motionValue` | 13/14 |
| `useIsInCurrentNavigationTarget` | 13/14 |
| `forwardLoader` | 12/14 |
| `SmartComponentScopedContainer` | 9/14 |
| `useIsStaticRenderer` | 4/14 |
| `runTasksWithYield` | 2/14 |
