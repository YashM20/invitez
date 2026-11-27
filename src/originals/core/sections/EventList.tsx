import { useMemo, type ReactNode } from "react";
import { describeEvent, useInvite, type EventView } from "../context";
import { langAttrs, t, UI } from "../i18n";
import { AddToCalendar } from "./AddToCalendar";
import { MapLink } from "./MapLink";

export type EventListSlot =
  | "list"
  | "item"
  | "day"
  | "title"
  | "time"
  | "venue"
  | "dress"
  | "muhurat"
  | "note"
  | "actions";

export interface EventListProps {
  /** Full control: receives the guest's visible events, localised. */
  children?: (views: EventView[]) => ReactNode;
  /** Replace only the card markup; the `<ol>` wrapper stays. */
  renderEvent?: (view: EventView, index: number) => ReactNode;
  className?: string;
  classNames?: Partial<Record<EventListSlot, string>>;
}

/** The guest's events (already filtered by `?g=`), each with time, venue, dress code, map and calendar. */
export function EventList({ children, renderEvent, className, classNames = {} }: EventListProps) {
  const { config, events, lang } = useInvite();
  const views = useMemo(
    () => events.map((e) => describeEvent(config, e, lang)),
    [config, events, lang],
  );
  if (children) return <>{children(views)}</>;
  return (
    <ol
      className={[className, classNames.list].filter(Boolean).join(" ") || undefined}
      {...langAttrs(lang)}
    >
      {views.map((view, i) =>
        renderEvent ? (
          <li key={view.event.id} className={classNames.item}>
            {renderEvent(view, i)}
          </li>
        ) : (
          <li
            key={view.event.id}
            className={classNames.item}
            data-event={view.event.id}
            data-kind={view.event.kind}
          >
            <p className={classNames.day}>{view.dayLabel}</p>
            <h3 className={classNames.title}>{view.title}</h3>
            <p className={classNames.time}>
              <time dateTime={new Date(view.times.start).toISOString()}>{view.timeLabel}</time>{" "}
              {view.zoneLabel}
            </p>
            <p className={classNames.venue}>{view.venueName}</p>
            {view.muhurat && <p className={classNames.muhurat}>{view.muhurat}</p>}
            {view.dressCode && (
              <p className={classNames.dress}>
                {t(UI.dressCode, lang)}: {view.dressCode}
              </p>
            )}
            {view.etiquetteNote && <p className={classNames.note}>{view.etiquetteNote}</p>}
            <div className={classNames.actions}>
              <MapLink venue={view.venue} />
              <AddToCalendar event={view.event} />
            </div>
          </li>
        ),
      )}
    </ol>
  );
}
