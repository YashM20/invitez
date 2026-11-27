/**
 * Spun-gold Countdown · The Auspicious Hour.
 * Handles all three core states: `before` (d/h/m/s), `day-of`, and `after` (keepsake count).
 * Ambient geometric compass sits in a core `<LoopZone>` so it pauses off-screen.
 */
import { Countdown, describeEvent, fill, langAttrs, LoopZone, Reveal, useInvite } from "../core";
import { VC } from "./copy";

const DAY_MS = 86_400_000;

export function CountdownBand() {
  const { config, t, lang } = useInvite();
  return (
    <section id="vc-countdown" className="vc-section vc-countdown" aria-labelledby="vc-countdown-h">
      <div className="vc-wrap">
        <Countdown>
          {(state, event) => {
            const view = describeEvent(config, event, lang);
            const heading =
              state.phase === "before"
                ? t(VC.countdownBefore)
                : state.phase === "day-of"
                  ? t(VC.countdownToday)
                  : t(VC.countdownAfter);

            const units =
              state.phase === "before"
                ? ([
                    [state.days, VC.days],
                    [state.hours, VC.hours],
                    [state.minutes, VC.minutes],
                    [state.seconds, VC.seconds],
                  ] as const)
                : null;

            const marriedDays = Math.max(1, Math.floor((Date.now() - view.times.end) / DAY_MS) + 1);

            return (
              <LoopZone className="vc-countdown__card vc-silk-card vc-buti-surface">
                <div className="vc-countdown__ring" aria-hidden="true">
                  <svg viewBox="0 0 240 240">
                    <circle cx="120" cy="120" r="112" />
                    <rect x="42" y="42" width="156" height="156" transform="rotate(45 120 120)" />
                    <circle cx="120" cy="120" r="90" className="vc-countdown__inner-ring" />
                  </svg>
                </div>

                <Reveal effect="fade" className="vc-countdown__body">
                  <p className="vc-eyebrow" {...langAttrs(lang)}>
                    {t(VC.countdownEyebrow)}
                  </p>
                  <h2 id="vc-countdown-h" className="vc-countdown__heading" {...langAttrs(lang)}>
                    <span className="vc-gold-foil">{heading}</span>
                  </h2>

                  {units && (
                    <div className="vc-countdown__grid">
                      {units.map(([val, label]) => (
                        <div key={label.en} className="vc-countdown__unit">
                          <span className="vc-countdown__num">{String(val).padStart(2, "0")}</span>
                          <span className="vc-countdown__label" {...langAttrs(lang)}>
                            {t(label)}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {state.phase === "day-of" && (
                    <p className="vc-countdown__big" {...langAttrs(lang)}>
                      {view.timeLabel} {view.zoneLabel}
                    </p>
                  )}

                  {state.phase === "after" && (
                    <p className="vc-countdown__big" {...langAttrs(lang)}>
                      {fill(t(VC.marriedDays), { n: marriedDays })}
                    </p>
                  )}

                  <p className="vc-countdown__meta" {...langAttrs(lang)}>
                    <span>{view.title}</span>
                    <span className="vc-dot" aria-hidden="true" />
                    <span>{view.dayLabel}</span>
                    <span className="vc-dot" aria-hidden="true" />
                    <span>{view.venueName}</span>
                  </p>
                </Reveal>
              </LoopZone>
            );
          }}
        </Countdown>
      </div>
    </section>
  );
}
