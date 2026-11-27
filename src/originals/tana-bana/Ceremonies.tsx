/**
 * The Celebrations — Multi-Event Itinerary on raw tussar ivory.
 * Scoped strictly to the guest's invited tier via core <EventList>. Each ceremony card carries a
 * meenakari top zari accent strip (which catches one subtle metallic light sweep on enter),
 * optional Shubh Muhurat, 3 woven fabric dress-code colour swatches, Maps deep link, and .ics.
 */
import { useRef } from "react";
import {
  AddToCalendar,
  EventList,
  MapLink,
  Reveal,
  langAttrs,
  useInView,
  useInvite,
  type EventView,
} from "../core";
import { Photo } from "./assets";
import type { CeremonyStyle } from "./config";
import { TB } from "./copy";
import { ButiDivider } from "./motifs";

function CeremonyCard({ view, style }: { view: EventView; style: CeremonyStyle }) {
  const { t, lang } = useInvite();
  const barRef = useRef<HTMLDivElement>(null);
  const entered = useInView(barRef, { once: true, rootMargin: "0px 0px -10% 0px" });

  return (
    <Reveal effect="rise" className="tb-event">
      <article className="tb-event__card">
        {/* Top meenakari zari accent strip with one-shot metallic sheen sweep */}
        <div
          ref={barRef}
          className="tb-event__zari-bar"
          data-entered={entered ? "true" : undefined}
          style={{ "--tb-ceremony-accent": style.zariAccent } as React.CSSProperties}
          aria-hidden="true"
        >
          <span className="tb-event__zari-stitch" />
        </div>

        <div className="tb-event__layout">
          <div className="tb-event__media">
            <Photo
              name={style.photo}
              sizes="(min-width: 900px) 34vw, 90vw"
              className="tb-event__img"
            />
            <span className="tb-event__chapter" aria-hidden="true">
              {style.numeral}
            </span>
          </div>

          <div className="tb-event__content" {...langAttrs(lang)}>
            <div className="tb-event__top">
              <p className="tb-event__date">{view.dayLabel}</p>
              <p className="tb-event__time">
                {view.timeLabel.replace(/\s+(am|pm)\b/gi, "\u00A0$1")}{" "}
                <span className="tb-event__zone">({view.zoneLabel})</span>
              </p>
            </div>

            <h3 className="tb-event__title">{view.title}</h3>
            {view.subtitle && <p className="tb-event__sub">{view.subtitle}</p>}

            {view.muhurat && (
              <div className="tb-event__muhurat">
                <span className="tb-event__meta-label">{t(TB.muhuratLabel)}</span>
                <p>{view.muhurat}</p>
              </div>
            )}

            <dl className="tb-event__details">
              <div>
                <dt>{view.venueName}</dt>
                <dd>{t(view.venue.address)}</dd>
              </div>
              {view.dressCode && (
                <div>
                  <dt>{t(TB.attireLabel)}</dt>
                  <dd className="tb-event__attire">
                    <span className="tb-swatches" aria-hidden="true">
                      {style.swatches.map((hex) => (
                        <i key={hex} className="tb-swatch" style={{ backgroundColor: hex }} />
                      ))}
                    </span>
                    <span>{view.dressCode}</span>
                  </dd>
                </div>
              )}
            </dl>

            {view.event.etiquetteNote && (
              <p className="tb-event__note">{t(view.event.etiquetteNote)}</p>
            )}

            <div className="tb-event__actions">
              <MapLink venue={view.venue}>
                {({ preferred }) => (
                  <a
                    className="tb-btn tb-btn--outline"
                    href={preferred}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t(TB.directions)}
                  </a>
                )}
              </MapLink>
              <AddToCalendar event={view.event}>
                {({ downloadIcs, googleUrl }) => (
                  <>
                    <button type="button" className="tb-btn tb-btn--outline" onClick={downloadIcs}>
                      {t(TB.addCalendar)} (.ics)
                    </button>
                    <a
                      className="tb-btn tb-btn--quiet"
                      href={googleUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t(TB.googleCal)}
                    </a>
                  </>
                )}
              </AddToCalendar>
              {view.event.rsvp !== false && (
                <a className="tb-btn tb-btn--silk" href="#tb-rsvp">
                  {t(TB.rsvpThis)}
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Ceremonies({ ceremonies }: { ceremonies: Record<string, CeremonyStyle> }) {
  const { t, lang, guest } = useInvite();

  return (
    <section
      id="tb-events"
      className="tb-section tb-tussar tb-events"
      aria-labelledby="tb-events-h"
    >
      <div className="tb-wrap">
        <Reveal effect="rise" className="tb-head">
          <p className="tb-kicker" {...langAttrs(lang)}>
            {t(TB.eventsKicker)}
          </p>
          <h2 id="tb-events-h" className="tb-heading" {...langAttrs(lang)}>
            {t(TB.eventsTitle)}
          </h2>
          {guest && (
            <p className="tb-events__guest-tag" {...langAttrs(lang)}>
              {t(TB.eventsPrivateNote)} · {t(guest.greeting)}
            </p>
          )}
          <ButiDivider tone="tussar" className="tb-head__divider" />
        </Reveal>

        <EventList
          className="tb-events__list"
          renderEvent={(view) => {
            const style = ceremonies[view.event.id];
            if (!style) {
              throw new Error(`[tana-bana] missing ceremonies style for event "${view.event.id}"`);
            }
            return <CeremonyCard key={view.event.id} view={view} style={style} />;
          }}
        />
      </div>
    </section>
  );
}
