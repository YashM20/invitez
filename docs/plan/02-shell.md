# 02 — App Shell

Minimal, near-monochrome archival shell around the 14 recreated wedding-invite templates, built to [`DESIGN.md`](../../DESIGN.md) §2.

## What Was Built

- **Gallery (`/`)** — [`src/shell/Gallery.tsx`](../../src/shell/Gallery.tsx): responsive 1 / 2 / 3-column grid of all 14 templates (`ayodhya`, `beach`, `city`, `city-2`, `city-3`, `laavan`, `meenaya`, `meenaya-2`, `mountain`, `raabta`, `raabta-2`, `savethedate-city2`, `thalassa`, `whimsical`), displaying cover art, name, and category (`Hindu`, `Sikh`, `South-Indian`, `Muslim`, `Christian`, `Save the date`). Includes category filtering with tabular item counts, a `Last viewed` resume link and card indicator, global mute toggle, motion-preference cycler (`Auto` / `Reduced` / `Full`), hover/press micro-states, and keyboard focus rings.
- **Cover pipeline** — [`scripts/shell-covers.ts`](../../scripts/shell-covers.ts): reads the 14 desktop CMS cover PNGs from `research/missingpieceinvites/site/_shared/assets/cms-covers/` (mapping `save-the-date-city-2-desktop.png` → `savethedate-city2`), resizes them with `sharp` to `480×312` and `960×624` (`fit: "cover"`), and emits AVIF (`quality: 56`) + WebP (`quality: 80`) into `public/shell/covers/` (56 files: **1.33 MB** total AVIF, **2.02 MB** total WebP). Cards render `<picture>` with explicit `width={960}` / `height={624}` and `aspect-[960/624]` for zero CLS; the first 6 cards (2 desktop rows) load eagerly (first 3 with `fetchPriority="high"`) and cards 7–14 load lazily.
- **Template frame (`/t/<slug>`)** — [`src/shell/TemplateFrame.tsx`](../../src/shell/TemplateFrame.tsx): mounts the lazy template component with zero chrome over the page except a quiet floating bottom-left toolbar pill (`← Gallery` + global `Mute` toggle). Supports `?chrome=0` (or `?bare=1`) and carries `data-shell-chrome="floating"` so `scripts/verify.ts` can hide shell chrome during pixel-diff captures.
- **Design tokens & scoped styles** — [`src/styles/shell.css`](../../src/styles/shell.css): single source of truth for Tailwind v4 `@theme` tokens (warm off-white `--color-shell-bg: #f7f5f0`, surface `#fdfcfa`, ink `#191816`, muted `#625e57`, hairline borders `#e3dfd6`, single warm accent `#8c4a2f`, container radii ≤ `12px`, tabular numerals, heading weight `560` with `-0.02em` tracking, `--ease-shell-expo`, `150–180ms` press/hover timings). All custom rules are scoped under `.shell-root` or `.shell-floating` so nothing bleeds into Framer template styles. Zero raw hex values exist in `src/shell/**`.
- **Prefetch hook** — `GalleryProps` accepts an optional `onPrefetch?: (slug: string) => void` callback triggered once per slug on card `onMouseEnter`, `onPointerEnter`, and `onFocus`. `src/router.tsx` does not yet expose a chunk prefetcher, so the router was left untouched and the hook is noted in [`STATUS.md`](STATUS.md) for the build lead to pass through once lazy loaders are expanded.

## `ui-sdk.dev` Usage

Installed `@ui-sdk/core@0.1.0-beta.16` and `@ui-sdk/react@0.1.0-beta.16` via `bun add`.

| Primitive                                                     | Import                    | Where used                                                               | Why                                                                                                                                                   |
| ------------------------------------------------------------- | ------------------------- | ------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ToggleGroup`, `Toggle`                                       | `@ui-sdk/react/toggle`    | Gallery category filter bar                                              | Single-selection filter (`deselectable={false}`) with roving tabindex (one tab stop + ArrowLeft/ArrowRight/Home/End) and `data-pressed` styling hooks |
| `Toggle`, `ToggleIcon`                                        | `@ui-sdk/react/toggle`    | Global mute control in Gallery header and TemplateFrame floating pill    | Native button with managed `aria-pressed`, `data-pressed`, and screen-reader-hidden `ToggleIcon`                                                      |
| `Toolbar`, `ToolbarButton`, `ToolbarLink`, `ToolbarSeparator` | `@ui-sdk/react/toolbar`   | Gallery header preference controls and `/t/<slug>` floating control pill | WAI-ARIA toolbar pattern: one tab stop with arrow-key navigation across links, buttons, and nested toggles                                            |
| `Separator`                                                   | `@ui-sdk/react/separator` | Hairline divider between Gallery header and filter/grid                  | Semantic `role="separator"` with `data-orientation`                                                                                                   |
| `Button`                                                      | `@ui-sdk/react/button`    | Back-to-gallery action on 404 and unported-template states               | Renders semantic `<a>` via `render={<a href="/" />}` while preserving button behavior and `data-slot="button"` styling                                |

**Intentionally omitted:** `@ui-sdk/react/tooltip` and popover primitives were not imported. All shell controls use concise visible text labels (`Sound` / `Muted`, `Motion: Auto`, `Gallery`, `Mute`), which work equally well on touch devices and keep the popup positioning layer out of the initial JS bundle.

## Store Contract (`src/shell/store.ts`)

Persisted to `localStorage` under key `"invitez-shell-v1"` (version `1`) with a safe storage wrapper that ignores private-browsing/quota errors.

```ts
export type ReducedMotionOverride = "system" | "reduce" | "no-preference";

