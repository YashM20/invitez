/**
 * Couple Chapter · Two Lives, One Thread.
 * Symmetric `partnerA` / `partnerB` portraits in Banarasi gold-hairline silk frames.
 */
import { langAttrs, Reveal, useInvite, type Partner } from "../core";
import { Photo } from "./assets";
import { VC } from "./copy";

function PartnerPlate({ partner, photoKey }: { partner: Partner; photoKey: string }) {
  const { t, lang } = useInvite();
  return (
    <Reveal effect="rise" as="article" className="vc-partner vc-silk-card">
      <div className="vc-partner__frame">
        <Photo name={photoKey} sizes="(min-width: 900px) 38vw, 92vw" className="vc-partner__img" />
        <span className="vc-partner__rim" aria-hidden="true" />
      </div>
      <div className="vc-partner__body" {...langAttrs(lang)}>
        <h3 className="vc-partner__name">
          <span className="vc-gold-foil">{t(partner.displayName)}</span>
        </h3>
        {partner.hometown && (
          <p className="vc-partner__meta">
            {t(VC.fromCity)} · <strong>{t(partner.hometown)}</strong>
          </p>
        )}
        {partner.parents && <p className="vc-partner__parents">{t(partner.parents)}</p>}
        {partner.bio && <p className="vc-partner__bio">{t(partner.bio)}</p>}
      </div>
    </Reveal>
  );
}

export function Couple({ partnerA, partnerB }: { partnerA: string; partnerB: string }) {
  const { config, t, lang } = useInvite();
  return (
    <section id="vc-couple" className="vc-section vc-couple" aria-labelledby="vc-couple-h">
      <div className="vc-wrap">
        <Reveal effect="fade" className="vc-head">
          <p className="vc-eyebrow" {...langAttrs(lang)}>
            {t(VC.coupleEyebrow)}
          </p>
          <h2 id="vc-couple-h" className="vc-heading" {...langAttrs(lang)}>
            <span className="vc-gold-foil">{t(VC.coupleHeading)}</span>
          </h2>
          <p className="vc-lead" {...langAttrs(lang)}>
            {t(config.copy.hostLine)} — {t(config.copy.requestLine)}
          </p>
        </Reveal>

        <div className="vc-couple__grid">
          <PartnerPlate partner={config.partnerA} photoKey={partnerA} />
          <div className="vc-couple__monogram" aria-hidden="true">
            <span className="vc-couple__monogram-line" />
            <span className="vc-couple__monogram-badge">{config.monogram}</span>
            <span className="vc-couple__monogram-line" />
          </div>
          <PartnerPlate partner={config.partnerB} photoKey={partnerB} />
        </div>
      </div>
    </section>
  );
}
