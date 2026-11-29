/**
 * Section 6 · The Schedule as colour-blocked editions. Only the guest's events (`?g=`), one band
 * each in its signature tone (sacred ceremonies never sit on black), with a 4:5 photo, time and
 * muhurat, venue, a fabric-tone dress-code strip, Maps / .ics / Google Calendar, an expandable
 * guest note, and a jump to that event's RSVP.
 */
import {
  AddToCalendar,
  EventList,
  MapLink,
  isIndic,
  langAttrs,
  useInvite,
  type EventView,
} from "../core";
import { Photo } from "./assets";
import type { EventEditionSpec } from "./config";
import { MG } from "./copy";
import { Rise, SectionHead, Wipe, plate } from "./ui";

function Edition({
  view,
  index,
  total,
  spec,
}: {
  view: EventView;
  index: number;
  total: number;
  spec: EventEditionSpec;
}) {
  const { t, lang } = useInvite();
  const indic = isIndic(lang);
  const rsvp = view.event.rsvp !== false;
  return (
    <article
      className="mg-edition"
      data-tone={spec.tone}
      data-flip={index % 2 === 1 ? "" : undefined}
      aria-labelledby={`mg-ed-${view.event.id}`}
    >
      <div className="mg-edition__inner">
        <Wipe className="mg-edition__media">
          <Photo name={spec.photo} sizes="(min-width: 900px) 38vw, 92vw" className="mg-cover-img" />
          <span className="mg-plate mg-plate--on-photo">
            {t(MG.editionNum)} {plate(index + 1, indic)} / {plate(total, indic)}
          </span>
        </Wipe>

        <Rise className="mg-edition__body">
          <p className="mg-edition__day" {...langAttrs(lang)}>
            {view.dayLabel}
          </p>
          <h3 id={`mg-ed-${view.event.id}`} className="mg-edition__title" {...langAttrs(lang)}>
            {view.title}
          </h3>
          {view.subtitle && (
            <p className="mg-edition__sub" {...langAttrs(lang)}>
              {view.subtitle}
            </p>
          )}

          <dl className="mg-edition__spec" {...langAttrs(lang)}>
            <div>
              <dt>{t(MG.timeLabel)}</dt>
              <dd className="mg-tabular">
                {view.timeLabel} <span className="mg-edition__zone">{view.zoneLabel}</span>
              </dd>
            </div>
            {view.muhurat && (
              <div>
                <dt>{t(MG.muhurat)}</dt>
                <dd>{view.muhurat}</dd>
              </div>
            )}
            <div>
              <dt>{t(MG.venueLabel)}</dt>
              <dd>
                {view.venueName}
                <span className="mg-edition__addr">{view.address}</span>
              </dd>
            </div>
            {view.dressCode && (
              <div>
                <dt>{t(MG.dressCode)}</dt>
                <dd>
                  <span className="mg-swatches" aria-hidden="true">
                    {spec.swatches.map((hex) => (
                      <i key={hex} style={{ background: hex }} />
                    ))}
                  </span>
                  {view.dressCode}
                </dd>
              </div>
            )}
          </dl>

          <div className="mg-edition__actions">
            <MapLink venue={view.venue}>
              {({ preferred }) => (
                <a
                  className="mg-btn mg-btn--tone"
                  href={preferred}
                  target="_blank"
                  rel="noopener noreferrer"
                  {...langAttrs(lang)}
                >
                  {t(MG.mapsBtn)}
                </a>
              )}
            </MapLink>
            <AddToCalendar event={view.event}>
              {({ googleUrl, downloadIcs }) => (
                <>
                  <button
                    type="button"
                    className="mg-btn mg-btn--tone"
                    onClick={downloadIcs}
                    {...langAttrs(lang)}
                  >
                    {t(MG.icsBtn)}
                  </button>
                  <a
                    className="mg-btn mg-btn--tone"
                    href={googleUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    {...langAttrs(lang)}
                  >
                    {t(MG.googleCalBtn)}
                  </a>
                </>
              )}
            </AddToCalendar>
            {rsvp && (
              <a
                className="mg-btn mg-btn--tone-solid"
                href={`#mg-rsvp-${view.event.id}`}
                {...langAttrs(lang)}
              >
                {t(MG.rsvpThis)}
              </a>
            )}
          </div>

          {view.etiquetteNote && (
            <details className="mg-edition__note">
              <summary {...langAttrs(lang)}>{t(MG.etiquetteToggle)}</summary>
              <p {...langAttrs(lang)}>{view.etiquetteNote}</p>
            </details>
          )}
        </Rise>
      </div>
    </article>
  );
}

export function Schedule({ editions }: { editions: Record<string, EventEditionSpec> }) {
  return (
    <section id="mg-events" className="mg-schedule" aria-labelledby="mg-events-h">
      <div className="mg-section mg-schedule__head">
        <div className="mg-container">
          <SectionHead
            id="mg-events-h"
            kicker={MG.scheduleKicker}
            heading={MG.scheduleHeading}
            lead={MG.scheduleSub}
          />
        </div>
      </div>
      <div className="mg-editions">
        <EventList>
          {(views) =>
            views.map((view, i) => {
              const spec = editions[view.event.id];
              if (!spec) throw new Error(`[monogram] no edition spec for event "${view.event.id}"`);
              return (
                <Edition
                  key={view.event.id}
                  view={view}
                  index={i}
                  total={views.length}
                  spec={spec}
                />
              );
            })
          }
        </EventList>
      </div>
    </section>
  );
}
