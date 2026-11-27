import { useMemo, type ReactNode } from "react";
import { buildIcs, calendarData, downloadIcs, googleCalendarUrl } from "../calendar";
import { useInvite } from "../context";
import { t, UI } from "../i18n";
import type { InviteEvent } from "../types";

export interface AddToCalendarApi {
  googleUrl: string;
  /** Downloads `<slug>-<event-id>.ics` (Apple Calendar, Outlook). Call from a click handler. */
  downloadIcs: () => void;
  ics: string;
}

export interface AddToCalendarProps {
  event: InviteEvent;
  children?: (api: AddToCalendarApi) => ReactNode;
  className?: string;
  classNames?: Partial<Record<"google" | "ics", string>>;
}

/** Google Calendar link plus a client-built `.ics` download for one event. */
export function AddToCalendar({ event, children, className, classNames = {} }: AddToCalendarProps) {
  const { config, lang } = useInvite();
  const api = useMemo<AddToCalendarApi>(() => {
    const url =
      config.sharing.canonicalUrl ??
      (typeof window === "undefined" ? undefined : window.location.href.split("?")[0]);
    const data = calendarData(config, event, lang, url);
    const ics = buildIcs([data]);
    return {
      googleUrl: googleCalendarUrl(data),
      ics,
      downloadIcs: () => downloadIcs(`${config.slug}-${event.id}`, ics),
    };
  }, [config, event, lang]);
  if (children) return <>{children(api)}</>;
  return (
    <span className={className}>
      <a
        className={classNames.google}
        href={api.googleUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        {t(UI.googleCalendar, lang)}
      </a>{" "}
      <button type="button" className={classNames.ics} onClick={api.downloadIcs}>
        {t(UI.appleCalendar, lang)}
      </button>
    </span>
  );
}
