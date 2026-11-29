/**
 * Exhibition Rooms — One numbered gallery wing per invited ceremony (scoped by ?g= via core EventList).
 * Includes museum-framed event photo, wall plaque, exact time & muhurat, venue, 3-swatch dress code,
 * AddToCalendar (.ics + Google), MapLink, and direct RSVP jump.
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
import { GalleryPhoto } from "./assets";
import type { RoomCasting } from "./config";
import { AT } from "./copy";

function RoomCard({
  view,
  index,
  casting,
}: {
  view: EventView;
  index: number;
  casting: RoomCasting | undefined;
}) {
  const { t, lang } = useInvite();
  const roomNum = casting?.roomNumber ?? String(index + 1).padStart(2, "0");
  const flip = index % 2 === 1;

  return (
    <Reveal
      effect="rise"
      mode="once"
      as="article"
      className={flip ? "at-room at-room--flip" : "at-room"}
    >
      <div className="at-room__media" data-room={view.event.id}>
        {casting && (
          <div className="at-frame">
            <div className="at-frame__inner">
              <GalleryPhoto name={casting.photo} sizes="(min-width: 900px) 520px, 92vw" />
            </div>
          </div>
        )}
      </div>

      <div className="at-room__plaque">
        <p className="at-room__tag" {...langAttrs(lang)}>
          <span>
            {t(AT.roomPrefix)} {roomNum}
          </span>
          {casting && (
            <>
              <span aria-hidden="true">·</span>
              <span>{t(casting.wing)}</span>
            </>
          )}
        </p>

        <h3 className="at-room__title" {...langAttrs(lang)}>
          {view.title}
        </h3>

        {view.subtitle && (
          <p className="at-room__subtitle" {...langAttrs(lang)}>
            {view.subtitle}
          </p>
        )}

        <div className="at-room__specs">
          <div>
            <p className="at-spec-item__label" {...langAttrs(lang)}>
              {view.dayLabel}
            </p>
            <p className="at-spec-item__val" {...langAttrs(lang)}>
              {view.timeLabel}
              {view.zoneLabel ? ` (${view.zoneLabel})` : ""}
            </p>
          </div>

          <div>
            <p className="at-spec-item__label" {...langAttrs(lang)}>
              {t(AT.venueLabel)}
            </p>
            <p className="at-spec-item__val" {...langAttrs(lang)}>
              {view.venueName}
            </p>
            <p className="at-spec-item__sub" {...langAttrs(lang)}>
              {view.address}
            </p>
          </div>
        </div>

        {view.muhurat && (
          <div className="at-room__muhurat">
            <p className="at-spec-item__label" {...langAttrs(lang)}>
              {t(AT.muhuratLabel)}
            </p>
            <p className="at-spec-item__val" {...langAttrs(lang)}>
              {view.muhurat}
            </p>
          </div>
        )}

        {view.dressCode && (
          <div>
            <p className="at-spec-item__label" {...langAttrs(lang)}>
              {t(AT.dressCodeLabel)}
            </p>
            <div className="at-room__dress">
              {casting && (
                <span
                  className="at-swatches"
                  role="img"
                  aria-label={t(casting.swatchLabel)}
                  title={t(casting.swatchLabel)}
                >
                  {casting.swatches.map((hex) => (
                    <span key={hex} className="at-swatch" style={{ backgroundColor: hex }} />
                  ))}
                </span>
              )}
              <span className="at-spec-item__val" {...langAttrs(lang)}>
                {view.dressCode}
              </span>
            </div>
          </div>
        )}

        {view.etiquetteNote && (
          <p className="at-room__etiquette" {...langAttrs(lang)}>
            {view.etiquetteNote}
          </p>
        )}

        <div className="at-room__actions">
          <AddToCalendar event={view.event}>
            {({ googleUrl, downloadIcs }) => (
              <>
                <button
                  type="button"
                  className="at-btn at-btn--sm"
                  onClick={downloadIcs}
                  {...langAttrs(lang)}
                >
                  {t(AT.addCalendar)} (.ics)
                </button>
                <a
                  className="at-btn at-btn--sm at-btn--ghost"
                  href={googleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  {...langAttrs(lang)}
                >
                  {t(AT.googleCalendar)}
                </a>
              </>
            )}
          </AddToCalendar>

          <MapLink venue={view.venue}>
            {({ preferred }) => (
              <a
                className="at-btn at-btn--sm at-btn--ghost"
                href={preferred}
                target="_blank"
                rel="noopener noreferrer"
                {...langAttrs(lang)}
              >
                {t(AT.directions)}
              </a>
            )}
          </MapLink>

          {view.event.rsvp !== false && (
            <a
              className="at-btn at-btn--sm at-btn--primary"
              href="#guest-book"
              {...langAttrs(lang)}
            >
              {t(AT.rsvpRoom)}
            </a>
          )}
        </div>
      </div>
    </Reveal>
  );
}

export function ExhibitionRooms({ rooms }: { rooms: Record<string, RoomCasting> }) {
  const { t, lang, events } = useInvite();

  return (
    <section
      className="at-section at-section--alcove at-section--lazy"
      id="exhibition-rooms"
      aria-labelledby="at-rooms-heading"
    >
      <div className="at-container">
        <Reveal effect="rise" mode="once">
          <div className="at-rooms__head">
            <div>
              <p className="at-eyebrow" {...langAttrs(lang)}>
                {t(AT.roomsEyebrow)}
              </p>
              <h2 className="at-h2" id="at-rooms-heading" {...langAttrs(lang)}>
                {t(AT.roomsHeading)}
              </h2>
              <p className="at-lead" {...langAttrs(lang)}>
                {t(AT.roomsLead)}
              </p>
            </div>
            <p className="at-walk__count">01 — 0{events.length}</p>
          </div>
        </Reveal>

        <div className="at-rooms__list">
          <EventList>
            {(views) =>
              views.map((view, i) => (
                <RoomCard
                  key={view.event.id}
                  view={view}
                  index={i}
                  casting={rooms[view.event.id]}
                />
              ))
            }
          </EventList>
        </div>
      </div>
    </section>
  );
}
