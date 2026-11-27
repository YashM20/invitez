import { useRef } from "react";
import { langAttrs, useInvite, type Partner } from "../core";
import { Art } from "./assets";
import { Patch, SectionHead, useEntered } from "./stitch";

const COPY = {
  kicker: { en: "Two families, one thread", hi: "दो परिवार, एक धागा" },
  title: { en: "The two of us", hi: "हम दोनों" },
  family: { en: "With love from", hi: "स्नेह सहित" },
};

function Roundel({ partner, art, side }: { partner: Partner; art: string; side: "a" | "b" }) {
  const { t, lang } = useInvite();
  const name = partner.displayName;
  return (
    <Patch className={`rc-person rc-person--${side}`} delay={side === "a" ? 0 : 180} frame={false}>
      <div className="rc-roundel">
        <span className="rc-roundel__ring" aria-hidden="true" />
        <Art name={art} alt={t({ en: `Portrait of ${partner.firstName.en}` })} sizes="280px" />
      </div>
      <h3 className="rc-name">{name.en}</h3>
      {name.hi && (
        <p className="rc-name-dev" lang="hi" data-script="indic">
          {name.hi}
        </p>
      )}
      {partner.parents && (
        <p className="rc-parents" {...langAttrs(lang)}>
          <span className="rc-parents__label">{t(COPY.family)}</span>
          {t(partner.parents)}
        </p>
      )}
      {partner.bio && (
        <p className="rc-bio" {...langAttrs(lang)}>
          {t(partner.bio)}
        </p>
      )}
    </Patch>
  );
}

export function Couple() {
  const { config, t, lang } = useInvite();
  const joinRef = useRef<SVGSVGElement>(null);
  useEntered(joinRef);
  return (
    <section id="rann-couple" className="rc rann-cloth" aria-labelledby="rann-couple-h">
      <SectionHead kicker={t(COPY.kicker)} title={t(COPY.title)} titleLang={langAttrs(lang)} />
      <div className="rc-pair">
        <Roundel partner={config.partnerA} art="roundelA" side="a" />
        <svg ref={joinRef} className="rc-join" viewBox="0 0 200 60" aria-hidden="true">
          <path className="rc-join__thread" d="M4 30 C 50 -6, 150 66, 196 30" pathLength={100} />
          <circle className="rc-join__mirror" cx="100" cy="30" r="7" />
        </svg>
        <Roundel partner={config.partnerB} art="roundelB" side="b" />
      </div>
      <span id="rann-couple-h" className="oc-visually-hidden">
        {config.partnerA.firstName.en} &amp; {config.partnerB.firstName.en}
      </span>
    </section>
  );
}
