/**
 * Section 4 · The Houses: equal, dignified billing for both families on warm sand, split by a
 * 1 px hairline, with the elders' blessing beneath.
 */
import { langAttrs, useInvite, type Family, type Partner } from "../core";
import { MG } from "./copy";
import { Rise, SectionHead } from "./ui";

function House({ family, partner, side }: { family: Family; partner: Partner; side: string }) {
  const { t, lang } = useInvite();
  return (
    <Rise className="mg-house">
      <p className="mg-plate">{side}</p>
      <h3 className="mg-house__name" {...langAttrs(lang)}>
        {t(family.name)}
      </h3>
      {partner.parents && (
        <p className="mg-house__parents" {...langAttrs(lang)}>
          {t(partner.parents)}
        </p>
      )}
      {partner.hometown && (
        <p className="mg-house__seat" {...langAttrs(lang)}>
          {t(partner.hometown)}
        </p>
      )}
      {partner.siblings && partner.siblings.length > 0 && (
        <p className="mg-house__siblings" {...langAttrs(lang)}>
          <span className="mg-house__label">{t(MG.siblings)}</span> {partner.siblings.join(", ")}
        </p>
      )}
    </Rise>
  );
}

export function Houses() {
  const { config, t, lang } = useInvite();
  const famA = config.families.find((f) => f.side === "partnerA");
  const famB = config.families.find((f) => f.side === "partnerB");
  if (!famA || !famB) throw new Error("[monogram] config needs a family for each partner");
  const blessing = config.invocation?.eldersBlessing;
  return (
    <section id="mg-houses" className="mg-section mg-houses" aria-labelledby="mg-houses-h">
      <div className="mg-container">
        <SectionHead
          id="mg-houses-h"
          kicker={MG.housesKicker}
          heading={MG.housesHeading}
          align="center"
        />
        <div className="mg-houses__grid">
          <House family={famA} partner={config.partnerA} side="I" />
          <span className="mg-houses__rule" aria-hidden="true" />
          <House family={famB} partner={config.partnerB} side="II" />
        </div>
        {blessing && (
          <Rise className="mg-houses__blessing">
            <p className="mg-kicker" {...langAttrs(lang)}>
              {t(MG.eldersLabel)}
            </p>
            <p className="mg-houses__blessing-text" {...langAttrs(lang)}>
              {t(blessing)}
            </p>
          </Rise>
        )}
      </div>
    </section>
  );
}
