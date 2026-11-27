import { useEffect, useState, useSyncExternalStore, type RefObject } from "react";
import { observeInView, requestHubFrame, subscribeScroll, type ObserveOptions } from "./hub";

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReduced(cb: () => void) {
  const mql = window.matchMedia(REDUCED_QUERY);
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
}

/** Live `prefers-reduced-motion: reduce`. Server/test default: false. */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => false,
  );
}

export interface UseInViewOptions extends ObserveOptions {
  /** Stop observing after the first entry (default false). */
  once?: boolean;
}

/** True while `ref` intersects the viewport (pooled observer from the hub). */
export function useInView(ref: RefObject<Element | null>, opts: UseInViewOptions = {}): boolean {
  const [inView, setInView] = useState(false);
  const { once = false, rootMargin, threshold } = opts;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let stop: (() => void) | undefined;
    stop = observeInView(
      el,
      (entry) => {
        setInView(entry.isIntersecting);
        if (once && entry.isIntersecting) stop?.();
      },
      { rootMargin, threshold },
    );
    return () => stop?.();
  }, [ref, once, rootMargin, threshold]);
  return inView;
}

export interface UseScrollProgressOptions {
  /**
   * `cover` (default): 0 when the element's top meets the viewport bottom, 1 when its bottom meets
   * the viewport top (same as CSS `view()`). `contain`: 0 when its top meets the viewport top, 1
   * when its bottom meets the viewport bottom (for pinned/sticky stages taller than the screen).
   */
  range?: "cover" | "contain";
  /** CSS custom property written on the element. Default `--p`; pass null to skip. */
  cssVar?: string | null;
  /** Called with the progress (0..1) at most once per frame. Do not set React state per frame. */
  onProgress?: (progress: number) => void;
}

/**
 * Writes the element's scroll progress into a CSS variable (default `--p`) while it is near the
 * viewport. The JS fallback for `animation-timeline`; prefer CSS scroll timelines when supported.
 */
export function useScrollProgress(
  ref: RefObject<HTMLElement | null>,
  opts: UseScrollProgressOptions = {},
): void {
  const { range = "cover", cssVar = "--p", onProgress } = opts;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let unsubscribeScroll: (() => void) | undefined;
    let last = -1;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const raw =
        range === "cover"
          ? (vh - rect.top) / (vh + rect.height)
          : rect.height <= vh
            ? rect.top <= 0
              ? 1
              : 0
            : -rect.top / (rect.height - vh);
      const p = Math.min(1, Math.max(0, raw));
      if (p === last) return;
      last = p;
      if (cssVar) el.style.setProperty(cssVar, p.toFixed(4));
      onProgress?.(p);
    };
    const stopObserving = observeInView(
      el,
      (entry) => {
        if (entry.isIntersecting && !unsubscribeScroll) {
          unsubscribeScroll = subscribeScroll(update);
          requestHubFrame();
        } else if (!entry.isIntersecting && unsubscribeScroll) {
          update(); // settle at 0 or 1 on the way out
          unsubscribeScroll();
          unsubscribeScroll = undefined;
        }
      },
      { rootMargin: "20% 0px" },
    );
    return () => {
      stopObserving();
      unsubscribeScroll?.();
    };
  }, [ref, range, cssVar, onProgress]);
}

/**
 * Pauses CSS animations inside `ref` while it is off-screen by toggling `data-offscreen`; core CSS
 * sets `animation-play-state: paused` on the element and its descendants. Use for idle loops.
 */
export function useLoopPause(ref: RefObject<HTMLElement | null>, rootMargin = "10% 0px"): void {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.dataset.offscreen = "";
    return observeInView(
      el,
      (entry) => {
        if (entry.isIntersecting) delete el.dataset.offscreen;
        else el.dataset.offscreen = "";
      },
      { rootMargin },
    );
  }, [ref, rootMargin]);
}
