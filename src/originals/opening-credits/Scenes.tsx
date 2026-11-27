/**
 * Events as screenplay scenes: a slug line (SCENE 2 · INT./EXT. DARBAR HALL · NIGHT), the title, and
 * a call block (call time, location, wardrobe, note), with calendar, map and RSVP per scene. Each
 * scene enters on a hard cut: a 120 ms dip to black, then the frame.
 */
import { useEffect, useRef } from "react";
import {
  AddToCalendar,
  EventList,
  MapLink,
  langAttrs,
  observeInView,
  useInvite,
  type EventView,
} from "../core";
import { Photo } from "./assets";
import type { SceneMeta } from "./config";
import { OC } from "./copy";

export type TimeOfDay = "morning" | "day" | "dusk" | "night";

const TOD_LABEL: Record<TimeOfDay, { en: string; hi: string }> = {
  morning: { en: "Morning", hi: "सुबह" },
  day: { en: "Day", hi: "दिन" },
  dusk: { en: "Dusk", hi: "सांझ" },
  night: { en: "Night", hi: "रात" },
};

export function timeOfDay(epoch: number, zone: string): TimeOfDay {
  const hour = Number(
    new Intl.DateTimeFormat("en-GB", { hour: "numeric", hourCycle: "h23", timeZone: zone }).format(
      epoch,
    ),
  );
  if (hour < 11) return "morning";
  if (hour < 16) return "day";
  if (hour < 19) return "dusk";
  return "night";
}

function Scene({ view, index, meta }: { view: EventView; index: number; meta: SceneMeta }) {
  const { t, lang } = useInvite();
  const ref = useRef<HTMLElement>(null);
  const tod = timeOfDay(view.times.start, view.times.zone);

  // The cut: hold black for 120 ms once the scene is a third in, then show the frame. Once.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const stop = observeInView(
      el,
      (entry) => {
        if (!entry.isIntersecting) return;
        el.dataset.cut = "";
        stop();
      },
      { threshold: 0.3 },
    );
    return stop;
  }, []);

  const set = lang === "en" ? view.venueName.toUpperCase() : view.venueName;
  return (
    <article
      ref={ref}
      id={`oc-scene-${view.event.id}`}
      className="oc-scene"
      data-tod={tod}
      aria-labelledby={`oc-scene-${view.event.id}-h`}
    >
      <div className="oc-scene__still">
        <Photo
          name={meta.photo}
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="oc-scene__img"
        />
        <span className="oc-scene__tod oc-credit" {...langAttrs(lang)}>
          {t(TOD_LABEL[tod])}
        </span>
      </div>
      <div className="oc-scene__script" {...langAttrs(lang)}>
        <p className="oc-scene__slug">
          <span className="oc-scene__no">
            {t(OC.scene)} {index + 1}
          </span>
          <span>
            {meta.setting} {set} — {t(TOD_LABEL[tod]).toUpperCase()}
          </span>
        </p>
        <h3 id={`oc-scene-${view.event.id}-h`} className="oc-scene__title">
          {view.title}
        </h3>
        {view.subtitle && <p className="oc-scene__sub">{view.subtitle}</p>}
        <dl className="oc-scene__call">
          <div>
            <dt className="oc-credit">{t(OC.call)}</dt>
            <dd>
              {view.dayLabel}
              <br />
              <time dateTime={new Date(view.times.start).toISOString()}>{view.timeLabel}</time>{" "}
              <span className="oc-scene__zone">{view.zoneLabel}</span>
            </dd>
          </div>
          <div>
            <dt className="oc-credit">{t(OC.location)}</dt>
            <dd>{view.venueName}</dd>
          </div>
          {view.dressCode && (
            <div>
              <dt className="oc-credit">{t(OC.wardrobe)}</dt>
              <dd>{view.dressCode}</dd>
            </div>
          )}
          {view.muhurat && (
            <div>
              <dt className="oc-credit">{t(OC.muhurat)}</dt>
              <dd>{view.muhurat}</dd>
            </div>
          )}
          {view.etiquetteNote && (
            <div className="oc-scene__note">
              <dt className="oc-credit">{t(OC.note)}</dt>
              <dd>{view.etiquetteNote}</dd>
            </div>
          )}
        </dl>
        <div className="oc-scene__actions">
          <AddToCalendar event={view.event}>
            {(cal) => (
              <>
                <button type="button" className="oc-btn" onClick={cal.downloadIcs}>
                  {t(OC.addToCalendar)} <span className="oc-btn__tag">.ics</span>
                </button>
                <a
                  className="oc-btn oc-btn--quiet"
                  href={cal.googleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google
                </a>
              </>
            )}
          </AddToCalendar>
          <MapLink venue={view.venue} className="oc-btn oc-btn--quiet" label={t(OC.map)} />
          {view.event.rsvp !== false && (
            <a className="oc-btn oc-btn--rsvp" href={`#oc-row-${view.event.id}`}>
              {t(OC.rsvpScene)}
            </a>
          )}
        </div>
      </div>
      <div className="oc-scene__dip" aria-hidden="true" />
    </article>
  );
}

export function Scenes({ scenes }: { scenes: Record<string, SceneMeta> }) {
  return (
    <section id="oc-scenes" className="oc-scenes" aria-label="Schedule">
      <EventList>
        {(views) =>
          views.map((view, i) => {
            const meta = scenes[view.event.id];
            if (!meta)
              throw new Error(`[opening-credits] no scene meta for event "${view.event.id}"`);
            return <Scene key={view.event.id} view={view} index={i} meta={meta} />;
          })
        }
      </EventList>
    </section>
  );
}
