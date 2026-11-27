import { useRef, type CSSProperties, type ElementType, type ReactNode } from "react";
import { useLoopPause } from "./hooks";

export interface LoopZoneProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  /** Extra margin before pausing. Default "10% 0px". */
  rootMargin?: string;
}

/**
 * Wrap idle loops (CSS animations) in a LoopZone: they pause while the zone is off-screen.
 * Reduced motion is the template's job: gate loops with
 * `@media (prefers-reduced-motion: no-preference)` in its CSS.
 */
export function LoopZone({
  children,
  as: Tag = "div",
  className,
  style,
  rootMargin,
}: LoopZoneProps) {
  const ref = useRef<HTMLElement>(null);
  useLoopPause(ref, rootMargin);
  return (
    <Tag ref={ref} className={className} style={style}>
      {children}
    </Tag>
  );
}
