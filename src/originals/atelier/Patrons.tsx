/**
 * Patrons of the Exhibition — Both families, elders' blessings, and symmetric partner studies.
 */
import { Reveal, fill, langAttrs, useInvite } from "../core";
import { GalleryPhoto } from "./assets";
import type { AtelierConfig } from "./config";
import { AT } from "./copy";

export function Patrons({ partnerPhotos }: { partnerPhotos: AtelierConfig["partnerPhotos"] }) {
  const { config, t, lang } = useInvite();
  const partners = [
    { key: "partnerA" as const, partner: config.partnerA, photo: partnerPhotos.partnerA },
    { key: "partnerB" as const, partner: config.partnerB, photo: partnerPhotos.partnerB },
  ];

  return (
    <section className="at-section" id="patrons" aria-labelledby="at-patrons-heading">
      <div className="at-container">
        <Reveal effect="rise" mode="once">
          <div className="at-patrons__head">
            <p className="at-eyebrow" {...langAttrs(lang)}>
              {t(AT.patronsEyebrow)}
            </p>
            <h2 className="at-h2" id="at-patrons-heading" {...langAttrs(lang)}>
              {t(AT.patronsHeading)}
            </h2>
          </div>
        </Reveal>

        {config.invocation?.eldersBlessing && (
          <Reveal effect="fade" mode="once">
            <div className="at-patrons__blessings">
              <p className="at-patrons__blessings-label" {...langAttrs(lang)}>
                {t(AT.eldersHeading)}
              </p>
              <p className="at-patrons__blessings-text" {...langAttrs(lang)}>
                {t(config.invocation.eldersBlessing)}
              </p>
            </div>
          </Reveal>
        )}

        <div className="at-patrons__grid">
          {partners.map(({ key, partner, photo }) => {
            const first = t(partner.firstName);
            const full = t(partner.displayName);
            const family = config.families.find((f) => f.side === key);
            return (
              <Reveal key={key} effect="rise" mode="once" as="article" className="at-patron-card">
                <div className="at-frame">
                  <div className="at-frame__inner">
                    <GalleryPhoto name={photo} sizes="(min-width: 1080px) 220px, 84vw" />
                  </div>
                </div>

                <div>
                  <p className="at-patron-card__family" {...langAttrs(lang)}>
                    {family ? t(family.name) : fill(t(AT.parentsOf), { name: first })}
                  </p>
                  {partner.parents && (
                    <h3 className="at-patron-card__parents" {...langAttrs(lang)}>
                      {t(partner.parents)}
                    </h3>
                  )}
                  <p className="at-patron-card__partner" {...langAttrs(lang)}>
                    {full}
                  </p>
                  {partner.hometown && (
                    <p className="at-patron-card__hometown" {...langAttrs(lang)}>
                      {t(partner.hometown)}
                    </p>
                  )}
                  {partner.bio && (
                    <p className="at-patron-card__bio" {...langAttrs(lang)}>
                      {t(partner.bio)}
                    </p>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
