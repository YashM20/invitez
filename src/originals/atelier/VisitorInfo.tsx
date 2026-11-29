/**
 * Visitor Information — Museum-grade venue, travel, recommended stays (with copyable codes),
 * climate & packing notes, visitor desk concierge, livestream, and expandable FAQ ledger.
 */
import { useState } from "react";
import { MapLink, Reveal, langAttrs, useInvite, whatsappUrl } from "../core";
import { GalleryPhoto, type PhotoKey } from "./assets";
import { AT } from "./copy";

export function VisitorInfo({ venuePhoto }: { venuePhoto: PhotoKey }) {
  const { config, t, lang } = useInvite();
  const [copied, setCopied] = useState<string | null>(null);
  const travel = config.travel;
  const primaryVenue = config.venues[0];

  const handleCopy = (code: string) => {
    void navigator.clipboard?.writeText(code).catch(() => undefined);
    setCopied(code);
    window.setTimeout(() => setCopied((cur) => (cur === code ? null : cur)), 2000);
  };

  return (
    <section
      className="at-section at-section--lazy"
      id="visitor-info"
      aria-labelledby="at-visitor-heading"
    >
      <div className="at-container">
        <Reveal effect="rise" mode="once">
          <div className="at-visitor__hero">
            <div className="at-frame">
              <div className="at-frame__inner">
                <GalleryPhoto name={venuePhoto} sizes="(min-width: 960px) 620px, 92vw" />
              </div>
            </div>

            <div>
              <p className="at-eyebrow" {...langAttrs(lang)}>
                {t(AT.visitorEyebrow)}
              </p>
              <h2 className="at-h2" id="at-visitor-heading" {...langAttrs(lang)}>
                {t(AT.visitorHeading)}
              </h2>
              {primaryVenue && (
                <>
                  <p className="at-lead" {...langAttrs(lang)}>
                    {t(primaryVenue.name)} — {t(primaryVenue.address)}
                  </p>
                  <div style={{ marginTop: 22 }}>
                    <MapLink venue={primaryVenue}>
                      {({ preferred }) => (
                        <a
                          className="at-btn at-btn--sm"
                          href={preferred}
                          target="_blank"
                          rel="noopener noreferrer"
                          {...langAttrs(lang)}
                        >
                          {t(AT.directions)}
                        </a>
                      )}
                    </MapLink>
                  </div>
                </>
              )}
            </div>
          </div>
        </Reveal>

        {travel && (
          <Reveal effect="rise" mode="once">
            <div className="at-visitor__grid">
              {travel.airport && (
                <article className="at-info-card">
                  <p className="at-info-card__label" {...langAttrs(lang)}>
                    {t(AT.gettingHere)}
                  </p>
                  <h3 className="at-info-card__title" {...langAttrs(lang)}>
                    {t(travel.airport.name)}
                  </h3>
                  <p className="at-info-card__text" {...langAttrs(lang)}>
                    {t(travel.airport.note)}
                  </p>
                </article>
              )}

              {travel.stays && travel.stays.length > 0 && (
                <article className="at-info-card">
                  <p className="at-info-card__label" {...langAttrs(lang)}>
                    {t(AT.staysHeading)}
                  </p>
                  {travel.stays.map((stay) => (
                    <div key={stay.name.en} className="at-stay-item">
                      <div className="at-stay-item__head">
                        <p className="at-stay-item__name" {...langAttrs(lang)}>
                          {t(stay.name)}
                        </p>
                        {stay.code && (
                          <button
                            type="button"
                            className="at-code-btn"
                            onClick={() => handleCopy(stay.code!)}
                          >
                            <span>{stay.code}</span>
                            <span {...langAttrs(lang)}>
                              {copied === stay.code ? t(AT.copiedCode) : t(AT.copyCode)}
                            </span>
                          </button>
                        )}
                      </div>
                      <p className="at-info-card__text" {...langAttrs(lang)}>
                        {t(stay.note)}
                      </p>
                    </div>
                  ))}
                </article>
              )}

              {travel.weather && (
                <article className="at-info-card">
                  <p className="at-info-card__label" {...langAttrs(lang)}>
                    {t(AT.weatherHeading)}
                  </p>
                  <p className="at-info-card__text" {...langAttrs(lang)}>
                    {t(travel.weather)}
                  </p>
                </article>
              )}

              {travel.desk && (
                <article className="at-info-card">
                  <p className="at-info-card__label" {...langAttrs(lang)}>
                    {t(AT.deskHeading)}
                  </p>
                  <h3 className="at-info-card__title" {...langAttrs(lang)}>
                    {t(travel.desk.name)}
                  </h3>
                  {travel.desk.email && <p className="at-info-card__text">{travel.desk.email}</p>}
                  {travel.desk.phone && (
                    <div style={{ marginTop: 4 }}>
                      <a
                        className="at-btn at-btn--sm"
                        href={whatsappUrl(
                          travel.desk.phone,
                          `Hello! Question regarding ${config.partnerA.firstName.en} & ${config.partnerB.firstName.en}'s wedding in Udaipur.`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        {...langAttrs(lang)}
                      >
                        {t(AT.whatsappDesk)}
                      </a>
                    </div>
                  )}
                </article>
              )}
            </div>
          </Reveal>
        )}

        {config.livestream && (
          <Reveal effect="fade" mode="once">
            <div className="at-livestream">
              <div style={{ maxWidth: "56ch" }}>
                <p className="at-info-card__label" {...langAttrs(lang)}>
                  {t(AT.livestreamEyebrow)}
                </p>
                <h3 className="at-info-card__title" {...langAttrs(lang)}>
                  {t(AT.livestreamHeading)}
                </h3>
                <p className="at-info-card__text" {...langAttrs(lang)}>
                  {t(config.livestream.note)}
                </p>
              </div>
              <a
                className="at-btn at-btn--sm"
                href={config.livestream.url}
                target="_blank"
                rel="noopener noreferrer"
                {...langAttrs(lang)}
              >
                {t(AT.livestreamEyebrow)}
              </a>
            </div>
          </Reveal>
        )}

        {config.faq && config.faq.length > 0 && (
          <Reveal effect="rise" mode="once">
            <div className="at-faq">
              <h3 className="at-faq__title" {...langAttrs(lang)}>
                {t(AT.faqHeading)}
              </h3>
              <div className="at-faq__list">
                {config.faq.map((item) => (
                  <details key={item.id} className="at-faq__item">
                    <summary className="at-faq__q" {...langAttrs(lang)}>
                      <span>{t(item.q)}</span>
                      <span className="at-faq__plus" aria-hidden="true">
                        +
                      </span>
                    </summary>
                    <p className="at-faq__a" {...langAttrs(lang)}>
                      {t(item.a)}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
