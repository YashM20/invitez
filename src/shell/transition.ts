/**
 * Ephemeral in-memory navigation handoff between Gallery and TemplateFrame.
 *
 * Ensures that:
 * 1. Navigating from a gallery card plays a fast, non-blocking fade on `/t/<slug>`
 *    without delaying the template's own mount or on-load intro timeline.
 * 2. Cold loads of `/t/<slug>` (including visual verification captures) render at
 *    full opacity from frame 0 with zero shell transition delay.
 */

const HANDOFF_TTL_MS = 1500;

let pendingSlug: string | null = null;
let pendingAt = 0;

export function markGalleryNavigation(slug: string): void {
  pendingSlug = slug;
  pendingAt = Date.now();
}

export function consumeGalleryNavigation(slug: string): boolean {
  if (pendingSlug !== slug) return false;
  const fresh = Date.now() - pendingAt <= HANDOFF_TTL_MS;
  pendingSlug = null;
  pendingAt = 0;
  return fresh;
}

export const SHELL_EASE_OUT_EXPO: readonly [number, number, number, number] = [0.16, 1, 0.3, 1];
