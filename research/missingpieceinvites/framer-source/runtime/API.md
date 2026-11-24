# Framer Runtime API Reference (`framer.CkRZfaDr.mjs`)

Reverse-engineered documentation of every `framer` runtime API imported by the **14 wedding-invite templates** (37 APIs) plus 5 additional non-template APIs explicitly requested for reference (`useActiveVariantCallback`, `SVG`, `ResolveLinks`, `useOverlayState`, `useRouter`) = **42 APIs total**.

> **Source artifacts:**
> - Beautified runtime: [`pretty/framer.CkRZfaDr.mjs`](./pretty/framer.CkRZfaDr.mjs) (21,199 lines), [`pretty/motion.DWIk71gU.mjs`](./pretty/motion.DWIk71gU.mjs) (7,327 lines), [`pretty/react.BaQrxSvd.mjs`](./pretty/react.BaQrxSvd.mjs) (6,690 lines), [`pretty/script_main.dJOktoGP.mjs`](./pretty/script_main.dJOktoGP.mjs) (838 lines)
> - Export table: [`export-map.json`](./export-map.json) (57/92 public Framer exports mapped via VLQ source maps across all 105+ chunks; remaining 35 are internal/boot helpers used by `script_main` & Rolldown lazy initializers)
> - Type definitions: [`types/index.d.ts`](./types/index.d.ts) (`framer@3.0.4` — note that ~20 codegen-only APIs are **omitted** from `index.d.ts`; their signatures below are reconstructed directly from `pretty/framer.CkRZfaDr.mjs` and the 14 template call sites)
> - Shared CSS: [`base.css`](./base.css)

---

## Coverage Matrix (Template Closure vs Marketing-Only)

Scanned by walking the compiled chunk import graph from all 14 `/demos/*` routes in `routes.json` (45 reachable non-runtime chunks, 216+ original `.js` sources).

| # | Public API | Minified Alias | Internal Symbol & Line (`pretty/framer.CkRZfaDr.mjs`) | Template Usage (files / templates) | Shim Tier |
|---|---|---|---|---|---|
| 1 | `withOptimizedAppearEffect` | `jt` | `Jl` (L6129) | 32 files / 14/14 | **Real (Core)** |
| 2 | `withFX` | `kt` | `hC` (L16063) | 52 files / 14/14 | **Real (Core)** |
| 3 | `useHydratedBreakpointVariants` | `pt` | `Lh` (L10439) | 14 files / 14/14 | **Real (Core)** |
| 4 | `PropertyOverrides` | `y` | `LS` (L15915, `Hl` L6045) | 14 files / 14/14 | **Real (Core)** |
| 5 | `withCSS` | `Dt` | `mx` (L14817, `nt` L183) | 194 files / 14/14 | **Real (Core)** |
| 6 | `Image` | `f` | `yD` (L20449, `Qo` L4421, `Yo` L4338) | 68 files / 14/14 | **Real (Core)** |
| 7 | `getLoadingLazyAtYPosition` | `B` | `S_` (L11956) | 56 files / 14/14 | **Real (Trivial)** |
| 8 | `RichText` | `C` | `PD` (L20736, `ND` L20634, `Zg` L11670) | 164 files / 14/14 | **Real (Core)** |
| 9 | `ComponentViewportProvider` | `i` | `vC` (L16181) | 29 files / 14/14 | **Real (Simple)** |
| 10 | `useComponentViewport` | `ut` | `Cu` (L6740) | 191 files / 14/14 | **Real (Simple)** |
| 11 | `Container` | `a` | `NC` (L16281) | 14 files / 14/14 | **Real (Simple)** |
| 12 | `SmartComponentScopedContainer` | `T` | `PC` (L16318) | 15 files / 9/14 | **Real (Simple)** |
| 13 | `useVariantState` | `Et` | `lg` (L10714) | 177 files / 14/14 | **Real (Core)** |
| 14 | `Link` | `h` | `xw` (L16555, `hd` L7159) | 46 files / 14/14 | **Real (Simple)** |
| 15 | `addFonts` | `E` | `C_` (L11960) | 191 files / 14/14 | **Real (Trivial)** |
| 16 | `getFonts` | `R` | `w_` (L11970) | 29 files / 14/14 | **Real (Trivial)** |
| 17 | `getFontsFromSharedStyle` | `z` | `T_` (L11974) | 21 files / 14/14 | **Real (Trivial)** |
| 18 | `fontStore` | `j` | `Yb` (L14149) | 20 files / 14/14 | **No-op Stub** |
| 19 | `cx` | `A` | `Il` (L5969) | 191 files / 14/14 | **Real (1-liner)** |
| 20 | `useLocaleInfo` | `vt` | `Tr` (L1900) | 191 files / 14/14 | **Stub** |
| 21 | `GeneratedComponentContext` | `u` | `MS` (L15915) | 14 files / 14/14 | **Real (Context)** |
| 22 | `forwardLoader` | `M` | `L_` (L12082) | 14 files / 12/14 | **No-op Stub** |
| 23 | `withCodeBoundaryForOverrides` | `Ot` | `ug` (L10859) | 14 files / 14/14 | **Real (Simple)** |
| 24 | `useRouteElementId` | `wt` | `Dn` (L1234) | 14 files / 14/14 | **Real (Simple)** |
| 25 | `runTasksWithYield` | `nt` | `F_` (L12046) | 2 files / 2/14 | **Real (Simple)** |
| 26 | `ControlType` | `o` | `gS` (L15800) | 181 files / 14/14 | **Const Enum** |
| 27 | `addPropertyControls` | `D` | `Tl` (L5905) | 178 files / 14/14 | **No-op** |
| 28 | `useCustomCursors` | `ft` | `nd` (L7026) | 14 files / 14/14 | **No-op** |
| 29 | `useIsOnFramerCanvas` | `ht` | `ad` (L7041) | 14 files / 14/14 | **Constant `false`** |
| 30 | `useMetadata` | `yt` | `ja` (L3426) | 14 files / 14/14 | **Real (Trivial)** |
| 31 | `RenderTarget` | `Pt` | `U` (L358) | 8 files / 13/14 | **Const Object** |
| 32 | `useIsStaticRenderer` | `gt` | `Lo` (L4171) | 3 files / 4/14 | **Constant `false`** |
| 33 | `useIsInCurrentNavigationTarget` | `mt` | `jc` (L5293) | 1 file / 13/14 | **Constant `true`** |
| 34 | `Color` | *(tree-shaken)* | `Y` (internal) | 1 file / 13/14 *(unused export)* | **Minimal Stub** |
| 35 | `MotionValue` | *(re-export)* | `motion.DWIk71gU` (`kl`) | 1 file / 13/14 | **Re-export** |
| 36 | `motionValue` | *(re-export)* | `motion.DWIk71gU` (`O`) | 1 file / 13/14 | **Re-export** |
| 37 | `animate` | `O` | `Pb` (L14054) | 1 file / 13/14 | **Re-export** |
| *38* | *`useActiveVariantCallback`* | `ct` | `Nh` (L10401) | *0 template / 31 non-tpl* | *Optional* |
| *39* | *`ResolveLinks`* | `S` | `_T` (L17118) | *0 template / 18 non-tpl* | *Optional* |
| *40* | *`SVG`* | `w` | `KD` (L21188, `GD` L20909) | *0 template / 30 non-tpl* | *Optional* |
| *41* | *`useOverlayState`* | `St` | `qh` (L10542) | *0 template / 24 non-tpl* | *Optional* |
| *42* | *`useRouter`* | `Tt` | `yn` (L1161) | *0 template / 18 non-tpl* | *Optional* |

*(Out of scope — marketing/CMS/forms only, 0 template imports: `QueryEngine`, `queryCache`, `useQueryData`, `useLoadMorePaginatedQuery`, `useCollectionReferenceQueryParam`, `useMultiCollectionReferenceQueryParam`, `FormContainer`, `FormPlainTextInput`, `InjectSelectionStyle`, `ResetOuterLinkContext`, `AutoBreakpointVariant`, `ComponentPresetsConsumer`, `ChildrenCanSuspend`, `PathVariablesContext`, `runWithYield`, `yieldToMain`, `useOnVariantChange`, `getPropertyControls`.)*

---

## 1. `withOptimizedAppearEffect` + Inline Appear-Animator & Handoff

### Signature
*(Not declared in `framer@3.0.4/index.d.ts`; reconstructed from `pretty/framer.CkRZfaDr.mjs:6129`)*
```ts
export function withOptimizedAppearEffect<T extends MotionProps>(
  Component: React.ComponentType<T>
): React.ForwardRefExoticComponent<
  T & {
    optimized?: boolean;
    "data-framer-appear-id"?: string;
    __framer__presenceInitial?: Target;
    __framer__presenceAnimate?: Target;
  }
>;
```

### Runtime Implementation (`Jl`, L6129–6145; `VS`/`BS`, L15944–16005)
```js
function withOptimizedAppearEffect(Component) {
  return React.forwardRef(({ optimized, ...props }, ref) => {
    const genCtx = React.useContext(GeneratedComponentContext); // MS
    const activeVariants = React.useContext(PropertyOverridesVariantContext)?.variants; // NS
    const appearId = props["data-framer-appear-id"]; // US
    // SSR-only: records appear animation payload into global collector VS (serialized to #__framer__appearAnimationsContent)
    if (appearId && !isBrowser()) {
      appearCollector.setAll(appearId, activeVariants, optimized ? props : null, genCtx);
    }
    // On static renderer (canvas/export), strips object initial/animate/exit to avoid animating on canvas
    const staticOverride = GS(props);
    return <Component ref={ref} {...props} {...staticOverride} />;
  });
}
```

