/**
 * Events as quilt panels while the sky behind them moves through the day: each event sets the
 * sky's mood from its own start hour (never a fixed North-Indian order), so a multi-day schedule
 * cycles morning → night → morning as it really happens.
 */
import { useEffect, useRef, type CSSProperties } from "react";
import {
  AddToCalendar,
  EventList,
  MapLink,
  observeInView,
  useInvite,
  langAttrs,
  type EventKind,
  type EventView,
  UI,
} from "../core";
import { Art } from "./assets";
import { Patch, SectionHead } from "./stitch";

type Mood = "morning" | "noon" | "golden" | "dusk" | "night";
const MOODS: Mood[] = ["morning", "noon", "golden", "dusk", "night"];

const THREAD: Record<Mood, string> = {
  morning: "#e3a21a",
  noon: "#2f7d5b",
  golden: "#c0582a",
  dusk: "#b3262e",
  night: "#3b4a8c",
};

/** Placeholder vignette per kind of event (manifest keys). */
const VIGNETTE: Partial<Record<EventKind, string>> = {
  mehendi: "vignetteYoke",
  haldi: "vignetteMedallion",
  sangeet: "garbaRing",
  wedding: "vignetteVarmala",
  baraat: "vignetteVarmala",
  nikah: "vignetteVarmala",
  "anand-karaj": "vignetteVarmala",
  reception: "moon",
};

function moodFor(view: EventView): Mood {
  const hour = Number(
    new Intl.DateTimeFormat("en-GB", {
      hour: "numeric",
      hourCycle: "h23",
      timeZone: view.times.zone,
    }).format(view.times.start),
  );
  if (hour >= 5 && hour < 11) return "morning";
  if (hour >= 11 && hour < 15) return "noon";
  if (hour >= 15 && hour < 17) return "golden";
  if (hour >= 17 && hour < 19) return "dusk";
  return "night";
}

function Panel({ view, index }: { view: EventView; index: number }) {
  const { t, lang } = useInvite();
  const mood = moodFor(view);
  const thread = view.event.colour ?? THREAD[mood];
  const art = VIGNETTE[view.event.kind] ?? "vignetteYoke";
  return (
    <li className="re-slot" data-mood={mood}>
      <Patch className="re-panel" radius={22} style={{ "--thread": thread } as CSSProperties}>
        <div className={`re-vignette${art === "garbaRing" ? " re-vignette--ring" : ""}`}>
          <Art name={art} alt="" sizes="200px" />
        </div>
        <p className="re-day">
          <span className="re-num">{String(index + 1).padStart(2, "0")}</span>
          {view.dayLabel}
        </p>
        <h3 className="re-title">{view.title}</h3>
        <p className="re-time">
          <time dateTime={new Date(view.times.start).toISOString()}>{view.timeLabel}</time>
        </p>
        {view.muhurat && <p className="re-muhurat">{view.muhurat}</p>}
        <p className="re-venue">{view.venueName}</p>
        {view.subtitle && <p className="re-sub">{view.subtitle}</p>}
        {view.dressCode && (
          <p className="re-dress">
            <span className="re-dress__label">{t(UI.dressCode)}</span>
            {view.dressCode}
          </p>
        )}
        {view.etiquetteNote && <p className="re-note">{view.etiquetteNote}</p>}
        <div className="re-actions" {...langAttrs(lang)}>
          <AddToCalendar event={view.event}>
            {(api) => (
              <button type="button" className="rann-btn re-btn" onClick={api.downloadIcs}>
                {t(UI.addToCalendar)}
              </button>
            )}
          </AddToCalendar>
          <MapLink venue={view.venue}>
            {(links) => (
              <a
                className="rann-btn rann-btn--line re-btn"
                href={links.preferred}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t(UI.openMap)}
              </a>
            )}
          </MapLink>
          {view.event.rsvp !== false && (
            <a
              className="rann-btn rann-btn--line re-btn"
              href="#rann-rsvp"
              data-event={view.event.id}
            >
              {t(UI.rsvp)}
            </a>
          )}
        </div>
      </Patch>
    </li>
  );
}

export function Events() {
  const { t, lang } = useInvite();
  const ref = useRef<HTMLElement>(null);

  // The panel nearest the middle of the screen sets the sky's mood.
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const slots = Array.from(root.querySelectorAll<HTMLElement>(".re-slot"));
    if (slots[0]) root.dataset.mood = slots[0].dataset.mood;
    const stops = slots.map((slot) =>
      observeInView(
        slot,
        (entry) => {
          if (entry.isIntersecting) root.dataset.mood = slot.dataset.mood;
        },
        { rootMargin: "-48% 0px -48% 0px" },
      ),
    );
    return () => stops.forEach((s) => s());
  }, [lang]);

  return (
    <section id="rann-events" ref={ref} className="re" aria-label={t({ en: "Celebrations" })}>
      <div className="re-sky" aria-hidden="true">
        {MOODS.map((m) => (
          <i key={m} className={`re-sky__layer re-sky__layer--${m}`} />
        ))}
        <i className="re-stars" />
        <i className="re-orb re-orb--sun" />
        <i className="re-orb re-orb--moon" />
        <div className="re-land">
          <Art name="heroFar" alt="" sizes="max(100vw, 900px)" />
        </div>
        {MOODS.map((m) => (
          <i key={m} className={`re-veil re-veil--${m}`} />
        ))}
      </div>
      <div className="re-content">
        <SectionHead
          kicker={t({ en: "From first light to moonrise", hi: "भोर से चाँदनी तक" })}
          title={t({ en: "The celebrations", hi: "उत्सव" })}
          titleLang={langAttrs(lang)}
        />
        <EventList>
          {(views) => (
            <ol className="re-list" {...langAttrs(lang)}>
              {views.map((view, i) => (
                <Panel key={view.event.id} view={view} index={i} />
              ))}
            </ol>
          )}
        </EventList>
      </div>
    </section>
  );
}
