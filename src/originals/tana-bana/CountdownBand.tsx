/**
 * Countdown Medallion — Deep heritage silk band with geometric SVG zari loom ring and large
 * tabular countdown numerals (before / day-of / after states). Ticks only when visible via core
 * <Countdown> and pauses ambient ring motion off-screen via core <LoopZone>.
 */
import { Countdown, LoopZone, Reveal, describeEvent, fill, langAttrs, useInvite } from "../core";
import { TB } from "./copy";
import { ButiDivider, ZariKinariBorder } from "./motifs";

const DAY_MS = 86_400_000;

export function CountdownBand() {
  const { config, t, lang } = useInvite();

  return (
    <section
      id="tb-countdown"
      className="tb-section tb-silk tb-countdown"
      aria-labelledby="tb-countdown-h"
    >
      <div className="tb-section__edge tb-section__edge--top">
        <ZariKinariBorder patternId="tb-cd-kinari-t" />
      </div>

      <Countdown>
        {(state, event) => {
          const view = describeEvent(config, event, lang);
          const heading =
            state.phase === "before"
              ? t(TB.countdownTitle)
              : state.phase === "day-of"
                ? t(TB.todayTitle)
                : t(TB.afterTitle);

          const units =
            state.phase === "before"
              ? ([
                  [state.days, TB.days],
                  [state.hours, TB.hours],
                  [state.minutes, TB.minutes],
                  [state.seconds, TB.seconds],
                ] as const)
              : null;

          const marriedDays = Math.max(1, Math.floor((Date.now() - view.times.end) / DAY_MS) + 1);

          return (
            <LoopZone className="tb-wrap tb-countdown__inner">
              {/* Ambient geometric zari compass ring behind the medallion */}
              <div className="tb-countdown__halo" aria-hidden="true">
                <svg viewBox="0 0 280 280" width="280" height="280">
                  <circle
                    cx="140"
                    cy="140"
                    r="130"
                    fill="none"
                    stroke="url(#tb-zari-h)"
                    strokeWidth="0.7"
                    strokeDasharray="3 5"
                    opacity="0.45"
                  />
                  <polygon
                    points="140,18 262,140 140,262 18,140"
                    fill="none"
                    stroke="url(#tb-zari-d)"
                    strokeWidth="0.7"
                    opacity="0.32"
                  />
                </svg>
              </div>

              <Reveal effect="fade" className="tb-countdown__content">
                <p className="tb-kicker" {...langAttrs(lang)}>
                  {t(TB.countdownKicker)}
                </p>
                <h2 id="tb-countdown-h" className="tb-heading" {...langAttrs(lang)}>
                  {heading}
                </h2>
                <ButiDivider tone="silk" className="tb-head__divider" />

                {units && (
                  <div className="tb-countdown__grid" role="timer" aria-live="off">
                    {units.map(([val, label]) => (
                      <div key={label.en} className="tb-medallion">
                        <span className="tb-medallion__val">{String(val).padStart(2, "0")}</span>
                        <span className="tb-medallion__lbl" {...langAttrs(lang)}>
                          {t(label)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {state.phase === "day-of" && (
                  <p className="tb-countdown__banner" {...langAttrs(lang)}>
                    {view.timeLabel} · {view.venueName}
                  </p>
                )}

                {state.phase === "after" && (
                  <p className="tb-countdown__banner" {...langAttrs(lang)}>
                    {fill(t(TB.marriedDays), { n: marriedDays })}
                  </p>
                )}

                <p className="tb-countdown__event" {...langAttrs(lang)}>
                  <span>{view.title}</span>
                  <span className="tb-countdown__dot" aria-hidden="true" />
                  <span>{view.dayLabel}</span>
                </p>
              </Reveal>
            </LoopZone>
          );
        }}
      </Countdown>

      <div className="tb-section__edge tb-section__edge--bottom">
        <ZariKinariBorder patternId="tb-cd-kinari-b" flip />
      </div>
    </section>
  );
}
