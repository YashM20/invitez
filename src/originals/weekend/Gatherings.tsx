/**
 * The gatherings: one unhurried diptych per invited event. Each card carries its own light, and
 * while "Follow the schedule" is on, the card crossing the middle of the screen sets the horizon.
 */
import { useEffect, useRef } from "react";
import {
  AddToCalendar,
  MapLink,
  Reveal,
  UI,
  describeEvent,
  langAttrs,
  observeInView,
  useInvite,
  type InviteEvent,
} from "../core";
import { Photo } from "./assets";
import type { WeekendConfig } from "./config";
import { WK } from "./copy";
import { clockLabel, groupByDay, phaseForEvent } from "./horizon";
import { useHorizon } from "./HorizonContext";
import { HorizonIcon } from "./icons";
import { PHASE_LABEL } from "./Ribbon";
import { SectionHead } from "./SectionHead";

function EventCard({
  cfg,
  event,
  dayNumber,
  index,
}: {
  cfg: WeekendConfig;
  event: InviteEvent;
  dayNumber: string;
  index: number;
}) {
  const { config, t, lang } = useInvite();
  const { followPhase } = useHorizon();
  const ref = useRef<HTMLElement>(null);
  const view = describeEvent(config, event, lang);
  const meta = cfg.eventsMeta[event.id];
  const phase = phaseForEvent(cfg, event);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return observeInView(
      el,
      (entry) => {
        if (entry.isIntersecting) followPhase(phase);
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
  }, [followPhase, phase]);

  return (
    <article
      ref={ref}
      id={`wk-event-${event.id}`}
      className="wk-event"
      data-flip={index % 2 ? "" : undefined}
      data-phase={phase}
      aria-labelledby={`wk-event-${event.id}-h`}
    >
      <Reveal effect="clip" className="wk-event__media">
        {meta?.photo ? (
          <figure className="wk-event__photo">
            <Photo name={meta.photo} sizes="(min-width: 900px) 42vw, 92vw" />
          </figure>
        ) : (
          <div className="wk-event__field" aria-hidden="true">
            {meta?.swatches.map((c) => (
              <i key={c} style={{ background: c }} />
            ))}
          </div>
        )}
      </Reveal>

      <Reveal effect="rise" className="wk-event__body">
        <div {...langAttrs(lang)}>
          <p className="wk-event__tag">
            <span className="wk-num">
              {t(WK.dayPrefix)} {dayNumber} · {clockLabel(event)}
            </span>
            <span className="wk-event__light">
              <HorizonIcon phase={phase} />
              {t(WK[PHASE_LABEL[phase]])}
            </span>
          </p>
          <h3 id={`wk-event-${event.id}-h`} className="wk-event__title">
            {view.title}
          </h3>
          {view.subtitle && <p className="wk-event__sub">{view.subtitle}</p>}

          <dl className="wk-facts">
            <div>
              <dt>{t(WK.whenLabel)}</dt>
              <dd>
                {view.dayLabel}
                <br />
                {view.timeLabel} {view.zoneLabel}
              </dd>
            </div>
            {view.muhurat && (
              <div>
                <dt>{t(WK.muhuratLabel)}</dt>
                <dd>{view.muhurat}</dd>
              </div>
            )}
            <div>
              <dt>{t(WK.venueLabel)}</dt>
              <dd>
                {view.venueName}
                <br />
                <span className="wk-facts__soft">{view.address}</span>
              </dd>
            </div>
            {view.dressCode && (
              <div>
                <dt>{t(WK.attireLabel)}</dt>
                <dd>
                  {meta?.swatches && (
                    <span className="wk-swatches" aria-hidden="true">
                      {meta.swatches.map((c) => (
                        <i key={c} style={{ background: c }} />
                      ))}
                    </span>
                  )}
                  {view.dressCode}
                </dd>
              </div>
            )}
            {(view.etiquetteNote || meta?.shuttle || event.kidsWelcome) && (
              <div>
                <dt>{t(WK.conciergeNoteLabel)}</dt>
                <dd>
                  {[view.etiquetteNote, meta?.shuttle && t(meta.shuttle)].filter(Boolean).join(" ")}
                  {event.kidsWelcome && (
                    <span className="wk-facts__soft wk-facts__kids">{t(WK.kidsWelcome)}</span>
                  )}
                </dd>
              </div>
            )}
          </dl>

          <div className="wk-event__actions">
            <AddToCalendar event={event}>
              {({ googleUrl, downloadIcs }) => (
                <>
                  <button type="button" className="wk-btn" onClick={downloadIcs}>
                    {t(UI.addToCalendar)} <span className="wk-btn__tag">.ics</span>
                  </button>
                  <a className="wk-btn" href={googleUrl} target="_blank" rel="noopener noreferrer">
                    {t(UI.googleCalendar)}
                  </a>
                </>
              )}
            </AddToCalendar>
            <MapLink venue={view.venue}>
              {({ preferred }) => (
                <a className="wk-btn" href={preferred} target="_blank" rel="noopener noreferrer">
                  {t(WK.openMaps)}
                </a>
              )}
            </MapLink>
            {event.rsvp !== false && (
              <a className="wk-btn wk-btn--primary" href={`#wk-rsvp-${event.id}`}>
                {t(WK.rsvpThisEvent)}
              </a>
            )}
          </div>
        </div>
      </Reveal>
    </article>
  );
}

export function Gatherings({ cfg }: { cfg: WeekendConfig }) {
  const { t, events } = useInvite();
  const days = groupByDay(cfg, events);
  let index = 0;
  return (
    <section id="wk-events" className="wk-section wk-events" aria-labelledby="wk-events-h">
      <div className="wk-shell">
        <SectionHead id="wk-events-h" kicker={t(WK.eventsKicker)} title={t(WK.eventsHeading)} />
        <div className="wk-events__list">
          {days.flatMap((d) =>
            d.events.map((e) => (
              <EventCard
                key={e.id}
                cfg={cfg}
                event={e}
                dayNumber={d.meta.dayNumber}
                index={index++}
              />
            )),
          )}
        </div>
      </div>
    </section>
  );
}
