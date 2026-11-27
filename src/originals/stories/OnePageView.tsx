/**
 * "View as one page" Elder Mode (?view=page or ?elder=1 or top-bar button).
 * Unrolls every chapter into a serene, high-contrast light editorial page (#FAF7F2 ground,
 * #1A1714 ink, >= 18px body text, >= 48px tap targets, zero auto-advance, static photos,
 * full Google Maps / .ics / RSVP + WhatsApp). Toggling back preserves RSVP state.
 */
import {
  AddToCalendar,
  Countdown,
  EventList,
  eventTimes,
  fill,
  Gallery,
  LANG_NAMES,
  langAttrs,
  LangToggle,
  MapLink,
  useInvite,
  type Lang,
  type RsvpFormApi,
} from "../core";
import { photoAsset, StoryPhoto } from "./assets";
import type { StoriesConfig } from "./config";
import { householdTitle, invocationText, ST } from "./copy";
import { RsvpPanel } from "./RsvpSheet";

const SHORT_LANG: Partial<Record<Lang, string>> = { en: "EN", hi: "हि", mr: "मर" };

export interface OnePageViewProps {
  cfg: StoriesConfig;
  rsvp: RsvpFormApi;
  onBackToStories: () => void;
}

export function OnePageView({ cfg, rsvp, onBackToStories }: OnePageViewProps) {
  const { config, lang, t, greeting, guest } = useInvite();
  const inv = config.invocation;
  const showInvocation = inv && inv.symbol !== "none" && inv.text;
  const household = householdTitle(guest, lang);

  const galleryItems = cfg.gallery.map((g) => {
    const a = photoAsset(g.photo);
    const largest = a.widths[a.widths.length - 1];
    return {
      image: {
        src: `${a.base}-${largest}.webp`,
        alt: { en: a.alt },
        width: a.width,
        height: a.height,
        focus: { x: a.focus[0], y: a.focus[1] },
      },
      caption: g.caption,
    };
  });

  return (
    <div className="st-page" {...langAttrs(lang)}>
      <header className="st-page__bar">
        <button type="button" className="st-page__back" onClick={onBackToStories}>
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path
              d="M10.5 3.5 6 8l4.5 4.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>
          <span>{t(ST.backToStories)}</span>
        </button>

        <LangToggle>
          {({ lang: current, available, setLang }) => (
            <div className="st-page__lang" role="group" aria-label={t(ST.language)}>
              {available.map((code) => (
                <button
                  key={code}
                  type="button"
                  className={code === current ? "st-page__lang-btn is-active" : "st-page__lang-btn"}
                  aria-pressed={code === current}
                  aria-label={LANG_NAMES[code]}
                  onClick={() => setLang(code)}
                  {...langAttrs(code)}
                >
                  {SHORT_LANG[code] ?? code.toUpperCase()}
                </button>
              ))}
            </div>
          )}
        </LangToggle>
      </header>

      <main className="st-page__main">
        {/* Hero */}
        <section className="st-page__hero">
          <p className="st-page__banner">{t(ST.elderBanner)}</p>
          {showInvocation && inv.text && (
            <p className="st-page__invocation">{invocationText(t(inv.text))}</p>
          )}
          <p className="st-page__greeting">{greeting}</p>
          <h1 className="st-page__names">
            {t(config.partnerA.firstName)} <span className="st-page__amp">&amp;</span>{" "}
            {t(config.partnerB.firstName)}
          </h1>
          <p className="st-page__meta">
            {config.dateLine ? t(config.dateLine) : ""} · {t(config.city)}
          </p>
          <figure className="st-page__hero-photo">
            <StoryPhoto name={cfg.coverPhoto} priority sizes="(min-width: 768px) 680px, 100vw" />
          </figure>
          <p className="st-page__lead">{t(config.copy.requestLine)}</p>
        </section>

        {/* Families & Elders */}
        <section className="st-page__section" aria-labelledby="elder-families">
          <p className="st-page__eyebrow">{t(ST.familiesEyebrow)}</p>
          <h2 id="elder-families" className="st-page__h2">
            {t(ST.familiesHeading)}
          </h2>
          {inv?.eldersBlessing && <p className="st-page__blessing">{t(inv.eldersBlessing)}</p>}
          <div className="st-page__parents">
            <div className="st-page__parent-card">
              <p className="st-page__small-label">{t(config.partnerA.displayName)}</p>
              {config.partnerA.parents && (
                <p className="st-page__parent-names">{t(config.partnerA.parents)}</p>
              )}
              {config.partnerA.hometown && (
                <p className="st-page__muted">{t(config.partnerA.hometown)}</p>
              )}
            </div>
            <div className="st-page__parent-card">
              <p className="st-page__small-label">{t(config.partnerB.displayName)}</p>
              {config.partnerB.parents && (
                <p className="st-page__parent-names">{t(config.partnerB.parents)}</p>
              )}
              {config.partnerB.hometown && (
                <p className="st-page__muted">{t(config.partnerB.hometown)}</p>
              )}
            </div>
          </div>
        </section>

        {/* Schedule (filtered by ?g=) */}
        <section className="st-page__section" aria-labelledby="elder-schedule">
          <p className="st-page__eyebrow">{household}</p>
          <h2 id="elder-schedule" className="st-page__h2">
            {t(ST.scheduleHeading)}
          </h2>
          <EventList
            className="st-page__events"
            renderEvent={(view) => {
              const visual = cfg.events[view.event.id];
              return (
                <article key={view.event.id} className="st-page__event">
                  <div className="st-page__event-head">
                    <p className="st-page__event-day">{view.dayLabel}</p>
                    <h3 className="st-page__event-title">{view.title}</h3>
                    <p className="st-page__event-time">
                      {view.timeLabel} ({view.zoneLabel})
                    </p>
                  </div>

                  {view.subtitle && <p className="st-page__body">{view.subtitle}</p>}

                  {view.muhurat && (
                    <p className="st-page__callout">
                      <strong>{t(ST.muhuratLabel)}:</strong> {view.muhurat}
                    </p>
                  )}

                  <dl className="st-page__dl">
                    <div>
                      <dt>{t(ST.venueLabel)}</dt>
                      <dd>
                        <strong>{view.venueName}</strong>
                        <br />
                        <span>{t(view.venue.address)}</span>
                      </dd>
                    </div>
                    {view.dressCode && (
                      <div>
                        <dt>{t(ST.dressCode)}</dt>
                        <dd>
                          {visual && (
                            <span className="st-swatches st-swatches--inline" aria-hidden="true">
                              {visual.swatches.map((hex) => (
                                <i key={hex} style={{ background: hex }} />
                              ))}
                            </span>
                          )}
                          <span>{view.dressCode}</span>
                        </dd>
                      </div>
                    )}
                    {view.etiquetteNote && (
                      <div>
                        <dt>{t(ST.etiquetteLabel)}</dt>
                        <dd>{view.etiquetteNote}</dd>
                      </div>
                    )}
                  </dl>

                  <div className="st-page__event-actions">
                    <MapLink venue={view.venue}>
                      {({ directions }) => (
                        <a
                          className="st-page__btn"
                          href={directions}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {t(ST.mapPill)}
                        </a>
                      )}
                    </MapLink>
                    <AddToCalendar event={view.event}>
                      {({ googleUrl, downloadIcs }) => (
                        <>
                          <a
                            className="st-page__btn"
                            href={googleUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {t(ST.googleCal)}
                          </a>
                          <button type="button" className="st-page__btn" onClick={downloadIcs}>
                            {t(ST.downloadIcs)}
                          </button>
                        </>
                      )}
                    </AddToCalendar>
                  </div>
                </article>
              );
            }}
          />
        </section>

        {/* Countdown */}
        <section className="st-page__section" aria-labelledby="elder-countdown">
          <p className="st-page__eyebrow">{t(ST.countdownEyebrow)}</p>
          <Countdown className="st-page__countdown">
            {(state, targetEvent) => {
              if (state.phase === "day-of") {
                return (
                  <h2 id="elder-countdown" className="st-page__h2">
                    {t(ST.countdownToday)}
                  </h2>
                );
              }
              if (state.phase === "after") {
                const daysSince = Math.max(
                  1,
                  Math.floor((Date.now() - eventTimes(config, targetEvent).start) / 86_400_000),
                );
                return (
                  <h2 id="elder-countdown" className="st-page__h2">
                    {fill(t(ST.marriedDays), { n: daysSince })} · {t(ST.countdownAfter)}
                  </h2>
                );
              }
              return (
                <div id="elder-countdown" className="st-page__timer">
                  <div>
                    <strong>{String(state.days).padStart(2, "0")}</strong>
                    <span>{t(ST.unitDays)}</span>
                  </div>
                  <div>
                    <strong>{String(state.hours).padStart(2, "0")}</strong>
                    <span>{t(ST.unitHours)}</span>
                  </div>
                  <div>
                    <strong>{String(state.minutes).padStart(2, "0")}</strong>
                    <span>{t(ST.unitMins)}</span>
                  </div>
                </div>
              );
            }}
          </Countdown>
        </section>

        {/* Travel & FAQ */}
        {(config.travel || config.faq) && (
          <section className="st-page__section" aria-labelledby="elder-travel">
            <p className="st-page__eyebrow">{t(ST.travelEyebrow)}</p>
            <h2 id="elder-travel" className="st-page__h2">
              {t(ST.travelHeading)}
            </h2>
            {config.travel?.airport && (
              <div className="st-page__info-block">
                <h3>{t(ST.airportLabel)}</h3>
                <p>
                  <strong>{t(config.travel.airport.name)}</strong> — {t(config.travel.airport.note)}
                </p>
              </div>
            )}
            {config.travel?.stays && config.travel.stays.length > 0 && (
              <div className="st-page__info-block">
                <h3>{t(ST.staysLabel)}</h3>
                <ul className="st-page__stays">
                  {config.travel.stays.map((s) => (
                    <li key={s.name.en}>
                      <strong>{t(s.name)}</strong>
                      {s.code && (
                        <span className="st-page__code">
                          {t(ST.roomCode)}: {s.code}
                        </span>
                      )}
                      <p>{t(s.note)}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {config.travel?.weather && (
              <div className="st-page__info-block">
                <h3>{t(ST.weatherLabel)}</h3>
                <p>{t(config.travel.weather)}</p>
              </div>
            )}
            {config.faq && config.faq.length > 0 && (
              <div className="st-page__info-block">
                <h3>{t(ST.faqLabel)}</h3>
                <dl className="st-page__faq">
                  {config.faq.map((item) => (
                    <div key={item.id}>
                      <dt>{t(item.q)}</dt>
                      <dd>{t(item.a)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </section>
        )}

        {/* Gallery */}
        <section className="st-page__section" aria-labelledby="elder-gallery">
          <p className="st-page__eyebrow">{t(ST.galleryEyebrow)}</p>
          <h2 id="elder-gallery" className="st-page__h2">
            {t(ST.chGallery)}
          </h2>
          <Gallery
            items={galleryItems}
            classNames={{
              grid: "st-page__gallery-grid",
              item: "st-page__gallery-item",
              button: "st-page__gallery-btn",
              image: "st-page__gallery-img",
              caption: "st-page__gallery-cap",
              lightbox: "st-lightbox",
              lightboxImage: "st-lightbox__img",
              lightboxCaption: "st-lightbox__cap",
              close: "st-lightbox__close",
              prev: "st-lightbox__nav st-lightbox__prev",
              next: "st-lightbox__nav st-lightbox__next",
            }}
          />
        </section>

        {/* RSVP */}
        <section className="st-page__section st-page__rsvp-sec" aria-labelledby="elder-rsvp">
          <p className="st-page__eyebrow">
            {t(ST.youreInvited)} {household}
          </p>
          <h2 id="elder-rsvp" className="st-page__h2">
            {t(ST.rsvpHeading)}
          </h2>
          <RsvpPanel api={rsvp} variant="page" />
        </section>

        <footer className="st-page__footer">
          {config.gifting && <p className="st-page__gifting">{t(config.gifting)}</p>}
          <p className="st-page__signoff">{t(config.copy.signOff)}</p>
          <p className="st-page__credits">
            {t(ST.musicCredit)} · {t(ST.visualsCredit)}
          </p>
        </footer>
      </main>
    </div>
  );
}
