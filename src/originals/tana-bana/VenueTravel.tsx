/**
 * Venue, Travel & Hospitality Dossier — Raw tussar ivory reading ground with lakeside venue
 * portrait, core <MapLink>, travel & room-block cards, weather note, concierge WhatsApp desk,
 * and an accessible native <details> FAQ accordion.
 */
import { MapLink, Reveal, langAttrs, useInvite } from "../core";
import { Photo } from "./assets";
import { TB } from "./copy";
import { ButiDivider } from "./motifs";

export function VenueTravel({ photo }: { photo: string }) {
  const { config, t, lang } = useInvite();
  const primaryVenue = config.venues[0];
  const travel = config.travel;
  const faq = config.faq ?? [];

  return (
    <section id="tb-venue" className="tb-section tb-tussar tb-venue" aria-labelledby="tb-venue-h">
      <div className="tb-wrap">
        <Reveal effect="rise" className="tb-head">
          <p className="tb-kicker" {...langAttrs(lang)}>
            {t(TB.venueKicker)}
          </p>
          <h2 id="tb-venue-h" className="tb-heading" {...langAttrs(lang)}>
            {t(TB.venueTitle)}
          </h2>
          <ButiDivider tone="tussar" className="tb-head__divider" />
        </Reveal>

        {primaryVenue && (
          <Reveal effect="rise" className="tb-venue__hero">
            <div className="tb-venue__media">
              <Photo name={photo} sizes="(min-width: 900px) 48vw, 92vw" className="tb-venue__img" />
            </div>
            <div className="tb-venue__info" {...langAttrs(lang)}>
              <p className="tb-kicker">{t(config.city)}</p>
              <h3 className="tb-venue__name">{t(primaryVenue.name)}</h3>
              <p className="tb-venue__addr">{t(primaryVenue.address)}</p>
              <ul className="tb-venue__spaces">
                {config.venues.map((v) => (
                  <li key={v.id}>{t(v.name)}</li>
                ))}
              </ul>
              <MapLink venue={primaryVenue}>
                {({ preferred }) => (
                  <a
                    className="tb-btn tb-btn--silk"
                    href={preferred}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t(TB.openMaps)}
                  </a>
                )}
              </MapLink>
            </div>
          </Reveal>
        )}

        {travel && (
          <div className="tb-travel-grid">
            {travel.airport && (
              <Reveal effect="rise" className="tb-dossier-card">
                <h3 className="tb-dossier-card__h" {...langAttrs(lang)}>
                  {t(TB.gettingThere)}
                </h3>
                <p className="tb-dossier-card__sub" {...langAttrs(lang)}>
                  {t(travel.airport.name)}
                </p>
                <p className="tb-dossier-card__p" {...langAttrs(lang)}>
                  {t(travel.airport.note)}
                </p>
              </Reveal>
            )}

            {travel.stays && travel.stays.length > 0 && (
              <Reveal effect="rise" className="tb-dossier-card">
                <h3 className="tb-dossier-card__h" {...langAttrs(lang)}>
                  {t(TB.accommodations)}
                </h3>
                <div className="tb-stays">
                  {travel.stays.map((stay) => (
                    <div key={stay.name.en} className="tb-stay">
                      <p className="tb-dossier-card__sub" {...langAttrs(lang)}>
                        {t(stay.name)}
                      </p>
                      {stay.code && (
                        <p className="tb-stay__code">
                          <span {...langAttrs(lang)}>{t(TB.roomCode)}:</span>{" "}
                          <code>{stay.code}</code>
                        </p>
                      )}
                      <p className="tb-dossier-card__p" {...langAttrs(lang)}>
                        {t(stay.note)}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            )}

            {travel.weather && (
              <Reveal effect="rise" className="tb-dossier-card">
                <h3 className="tb-dossier-card__h" {...langAttrs(lang)}>
                  {t(TB.weather)}
                </h3>
                <p className="tb-dossier-card__p" {...langAttrs(lang)}>
                  {t(travel.weather)}
                </p>
              </Reveal>
            )}

            {travel.desk && (
              <Reveal effect="rise" className="tb-dossier-card">
                <h3 className="tb-dossier-card__h" {...langAttrs(lang)}>
                  {t(TB.concierge)}
                </h3>
                <p className="tb-dossier-card__sub" {...langAttrs(lang)}>
                  {t(travel.desk.name)}
                </p>
                <div className="tb-desk-links">
                  {travel.desk.phone && (
                    <a
                      className="tb-btn tb-btn--outline"
                      href={`https://wa.me/${travel.desk.phone.replace(/\D/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      WhatsApp · {travel.desk.phone}
                    </a>
                  )}
                  {travel.desk.email && (
                    <a className="tb-btn tb-btn--quiet" href={`mailto:${travel.desk.email}`}>
                      {travel.desk.email}
                    </a>
                  )}
                </div>
              </Reveal>
            )}
          </div>
        )}

        {faq.length > 0 && (
          <Reveal effect="rise" className="tb-faq">
            <h3 className="tb-faq__heading" {...langAttrs(lang)}>
              {t(TB.faqTitle)}
            </h3>
            <div className="tb-faq__list">
              {faq.map((item) => (
                <details key={item.id} className="tb-faq__item" {...langAttrs(lang)}>
                  <summary className="tb-faq__q">
                    <span>{t(item.q)}</span>
                    <span className="tb-faq__plus" aria-hidden="true" />
                  </summary>
                  <p className="tb-faq__a">{t(item.a)}</p>
                </details>
              ))}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
