/**
 * Section 5 · The Celebrations (Multi-event itinerary).
 * Uses core's `<EventList>` so each `?g=` household sees only their invited ceremonies.
 * Each card carries a candlelit still, day/time in the venue's timezone, exact Muhurat when
 * present, attire guidance, etiquette note, 1-tap `<MapLink>`, and `<AddToCalendar>`.
 */
import {
  AddToCalendar,
  EventList,
  langAttrs,
  MapLink,
  Reveal,
  useInvite,
  type EventView,
} from "../core";
import { Photo } from "./assets";
import { VC } from "./copy";

function EventCard({
  view,
  index,
  photoKey,
}: {
  view: EventView;
  index: number;
  photoKey?: string;
}) {
  const { t, lang } = useInvite();
  const { event, venue } = view;
  const num = String(index + 1).padStart(2, "0");

  return (
    <Reveal effect="rise" as="article" className="vc-event vc-silk-card">
      <span className="vc-event__knot" aria-hidden="true" />
      <div className="vc-event__layout">
        {photoKey && (
          <div className="vc-event__media">
            <Photo
              name={photoKey}
              sizes="(min-width: 900px) 34vw, 92vw"
              className="vc-event__img"
            />
            <span className="vc-event__num" aria-hidden="true">
              {num}
            </span>
          </div>
        )}

        <div className="vc-event__body" {...langAttrs(lang)}>
          <div className="vc-event__top">
            <p className="vc-event__when">
              <span className="vc-nowrap">{view.dayLabel}</span>
              <span className="vc-dot" aria-hidden="true" />
              <span className="vc-nowrap">
                {view.timeLabel} {view.zoneLabel}
              </span>
            </p>
            <h3 className="vc-event__title">
              <span className="vc-gold-foil">{view.title}</span>
            </h3>
            {view.subtitle && <p className="vc-event__sub">{view.subtitle}</p>}
          </div>

          {view.muhurat && (
            <div className="vc-event__muhurat">
              <span className="vc-event__label">{t(VC.muhurat)}</span>
              <span className="vc-event__muhurat-val">{view.muhurat}</span>
            </div>
          )}

          <dl className="vc-event__facts">
            <div>
              <dt>{t(VC.venue)}</dt>
              <dd>{view.venueName}</dd>
            </div>
            {view.dressCode && (
              <div>
                <dt>{t(VC.dressCode)}</dt>
                <dd>{view.dressCode}</dd>
              </div>
            )}
          </dl>

          {event.etiquetteNote && <p className="vc-event__note">{t(event.etiquetteNote)}</p>}

          <div className="vc-event__actions">
            {venue && (
              <MapLink venue={venue} className="vc-btn vc-btn--subtle" label={t(VC.directions)} />
            )}
            <AddToCalendar event={event}>
              {({ googleUrl, downloadIcs }) => (
                <>
                  <button
                    type="button"
                    className="vc-btn vc-btn--quiet vc-btn--compact"
                    onClick={downloadIcs}
                  >
                    {t(VC.downloadIcs)}
                  </button>
                  <a
                    className="vc-btn vc-btn--quiet vc-btn--compact"
                    href={googleUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t(VC.googleCal)}
                  </a>
                </>
              )}
            </AddToCalendar>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export function Events({ photos }: { photos: Record<string, string> }) {
  const { t, lang } = useInvite();
  return (
    <section id="vc-events" className="vc-section vc-events" aria-labelledby="vc-events-h">
      <div className="vc-wrap">
        <Reveal effect="fade" className="vc-head">
          <p className="vc-eyebrow" {...langAttrs(lang)}>
            {t(VC.eventsEyebrow)}
          </p>
          <h2 id="vc-events-h" className="vc-heading" {...langAttrs(lang)}>
            <span className="vc-gold-foil">{t(VC.eventsHeading)}</span>
          </h2>
          <p className="vc-lead" {...langAttrs(lang)}>
            {t(VC.eventsLead)}
          </p>
        </Reveal>

        <EventList
          className="vc-events__list"
          renderEvent={(view, i) => (
            <EventCard view={view} index={i} photoKey={photos[view.event.id]} />
          )}
        />
      </div>
    </section>
  );
}
