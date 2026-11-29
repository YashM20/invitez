/** Shared editorial primitives for Monogram sections. */
import type { ReactNode } from "react";
import { Reveal, langAttrs, useInvite, type Localized } from "../core";

export function SectionHead({
  id,
  kicker,
  heading,
  lead,
  align = "start",
}: {
  id: string;
  kicker: Localized;
  heading: Localized | string;
  lead?: Localized | string;
  align?: "start" | "center";
}) {
  const { t, lang } = useInvite();
  const text = (v: Localized | string) => (typeof v === "string" ? v : t(v));
  return (
    <Reveal
      effect="rise"
      mode="once"
      className={align === "center" ? "mg-head mg-head--center" : "mg-head"}
    >
      <p className="mg-kicker" {...langAttrs(lang)}>
        {t(kicker)}
      </p>
      <h2 id={id} className="mg-heading" {...langAttrs(lang)}>
        {text(heading)}
      </h2>
      {lead && (
        <p className="mg-lead" {...langAttrs(lang)}>
          {text(lead)}
        </p>
      )}
    </Reveal>
  );
}

/** Photo wipe entrance: clip-path inset(8% 0 0 0) → inset(0), 650 ms. */
export function Wipe({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <Reveal effect="clip" mode="once" className={className ? `mg-wipe ${className}` : "mg-wipe"}>
      {children}
    </Reveal>
  );
}

/** Rise entrance for type: 12 px, 650 ms. */
export function Rise({
  children,
  className,
  delay,
  as,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "article" | "li";
}) {
  return (
    <Reveal
      effect="rise"
      mode="once"
      as={as}
      delay={delay}
      className={className ? `mg-rise ${className}` : "mg-rise"}
    >
      {children}
    </Reveal>
  );
}

/** Pad a 1-based index to "01". Devanagari digits in hi/mr. */
export function plate(n: number, indic: boolean): string {
  const s = String(n).padStart(2, "0");
  return indic ? s.replace(/[0-9]/g, (d) => "०१२३४५६७८९"[Number(d)]) : s;
}
