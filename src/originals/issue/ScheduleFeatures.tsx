/**
 * Feature 03 (P. 06) — The Weekend Features (Events as Magazine Features).
 * Powered by core `<EventList>` (strictly filtered to the `?g=` guest's invited events),
 * with time, venue, dress-code fabric swatches, Muhurat callout, .ics / Google Calendar,
 * Maps deep links, and RSVP jump. Includes a typographic specimen fallback when no photo is set.
 */
import {
  AddToCalendar,
  EventList,
  MapLink,
  Reveal,
  langAttrs,
  useInvite,
  type EventView,
} from "../core";
import { IssuePhoto } from "./assets";
import type { EventFeatureMeta } from "./config";
import { IS } from "./copy";

export interface ScheduleFeaturesProps {
  metaByEvent: Record<string, EventFeatureMeta>;
  onJumpToRsvp: () => void;
}

function EventFeatureCard({
  view,
  index,
  meta,
  onJumpToRsvp,
}: {
  view: EventView;
  index: number;
  meta: EventFeatureMeta;
  onJumpToRsvp: () => void;
}) {
  const { lang, t } = useInvite();
  const isReversed = index % 2 === 1;
  const featureNo = String(index + 1).padStart(2, "0");

  return (
    <Reveal effect="rise">
      <article
        id={`event-${view.event.id}`}
        className={isReversed ? "is-event-spread is-event-spread--rev" : "is-event-spread"}
        style={{ "--is-event-accent": meta.accent } as React.CSSProperties}
      >
        {/* Editorial Photo (or Weak-Photo Typographic Specimen Fallback) */}
        <div className="is-event-spread__media">
          {meta.photo ? (
            <figure className="is-plate">
              <div className="is-plate__frame is-plate__frame--4x3">
                <IssuePhoto
                  name={meta.photo}
                  sizes="(min-width: 960px) 48vw, 100vw"
                  className="is-plate__img"
                />
              </div>
              <figcaption className="is-plate__cap">
                <span className="is-mono">FIG. {String(index + 7).padStart(2, "0")}</span>
                <span {...langAttrs(lang)}>{t(meta.plateCaption)}</span>
              </figcaption>
            </figure>
          ) : (
            <div className="is-specimen-card" aria-hidden="true">
              <span className="is-mono">{t(meta.slot)}</span>
              <p className="is-display-md" {...langAttrs(lang)}>
                {view.title}
              </p>
              <div className="is-swatches is-swatches--lg">
                {meta.swatches.map((hex) => (
                  <span key={hex} className="is-swatch" style={{ backgroundColor: hex }} />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Editorial Feature Column */}
        <div className="is-event-spread__copy">
          <div className="is-event-spread__head">
            <span className="is-mono is-event-spread__slot" {...langAttrs(lang)}>
              {t(IS.featureLabel).toUpperCase()} {featureNo} · {t(meta.slot)}
            </span>
            <h3 className="is-display-md" {...langAttrs(lang)}>
              {view.title}
            </h3>
            {view.subtitle && (
              <p className="is-standfirst is-event-spread__standfirst" {...langAttrs(lang)}>
                {view.subtitle}
              </p>
            )}
          </div>

          <dl className="is-spec-list">
            <div className="is-spec-row">
              <dt className="is-mono" {...langAttrs(lang)}>
                {t(IS.whenLabel)}
              </dt>
              <dd {...langAttrs(lang)}>
                <strong>{view.dayLabel}</strong>
                <span>
                  {view.timeLabel} ({view.zoneLabel})
                </span>
              </dd>
            </div>

            <div className="is-spec-row">
              <dt className="is-mono" {...langAttrs(lang)}>
                {t(IS.whereLabel)}
              </dt>
              <dd {...langAttrs(lang)}>
                <strong>{view.venueName}</strong>
                <span>{view.address}</span>
              </dd>
            </div>

            {view.dressCode && (
              <div className="is-spec-row">
                <dt className="is-mono" {...langAttrs(lang)}>
                  {t(IS.dressLabel)}
                </dt>
                <dd>
                  <div className="is-dress-wrap">
                    <span className="is-swatches" aria-hidden="true">
                      {meta.swatches.map((hex) => (
                        <span key={hex} className="is-swatch" style={{ backgroundColor: hex }} />
                      ))}
                    </span>
                    <span {...langAttrs(lang)}>{view.dressCode}</span>
                  </div>
                </dd>
              </div>
            )}
          </dl>

          {view.muhurat && (
            <div className="is-muhurat-box">
              <span className="is-mono is-eyebrow" {...langAttrs(lang)}>
                {t(IS.muhuratLabel)}
              </span>
              <p {...langAttrs(lang)}>{view.muhurat}</p>
            </div>
          )}

          {(view.etiquetteNote || view.event.kidsWelcome) && (
            <div className="is-event-notes">
              {view.etiquetteNote && (
                <p className="is-event-note" {...langAttrs(lang)}>
                  <strong className="is-mono">{t(IS.noteLabel)}:</strong> {view.etiquetteNote}
                </p>
              )}
              {view.event.kidsWelcome && (
                <span className="is-kids-pill" {...langAttrs(lang)}>
                  {t(IS.kidsBadge)}
                </span>
              )}
            </div>
          )}

          {/* Calendar, Map & RSVP Actions */}
          <div className="is-event-actions">
            <AddToCalendar event={view.event}>
              {({ googleUrl, downloadIcs }) => (
                <>
                  <button
                    type="button"
                    className="is-btn is-btn--outline"
                    onClick={downloadIcs}
                    {...langAttrs(lang)}
                  >
                    {t(IS.addCalendar)}
                  </button>
                  <a
                    className="is-btn is-btn--outline"
                    href={googleUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    {...langAttrs(lang)}
                  >
                    {t(IS.googleCalendar)}
                  </a>
                </>
              )}
            </AddToCalendar>

            <MapLink venue={view.venue}>
              {({ preferred }) => (
                <a
                  className="is-btn is-btn--outline"
                  href={preferred}
                  target="_blank"
                  rel="noopener noreferrer"
                  {...langAttrs(lang)}
                >
                  {t(IS.openMap)} ↗
                </a>
              )}
            </MapLink>

            <button
              type="button"
              className="is-btn is-btn--accent"
              onClick={onJumpToRsvp}
              {...langAttrs(lang)}
            >
              {t(IS.rsvpThisEvent)}
            </button>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function ScheduleFeatures({ metaByEvent, onJumpToRsvp }: ScheduleFeaturesProps) {
  const { lang, t } = useInvite();

  return (
    <section
      id="schedule"
      className="is-section is-section--deferred is-schedule"
      aria-labelledby="schedule-heading"
    >
      <div className="is-wrap">
        <Reveal effect="rise">
          <div className="is-spread-head">
            <div className="is-spread-head__meta">
              <span className="is-mono is-eyebrow" {...langAttrs(lang)}>
                {t(IS.featureLabel)} 03
              </span>
              <span className="is-mono is-folio-tag">{t(IS.pagePrefix)} 06</span>
            </div>
            <h2 id="schedule-heading" className="is-display-lg" {...langAttrs(lang)}>
              {t(IS.secSchedule)}
            </h2>
            <p className="is-standfirst is-spread-head__sub" {...langAttrs(lang)}>
              {t(IS.scheduleStandfirst)}
            </p>
          </div>
        </Reveal>

        <EventList
          className="is-schedule__list"
          renderEvent={(view, idx) => {
            const meta = metaByEvent[view.event.id];
            if (!meta) {
              throw new Error(`[issue] missing EventFeatureMeta for event "${view.event.id}"`);
            }
            return (
              <EventFeatureCard
                key={view.event.id}
                view={view}
                index={idx}
                meta={meta}
                onJumpToRsvp={onJumpToRsvp}
              />
            );
          }}
        />
      </div>
    </section>
  );
}
