/**
 * The weekend at a glance: the guest's own gatherings, day by day and hour by hour. Three ledger
 * columns from 900px; below that a day tablist (arrow keys, first invited day selected).
 */
import { useState, type KeyboardEvent } from "react";
import {
  Reveal,
  eventTimes,
  eventZone,
  formatDay,
  formatShortDate,
  langAttrs,
  useInvite,
} from "../core";
import type { WeekendConfig } from "./config";
import { WK } from "./copy";
import { clockLabel, groupByDay, phaseForEvent } from "./horizon";
import { HorizonIcon } from "./icons";
import { PHASE_LABEL } from "./Ribbon";
import { SectionHead } from "./SectionHead";

export function Glance({ cfg }: { cfg: WeekendConfig }) {
  const { config, t, lang, events } = useInvite();
  const days = groupByDay(cfg, events);
  const [active, setActive] = useState(0);
  const current = Math.min(active, days.length - 1);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (current + delta + days.length) % days.length;
    setActive(next);
    document.getElementById(`wk-daytab-${next}`)?.focus();
  };

  return (
    <section id="wk-glance" className="wk-section wk-glance" aria-labelledby="wk-glance-h">
      <div className="wk-shell">
        <SectionHead
          id="wk-glance-h"
          kicker={t(WK.glanceKicker)}
          title={t(WK.glanceHeading)}
          lead={t(WK.glanceNote)}
        />

        <div
          className="wk-daytabs"
          role="tablist"
          aria-label={t(WK.glanceKicker)}
          onKeyDown={onKey}
        >
          {days.map((d, i) => (
            <button
              key={d.meta.dateKey}
              id={`wk-daytab-${i}`}
              type="button"
              role="tab"
              aria-selected={i === current}
              aria-controls={`wk-day-${i}`}
              tabIndex={i === current ? 0 : -1}
              className="wk-daytabs__tab"
              onClick={() => setActive(i)}
              {...langAttrs(lang)}
            >
              <span className="wk-num">
                {t(WK.dayPrefix)} {d.meta.dayNumber}
              </span>
              <span className="wk-daytabs__date">
                {formatShortDate(
                  eventTimes(config, d.events[0]).start,
                  eventZone(config, d.events[0]),
                  lang,
                )}
              </span>
            </button>
          ))}
        </div>

        <div className="wk-ledger" data-days={days.length}>
          {days.map((d, i) => {
            const label = formatDay(
              eventTimes(config, d.events[0]).start,
              eventZone(config, d.events[0]),
              lang,
            );
            return (
              <Reveal
                key={d.meta.dateKey}
                effect="rise"
                delay={i * 120}
                className="wk-day"
                id={`wk-day-${i}`}
              >
                <div
                  role="tabpanel"
                  aria-labelledby={`wk-daytab-${i}`}
                  data-current={i === current ? "" : undefined}
                  className="wk-day__panel"
                  {...langAttrs(lang)}
                >
                  <header className="wk-day__head">
                    <p className="wk-num wk-day__no">
                      {t(WK.dayPrefix)} {d.meta.dayNumber}
                    </p>
                    <h3 className="wk-day__date">{label}</h3>
                    <p className="wk-day__theme">{t(d.meta.theme)}</p>
                  </header>
                  <ol className="wk-day__list">
                    {d.events.map((e) => {
                      const phase = phaseForEvent(cfg, e);
                      const venue = config.venues.find((v) => v.id === e.venueId);
                      const swatches = cfg.eventsMeta[e.id]?.swatches;
                      return (
                        <li key={e.id}>
                          <a className="wk-slot" href={`#wk-event-${e.id}`}>
                            <span className="wk-num wk-slot__time">{clockLabel(e)}</span>
                            <span className="wk-slot__body">
                              <span className="wk-slot__title">{t(e.title)}</span>
                              <span className="wk-slot__venue">
                                {venue ? t(venue.name).split(",")[0] : ""}
                              </span>
                            </span>
                            <span className="wk-slot__meta">
                              <span
                                className="wk-slot__light"
                                data-phase={phase}
                                title={t(WK[PHASE_LABEL[phase]])}
                              >
                                <HorizonIcon phase={phase} />
                                <span className="wk-sr">{t(WK[PHASE_LABEL[phase]])}</span>
                              </span>
                              {swatches && (
                                <span className="wk-swatches wk-swatches--sm" aria-hidden="true">
                                  {swatches.map((c) => (
                                    <i key={c} style={{ background: c }} />
                                  ))}
                                </span>
                              )}
                            </span>
                          </a>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
