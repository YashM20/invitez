/** The shared section opener: kicker, serif title, optional lead, on a hairline. */
import type { ReactNode } from "react";
import { Reveal, langAttrs, useInvite } from "../core";

export function SectionHead({
  id,
  kicker,
  title,
  lead,
  align = "start",
}: {
  id: string;
  kicker: string;
  title: string;
  lead?: ReactNode;
  align?: "start" | "center";
}) {
  const { lang } = useInvite();
  return (
    <Reveal effect="rise" className={`wk-head wk-head--${align}`}>
      <p className="wk-kicker" {...langAttrs(lang)}>
        {kicker}
      </p>
      <h2 id={id} className="wk-title" {...langAttrs(lang)}>
        {title}
      </h2>
      {lead && (
        <p className="wk-lead" {...langAttrs(lang)}>
          {lead}
        </p>
      )}
    </Reveal>
  );
}
