/**
 * Section 7 · Venue, Hospitality, Travel, Gifting, Livestream & FAQ.
 * Crisp Banarasi dark-silk concierge panel with deep `<MapLink>`s, room-block codes,
 * weather notes, warm "no boxed gifts" note, livestream card, and native `<details>` FAQ.
 */
import {
  formatDay,
  formatTime,
  formatZoneName,
  langAttrs,
  MapLink,
  Reveal,
  useInvite,
  zonedTimeToEpoch,
  type Venue,
} from "../core";
import { Photo } from "./assets";
import { VC } from "./copy";

export function VenueGuide({ photo }: { photo: string }) {
  const { config, events, t, lang } = useInvite();
  const usedIds = new Set(events.map((e) => e.venueId));
  const venues: Venue[] = config.venues.filter((v) => usedIds.has(v.id));
  const { travel, gifting, livestream, faq } = config;

  const streamZone = livestream?.starts.zone ?? config.timeZone;
  const streamEpoch = livestream ? zonedTimeToEpoch(livestream.starts, streamZone) : null;

  return (
    <section id="vc-venue" className="vc-section vc-venue" aria-labelledby="vc-venue-h">
      <div className="vc-wrap">
        <Reveal effect="fade" className="vc-head">
          <p className="vc-eyebrow" {...langAttrs(lang)}>
            {t(VC.venueEyebrow)}
          </p>
          <h2 id="vc-venue-h" className="vc-heading" {...langAttrs(lang)}>
            <span className="vc-gold-foil">{t(VC.venueHeading)}</span>
          </h2>
          <p className="vc-lead" {...langAttrs(lang)}>
            {t(config.city)}
          </p>
        </Reveal>

        <div className="vc-venue__grid">
          <Reveal effect="rise" className="vc-venue__visual vc-silk-card">
            <div className="vc-venue__media">
              <Photo name={photo} sizes="(min-width: 960px) 40vw, 94vw" className="vc-venue__img" />
            </div>
            <div className="vc-venue__places" {...langAttrs(lang)}>
              <ol className="vc-venue__list">
                {venues.map((v, i) => (
                  <li key={v.id} className="vc-venue__item">
                    <span className="vc-venue__idx">{String(i + 1).padStart(2, "0")}</span>
                    <span className="vc-venue__name">{t(v.name)}</span>
                    <MapLink
                      venue={v}
                      className="vc-btn vc-btn--quiet vc-btn--compact"
                      label={t(VC.directions)}
                    />
                  </li>
                ))}
              </ol>
              {venues[0] && <p className="vc-venue__addr">{t(venues[0].address)}</p>}
            </div>
          </Reveal>

          <div className="vc-venue__dossier" {...langAttrs(lang)}>
            {travel?.airport && (
              <Reveal effect="rise" className="vc-dossier-card vc-silk-card">
                <p className="vc-eyebrow vc-eyebrow--tight">{t(VC.gettingThere)}</p>
                <h3 className="vc-dossier-card__title">{t(travel.airport.name)}</h3>
                <p className="vc-dossier-card__body">{t(travel.airport.note)}</p>
              </Reveal>
            )}

            {travel?.stays && travel.stays.length > 0 && (
              <Reveal effect="rise" className="vc-dossier-card vc-silk-card">
                <p className="vc-eyebrow vc-eyebrow--tight">{t(VC.stays)}</p>
                <div className="vc-stays">
                  {travel.stays.map((s) => (
                    <div key={t(s.name)} className="vc-stays__row">
                      <div className="vc-stays__head">
                        <strong>{t(s.name)}</strong>
                        {s.code && (
                          <span className="vc-code-pill">
                            {t(VC.roomCode)}: <code>{s.code}</code>
                          </span>
                        )}
                      </div>
                      <p className="vc-dossier-card__body">{t(s.note)}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            )}

            <div className="vc-venue__pair">
              {travel?.weather && (
                <Reveal effect="rise" className="vc-dossier-card vc-silk-card">
                  <p className="vc-eyebrow vc-eyebrow--tight">{t(VC.weather)}</p>
                  <p className="vc-dossier-card__body">{t(travel.weather)}</p>
                </Reveal>
              )}

              {travel?.desk && (
                <Reveal effect="rise" className="vc-dossier-card vc-silk-card">
                  <p className="vc-eyebrow vc-eyebrow--tight">{t(VC.concierge)}</p>
                  <p className="vc-dossier-card__title">{t(travel.desk.name)}</p>
                  <div className="vc-concierge__links">
                    {travel.desk.phone && (
                      <a
                        className="vc-btn vc-btn--subtle"
                        href={`https://wa.me/${travel.desk.phone.replace(/\D/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        WhatsApp
                      </a>
                    )}
                    {travel.desk.email && (
                      <a className="vc-link" href={`mailto:${travel.desk.email}`}>
                        {travel.desk.email}
                      </a>
                    )}
                  </div>
                </Reveal>
              )}
            </div>

            {(gifting || livestream) && (
              <div className="vc-venue__pair">
                {gifting && (
                  <Reveal effect="rise" className="vc-dossier-card vc-silk-card">
                    <p className="vc-eyebrow vc-eyebrow--tight">{t(VC.giftingTitle)}</p>
                    <p className="vc-dossier-card__body">{t(gifting)}</p>
                  </Reveal>
                )}

                {livestream && streamEpoch !== null && (
                  <Reveal effect="rise" className="vc-dossier-card vc-silk-card">
                    <p className="vc-eyebrow vc-eyebrow--tight">{t(VC.livestreamTitle)}</p>
                    <p className="vc-dossier-card__meta">
                      {formatDay(streamEpoch, streamZone, lang)} ·{" "}
                      {formatTime(streamEpoch, streamZone, lang)}{" "}
                      {formatZoneName(streamEpoch, streamZone, lang)}
                    </p>
                    <p className="vc-dossier-card__body">{t(livestream.note)}</p>
                  </Reveal>
                )}
              </div>
            )}
          </div>
        </div>

        {faq && faq.length > 0 && (
          <Reveal effect="rise" className="vc-faq">
            <h3 className="vc-faq__heading" {...langAttrs(lang)}>
              <span className="vc-gold-foil">{t(VC.faqTitle)}</span>
            </h3>
            <div className="vc-faq__list">
              {faq.map((item) => (
                <details key={item.id} className="vc-faq__item vc-silk-card" {...langAttrs(lang)}>
                  <summary className="vc-faq__q">{t(item.q)}</summary>
                  <p className="vc-faq__a">{t(item.a)}</p>
                </details>
              ))}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
