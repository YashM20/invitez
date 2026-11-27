/**
 * Chapters 4–8 · Event Chapter (1 per invited event, scoped by `?g=`).
 * Full-screen graded ceremony still, event title, day/time, optional Muhurat,
 * venue name, 3 tactile dress-code colour dots + attire guidance, and a 3-pill quick bar:
 * Map, Calendar (.ics), and Details ↑ (opening the Event Details BottomSheet).
 */
import { AddToCalendar, langAttrs, MapLink, useInvite, type EventView } from "../core";
import { StoryPhoto, StoryVideo } from "./assets";
import type { EventVisual } from "./config";
import { ST } from "./copy";

export interface EventChapterProps {
  view: EventView;
  visual: EventVisual;
  eventNumber: number;
  eventTotal: number;
  active: boolean;
  preloadNext: boolean;
  paused: boolean;
  reducedMotion: boolean;
  onOpenDetails: () => void;
}

export function EventChapter({
  view,
  visual,
  eventNumber,
  eventTotal,
  active,
  preloadNext,
  paused,
  reducedMotion,
  onOpenDetails,
}: EventChapterProps) {
  const { lang, t } = useInvite();

  return (
    <article
      className={active ? "st-chapter st-event is-active" : "st-chapter st-event"}
      aria-label={view.title}
      {...langAttrs(lang)}
    >
      <div className="st-media">
        {visual.video ? (
          <StoryVideo
            name={visual.video}
            active={active}
            preloadNext={preloadNext}
            paused={paused}
            reducedMotion={reducedMotion}
          />
        ) : visual.photo ? (
          <StoryPhoto name={visual.photo} className="st-media-img st-ken-burns" />
        ) : null}
      </div>
      <div className="st-scrim st-scrim--bottom" aria-hidden="true" />

      <div className="st-event__inner">
        <div className="st-event__top st-rise">
          <p className="st-eyebrow">
            {t(visual.mood)} · {String(eventNumber).padStart(2, "0")}/
            {String(eventTotal).padStart(2, "0")}
          </p>
          <h2 className="st-event__title">{view.title}</h2>

          <div className="st-event__datetime">
            <p className="st-event__day">{view.dayLabel}</p>
            <p className="st-event__time">
              {view.timeLabel} · {view.zoneLabel}
            </p>
          </div>

          {view.muhurat && (
            <p className="st-event__muhurat">
              <span>{t(ST.muhuratLabel)}:</span> {view.muhurat}
            </p>
          )}
        </div>

        <div className="st-event__info st-rise st-rise--d2">
          <p className="st-event__venue">{view.venueName}</p>
          {view.dressCode && (
            <div className="st-event__dress">
              <span className="st-swatches" aria-hidden="true">
                {visual.swatches.map((hex) => (
                  <i key={hex} style={{ background: hex }} />
                ))}
              </span>
              <span className="st-event__dress-text">{view.dressCode}</span>
            </div>
          )}
        </div>

        {/* 3-pill quick bar: Map · Calendar · Details ↑ */}
        <div className="st-quickbar st-rise st-rise--d3" data-interactive="true">
          <MapLink venue={view.venue}>
            {({ directions }) => (
              <a className="st-qpill" href={directions} target="_blank" rel="noopener noreferrer">
                <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
                  <path
                    d="M8 14s4.5-4.1 4.5-7.8A4.5 4.5 0 1 0 3.5 6.2C3.5 9.9 8 14 8 14Z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    fill="none"
                  />
                  <circle cx="8" cy="6.2" r="1.5" fill="currentColor" />
                </svg>
                <span>{t(ST.mapPill)}</span>
              </a>
            )}
          </MapLink>

          <AddToCalendar event={view.event}>
            {({ downloadIcs }) => (
              <button type="button" className="st-qpill" onClick={downloadIcs}>
                <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
                  <rect
                    x="2.2"
                    y="3.2"
                    width="11.6"
                    height="10.6"
                    rx="2"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    fill="none"
                  />
                  <path
                    d="M5 1.8v2.6M11 1.8v2.6M2.2 6.5h11.6"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
                <span>{t(ST.calendarPill)}</span>
              </button>
            )}
          </AddToCalendar>

          <button type="button" className="st-qpill st-qpill--accent" onClick={onOpenDetails}>
            <span>{t(ST.detailsPill)}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export interface EventDetailsContentProps {
  view: EventView;
  visual: EventVisual;
  onJumpToRsvp: () => void;
}

/** Content rendered inside the Event Details BottomSheet. */
export function EventDetailsContent({ view, visual, onJumpToRsvp }: EventDetailsContentProps) {
  const { lang, t } = useInvite();
  return (
    <div className="st-edetails" {...langAttrs(lang)}>
      <p className="st-edetails__when">
        {view.dayLabel} · {view.timeLabel} ({view.zoneLabel})
      </p>
      {view.subtitle && <p className="st-edetails__desc">{view.subtitle}</p>}

      {view.muhurat && (
        <div className="st-edetails__block">
          <p className="st-edetails__label">{t(ST.muhuratLabel)}</p>
          <p className="st-edetails__val">{view.muhurat}</p>
        </div>
      )}

      <div className="st-edetails__block">
        <p className="st-edetails__label">{t(ST.venueLabel)}</p>
        <p className="st-edetails__val">
          <strong>{view.venueName}</strong>
          <br />
          {t(view.venue.address)}
        </p>
      </div>

      {view.dressCode && (
        <div className="st-edetails__block">
          <p className="st-edetails__label">{t(ST.dressCode)}</p>
          <div className="st-edetails__dress">
            <span className="st-swatches" aria-hidden="true">
              {visual.swatches.map((hex) => (
                <i key={hex} style={{ background: hex }} />
              ))}
            </span>
            <span>{view.dressCode}</span>
          </div>
        </div>
      )}

      {view.etiquetteNote && (
        <div className="st-edetails__block">
          <p className="st-edetails__label">{t(ST.etiquetteLabel)}</p>
          <p className="st-edetails__val">{view.etiquetteNote}</p>
        </div>
      )}

      {view.event.kidsWelcome && <p className="st-edetails__kids">{t(ST.kidsWelcome)}</p>}

      <div className="st-edetails__actions">
        <MapLink venue={view.venue}>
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
        <AddToCalendar event={view.event}>
          {({ googleUrl, downloadIcs }) => (
            <div className="st-edetails__calrow">
              <a
                className="st-btn st-btn--ghost"
                href={googleUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t(ST.googleCal)}
              </a>
              <button type="button" className="st-btn st-btn--ghost" onClick={downloadIcs}>
                {t(ST.downloadIcs)}
              </button>
            </div>
          )}
        </AddToCalendar>
        <button
          type="button"
          className="st-btn st-btn--primary st-btn--full st-btn--gold"
          onClick={onJumpToRsvp}
        >
          {t(ST.rsvpThisEvent)}
        </button>
      </div>
    </div>
  );
}
