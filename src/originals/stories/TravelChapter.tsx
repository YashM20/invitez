/**
 * Chapter 10 · Venue, Travel & FAQ.
 * Clean dark-editorial summary frame over muted lakeside Udaipur architecture +
 * "Open Travel & FAQ Guide ↑" bottom sheet with room-block codes, shuttles, weather,
 * concierge WhatsApp button, optional livestream card, and expandable Q&As.
 */
import { useState } from "react";
import { fill, langAttrs, MapLink, useInvite, whatsappUrl } from "../core";
import { StoryPhoto } from "./assets";
import { ST } from "./copy";

export interface TravelChapterProps {
  photo: string;
  active: boolean;
  onOpenGuide: () => void;
}

export function TravelChapter({ photo, active, onOpenGuide }: TravelChapterProps) {
  const { config, lang, t } = useInvite();
  const mainVenue = config.venues[0];

  return (
    <article
      className={active ? "st-chapter st-travel is-active" : "st-chapter st-travel"}
      aria-label={t(ST.chTravel)}
      {...langAttrs(lang)}
    >
      <div className="st-media">
        <StoryPhoto name={photo} className="st-media-img st-ken-burns" />
      </div>
      <div className="st-scrim st-scrim--bottom" aria-hidden="true" />

      <div className="st-travel__inner">
        <div className="st-travel__card st-rise">
          <p className="st-eyebrow">{t(ST.travelEyebrow)}</p>
          <h2 className="st-h2">{t(ST.travelHeading)}</h2>

          <dl className="st-travel__summary">
            {config.travel?.airport && (
              <div>
                <dt>{t(ST.airportLabel)}</dt>
                <dd>{t(config.travel.airport.name)}</dd>
              </div>
            )}
            {mainVenue && (
              <div>
                <dt>{t(ST.venueLabel)}</dt>
                <dd>{t(mainVenue.name)}</dd>
              </div>
            )}
            {config.travel?.stays && config.travel.stays.length > 0 && (
              <div>
                <dt>{t(ST.staysLabel)}</dt>
                <dd>{fill(t(ST.staysSummary), { n: config.travel.stays.length })}</dd>
              </div>
            )}
          </dl>

          <div className="st-travel__actions" data-interactive="true">
            <button
              type="button"
              className="st-btn st-btn--primary st-btn--full st-btn--gold"
              onClick={onOpenGuide}
            >
              {t(ST.openTravelSheet)}
            </button>
            {mainVenue && (
              <MapLink venue={mainVenue}>
                {({ directions }) => (
                  <a
                    className="st-btn st-btn--ghost st-btn--full"
                    href={directions}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t(ST.mapPill)}
                  </a>
                )}
              </MapLink>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

/** Content rendered inside the Travel & FAQ BottomSheet. */
export function TravelGuideContent() {
  const { config, lang, t } = useInvite();
  const [openFaq, setOpenFaq] = useState<string | null>(config.faq?.[0]?.id ?? null);
  const deskPhone = config.travel?.desk?.phone ?? config.rsvp.whatsappTo;
  const deskWa = deskPhone
    ? whatsappUrl(
        deskPhone,
        `Hello! I have a question about ${config.partnerA.firstName.en} & ${config.partnerB.firstName.en}'s wedding in ${config.city.en}.`,
      )
    : null;

  return (
    <div className="st-guide" {...langAttrs(lang)}>
      {config.travel?.airport && (
        <section className="st-guide__sec">
          <h3 className="st-guide__h3">{t(ST.airportLabel)}</h3>
          <p className="st-guide__strong">{t(config.travel.airport.name)}</p>
          <p className="st-guide__text">{t(config.travel.airport.note)}</p>
        </section>
      )}

      {config.travel?.stays && config.travel.stays.length > 0 && (
        <section className="st-guide__sec">
          <h3 className="st-guide__h3">{t(ST.staysLabel)}</h3>
          <ul className="st-guide__stays">
            {config.travel.stays.map((stay) => (
              <li key={stay.name.en} className="st-guide__stay">
                <div className="st-guide__stay-head">
                  <strong>{t(stay.name)}</strong>
                  {stay.code && (
                    <span className="st-code-badge">
                      {t(ST.roomCode)}: {stay.code}
                    </span>
                  )}
                </div>
                <p className="st-guide__text">{t(stay.note)}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {config.travel?.weather && (
        <section className="st-guide__sec">
          <h3 className="st-guide__h3">{t(ST.weatherLabel)}</h3>
          <p className="st-guide__text">{t(config.travel.weather)}</p>
        </section>
      )}

      {config.livestream && (
        <section className="st-guide__sec st-guide__stream">
          <h3 className="st-guide__h3">{t(ST.livestreamLabel)}</h3>
          <p className="st-guide__text">{t(config.livestream.note)}</p>
        </section>
      )}

      {config.travel?.desk && (
        <section className="st-guide__sec">
          <h3 className="st-guide__h3">{t(ST.conciergeLabel)}</h3>
          <p className="st-guide__strong">{t(config.travel.desk.name)}</p>
          {deskWa && (
            <a
              className="st-btn st-btn--ghost st-btn--full"
              href={deskWa}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t(ST.whatsappDesk)}
            </a>
          )}
        </section>
      )}

      {config.faq && config.faq.length > 0 && (
        <section className="st-guide__sec">
          <h3 className="st-guide__h3">{t(ST.faqLabel)}</h3>
          <div className="st-faq-list">
            {config.faq.map((item) => {
              const expanded = openFaq === item.id;
              return (
                <div key={item.id} className="st-faq-item">
                  <button
                    type="button"
                    className="st-faq-q"
                    aria-expanded={expanded}
                    onClick={() => setOpenFaq(expanded ? null : item.id)}
                  >
                    <span>{t(item.q)}</span>
                    <span className="st-faq-icon" aria-hidden="true">
                      {expanded ? "−" : "+"}
                    </span>
                  </button>
                  {expanded && <p className="st-faq-a">{t(item.a)}</p>}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
