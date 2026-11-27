/**
 * First paint for `/o/<slug>`: page background + the couple's names before any JS runs, then a
 * hand-off to the template. Data: ./first-paint.json. The inline scripts that draw it are injected
 * into index.html by ./build/first-paint-plugin.ts; this module is the runtime side (tiny: it is
 * imported by src/router.tsx, i.e. the app entry).
 */
import data from "./first-paint.json";

export interface FirstPaintPreload {
  as: "image" | "font" | "style";
  href?: string;
  type?: string;
  imagesrcset?: string;
  imagesizes?: string;
}

export interface FirstPaint {
  background: string;
  color: string;
  colorScheme: "dark" | "light";
  /** CSS `font` shorthand for the names (system fonts only: nothing to download). */
  font: string;
  title: string;
  preload: FirstPaintPreload[];
}

/** Validates first-paint.json (fail loud at build and in tests). */
export function validateFirstPaints(raw: unknown): Record<string, FirstPaint> {
  const templates = (raw as { templates?: unknown })?.templates;
  if (typeof templates !== "object" || templates === null) {
    throw new Error("[originals/first-paint] first-paint.json needs a `templates` object");
  }
  for (const [slug, value] of Object.entries(templates)) {
    const p = value as Partial<FirstPaint>;
    for (const key of ["background", "color", "font", "title"] as const) {
      if (typeof p[key] !== "string" || p[key] === "") {
        throw new Error(`[originals/first-paint] ${slug}.${key} must be a non-empty string`);
      }
    }
    if (p.background && /^(#fff(fff)?|white)$/i.test(p.background.trim())) {
      throw new Error(`[originals/first-paint] ${slug}.background must not be white`);
    }
    if (p.colorScheme !== "dark" && p.colorScheme !== "light") {
      throw new Error(`[originals/first-paint] ${slug}.colorScheme must be "dark" or "light"`);
    }
    if (!Array.isArray(p.preload))
      throw new Error(`[originals/first-paint] ${slug}.preload must be an array`);
  }
  return templates as Record<string, FirstPaint>;
}

export const FIRST_PAINTS: Record<string, FirstPaint> = validateFirstPaints(data);

/** Background for `/o/<slug>` while it loads. Never white: unknown slugs get near-black. */
export function firstPaintBackground(slug: string): string {
  return FIRST_PAINTS[slug]?.background ?? "#111";
}

export const FIRST_PAINT_ID = "oc-first-paint";

/**
 * Pins `<html>`/`<body>` to the template's background while the route is mounted (so nothing
 * flashes white between chunks) and restores the previous values on unmount.
 */
export function pinPageBackground(slug: string): () => void {
  const html = document.documentElement;
  const body = document.body;
  const prev = [html.style.background, body.style.background, html.style.colorScheme];
  const paint = FIRST_PAINTS[slug];
  html.style.background = firstPaintBackground(slug);
  body.style.background = firstPaintBackground(slug);
  if (paint) html.style.colorScheme = paint.colorScheme;
  return () => {
    [html.style.background, body.style.background, html.style.colorScheme] = prev;
  };
}

/** Fades out and removes the static first paint once the template has committed. */
export function handOffFirstPaint(): void {
  const el = document.getElementById(FIRST_PAINT_ID);
  if (!el) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    el.remove();
    return;
  }
  el.style.pointerEvents = "none";
  el.style.opacity = "0";
  const done = () => el.remove();
  el.addEventListener("transitionend", done, { once: true });
  window.setTimeout(done, 700);
}
