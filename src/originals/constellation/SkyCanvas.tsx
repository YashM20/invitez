import { useEffect, useRef, type RefObject } from "react";
import { observeInView, usePrefersReducedMotion } from "../core";
import type { CoupleSky } from "./seed";
import { createSkyRenderer, type SkyRenderer } from "./skyShader";

const MAX_DPR = 1.5;

export interface SkyCanvasProps {
  sky: CoupleSky;
  /** Mutable scroll merge progress (0..1) read per frame without React re-renders. */
  mergeRef: RefObject<number>;
  /** Whether the Gate has opened and the intro should play. */
  opened: boolean;
  /** Optional class name. */
  className?: string;
}

/**
 * Real-time night sky canvas (WebGL2 with Canvas2D fallback).
 * - Capped DPR (≤ 1.5) for budget mobile GPUs.
 * - Pauses automatically when off-screen or when the browser tab is hidden.
 * - Renders a single static sky frame under `prefers-reduced-motion: reduce`.
 */
export function SkyCanvas({ sky, mergeRef, opened, className }: SkyCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();
  const openedRef = useRef(opened);
  const openedAtRef = useRef<number | null>(null);
  const syncLoopRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    openedRef.current = opened;
    if (opened && openedAtRef.current === null) {
      openedAtRef.current = performance.now();
    }
    syncLoopRef.current?.();
  }, [opened]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: SkyRenderer | null = createSkyRenderer(canvas, sky);
    let raf = 0;
    let inView = true;
    let hidden = typeof document !== "undefined" ? document.hidden : false;
    const tStart = performance.now();

    const measure = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      renderer?.resize(rect.width || window.innerWidth, rect.height || window.innerHeight, dpr);
    };

    const renderFrame = (now: number) => {
      if (!renderer) return;
      const introElapsed = openedAtRef.current === null ? 0 : (now - openedAtRef.current) / 2400;
      const intro = reduced
        ? openedAtRef.current === null
          ? 0.35
          : 1
        : Math.min(
            1,
            Math.max(0.28, openedAtRef.current === null ? 0.28 : 0.28 + introElapsed * 0.72),
          );
      const timeSec = reduced ? 0 : (now - tStart) / 1000;
      renderer.render({
        timeSec,
        merge: mergeRef.current ?? 0,
        intro,
      });
    };

    const tick = (now: number) => {
      if (!openedRef.current || !inView || hidden || reduced) {
        raf = 0;
        return;
      }
      renderFrame(now);
      raf = requestAnimationFrame(tick);
    };

    const syncLoop = () => {
      if (!openedRef.current || reduced) {
        if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
        renderFrame(performance.now());
        return;
      }
      if (inView && !hidden && !raf) {
        raf = requestAnimationFrame(tick);
      } else if ((!inView || hidden) && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    syncLoopRef.current = syncLoop;

    measure();
    renderFrame(performance.now());
    syncLoop();

    const ro = new ResizeObserver(() => {
      measure();
      renderFrame(performance.now());
    });
    ro.observe(canvas);

    const stopObserve = observeInView(
      canvas,
      (entry) => {
        inView = entry.isIntersecting;
        syncLoop();
      },
      { rootMargin: "15% 0px" },
    );

    const onVisibility = () => {
      hidden = document.hidden;
      syncLoop();
    };
    document.addEventListener("visibilitychange", onVisibility);

    // Handle WebGL context loss gracefully by falling back to Canvas2D.
    const onContextLost = (e: Event) => {
      e.preventDefault();
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      renderer?.destroy();
      renderer = createSkyRenderer(canvas, sky, true);
      measure();
      renderFrame(performance.now());
      syncLoop();
    };
    canvas.addEventListener("webglcontextlost", onContextLost);

    return () => {
      syncLoopRef.current = null;
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      stopObserve();
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      renderer?.destroy();
      renderer = null;
    };
  }, [sky, mergeRef, reduced]);

  // Under reduced motion, redraw on discrete scroll changes so the merged sky still updates.
  useEffect(() => {
    if (!reduced) return;
    const onScroll = () => syncLoopRef.current?.();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reduced]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" data-sky-canvas="" />;
}
