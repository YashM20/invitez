/**
 * One shared IntersectionObserver pool and one shared scroll/resize listener for the whole page.
 * Components subscribe here instead of creating their own observers or listeners.
 */

type InViewCallback = (entry: IntersectionObserverEntry) => void;

interface Pool {
  observer: IntersectionObserver;
  callbacks: Map<Element, Set<InViewCallback>>;
}

const pools = new Map<string, Pool>();

export interface ObserveOptions {
  rootMargin?: string;
  threshold?: number;
}

/** Observe `el` with a pooled observer (one per rootMargin/threshold pair). Returns unobserve. */
export function observeInView(
  el: Element,
  cb: InViewCallback,
  opts: ObserveOptions = {},
): () => void {
  const rootMargin = opts.rootMargin ?? "0px";
  const threshold = opts.threshold ?? 0;
  const key = `${rootMargin}|${threshold}`;
  let pool = pools.get(key);
  if (!pool) {
    const callbacks = new Map<Element, Set<InViewCallback>>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) callbacks.get(entry.target)?.forEach((fn) => fn(entry));
      },
      { rootMargin, threshold },
    );
    pool = { observer, callbacks };
    pools.set(key, pool);
  }
  const { observer, callbacks } = pool;
  let set = callbacks.get(el);
  if (!set) {
    set = new Set();
    callbacks.set(el, set);
    observer.observe(el);
  }
  set.add(cb);
  return () => {
    const current = callbacks.get(el);
    if (!current) return;
    current.delete(cb);
    if (current.size === 0) {
      callbacks.delete(el);
      observer.unobserve(el);
    }
  };
}

// ───────────────────────────── scroll ─────────────────────────────

type FrameCallback = () => void;

const frameSubscribers = new Set<FrameCallback>();
let frameQueued = false;
let listening = false;

function flush() {
  frameQueued = false;
  frameSubscribers.forEach((fn) => fn());
}

function onScrollOrResize() {
  if (frameQueued) return;
  frameQueued = true;
  requestAnimationFrame(flush);
}

/**
 * Called at most once per frame after a scroll or resize. Read layout only (getBoundingClientRect)
 * and write CSS variables / transforms; never set React state per frame.
 */
export function subscribeScroll(cb: FrameCallback): () => void {
  frameSubscribers.add(cb);
  if (!listening) {
    listening = true;
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
  }
  return () => {
    frameSubscribers.delete(cb);
    if (frameSubscribers.size === 0 && listening) {
      listening = false;
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    }
  };
}

/** Queue one hub frame now (e.g. right after mount) so subscribers paint their first value. */
export function requestHubFrame(): void {
  onScrollOrResize();
}

let scrollTimelineSupport: boolean | undefined;

/** Native CSS scroll-driven animations (`animation-timeline: view()`). */
export function supportsScrollTimeline(): boolean {
  if (scrollTimelineSupport === undefined) {
    scrollTimelineSupport =
      typeof CSS !== "undefined" &&
      typeof CSS.supports === "function" &&
      CSS.supports("animation-timeline: view()");
  }
  return scrollTimelineSupport;
}
