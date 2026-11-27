/**
 * Rann's shared reveal grammar: a patch slides in 24 px and a running stitch outlines it.
 * One IntersectionObserver hub (core) flips `data-in` once; CSS does the rest (compositor-only,
 * except the stitch outline's short stroke draw). Reduced motion: shown at rest.
 */
import {
  useEffect,
  useId,
  useRef,
  type CSSProperties,
  type ElementType,
  type ReactNode,
  type RefObject,
} from "react";
import { observeInView } from "../core";

/** Sets `data-in` on the element the first time it enters the viewport. */
export function useEntered<T extends HTMLElement | SVGElement>(
  ref: RefObject<T | null>,
  margin = "-12%",
): void {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const stop = observeInView(
      el,
      (entry) => {
        if (!entry.isIntersecting) return;
        el.dataset.in = "";
        stop();
      },
      { rootMargin: `0px 0px ${margin} 0px` },
    );
    return stop;
  }, [ref, margin]);
}

/** A running-stitch outline that draws itself around its parent when the parent gets `data-in`. */
export function StitchFrame({ radius = 18, inset = 8 }: { radius?: number; inset?: number }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      className="rs-frame"
      aria-hidden="true"
      style={{ "--inset": `${inset}px` } as CSSProperties}
    >
      <defs>
        <mask id={`m${id}`}>
          <rect className="rs-frame__draw" x="1.5" y="1.5" rx={radius} pathLength={100} />
        </mask>
      </defs>
      <rect className="rs-frame__thread" x="1.5" y="1.5" rx={radius} mask={`url(#m${id})`} />
    </svg>
  );
}

/** A section patch: slides in and gets stitched round. `delay` staggers siblings (ms). */
export function Patch({
  as: Tag = "div",
  className,
  children,
  delay = 0,
  frame = true,
  radius,
  style,
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  delay?: number;
  frame?: boolean;
  radius?: number;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLElement>(null);
  useEntered(ref);
  return (
    <Tag
      ref={ref}
      className={className ? `rs-patch ${className}` : "rs-patch"}
      style={{ "--delay": `${delay}ms`, ...style } as CSSProperties}
    >
      {children}
      {frame && <StitchFrame radius={radius} />}
    </Tag>
  );
}

/** Section heading: kicker, title, running-stitch rule; enters as one unit. */
export function SectionHead({
  kicker,
  title,
  kickerLang,
  titleLang,
}: {
  kicker?: string;
  title: string;
  kickerLang?: Record<string, string | undefined>;
  titleLang?: Record<string, string | undefined>;
}) {
  const ref = useRef<HTMLElement>(null);
  useEntered(ref);
  return (
    <header ref={ref} className="rs-head">
      {kicker && (
        <p className="rann-kicker" {...kickerLang}>
          {kicker}
        </p>
      )}
      <h2 className="rann-h2" {...titleLang}>
        {title}
      </h2>
      <span className="rann-stitch-rule" aria-hidden="true" />
    </header>
  );
}