### How the SSR Appear-Animator & WAAPI Handoff Works (C5 Analysis)

Every template's `raw/demo.html` includes four tightly coupled inline `<script>` elements (extracted to `templates/<slug>/rebuild/inline/`):

1. **`framer-appear-animator-engine.js`** (11,437 B, identical across all 14 templates):
   Defines `window.animator` with four methods:
   - `getActiveVariantHash(breakpoints)`: iterates `breakpoints` (`[{ hash, mediaQuery }]`) and returns the `hash` of the first entry whose `window.matchMedia(mediaQuery).matches === true`.
   - `spring(options)`: a standalone damped harmonic oscillator solver (underdamped `ζ < 1`, critically damped `ζ === 1`, overdamped `ζ > 1`, plus `visualDuration` and `duration`/`bounce` Newton-Raphson solver matching `framer-motion`).
   - `animateAppearEffects(contentMap, startFn, attrName, transformToken, reducedMotion, activeVariantHash)`:
     For each `[appearId, variantsObj]` in `__framer__appearAnimationsContent`:
     1. Resolves variant entry: `variantsObj[activeVariantHash] ?? variantsObj.default ?? legacyEntry` (if explicitly `null`, skips that element on this breakpoint!).
     2. Calls `we(initial, animateWithoutTransition, transition, transformTemplateFn, reducedMotion)`:
        - **Spring transitions (`type === "spring"`):** pre-samples each animating property (`opacity`, `x`, `y`, `scale`, `rotate`, `rotateX`, `rotateY`, `skewX`, `skewY`, `transformPerspective`) every **`10ms`** (`Pe = 10`, up to `10s`) using `spring()`, pads all arrays to the longest keyframe length (`ue`), composes transform keys in canonical Framer Motion order (`transformPerspective, x, y, z, translateX..skewY`) into CSS `transform` strings (`Ce`), applies optional `transformTemplate` by replacing `"__Appear_Animation_Transform__"`, and sets WAAPI easing to `"linear"`.
        - **Tween transitions:** emits 2-element `[from, to]` keyframes with WAAPI easing (`cubic-bezier(...)` or `linear(...)`).
        - **Reduced motion:** non-opacity properties collapse to `{ duration: 0.001 }`.
     3. Queries DOM using `:not(.hidden-${activeVariantHash}) [data-framer-appear-id="${appearId}"]` and invokes `startOptimizedAppearAnimation(el, prop, keyframes, options)` for each animated property (`opacity`, `transform`).
   - `startOptimizedAppearAnimation(el, prop, keyframes, options)`:
     1. Aborts immediately if `window.MotionIsMounted` is already true (React hydrated first).
     2. Starts a dummy 10s hold WAAPI animation `B` on `[keyframes[0], keyframes[0]]` so the element holds its initial frame until the compositor thread signals `B.ready`.
     3. Installs 5 global handoff hooks read by `framer-motion` (and by Framer's `withFX` `ru()` at L6295):
        - `window.MotionHandoffAnimation(appearId, valueName, frameBatcher)` → returns the WAAPI animation's shared `startTime` (`W = performance.now()`), wires `animation.onfinish` to cancel, or cancels immediately if already complete.
        - `window.MotionHasOptimisedAnimation(appearId, valueName)` → checks `M` (keyed by `${appearId}: ${isTransform ? "transform" : valueName}`).
        - `window.MotionCancelOptimisedAnimation(appearId, valueName, frameBatcher, shouldRestart)` → cancels the WAAPI animation two `postRender` frames later so Framer Motion's JS animation seamlessly takes over without a visual flash.
        - `window.MotionHandoffMarkAsComplete(appearId)` / `window.MotionHandoffIsComplete(appearId)`
        - `window.MotionCheckAppearSync(visualElement, valueName, motionValue)` → cancels WAAPI if a bound MotionValue diverges.
     4. When `B.ready` resolves, cancels `B`, calls `el.animate({ [prop]: keyframes }, { delay, duration, easing, fill: "both", ... })`, pins `animation.startTime = W` (synchronized across all appear elements on the page!), and stores `{ animation, startTime: W }` in `M`.

2. **`__framer__appearAnimationsContent.json`** (`<script type="framer/appear" id="__framer__appearAnimationsContent">`):
   Per-template JSON map: `{ [appearId]: { default: { initial, animate: { ...target, transition }, transformTemplate? } | null, [breakpointHash]?: ... } }`.
3. **`__framer__breakpoints.json`** (`<script type="framer/appear" id="__framer__breakpoints">`):
   Array of `{ hash, mediaQuery }`, e.g. for `city`: `faqwma` (`min-width: 1200px`), `4tov0q` (`810px..1199.98px`), `111y3eh` (`max-width: 809.98px`).
4. **`framer-appear-handoff-no-preference.js`** (`<script data-framer-appear-animation="no-preference">`):
   On `requestAnimationFrame`, checks `!window.__framer_disable_appear_effects_optimization__ && typeof animator !== "undefined"`, parses both JSON script tags, and invokes `animator.animateAppearEffects(...)` with `("data-framer-appear-id", "__Appear_Animation_Transform__", false)`.

### Interaction with `framer-motion` & Minimal Vite Shim
- **Key insight for CSR-only Vite app:** The entire inline WAAPI appear engine exists **solely** so SSR HTML begins animating *before* JS loads and then hands off to `framer-motion` at the exact `startTime` upon hydration.
- In a **client-rendered Vite app** (no SSR HTML before JS), `framer-motion`'s `<motion.div initial={...} animate={...} />` starts immediately on mount!
- Therefore, `withOptimizedAppearEffect` in our Vite shim is simply a **pass-through `forwardRef` wrapper** that strips the `optimized` prop (so React doesn't warn on unknown DOM attribute `optimized="true"`) and forwards everything else (including `initial`, `animate`, `transition`, `data-framer-appear-id`, `transformTemplate`, `ref`) straight to `Component`!
- **Important subtle interaction when stacked with `withFX`:** Notice in `F0lWk6MJJ.js`:
  ```js
  const Image1WithFX1 = withFX(Image1);
  const Image1WithFXWithOptimizedAppearEffect = withOptimizedAppearEffect(Image1WithFX1);
  ```
  When `withOptimizedAppearEffect` wraps a `withFX` component, `initial` and `animate` objects (e.g. `initial={animation8}` `animate={animation7}` with 5.2s lantern-rise springs!) are passed **into `withFX`**. Inside `withFX`, `vu()` puts `initial`/`animate`/`exit` into `presence`, and notice `iu()` only runs when `inSmartComponent` (`__smartComponentFX`) is true — wait! Let's double check!
  Look carefully at `hC` (L16154–16178):
  - When `m` (`__smartComponentFX`) is **false** (the case on page-level `Image1WithFXWithOptimizedAppearEffect`, where `__smartComponentFX` is NOT passed!):
    - `vu()` does NOT forward `initial`/`animate`/`exit` into `forwardedProps`? WAIT — look at `vu()` L6703–6712!
    - `for (let n in e)`: `initial`, `animate`, `exit` do NOT start with `__framer__` (`Ll(n)` returns `undefined`), so `t.forwardedProps["initial"] = e.initial`, `t.forwardedProps["animate"] = e.animate`, `t.forwardedProps["exit"] = e.exit`!
    - AND `iu()` runs with `s = m = false`, so `iu()`'s `values` start at `d` (`initial`) and **do NOT animate** when `s === false` (`if (!s) { safeToRemove?.(); return }`)!
    - **HOLD ON — CRITICAL DISCOVERY!** Look at L6326–6392 and L16111–16178:
      - In `hC` (L16114–16125), `g = iu(...).values` IS included in `D` (`x: [C.x, T.x, g.x, x.x]`, `y: [C.y, T.y, v.y, g.y, x.y]`, `rotate: [C.rotate, T.rotate, g.rotate, x.rotate]`, etc.)!
      - Because `iu()` initializes `g` (`_.values`) to `initial` (`d`, e.g. `y: 300, rotate: 20`) when `d` is an object, AND `u` (`forwardedProps`) ALSO passes `initial` and `animate` to `<motion.div>`!
      - Wait: why doesn't `y` get double-counted?! Look at L16178: `values: g`! Wait — on `motion.div`, passing `style={{ x, y, rotate, ... }}` binds those MotionValues, and `values` is a Framer Motion internal/external-values prop! When `s` (`__smartComponentFX`) is `false`, `<motion.div>` ITSELF animates the MotionValues in `style` (or `values`) from `initial` -> `animate`! Wait: `y` in `style` is `j = useTransform([C.y, T.y, v.y, g.y, x.y], sum)` — which is a **derived** `MotionValue` (cannot be animated directly by `motion.div` if `style.y` is a transformed MV unless `values` is passed OR `motion.div` animates `g` via `values: g`!).
      - **YES!! LOOK AT LINE 16178:** `values: g`! In `framer-motion`, the `values` prop on `<motion.div values={g} />` tells `VisualElement` to use `g[key]` as the **target MotionValue** for `initial`/`animate`/`exit` animations!! So `motion.div` animates `g.y` from `initial.y` (300) to `animate.y` (0), and `j = useTransform([C.y, T.y, v.y, g.y, x.y], sum)` **sums** `g.y` (the appear animation) with `v.y` (the parallax scroll offset)!!
      - **WHAT A CATCH!** Without reading L16178 (`values: g`), a naive `withFX` shim would pass `style={{ y: parallaxY }}` AND `initial={{ y: 300 }} animate={{ y: 0 }}` to `<motion.div>`, and `framer-motion` would either clobber `parallaxY` or fail to compose appear + parallax on the same lantern! Passing `values: presenceValues` (or composing a dedicated `appearY` MotionValue via `animate()` / `values` prop) is **essential** for the lanterns (which have BOTH `withOptimizedAppearEffect` spring rise AND `withFX` parallax speed)!

---

## 2. `withFX`

### Signature (`types/index.d.ts:2486, 5064`)
```ts
export declare const withFX: <T extends FXProps>(
  Component: React.ComponentType<T>
) => React.ForwardRefExoticComponent<
  React.PropsWithoutRef<T> & React.RefAttributes<HTMLElement>
>;
```

### Observed `__framer__*` Props Across All 14 Templates
Exact occurrence counts across the 14 template page sources:

| Prop | Occurrences | Subsystem |
|---|---|---|
| `__framer__speed` | 419 | Parallax / Scroll Speed |
| `__framer__parallaxTransformEnabled` | 345 | Parallax / Scroll Speed |
| `__framer__adjustPosition` | 343 | Parallax / Scroll Speed |
| `__framer__offset` | 343 | Parallax / Scroll Speed |
| `__framer__exit` | 68 | Appear-on-scroll (`styleAppear`) |
| `__framer__loopTransition` | 67 | Loop effect |
| `__framer__animate` | 66 | Appear-on-scroll (`styleAppear`) |
| `__framer__transformTargets` | 62 | Scroll-linked transform (`styleTransform`) |
| `__framer__loop` | 58 | Loop effect |
| `__framer__enter` | 54 | Appear-on-scroll (`styleAppear`) |
| `__framer__animateOnce` | 52 | Appear-on-scroll (`styleAppear`) |
| `__framer__styleAppearEffectEnabled` | 52 | Appear-on-scroll (`styleAppear`) |
| `__framer__threshold` | 52 | Appear-on-scroll (`styleAppear`) |
| `__framer__loopEffectEnabled` | 44 | Loop effect |
| `__framer__loopPauseOffscreen` | 44 | Loop effect |
| `__framer__loopRepeatDelay` | 44 | Loop effect |
| `__framer__loopRepeatType` | 44 | Loop effect |
| `__framer__styleTransformEffectEnabled` | 38 | Scroll-linked transform (`styleTransform`) |
| `__framer__transformTrigger` | 38 | Scroll-linked transform (`styleTransform`) |
| `__framer__transformViewportThreshold` | 33 | Scroll-linked transform (`styleTransform`) |
| `__framer__targets` | 2 | Appear-on-scroll section targets |

*(Also uses non-prefixed control flags: `__targetOpacity`, `__perspectiveFX`, `__smartComponentFX`, `__withFX`.)*

### Architecture & Composition (`hC`, L16063–16180; `vu`, L6687–6715)

1. **Nested-FX guard (`__withFX`):** If `props.__withFX` is truthy, `withFX` strips `animate`/`initial`/`exit` (and strips `__withFX` if wrapping a motion component) and passes through without double-running effects. When wrapping a non-motion component (`!isMotionComponent(Component)`), `withFX` sets `__withFX: true` on the child.
2. **Prop partitioning (`vu`):** Strips the 10-character `__framer__` prefix (`Ll`) and routes each prop into one of 5 buckets: `parallax`, `styleAppear`, `styleTransform`, `loop`, `presence`. Implicit enable rules (`_u`):
   - `parallax.parallaxTransformEnabled = !("parallaxTransformEnabled" in p) && ("speed" in p) || p.parallaxTransformEnabled === true`
   - `styleAppear.styleAppearEffectEnabled = !("styleAppearEffectEnabled" in s) && ("animateOnce" in s) || s.styleAppearEffectEnabled === true`
3. **10 canonical channels (`KS` / `JS` defaults):**
   `opacity: 1, scale: 1, x: 0, y: 0, rotate: 0, rotateX: 0, rotateY: 0, skewX: 0, skewY: 0, transformPerspective: 0`
4. **Effect composition (`useTransform`):**
   - **Multiplicative (`pC`):** `scale` (`[styleAppear, loop, presence, styleTransform]`), `opacity` (`[styleAppear, loop, presence, targetOpacityMV, styleTransform]`).
   - **Additive (`fC`):** `x`, `y` (`[styleAppear, loop, parallax, presence, styleTransform]`), `rotate`, `rotateX`, `rotateY`, `skewX`, `skewY`, `transformPerspective` (`[styleTransform, styleAppear]`, only emitted into `style` when `__perspectiveFX === undefined`! Note: `Ke(f) && (se.transformPerspective = ie)` — wait: `Ke(f)` is `f === undefined`, so `__perspectiveFX={false}` **suppresses** `transformPerspective`!).
   - Any existing `MotionValue<number>` inside `props.style` is appended to its channel (`bu`, L6721) so user styles compose too.
   - Active effects add `{ willChange: "transform" }` (`YS`) to `style`.

### Subsystem Details & Exact Math

#### 2A. Parallax / Scroll Speed (`eu`, `$l`, L6241–6274)
```js
function calcParallaxY(scrollY, initialTop, speed, offset, adjustPosition) {
  const factor = speed / 100 - 1;
  return (adjustPosition ? (initialTop - offset) * factor : 0) + -scrollY * factor;
}
```
- `speed` defaults to `100` (factor `0`, no movement). Example: `speed: 70` → `factor = -0.3` → `y = +0.3 * scrollY` (element lags behind scroll, moving slower than page); `speed: 130` → `factor = +0.3` → `y = -0.3 * scrollY` (moves faster than page).
- Measures `initialTop` once via a one-shot `IntersectionObserver` (`e.boundingClientRect.top`), then disconnects.
- When `adjustPosition === true`, starts with `visibility: "hidden"` (via a `MotionValue`) until the first measurement resolves, then sets `visibility` back to `props.style?.visibility ?? "initial"`.
- Disabled (`y = 0`) when `useReducedMotion()` is true or `!parallaxTransformEnabled`.

#### 2B. Scroll-Linked Transforms (`gu`, `mu`, `hu`, `pu`, `ou`, L6402–6418, L6593–6681)
- Trigger modes (`__framer__transformTrigger`):
  1. **`"onScrollTarget"`:** Uses `framer-motion`'s `scroll(callback)` (`De`). On every scroll update, walks `transformTargets` (`[{ ref, offset, target }]`) in reverse (`ou`):
     - Computes each section's document Y via `offsetTop` chain (`au(el, document.documentElement)`):
       `start = offsetTop - 1 - (target.offset ?? 0) - transformViewportThreshold * containerLength`
       `end = start + el.clientHeight`
     - Clamps adjacent targets so ranges are monotonically non-overlapping, producing `inputRange` and per-channel `outputRange` (`mu`).
     - Maps `scrollInfo.y.current` through `transform(current, inputRange, outputRange)` (`fe`) and calls `values[key].set(...)`.
  2. **`"onInView"`:** Calls `scroll(cb, { target: el, offset: ["start end", "end end"] })`, interpolating `scrollInfo.y.progress` over `[0, 1]` across `transformTargets.map(t => t.target[key])`.
  3. **Default (page scroll):** Calls `scroll(cb)` with no target, interpolating `scrollInfo.y.progress` over `[0, 1]`.
- **Optional spring smoothing (`pu`, L6593):** If `__framer__spring` is defined, attaches a `.attach()` interceptor on every `MotionValue` that schedules `animate(keyframes: [current, target], velocity, ...spring, restDelta: 0.001)` on `frame.postRender`.
- **Reduced motion:** Only animates `opacity`; skips all transform channels.

#### 2C. Appear-on-Scroll / Scroll-Triggered Transitions (`fu`, `du`, `lu`, `cu`, `Oc`, L6420–6591)
- Normalizes `enter`, `animate`, `exit` objects against `JS` defaults (`du`, `uu`). Starts `values` at `initial` (`r.initial`).
- Three mutually exclusive trigger modes:
  1. **Element in-view (`!targets && !scrollDirection`):** Uses `IntersectionObserver` (`Oc`, L5250) with visibility ratio `intersectionRect.height / Math.min(boundingClientRect.height, window.innerHeight) >= (threshold ?? 0)`. Entering view animates to `r.animate` (resetting to `r.initial` first on re-entry if `!animateOnce`); leaving view animates to `r.exit` (unless `animateOnce` is true).
  2. **Scroll-section targets (`targets && !scrollDirection`):** Uses `scroll()` + `lu(targets, threshold * containerLength, !!exit)` mapping scroll Y to `"initial" | "animate" | "exit"`.
  3. **Scroll direction (`scrollDirection`):** Uses `cu()` (L6424) with a 4px hysteresis (`nC = 4`); scrolling in `scrollDirection.direction` (`"up" | "down"`) animates to `scrollDirection.target`, otherwise `r.animate`.
- Animates each channel via `animate(mv, targetVal, { restDelta: key === "scale" ? 0.001 : undefined, ...transition })` and updates `visualElement.setBaseTarget(key, targetVal)`.

#### 2D. Loop Effects (`Ql`, L6168–6239)
- Runs an async loop while `loopEffectEnabled && loop`:
  - On each cycle: if `loopRepeatType === "mirror"` and `isReversed`, animates from `loop` back to `JS` defaults; otherwise jumps to `JS` defaults and animates to `loop` using `loopTransition`.
  - Waits `loopRepeatDelay * 1000` ms (`QS`), then recurses.
- Pauses and resets to `JS` defaults when `document.hidden` (`visibilitychange`) or when offscreen if `loopPauseOffscreen` is true (via `IntersectionObserver`).
- Reduced motion: only animates `opacity`.

#### 2E. Presence / Smart Component FX (`iu`, `ru`, L6284–6393)
- Reads `usePresence()` (`ce`). Creates `values` (`g`) initialized to `presenceInitial ?? initial ?? style`.
- Passed as `values={g}` to `<Component>` so `framer-motion` animates `g` directly for page-level appear animations (see Section 1!).
- When `__smartComponentFX` is `true`, drives `presenceAnimate` on mount/change and `presenceExit` on unmount (calling `safeToRemove()` on completion), checking `window.MotionHandoffAnimation` first.

### Minimal Vite Shim
Implement `withFX` faithfully (about ~220 lines TypeScript) using `framer-motion`'s `useScroll`, `scroll`, `useTransform`, `useMotionValue`, `animate`, `useReducedMotion`, `usePresence`, `frame`, `transform`, and `IntersectionObserver`. All 5 subsystems (`parallax`, `styleTransform`, `styleAppear`, `loop`, `presence` + `values: g`) are used across the 14 templates and should be implemented faithfully.

---

## 3. Breakpoints: `useHydratedBreakpointVariants`, `PropertyOverrides`, `GeneratedComponentContext`

### Signatures
*(Codegen-only; not in `index.d.ts`. Reconstructed from `pretty/framer.CkRZfaDr.mjs:10439`, `15915`, `6045`.)*
```ts
export function useHydratedBreakpointVariants(
  defaultVariant: string,
  breakpoints: Record<string, string>, // variantId -> CSS media query string
  useHydrationMatch?: boolean          // templates pass `false`
): [baseVariant: string, hydratedBaseVariant: string];

export const GeneratedComponentContext: React.Context<{
  activeVariantId?: string;
  humanReadableVariantMap?: Record<string, string>;
  primaryVariantId?: string;
  variantClassNames?: Record<string, string>;
  isLayoutTemplate?: boolean;
} | undefined>;

export const PropertyOverrides: React.ForwardRefExoticComponent<{
  breakpoint: string;
  overrides: Record<string, Record<string, unknown>>;
  children: React.ReactElement;
  [extraProp: string]: unknown;
}>;
```

### Runtime Behavior
1. **SSR HTML + Pre-Hydration Pruning (`Vh` / `framer-rewrite-breakpoints`, L10490):**
   - During SSR, `PropertyOverrides` (`a === 2`) renders **every distinct breakpoint branch** wrapped in `<div class="ssr-variant hidden-<hash1> hidden-<hash2>">`, followed by a `<div class="ssr-variant-group-separator">`.
   - `<style data-framer-breakpoint-css>` defines `@media (min-width: 1200px) { .hidden-faqwma { display: none !important } }` etc., so the browser only displays the active breakpoint immediately on first paint.
   - Before calling `hydrateRoot`, `script_main` (L375) runs `Vh(breakpoints)` which reads `matchMedia` for each breakpoint in `__framer__breakpoints` and **removes all `.hidden-<activeHash>` DOM nodes** (plus empty `.ssr-variant` wrappers and React Suspense `<!--$--><!--/$-->` comment pairs) so the DOM matches the single active branch React will hydrate.
2. **`useHydratedBreakpointVariants(variant, breakpoints, defer = true)` (`Lh`, L10439):**
   - Evaluates `Fh(breakpoints)`: loops `Object.entries(breakpoints)` and returns the first `variantId` where `window.matchMedia(mq).matches` is true, falling back to `defaultVariant`.
   - Registers `matchMedia(mq).addEventListener("change", ...)` for every breakpoint and triggers a React transition + force-update when the viewport crosses a breakpoint.
   - When `defer === true` and inside hydration context (`fS`), `hydratedBaseVariant` starts as `defaultVariant` and flips to `baseVariant` in `useLayoutEffect`. (All 14 template pages pass `defer = false`.)
3. **`PropertyOverrides` (`IS`/`LS`, L15915; `Hl`, L6045):**
   - Wrapped with `withCSS(IS, ".ssr-variant { display: contents }", "PropertyOverrides")`.
   - Uses `useSyncExternalStore(() => () => {}, () => false, () => true)` to distinguish CSR (`a = 0`), hydrating (`a = 1`), and SSR (`a = 2`).
   - **In CSR mode (`a === 0`)**: simply clones `children` with merged props `ql(breakpoint, restProps, overrides)` = `{ ...restProps, ...overrides[breakpoint] }` and forwards `ref`!
   - **Important detail on `.hidden-<hash>` classes in page sources:** Even in CSR, page sources statically emit class names like `className="framer-1848j2x hidden-faqwma hidden-4tov0q"` on breakpoint-conditional nodes (alongside `isDisplayed()` JS checks). Because `<style data-framer-breakpoint-css>` is still needed (or generated from `breakpoints` + `variantClassNames`) to hide elements carrying `.hidden-<hash>` at non-matching widths, **our Vite app must inject the per-template `02-framer-breakpoint-css.css` (or generate `@media <mq> { .hidden-<hash> { display: none !important } }` from `breakpoints` + `variantClassNames`)!**

### Minimal Vite Shim
- `useHydratedBreakpointVariants`: `useState(() => matchBreakpoints(breakpoints) ?? defaultVariant)` + `useEffect` subscribing to `window.matchMedia(mq)` `"change"` events; returns `[active, active]`.
- `PropertyOverrides`: in CSR-only Vite, simply `React.cloneElement(children, { ...restProps, ...(overrides?.[breakpoint] ?? {}), ref })` (merging `ref` safely if child already has a `ref`, and merging `style` if both exist — note Framer's `ql` does a shallow `{ ...t, ...n[e] }` spread!).
- `GeneratedComponentContext`: standard `React.createContext(undefined)`.

---

## 4. `withCSS`

### Signature (`types/index.d.ts:5049`)
```ts
export declare const withCSS: <T extends object>(
  Component: React.ComponentType<T>,
  escapedCSS: ((target: RenderTarget, props?: T) => string[]) | string[] | string,
  componentSerializationId: string
) => React.ForwardRefExoticComponent<
  React.PropsWithoutRef<T> & React.RefAttributes<unknown>
>;
```

### Runtime Behavior (`mx`, L14817–14836; `nt`, L183–204)
- **SSR dedupe (`fx`, L14813):** On module load, reads `document.querySelector('style[data-framer-css-ssr-minified]')?.getAttribute('data-framer-components')` into a `Set`. If `componentSerializationId` is in `fx`, skips client injection.
- **Client injection (`d` = `useInsertionEffect`, L14829):**
  - Resolves `escapedCSS`: calls `escapedCSS(RenderTarget.current(), props)` if function; uses array directly if array; otherwise splits string on `"\n"`.
  - Calls `nt(rule, sheet, cache)` for each non-empty rule:
    - Dedupes exact rule strings via module-level `Set` (`Ct`).
    - Lazily creates a **single** `<style type="text/css" data-framer-css="true">` appended to `document.head` (`wt`).
    - Inserts rule at the end via `sheet.insertRule(rule, sheet.cssRules.length)` inside a `try/catch` (silently ignoring browser-unsupported rules like Safari-only `@supports` or `corner-shape`).
- **Ordering:** Rules are appended in `useInsertionEffect` mount order (bottom-up for child components, then parent page; shared styles are imported and passed as strings in `css` arrays). Note: `base.css` must be loaded **before** `data-framer-css` so component rules override resets!

### Minimal Vite Shim
Use `useInsertionEffect` (or `useLayoutEffect`) to inject rules into a single `<style data-framer-css="true">` element appended after `base.css`, deduping by `componentSerializationId` (or per-rule `Set<string>`). Using `textContent` / `<style data-framer-component={id}>` per component ID (instead of `insertRule`) is even safer in Vite dev mode and handles multi-rule strings without throwing `SyntaxError` on `insertRule`! (Wait: verify that `withCSS` arrays in the 14 templates have 1 rule per array item — each element in `css = [...]` is either a single CSS rule or an `@media { ... }` block, both of which work cleanly in both `insertRule` and `<style>` textContent, while `<style>` textContent never silently drops a rule if two rules share a string!)

---

## 5. `Image` & `getLoadingLazyAtYPosition`

### Signatures (`types/index.d.ts:239, 2558`)
```ts
export interface BackgroundImage {
  src: string | undefined;
  alt?: string;
  srcSet?: string | undefined;
  nodeFixedSize?: { width: number; height: number } | undefined;
  preferredSize?: "auto" | "lossless" | "small" | "medium" | "large" | "full";
  sizes?: string;
  pixelWidth?: number;
  pixelHeight?: number;
  intrinsicWidth?: number;
  intrinsicHeight?: number;
  positionX?: "left" | "center" | "right" | `${number}%`;
  positionY?: "top" | "center" | "bottom" | `${number}%`;
  fit?: "fill" | "fit" | "stretch" | "tile";
  backgroundSize?: number;
  loading?: "lazy" | "eager";
  fetchPriority?: "high" | "low";
}

export function getLoadingLazyAtYPosition(y: number): "lazy" | undefined;
```

### Runtime Behavior (`yD` L20449; `Qo` L4421; `Yo` L4338; `Uo`/`Vo`/`Ho`/`zo`/`Bo` L4204–4281; `Og` L11049; `S_` L11956)
1. **Outer wrapper (`yD`):**
   - Resolves element tag via `As(props.as)` → `motion[as]` (defaults to `motion.div`; ignores `"search" | "slot" | "template"`).
   - Wrapped with `Og` lightbox HOC (only active if `props.lightbox` is passed — opens fixed fullscreen `AnimatePresence` portal; check if any template uses `lightbox`, harmless to omit if unused).
   - If `fitImageDimension` (`"width" | "height"`) is set: sets `style[fitImageDimension] = "auto"` and `style.aspectRatio = width / height` (from `background.pixelWidth / pixelHeight`, or measured via `new Image()` if missing).
   - If `background` is present, deletes `style.background`.
2. **Inner background wrapper (`Qo`, L4421):**
   - Renders `<div data-framer-background-image-wrapper="true" style={{ position: "absolute", borderRadius: "inherit", cornerShape: "inherit", top: 0, right: 0, bottom: 0, left: 0 }}>` (or `motion.div` with `layoutId={`${layoutId}-background`}` if `layoutId` is provided).
   - **Fit modes (`Go` L4292 & `Qo` L4431):**
     - `"fill"` (default) → `<img>` with `objectFit: "cover"`
     - `"fit"` → `<img>` with `objectFit: "contain"`
     - `"stretch"` → `<img>` with `objectFit: "fill"`
     - `"tile"` → **NO `<img>`**! Sets CSS on wrapper div: `backgroundImage: url(src)`, `backgroundRepeat: "repeat"`, `backgroundPosition: Ko(positionX, positionY)`, `backgroundSize: `${Math.round(bgSize * (pixelWidth / 2) * 2) / 2}px auto`` (`bgSize` defaults to `1`).
   - **Object position (`Ko` L4303):** `(positionX ?? "center") === "center" && (positionY ?? "center") === "center" ? "center" : `${positionX ?? "center"} ${positionY ?? "center"}``.
3. **`srcSet` & `sizes` generation (`Yo` L4353, `Uo` L4257):**
   - If `"srcSet" in background` (true for most older-codegen nodes), uses `background.srcSet` verbatim!
   - Otherwise, if `preferredSize` is `"auto"` or `"lossless"`:
     - If `nodeFixedSize` is set (`Ho`): generates `1x, 2x, 2.2x` (`Zb = [1, 2, 2.2]`) using `scale-down-to = Math.round(max(pw, ph) * scale * max(fw/pw, fh/ph))`.
     - Otherwise (`zo` + `Vo`): iterates `Qb = [512, 1024, 2048, 4096]` while `maxSide > q`, computes `width = landscape ? q : Math.trunc(q / aspect)`, skips entries where `width < 512`, emits `${url}?scale-down-to=${q} ${width}w`, and appends `${urlWithoutScaleDownTo} ${pixelWidth}w`.
   - `sizes` attribute is only set on `<img>` when `srcSet` is truthy.
   - `decoding` starts `"async"` and flips to `"auto"` on load (`Jo`, L4320).
   - `width={pixelWidth}`, `height={pixelHeight}`, `loading={background.loading}`, `fetchPriority={background.fetchPriority}`, `alt={props.alt ?? background.alt ?? ""}`, `style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit", cornerShape: "inherit", objectPosition, objectFit }}`.
4. **`getLoadingLazyAtYPosition(y)` (`S_`, L11956):**
   ```js
   function getLoadingLazyAtYPosition(y) {
     return y > 1000 ? "lazy" : undefined; // qD = 1000
   }
   ```

### Minimal Vite Shim
Render `<motion[as]>` → `<div data-framer-background-image-wrapper="true" style={$b}>` → `<img ... />` (or tiled CSS background when `fit === "tile"`). Since our Vite app serves local full-resolution assets from `assets-manifest.json` (no Framer CDN `?scale-down-to=` resizing server), rewrite `background.src` to the local asset URL and omit `srcSet` (or map `srcSet` entries if resized variants are generated at build time). Implement `fit`, `positionX/Y`, `fitImageDimension`, `alt`, `loading`, and `draggable` identically.

---

## 6. `RichText`

### Signature
*(Not in `index.d.ts`; reconstructed from `pretty/framer.CkRZfaDr.mjs:20634–20769`.)*
```ts
export const RichText: React.ForwardRefExoticComponent<
  MotionProps & {
    as?: keyof HTMLElementTagNameMap;
    children?: React.ReactNode;
    text?: string;
    html?: string;
    htmlFromDesign?: string;
    fonts?: string[];
    verticalAlignment?: "top" | "center" | "bottom";
    stylesPresetsClassNames?: Record<string, string>;
    stylesPresetsClassName?: string;
    withExternalLayout?: boolean;
    viewBox?: string;       // triggers SVG foreignObject fit-text mode
    viewBoxScale?: number;  // default 1
    effect?: {
      type: "appear";
      tokenization?: "character" | "word" | "line" | "element";
      trigger?: "onMount" | "onInView" | "onScrollTarget";
      threshold?: number;
      startDelay?: number;
      repeat?: boolean;
      transition?: Transition;
      target?: { ref?: React.RefObject<HTMLElement>; offset?: number };
      effect: Record<string, number | string>;
    };
    anchorLinkOffsetY?: number;
    visible?: boolean;
    __fromCanvasComponent?: boolean;
  }
>;
```

### Runtime Behavior (`PD` L20736; `ND` L20634; `TD` L20485; `Zg` L11670; `Wg` L11451)
1. **Dispatch (`PD`):**
   - If `html || children || htmlFromDesign` is a **string**, delegates to `TD` (`DeprecatedRichText`, `dangerouslySetInnerHTML`).
   - Otherwise delegates to `ND` (modern React JSX tree).
   - Wrapped with `Fs` (`withCSS(..., getCombinedCSSRules, "framer-lib-combinedCSSRules")`).
2. **DOM & attributes emitted (`ND`):**
   - Returns `null` if `visible === false`.
   - Calls `Fg(fonts)` → `fontStore.loadFonts(fonts)` (no-op in published sites).
   - Emits `data-framer-component-type="RichTextContainer"`, `data-framer-name={props["data-framer-name"] ?? name}`.
   - Maps `verticalAlignment` (`"top"` → `"flex-start"`, `"center"` → `"center"`, `"bottom"` → `"flex-end"`) to `style.justifyContent` (only emitted when not `"flex-start"` since `base.css` defaults `RichTextContainer` to `display: flex; flex-direction: column; justify-content: flex-start; flex-shrink: 0; outline: none`).
   - If `layoutId` is resolved, sets `layout="preserve-aspect"`.
   - **Fit-Text SVG mode (`viewBox` is a string, `AD` L20612):** Renders `<motion.svg viewBox={viewBox}>` containing `<motion.foreignObject width="100%" height="100%" className="framer-fit-text" transform={`scale(${viewBoxScale})`} style={{ overflow: "visible", transformOrigin: "center center" }}>{processedChildren}</motion.foreignObject>`. (If `as` is also specified, wraps the `<svg>` inside `<motion[as]>`.)
3. **Recursive child transformation (`Zg`, L11670):**
   - Walks the JSX child tree (usually `<React.Fragment><motion.p>...</motion.p></React.Fragment>`).
   - If `props.text` is defined, replaces text leaf nodes with `props.text` (taking only first child).
   - For every HTML/motion element (`h1..h6`, `p`, `span`, `a`, `ul`, `ol`, `li`, etc.):
     - Prepends `"framer-text"` and any matching `stylesPresetsClassNames[dataPresetTag || tagName]` to `className` (`cx("framer-text", child.props.className, presetClass)`). **This is critical** because all typography rules in `base.css` target `p.framer-text`, `h1.framer-text`, `span.framer-text`, `a.framer-text`!
     - On `<ol>`, computes `--max-list-digits` CSS variable.
     - If `stylesPresetsClassNames.anchor` is set on headings, wraps heading children in an `<a href="#slug">`.
   - **Text reveal effect (`Wg` + `Bg` + `Kg`, L11355–11660):** When `effect` is provided, tokenizes text leaves into `<span>`s by `character` (grapheme cluster regex `DD`), `word`, `line` (grouped by `offsetTop` via `Jg`), or `element`, sets initial inline `opacity`/`transform`/`filter` styles (`Ug`), and runs `animate(elements, keyframes, { ...transition, delay: stagger(...) })` on `onMount` / `onInView` / `onScrollTarget`.

### Minimal Vite Shim
Implement `ND` + `Zg` (adding `"framer-text"` and `stylesPresetsClassNames[tag]`, handling `text` override, `verticalAlignment`, `viewBox`/`foreignObject` fit-text, and `data-framer-component-type="RichTextContainer"`). Include `Wg`/`Kg` text effect if any template uses `RichText` `effect` prop (easy ~80 lines using `framer-motion`'s `animate` + `stagger` + `inView`).

---

## 7. `ComponentViewportProvider` & `useComponentViewport`

### Signatures
```ts
export interface ComponentViewport {
  width?: number;
  height?: number;
  y?: number;
}
export const ComponentViewportProvider: React.ForwardRefExoticComponent<
  ComponentViewport & { children: React.ReactElement; [k: string]: unknown }
>;
export function useComponentViewport(): ComponentViewport;
```

### Runtime Behavior (`vC` L16181; `Cu` L6740)
- `_C = React.createContext({})`.
- `ComponentViewportProvider` memoizes `{ width, height, y }` on `[width, height, y]` and renders `<_C.Provider value={vp}>{cloneChildWithExtraPropsAndRef(children, restProps, ref)}</_C.Provider>`.
- Note: page sources pass `width` as CSS strings too (e.g. `width="327px"` or ``width={`max((min(${componentViewport?.width || "100vw"}, 1500px) - 20px) / 3, 1px)`}``) — `vC` passes the value through verbatim without type coercion!
- `useComponentViewport()` returns `React.useContext(_C)`. Used by components to compute responsive image `sizes` strings and `getLoadingLazyAtYPosition((componentViewport?.y || 0) + offset)`.
- **Important:** At the page root, Framer's `PageRoot` provides an initial viewport `{ x: 0, y: 0, width: window.innerWidth, height: window.innerHeight }` (or `undefined` width so fallback `"100vw"` applies).

### Minimal Vite Shim
Exact 15-line React context + `React.cloneElement` with `forwardRef`.

---

## 8. `Container` & `SmartComponentScopedContainer`

### Signatures
```ts
export const Container: React.ForwardRefExoticComponent<
  MotionProps & {
    as?: keyof HTMLElementTagNameMap;
    layoutId?: string;
    scopeId?: string;
    nodeId?: string;
    isAuthoredByUser?: boolean;
    isModuleExternal?: boolean;
    inComponentSlot?: boolean;
    rendersWithMotion?: boolean;
    __withFX?: boolean;
    children?: React.ReactNode;
  }
>;

export const SmartComponentScopedContainer: React.ForwardRefExoticComponent<
  MotionProps & {
    as?: keyof HTMLElementTagNameMap;
    scopeId?: string;
    nodeId?: string;
    isAuthoredByUser?: boolean;
    isModuleExternal?: boolean;
    inComponentSlot?: boolean;
    rendersWithMotion?: boolean;
    children?: React.ReactNode;
  }
>;
```

### Runtime Behavior (`NC` L16281–16318; `PC` L16318–16358)
- **`Container` (`NC`):**
  1. Strips Framer-internal metadata props (`scopeId`, `nodeId`, `isAuthoredByUser`, `isModuleExternal`, `inComponentSlot`, `rendersWithMotion`, `__withFX`).
  2. Computes container `layoutId` as `layoutId ? `${layoutId}-container` : undefined`.
  3. Clones `layoutId` onto valid React element children (`child.props.layoutId` fallback).
  4. Wraps children in `Gu` (code-component error boundary + Suspense), `bx.Provider(true)`, `ay.Provider(nodeId)`, `AutomaticLayoutIds(enabled=false)`, and `framer-motion`'s `<LayoutGroup id={layoutId ?? ""} inherit={rest.layout ? true : "id"}>`.
  5. Renders `<motion[as] layoutId={containerLayoutId} {...rest} ref={ref}>`.
- **`SmartComponentScopedContainer` (`PC`):**
  1. Strips the same metadata props (`scopeId`, `nodeId`, `isAuthoredByUser`, `isModuleExternal`, `inComponentSlot`, `rendersWithMotion`).
  2. If `rendersWithMotion` is true: renders `<motion[as ?? "div"] {...rest} ref={ref} style={style}>`.
  3. Otherwise: strips `layoutId` and `layoutDependency` and renders a plain HTML `<div {...rest} ref={ref} style={style}>` (or `as`).
  4. Wraps children in `Gu` (error boundary) + `ay.Provider(nodeId)`.

### Minimal Vite Shim
Both strip the internal metadata props, wrap children in a lightweight ErrorBoundary (optional), and render `<motion[as ?? "div"]>` (with `LayoutGroup` in `Container`, or plain element in `SmartComponentScopedContainer` when `!rendersWithMotion`).

---

## 9. `useVariantState` & `useActiveVariantCallback`

### Signatures (`types/index.d.ts:4687, 4850, 4890`)
```ts
export function useVariantState(options: {
  defaultVariant: string;
  cycleOrder: string[];
  variant?: string;
  transitions?: Record<string, Partial<Transition>>;
  enabledGestures?: Record<string, { hover?: boolean; pressed?: boolean; loading?: boolean; error?: boolean }>;
  variantProps?: Record<string, Record<string, Record<string, unknown>>>;
  variantClassNames?: Record<string, string>;
  ref?: React.RefObject<HTMLElement>;
}): {
  variants: string[];
  baseVariant: string;
  gestureVariant: string | undefined;
  isLoading: boolean;
  classNames: string;
  transition: Partial<Transition> | undefined;
  gestureHandlers: {
    onMouseEnter: () => void;
    onMouseLeave: () => void;
    onTapStart?: () => void;
    onTapCancel?: () => void;
    onTap?: () => void;
  };
  setVariant: (variant: string | symbol, pauseOffscreen?: boolean) => void;
  setGestureState: (state: Partial<{ isHovered: boolean; isPressed: boolean; isError: boolean }>) => void;
  clearLoadingGesture: () => void;
  addVariantProps: (nodeId: string) => Record<string, unknown>;
};

// Non-template (0 template files, 31 marketing files)
export function useActiveVariantCallback(baseVariant: string | undefined): {
  activeVariantCallback: (cb: (...args: unknown[]) => Promise<boolean | undefined>) => (...args: unknown[]) => Promise<unknown>;
  delay: (cb: () => void, msDelay: number) => Promise<void>;
};
```

### Runtime Behavior
- **`useVariantState` (`lg`, L10714–10857):**
  1. Validates `variant` against `new Set(cycleOrder)`; falls back to `defaultVariant` (`tg`).
  2. Synchronizes external `variant` prop changes immediately during render (`if (variant !== ref.lastVariant)`).
  3. Computes active gesture with priority (`$h`, L10618): **`error` > `loading` > `pressed` > `hover`**, gated by `enabledGestures[baseVariant]`.
  4. `gestureVariant = activeGesture ? `${baseVariant}-${activeGesture}` : undefined`.
  5. `variants` array passed to `<motion.div animate={variants}>`: contains `[baseVariant]` (only if `baseVariant !== defaultVariant`), followed by `[gestureVariant]` if defined.
  6. `classNames`: `cx(variantClassNames[baseVariant] || "framer-v-" + baseVariant, activeGesture)` — **critical** because component CSS uses `.framer-v-<hash>` and `.hover`/`.pressed` classes!
  7. `transition`: `transitions?.[baseVariant] ?? transitions?.default` (`Qh`).
  8. `gestureHandlers`: always includes `onMouseEnter` / `onMouseLeave` updating `isHovered`; if `enabledGestures[baseVariant]?.pressed`, also includes `onTapStart` / `onTapCancel` / `onTap` updating `isPressed`.
  9. `setVariant(next, pauseOffscreen)`: supports `CycleVariantState` sentinel (`QE`) cycling through `cycleOrder` (`Zh`). Defers offscreen/hidden-tab transitions via `ig(ref)` (`visibilitychange` + `IntersectionObserver`).
  10. `addVariantProps(nodeId)` (`Ph`): merges `Object.assign({}, variantProps[baseVariant]?.[nodeId], variantProps[gestureVariant]?.[nodeId])`.
- **`useActiveVariantCallback` (`Nh`, L10401–10416)** *(0 template files)*:
  Maintains a `Set` of pending `setTimeout` IDs and Promise rejectors; whenever `baseVariant` changes or component unmounts, clears all timers and rejects pending promises (caught silently) so stale variant callbacks/delays never fire after leaving a variant.

### Minimal Vite Shim
Implement `useVariantState` completely (~70 lines; skip the `yieldOnTap` / `pointerup` click-wait instrumentation which is disabled in `script_main` anyway: `yieldOnTap: false`). `useActiveVariantCallback` is 20 lines if ever needed.

---

## 10. `Link` & `ResolveLinks`

### Signatures (`types/index.d.ts:2793, 2801`)
```ts
export const Link: React.ForwardRefExoticComponent<{
  href?: string | { webPageId: string; hash?: string; pathVariables?: Record<string, string> };
  openInNewTab?: boolean;
  smoothScroll?: boolean;
  clickTrackingId?: string;
  relValues?: readonly string[];
  preserveParams?: boolean;
  nodeId?: string;
  scopeId?: string;
  motionChild?: boolean;
  style?: React.CSSProperties;
  children: React.ReactElement;
}>;

// Non-template (0 template files, 18 marketing files)
export const ResolveLinks: React.ForwardRefExoticComponent<{
  links: Array<string | LinkToWebPage | { href: string | LinkToWebPage; implicitPathVariables?: Record<string, string> }>;
  children: (resolvedHrefs: Array<string | undefined>) => React.ReactElement;
}>;
```

### Runtime Behavior (`xw` L16555; `hd` L7159; `df`/`ff`/`mf` L7775–7885; `_T` L17118)
- **`Link` (`xw`):**
  1. Resolves `href`:
     - External URLs (`https://...`, `mailto:`, `tel:`, WhatsApp, Google Maps, Instagram, etc.): passes `href`, `target={openInNewTab ? "_blank" : undefined}`, `rel={relValues?.join(" ") || (openInNewTab ? "noopener" : undefined)}`.
     - Internal routes (`webPageId` / relative `/...` / `#hash`): resolves path via router context (`yn()`) and anchor via `route.elements[hash]`, wires SPA `onClick` + `smoothScroll` (`scrollIntoView`), sets `data-framer-page-link-current` if matching active route, and observes element with `IntersectionObserver` (`bw`, threshold `0.9`) to preload target chunks.
     - On iOS (`Zn()`), when `motionChild` is true (`mf`, L7871), moves `onClick` to `onTap` and calls `e.preventDefault()` on native `click`.
  2. Clones resolved props (`href`, `target`, `rel`, `onClick`, merged `style`, `ref`) onto its single child element (`<a>` or `<motion.a>`).
  3. **Nested-link protection (`hd`, L7159):** Tracks outer `<Link>` via context `$C`. If a `<Link>` is nested inside another `<Link>`, converts the inner `<a>`/`motion.a` into `<span>`/`motion.span` with `data-nested-link="true" role="link" tabIndex={0}` and attaches `onClick` / `onAuxClick` / `onKeyDown("Enter")` to programmatically click a temporary `<a>` (mirroring the pre-hydration inline script `framer-nested-links-prehydration.js`!).
- **`ResolveLinks` (`_T`, L17118)** *(0 template files)*:
  Resolves each link descriptor in `links` to a URL string via `Vp` and invokes render-prop `children(resolvedLinks)`.

### Minimal Vite Shim
For templates (which use `Link` for external map/WhatsApp/Instagram/RSVP links and `#hash` in-page anchors): clone `{ href, target: openInNewTab ? "_blank" : undefined, rel: relValues?.join(" ") || (openInNewTab ? "noopener noreferrer" : undefined) }` onto the child element (handling `#hash` smooth scroll cleanly and converting nested `<a>` to `<span data-nested-link="true">` if nested inside a `LinkContext`).

---

## 11. `SVG` *(Non-Template Only — 0 Template Files, 30 Marketing Files)*

### Signature (reconstructed from `pretty/framer.CkRZfaDr.mjs:20909–21188`)
```ts
export const SVG: React.ForwardRefExoticComponent<
  MotionProps & {
    svg: string;
    svgContentId?: number;
    fill?: string | Color | LinearGradient | RadialGradient | BackgroundImage;
    intrinsicWidth?: number;
    intrinsicHeight?: number;
    withExternalLayout?: boolean;
    requiresOverflowVisible?: boolean;
    title?: string;
    description?: string;
    as?: keyof HTMLElementTagNameMap;
  }
>;
```

### Runtime Behavior (`KD` L21188; `GD` L20909; `VD` L20807)
- **Fast path (`j` true, L21139):** When `< 50KB`, no `requiresOverflowVisible`, no dynamic `fill`/gradient/`var(--`/`<image>`, renders as CSS `backgroundImage: url('data:image/svg+xml,...')` with `backgroundSize: "100% 100%"` on `<motion[as]>`.
- **Symbol-store path:** Calls `VD.subscribe(svg, rewriteIds, id, overflowVisible)` which parses the `<svg>`, namespaces internal `id`/`url(#...)`/`href="#..."` references (`f_`), appends the `<svg id="svg...">` once to a hidden `<div id="svg-templates" style="position:absolute;overflow:hidden;width:0;height:0;contain:strict" aria-hidden="true">` in `document.body`, and renders `<div className="svgContainer"><svg style="width:100%;height:100%"><use href="#svg..."/></svg></div>` inside `<motion[as]>`. Unsubscribes on unmount (5s delayed cleanup).
- Sets `data-framer-component-type="SVG"`, `aria-hidden="true"` unless `title || description` (in which case `role="img"`).

### Minimal Vite Shim
Not needed for the 14 templates (0 imports). If ever needed, render `<motion[as] data-framer-component-type="SVG"><div className="svgContainer" dangerouslySetInnerHTML={{ __html: svg }} /></motion[as]>`.

---

## 12. Font APIs: `addFonts`, `getFonts`, `getFontsFromSharedStyle`, `fontStore`

### Signatures (`types/index.d.ts:26, 2517`)
```ts
export function addFonts(
  component: React.ComponentType<unknown>,
  fontsOrBundles: Array<ComponentFontV1 | ComponentFontBundle>,
  flags?: { supportsExplicitInterCodegen?: boolean }
): void;

export function getFonts(component: React.ComponentType<unknown>): ComponentFontBundle[];
export function getFontsFromSharedStyle(fonts: ComponentFontV1[]): ComponentFontBundle[];

export const fontStore: {
  isSelectorLoaded(selector: string): boolean;
  loadFonts(selectors: string[]): Promise<{ newlyLoadedFontCount: number }>;
  loadWebFontsFromSelectors(selectors: string[]): Promise<unknown[]>;
  loadMissingFonts(a?: unknown, b?: unknown): Promise<void>;
};
```

### Runtime Behavior (`C_` L11960; `w_` L11970; `T_` L11974; `Yb` L14149)
- **`addFonts` (`C_`):** Normalizes v1/v2/v3 font entries (inferring `source: "google" | "fontshare" | "custom"` from URL prefix, setting `cssFamilyName = variationAxes && source !== "custom" ? `${family} Variable` : family`) and assigns `component.fonts = normalizedBundles`.
- **`getFonts` (`w_`):** Returns `component?.fonts ?? []`.
- **`getFontsFromSharedStyle` (`T_`):** Returns `fonts.length === 0 ? [{ explicitInter: false, fonts: [] }] : normalize(fonts)`.
- **`fontStore` (`Yb` -> `Jb.fontStore` -> `Kb.fontStore`, L14130):** **On published sites, every method on `fontStore` is literally a no-op stub!** (`isSelectorLoaded: () => true`, `loadFonts: async () => ({ newlyLoadedFontCount: 0 })`, `loadWebFontsFromSelectors: async () => []`, `loadMissingFonts: async () => {}`). The real font loading happens purely via `<style data-framer-font-css>` `@font-face` declarations emitted at build time!

### Minimal Vite Shim
- `addFonts`: `Object.assign(component, { fonts: fontsOrBundles })` (or no-op since our Vite app self-hosts all `@font-face` rules via CSS!).
- `getFonts` / `getFontsFromSharedStyle`: return `component?.fonts ?? []` / `fonts ?? []`.
- `fontStore`: exact same 4-method no-op stub as `Kb.fontStore`.

---

## 13. Other Template-Used & Requested APIs

### `cx` (`alias: A`, `Il` L5969) — 191 files / 14/14
- **Signature:** `cx(...classNames: Array<string | false | void | null | 0>): string`
- **Runtime:** `e.filter(Boolean).join(" ")`
- **Shim:** Exact 1-liner.

### `useLocaleInfo` (`alias: vt`, `Tr` L1900) — 191 files / 14/14
- **Signature:** `useLocaleInfo(): { activeLocale?: Locale; contentLocale?: Locale; locales: Locale[]; setLocale: (locale: Locale) => void }`
- **Runtime:** `React.useContext(Bv)`. The 14 templates have only a single default locale and pass `contentLocale` to `metadataProvider({}, contentLocale)`.
- **Shim:** Return `{ activeLocale: undefined, contentLocale: undefined, locales: [], setLocale: () => {} }`.

### `forwardLoader` (`alias: M`, `L_` L12082) — 14 files / 12/14
- **Signature:** `forwardLoader<P>(component, props: P, context: LoaderContext): Promise<unknown>`
- **Runtime:** `component.loader ? component.loader.load(props, context) : Promise.resolve(undefined)`. Only invoked inside exported `loader` functions on pages (used by Framer's router for preloading CMS/sub-component data).
- **Shim:** `async () => undefined`.

### `withCodeBoundaryForOverrides` (`alias: Ot`, `ug` L10859) — 14 files / 14/14
- **Signature:** `withCodeBoundaryForOverrides<T>(Component: React.ComponentType<T>, opts: { scopeId: string; nodeId: string; override: (C: React.ComponentType<T>) => React.ComponentType<T>; inComponentSlot?: boolean }): React.ForwardRefExoticComponent<T>`
- **Runtime:** Applies `override(Component)` (cached per `(override, Component, scopeId:nodeId)` via nested `WeakMap`/`Map` in `fg`), wraps in error boundary `Mu` (falling back to bare `Component` if override crashes) and `ay.Provider(nodeId)`.
- **Template usage:** Used in all 14 templates for `withoutFramerBadge` and `withoutFramerUI` (demo-only overrides hiding Framer's badge/UI), plus any custom code overrides.
- **Shim:** Call `const Wrapped = override ? override(Component) : Component;` (memoized), wrap in `forwardRef` + optional error boundary. (When demo-only `withoutFramerUI`/`withoutFramerBadge` are stripped, this can simply pass through `Component`.)

### `useRouteElementId` (`alias: wt`, `Dn` L1234) — 14 files / 14/14
- **Signature:** `useRouteElementId(elementId: string, routeId?: string): string`
- **Runtime:** Looks up `route.elements?.[elementId] ?? elementId` in the current route (or `routeId`). For example, in `/demos/city`, `useRouteElementId("vYBysdGqV")` returns `"main-container"`, `useRouteElementId("cFOavpQqM")` returns `"invite"`, etc. (`routes.json` contains every template's exact `elements` map!).
- **Shim:** Read an `AnchorElementsContext` (populated per template from `routes.json`'s `anchors` map) and return `anchors[elementId] ?? elementId`. This keeps `#invite`, `#location`, `#rsvp`, etc. anchor links working identically with Lenis `SmoothScroll`!

### `runTasksWithYield` (`alias: nt`, `F_` L12046) — 2 files / 2/14
- **Signature:** `runTasksWithYield(tasks: Array<() => unknown>, options: { priority?: string; signal?: AbortSignal }): Promise<PromiseSettledResult<unknown>[]>`
- **Runtime:** Iterates `tasks`, yielding to the main thread (`Fv` -> `scheduler.yield` / `scheduler.postTask` / `setTimeout(0)`) between tasks, catching sync/async rejections and returning `Promise.all(settledPromises)`. Used only inside page `loader` functions.
- **Shim:** `async (tasks) => Promise.allSettled(tasks.map((fn) => fn()))`.

### `useOverlayState` (`alias: St`, `qh` L10542) — *0 template files / 24 non-template*
- **Signature:** `useOverlayState({ blockDocumentScrolling = true, dismissWithEsc = false }?): readonly [boolean, (show: boolean) => Promise<void>]`
- **Runtime:** `useState(false)` + sets `document.documentElement.style.overflow = "hidden"` when open (removed on close/unmount via `frame.render`), and attaches `window` `keydown` listener for `"Escape"` when `dismissWithEsc` is true.

### `useRouter` (`alias: Tt`, `yn` L1161) — *0 template files / 18 non-template*
- **Signature:** `useRouter(): { routes?, currentRouteId?, navigate?, getRoute?, siteCanonicalURL?, preserveQueryParams? }`
- **Runtime:** `React.useContext(K_)`.

### Remaining 12 Template-Used APIs (Editor/Environment/Re-exports)

| API | Runtime Behavior (`pretty/framer.CkRZfaDr.mjs`) | Minimal Vite Shim |
|---|---|---|
| **`ControlType`** (`o` / `gS` L15800) | String enum (`Boolean: "boolean"`, `Number: "number"`, `String: "string"`, `Color: "color"`, `Enum: "enum"`, `SegmentedEnum: "segmentedenum"`, `File: "file"`, `Image: "image"`, `ResponsiveImage: "responsiveimage"`, `ComponentInstance: "componentinstance"`, `Slot: "slot"`, `Array: "array"`, `Object: "object"`, `Transition: "transition"`, `Link: "link"`, `Date: "date"`, `Font: "font"`, `Padding: "padding"`, `BorderRadius: "borderradius"`, `FusedNumber: "fusednumber"`, `EventHandler: "eventhandler"`, `MotionValue: "motionvalue"`, etc.) | Export full constant enum object (`38` keys) so `addPropertyControls(...)` expressions evaluate cleanly. |
| **`addPropertyControls`** (`D` / `Tl` L5905) | Attaches `component.propertyControls = controls` (editor inspector metadata). | `() => {}` (no-op). |
| **`useCustomCursors`** (`ft` / `nd` L7026) | Registers custom cursor components on cursor-host context `LC`. All 14 templates call `useCustomCursors({})`. | `() => {}` (no-op). |
| **`useIsOnFramerCanvas`** (`ht` / `ad` L7041) | `RenderTarget.current() === RenderTarget.canvas`. | `() => false`. |
| **`useIsStaticRenderer`** (`gt` / `Lo` L4171) | `RenderTarget.current() === "CANVAS" || RenderTarget.current() === "EXPORT"`. | `() => false`. |
| **`RenderTarget`** (`Pt` / `U` L358) | `{ canvas: "CANVAS", export: "EXPORT", thumbnail: "THUMBNAIL", preview: "PREVIEW", current: () => "PREVIEW", hasRestrictions: () => false }`. | Exact 7-line constant object. |
| **`useMetadata`** (`yt` / `ja` L3426) | Sets `document.title = meta.title || ""`, updates `<meta name="viewport">` in `useInsertionEffect`, updates `<meta name="robots">` in `useEffect`. | `useEffect(() => { if (meta?.title) document.title = meta.title; }, [meta?.title])`. |
| **`useIsInCurrentNavigationTarget`** (`mt` / `jc` L5293) | Reads navigation target context `tS` (used by `SlideShow` helper `useOnNavigationTargetChange`). | `() => true`. |
| **`Color`** *(unused export in `colorFromToken.js`)* | Framer legacy color parser/converter (`Color(str).toValue()`). Tree-shaken out of `framer.CkRZfaDr.mjs`. | Minimal `(c) => ({ toValue: () => String(c) })` stub. |
| **`MotionValue`** | Re-exported from `framer-motion` (`isMotionValue.js` checks `v instanceof MotionValue`). | `export { MotionValue } from "framer-motion"`. |
| **`motionValue`** | Re-exported from `framer-motion` (`useAutoMotionValue.js`). | `export { motionValue } from "framer-motion"`. |
| **`animate`** (`O` / `Pb` L14054) | Delegates to `framer-motion`'s `animate(from, to, transition)` (unless legacy Framer `Animatable`). | `export { animate } from "framer-motion"`. |

---

## Inline Scripts Reference (C5 — All 11 Inline `<script>` Elements per Template)

Extracted to `templates/<slug>/rebuild/inline/` for all 14 templates:

| File | Role | Needed in Vite App? |
|---|---|---|
| `framer-appear-animator-engine.js` | Pre-hydration WAAPI spring/tween appear engine (`window.animator`, 11.4 KB) | **No** (CSR `framer-motion` drives appear directly) |
| `framer-appear-handoff-no-preference.js` | `rAF` trigger calling `animator.animateAppearEffects(...)` | **No** (SSR-only handoff) |
| `__framer__appearAnimationsContent.json` | Per-template appear keyframes & springs per breakpoint hash | **Reference / verification oracle** (values are already in page `.js` sources) |
| `__framer__breakpoints.json` | Per-template breakpoint hashes & media queries | **Reference** (matches `breakpoints` + `variantClassNames` in page `.js`) |
| `framer-nested-links-prehydration.js` | Pre-hydration click/auxclick/Enter listener for `[data-nested-link]` | **No** (React `Link` handles it after mount) |
| `framer-preserve-url-params.js` | Propagates `location.search` to `a[data-framer-preserve-params]` | **No** (marketing attribution) |
| `framer-process-env-shim.js` | Sets `window.process.env.NODE_ENV = "production"` | **No** (Vite handles `NODE_ENV`) |
| `framer-editorbar-preload.js` | Modulepreloads `framer.com/edit/init.mjs` if localStorage flag set | **No** (Framer editor only) |
| `thirdparty-pixelflow.js` | PixelFlow analytics snippet | **No** (strip) |
| `thirdparty-gtag-init.js` | Google Analytics `gtag` init (`G-VCMPQ02N6E`) | **No** (strip) |
| `schema-org-website.json` | JSON-LD `schema.org/WebSite` metadata | **No** (strip) |

---

## Marked Uncertainties

1. **`withFX` `values` prop in `framer-motion@14.14.0`:** Confirmed in `framer.CkRZfaDr.mjs:16178` that Framer passes `values={g}` (an object of `MotionValue<number>`s) to `<motion.div>` so `framer-motion` animates `g` directly during `initial`→`animate` appear animations while `style` receives derived `useTransform` sums (`g.y + parallax.y`). We should verify in step 2 with a quick test under `framer-motion@14.14.0` that `<motion.div values={g} style={{ y: summedY }} initial={...} animate={...} />` still animates `g` identically (if `framer-motion@14` renamed or restricted the internal `values` prop, our `withFX` shim can trivially drive `g` with `animate(g[k], target[k], transition)` in `useEffect` — which is literally what `iu`/`ru` already does when `__smartComponentFX` is true!).
2. **`RichText` `effect` prop usage in templates:** We documented the full `Wg`/`Bg`/`Kg` tokenization engine from `framer.CkRZfaDr.mjs`, though we have not yet audited whether any of the 14 templates pass `effect` to `RichText` (most template animations use `withFX` / `withOptimizedAppearEffect` on wrapper elements).
3. **`Image` `lightbox` prop:** `Image` is wrapped in `Og` lightbox HOC in `framer.CkRZfaDr.mjs`; not audited whether any of the 14 templates pass `lightbox` (unlikely on wedding invites, easy to add if found in Step 2).
4. **35 unmapped internal exports in `framer.CkRZfaDr.mjs`:** These are internal runtime/router/SSR helpers imported by `script_main.dJOktoGP.mjs` and `chunk.B3RYC8bk.DezYUlkx.mjs` (e.g. `XD` = Rolldown `init_framer`, `Vh` = `rewriteBreakpoints`, `SC` = `setFeatureFlags`, `Bp` = `PageRoot`, `ha` = `matchRoute`, `nt` = `injectCSSRule`, `Ut`/`Xt` = base CSS arrays). None are imported by any template page or component source.
