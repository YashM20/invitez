import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";
import { observeInView, supportsScrollTimeline } from "./hub";

export type RevealEffect = "fade" | "rise" | "scale" | "clip";

export interface RevealProps {
  children: ReactNode;
  /** Element to render. Default `div`. */
  as?: ElementType;
  effect?: RevealEffect;
  /** Fallback-path delay in ms (the CSS timeline path is scroll-linked, so it has no delay). */
  delay?: number;
  /**
   * `scroll` (default): native `animation-timeline: view()`, scrubbed by scroll and reversible;
   * falls back to `once` where unsupported. `once`: IntersectionObserver, plays once on entry.
   */
  mode?: "scroll" | "once";
  className?: string;
  style?: CSSProperties;
  id?: string;
}

/**
 * Section entrance. Compositor-only (opacity/transform/clip-path). Reduced motion: shown at rest.
 * Styling hooks: `.oc-reveal[data-effect]`, `[data-revealed]`, and the CSS variables
 * `--oc-reveal-distance` (default 24px) and `--oc-reveal-duration` (default 700ms).
 */
export function Reveal({
  children,
  as: Tag = "div",
  effect = "rise",
  delay = 0,
  mode = "scroll",
  className,
  style,
  id,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const native = mode === "scroll" && supportsScrollTimeline();

  useEffect(() => {
    const el = ref.current;
    if (!el || native) return;
    const stop = observeInView(
      el,
      (entry) => {
        if (!entry.isIntersecting) return;
        el.dataset.revealed = "";
        stop();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    return stop;
  }, [native]);

  return (
    <Tag
      ref={ref}
      id={id}
      className={className ? `oc-reveal ${className}` : "oc-reveal"}
      data-effect={effect}
      data-mode={native ? "scroll" : "once"}
      style={delay ? ({ ...style, "--oc-reveal-delay": `${delay}ms` } as CSSProperties) : style}
    >
      {children}
    </Tag>
  );
}