export interface ShellState {
  muted: boolean;
  reducedMotionOverride: ReducedMotionOverride;
  lastViewed: string | null;
  lastViewedSlug: string | null; // backward-compatible alias kept in sync with lastViewed
  setMuted: (muted: boolean) => void;
  toggleMuted: () => void;
  setReducedMotionOverride: (mode: ReducedMotionOverride) => void;
  setLastViewed: (slug: string | null) => void;
  setLastViewedSlug: (slug: string | null) => void;
}
```

### Integration Contract for Ported Template `Audio` Modules

Ported `Audio` code components (and any React or imperative audio controller) should read and subscribe to `muted` from [`src/shell/store.ts`](../../src/shell/store.ts):

1. **Inside React components:**
   ```ts
   import { useShellStore } from "../shell/store";
   const muted = useShellStore((s) => s.muted);
   ```
2. **Outside React / imperative audio callbacks:**
   ```ts
   import { getShellMuted, subscribeShellMuted } from "../shell/store";

   audioEl.muted = getShellMuted();
   const unsubscribe = subscribeShellMuted((muted) => {
     audioEl.muted = muted;
   });
   ```
3. **Reduced motion helpers:** `useEffectiveReducedMotion()` resolves `reducedMotionOverride` against `prefers-reduced-motion: reduce`, and `useMotionConfigMode()` maps it to `motion/react`'s `<MotionConfig reducedMotion="user" | "always" | "never">`.

The store holds shell preferences only and never stores template content.

## Transition Approach

We evaluated a `motion.dev` shared-element (`layoutId`) card-to-template transition and chose a **fast, non-blocking opacity fade** instead:

1. Every template runs an exact on-load intro timeline starting at `t = 0 ms` (rising lanterns, hero name spring appear, car drive-in, sky cross-fade) that is verified every 100 ms against reference captures. A `layoutId` transition or `AnimatePresence mode="wait"` would either delay template mount or require injecting `layoutId` props into ported Framer hero DOM.
2. Wrapping a template in any element with a CSS `transform` creates a new containing block and breaks `position: fixed` / sticky behavior inside Framer templates.
3. [`src/shell/transition.ts`](../../src/shell/transition.ts) records an ephemeral in-memory handoff when a user clicks a gallery card (`markGalleryNavigation(slug)`). When `TemplateFrame` mounts from a gallery click (and reduced motion is off), it mounts `<TemplateComponent />` immediately at `t = 0` inside an opacity-only `<m.div>` (`opacity: 0 → 1`, `200 ms`, `cubic-bezier(0.16, 1, 0.3, 1)`). Cold loads of `/t/<slug>` (refresh, deep link, or `scripts/verify.ts`) bypass the wrapper completely and paint at `opacity: 1` from frame 0.

## Bundle & Performance Notes

Measured from `vite build` + `Bun.build` breakdown:

- **Shell source only (`src/shell/**`):** `11.1 KB` raw / **`3.6 KB` gz**
- **Shell + `@ui-sdk/{react,core}` primitives:** `74.7 KB` raw / **`27.1 KB` gz**
- **Shell + `@ui-sdk` + `zustand` + `motion/react` (`LazyMotion` + `domAnimation`):** `168.7 KB` raw / **`63.2 KB` gz**
- **Shell CSS (`dist/assets/index-*.css`):** `23.89 KB` raw / **`5.10 KB` gz**
- **Template isolation:** Verified via Playwright network trace that loading `/` requests **zero** template JS or CSS chunks (`city` stays in its own lazy chunk at `69.42 KB` gz + `9.00 KB` gz CSS).

## Gallery Screenshots

### Desktop (1440 px)

![Gallery at 1440px](./img/gallery-1440.png)

### Mobile (390 px)

![Gallery at 390px](./img/gallery-390.png)
