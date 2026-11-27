/**
 * `<InviteProvider>` + `useInvite()`: the config, the guest resolved from `?g=`, the language from
 * `?lang=` and the events visible to that guest. Every section reads from here.
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { resolveGuest, visibleEvents } from "./guest";
import { t as translate } from "./i18n";
import { mapLinks, type MapLinks } from "./maps";
import { eventTimes, formatDay, formatTimeRange, formatZoneName, type EventTimes } from "./time";
import type { InviteConfig, InviteEvent, Lang, Localized, ResolvedGuest, Venue } from "./types";

export interface InviteContextValue {
  config: InviteConfig;
  /** The guest from `?g=`, or null for an anonymous visitor. */
  guest: ResolvedGuest | null;
  /** Set when `?g=` was present but invalid (the page renders as anonymous). */
  invalidToken?: string;
  lang: Lang;
  /** Switches language and mirrors it into `?lang=` (replaceState, no reload). */
  setLang: (lang: Lang) => void;
  /** Events this guest may see, in config order. */
  events: InviteEvent[];
  /** "Dear Sharma Family" or the anonymous greeting, in the current language. */
  greeting: string;
  /** Localise a config string into the current language. */
  t: (text: Localized) => string;
}

const InviteContext = createContext<InviteContextValue | null>(null);

function pickLang(config: InviteConfig, requested: string | null, guestLang?: Lang): Lang {
  const available = config.languages.available;
  if (requested && available.includes(requested as Lang)) return requested as Lang;
  if (guestLang && available.includes(guestLang)) return guestLang;
  return config.languages.default;
}

export interface InviteProviderProps {
  config: InviteConfig;
  children: ReactNode;
  /** Query string to read (`?g=…&lang=…`). Defaults to `window.location.search`. */
  search?: string;
}

export function InviteProvider({ config, children, search }: InviteProviderProps) {
  const query = useMemo(
    () =>
      new URLSearchParams(search ?? (typeof window === "undefined" ? "" : window.location.search)),
    [search],
  );
  const resolution = useMemo(() => resolveGuest(config, query.get("g")), [config, query]);
  const [lang, setLangState] = useState<Lang>(() =>
    pickLang(config, query.get("lang"), resolution.guest?.lang),
  );

  useEffect(() => {
    if (resolution.invalidToken && import.meta.env.DEV) {
      console.error(
        `[originals] ?g=${resolution.invalidToken} matches no guest group and is not a valid payload`,
      );
    }
  }, [resolution.invalidToken]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback(
    (next: Lang) => {
      if (!config.languages.available.includes(next)) {
        throw new Error(`[originals] language "${next}" is not in config.languages.available`);
      }
      setLangState(next);
      const url = new URL(window.location.href);
      url.searchParams.set("lang", next);
      window.history.replaceState(window.history.state, "", url);
    },
    [config],
  );

  const value = useMemo<InviteContextValue>(() => {
    const tr = (text: Localized) => translate(text, lang);
    return {
      config,
      guest: resolution.guest,
      invalidToken: resolution.invalidToken,
      lang,
      setLang,
      events: visibleEvents(config, resolution.guest),
      greeting: tr(resolution.guest?.greeting ?? config.greetings.anonymous),
      t: tr,
    };
  }, [config, resolution, lang, setLang]);

  return <InviteContext.Provider value={value}>{children}</InviteContext.Provider>;
}

export function useInvite(): InviteContextValue {
  const ctx = useContext(InviteContext);
  if (!ctx) throw new Error("[originals] useInvite() must be used inside <InviteProvider>");
  return ctx;
}

/** Everything a template needs to render one event card, already localised. */
export interface EventView {
  event: InviteEvent;
  venue: Venue;
  times: EventTimes;
  title: string;
  subtitle?: string;
  /** "Saturday, 20 February 2027". */
  dayLabel: string;
  /** "5:00 pm – 9:30 pm". */
  timeLabel: string;
  /** "IST". */
  zoneLabel: string;
  venueName: string;
  address: string;
  dressCode?: string;
  muhurat?: string;
  etiquetteNote?: string;
  maps: MapLinks;
}

export function describeEvent(config: InviteConfig, event: InviteEvent, lang: Lang): EventView {
  const venue = config.venues.find((v) => v.id === event.venueId);
  if (!venue) throw new Error(`[originals] event ${event.id} has unknown venue ${event.venueId}`);
  const times = eventTimes(config, event);
  const opt = (text?: Localized) => (text ? translate(text, lang) : undefined);
  return {
    event,
    venue,
    times,
    title: translate(event.title, lang),
    subtitle: opt(event.subtitle),
    dayLabel: formatDay(times.start, times.zone, lang),
    timeLabel: formatTimeRange(times, lang),
    zoneLabel: formatZoneName(times.start, times.zone, lang),
    venueName: translate(venue.name, lang),
    address: translate(venue.address, lang),
    dressCode: opt(event.dressCode),
    muhurat: opt(event.muhurat),
    etiquetteNote: opt(event.etiquetteNote),
    maps: mapLinks(venue),
  };
}
