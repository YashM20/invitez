import { startTransition, useEffect, useRef, useState } from "react";
import type { RefObject } from "react";

export interface EffectLifecycleOptions {
  /** Manually pause animation (e.g. from lab harness or reduced-motion override). */
  paused?: boolean;
  /** Default width before first ResizeObserver measurement. */
  defaultWidth?: number;
  /** Default height before first ResizeObserver measurement. */
  defaultHeight?: number;
}

export interface EffectLifecycleState {
  width: number;
  height: number;
  dpr: number;
  isInViewport: boolean;
  isPageVisible: boolean;
  prefersReducedMotion: boolean;
  /** True only when on-screen, tab is visible, motion is allowed, and not paused. */
  isActive: boolean;
}

function readDpr(): number {
  if (typeof window === "undefined") return 1;
  return Math.max(1, Math.min(3, window.devicePixelRatio || 1));
}

function readReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function readPageVisible(): boolean {
  if (typeof document === "undefined") return true;
  return document.visibilityState !== "hidden";
}

/**
 * Shared lifecycle controller for GPU/Canvas2D effects:
 * - Tracks container CSS dimensions via ResizeObserver + window resize
 * - Tracks devicePixelRatio clamped to [1, 3] (matching original ParticlesBackground_1)
 * - Tracks off-screen visibility via IntersectionObserver
 * - Tracks tab visibility via visibilitychange
 * - Tracks prefers-reduced-motion media query
 */
export function useEffectLifecycle(
  containerRef: RefObject<HTMLElement | null>,
  options: EffectLifecycleOptions = {},
): EffectLifecycleState {
  const { paused = false, defaultWidth = 800, defaultHeight = 600 } = options;

  const [dimensions, setDimensions] = useState({
    width: defaultWidth,
    height: defaultHeight,
  });
  const [dpr, setDpr] = useState<number>(readDpr);
  const [isInViewport, setIsInViewport] = useState(true);
  const [isPageVisible, setIsPageVisible] = useState<boolean>(readPageVisible);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(readReducedMotion);

  const dimsRef = useRef(dimensions);

  // Measure container size + DPR
  useEffect(() => {
    if (typeof window === "undefined") return;
    const el = containerRef.current;
    if (!el) return;

    let pendingWidth = 0;
    let pendingHeight = 0;
    let resizeRaf = 0;

    const applyResize = () => {
      resizeRaf = 0;
      const width = Math.max(1, Math.round(pendingWidth));
      const height = Math.max(1, Math.round(pendingHeight));
      const prev = dimsRef.current;
      if (prev.width === width && prev.height === height) return;
      dimsRef.current = { width, height };
      startTransition(() => setDimensions({ width, height }));
    };

    const scheduleResize = () => {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(applyResize);
    };

    const updateFromElement = () => {
      const target = containerRef.current;
      if (!target) return;
      const rect = target.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        pendingWidth = rect.width;
        pendingHeight = rect.height;
        scheduleResize();
      }
    };

    const updateDpr = () => {
      const next = readDpr();
      setDpr((prev) => (prev === next ? prev : next));
      updateFromElement();
    };

    updateDpr();
    updateFromElement();

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(updateFromElement);
      ro.observe(el);
    }

    // Listen for DPR changes (moving window across monitors / browser zoom)
    let dprMql: MediaQueryList | null = null;
    const bindDprListener = () => {
      if (dprMql) {
        dprMql.removeEventListener("change", onDprMediaChange);
      }
      if (typeof window.matchMedia === "function") {
        dprMql = window.matchMedia(`(resolution: ${window.devicePixelRatio || 1}dppx)`);
        dprMql.addEventListener("change", onDprMediaChange);
      }
    };
    const onDprMediaChange = () => {
      updateDpr();
      bindDprListener();
    };
    bindDprListener();

    window.addEventListener("resize", updateFromElement);
    window.addEventListener("orientationchange", updateDpr);

    return () => {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      if (ro) ro.disconnect();
      if (dprMql) dprMql.removeEventListener("change", onDprMediaChange);
      window.removeEventListener("resize", updateFromElement);
      window.removeEventListener("orientationchange", updateDpr);
    };
  }, [containerRef]);

  // Pause when off-screen via IntersectionObserver
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const el = containerRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsInViewport(entry.isIntersecting);
        }
      },
      { threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [containerRef]);

  // Pause when tab is hidden
  useEffect(() => {
    if (typeof document === "undefined") return;
    const onVisibility = () => {
      setIsPageVisible(document.visibilityState !== "hidden");
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Honour prefers-reduced-motion
  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    setPrefersReducedMotion(mql.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  const isActive = isInViewport && isPageVisible && !prefersReducedMotion && !paused;

  return {
    width: dimensions.width,
    height: dimensions.height,
    dpr,
    isInViewport,
    isPageVisible,
    prefersReducedMotion,
    isActive,
  };
}
