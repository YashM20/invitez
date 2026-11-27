/**
 * Countdown as a premiere: "Premieres in" with large tabular figures and a slow ticking sweep;
 * "Tonight" (or "Today") on the day; "Now showing · married N days" after.
 */
import { Countdown, LoopZone, Reveal, describeEvent, fill, langAttrs, useInvite } from "../core";
import { OC } from "./copy";
import { timeOfDay } from "./Scenes";

const DAY_MS = 86_400_000;

export function Premiere() {
  const { config, t, lang } = useInvite();
  return (
    <section id="oc-premiere" className="oc-section oc-premiere" aria-labelledby="oc-premiere-h">
      <Countdown>
        {(state, event) => {
          const view = describeEvent(config, event, lang);
          const night =
            timeOfDay(view.times.start, view.times.zone) === "night" ||
            timeOfDay(view.times.start, view.times.zone) === "dusk";
          const heading =
            state.phase === "before"
              ? t(OC.premieresIn)
              : state.phase === "day-of"
                ? t(night ? OC.tonight : OC.today)
                : t(OC.nowShowing);
          const units =
            state.phase === "before"
              ? ([
                  [state.days, OC.days],
                  [state.hours, OC.hours],
                  [state.minutes, OC.minutes],
                  [state.seconds, OC.seconds],
                ] as const)
              : null;
          const married = Math.max(1, Math.floor((Date.now() - view.times.end) / DAY_MS) + 1);
          return (
            <LoopZone className="oc-premiere__inner">
              <div className="oc-premiere__ring" aria-hidden="true">
                <svg viewBox="0 0 200 200">
                  <circle cx="100" cy="100" r="96" />
                  <g className="oc-premiere__ticks">
                    {Array.from({ length: 60 }, (_, i) => (
                      <line
                        key={i}
                        x1="100"
                        y1="6"
                        x2="100"
                        y2={i % 5 === 0 ? 16 : 11}
                        transform={`rotate(${i * 6} 100 100)`}
                      />
                    ))}
                  </g>
                </svg>
                <div className="oc-premiere__sweep" />
              </div>
              <Reveal effect="fade" className="oc-premiere__copy">
                <h2 id="oc-premiere-h" className="oc-title-card" {...langAttrs(lang)}>
                  {heading}
                </h2>
                {units && (
                  <p className="oc-premiere__figures">
                    {units.map(([value, label], i) => (
                      <span key={label.en} className="oc-premiere__unit">
                        <span className="oc-premiere__value">{String(value).padStart(2, "0")}</span>
                        <span className="oc-premiere__label oc-credit" {...langAttrs(lang)}>
                          {t(label)}
                        </span>
                        {i < 3 && (
                          <span className="oc-premiere__sep" aria-hidden="true">
                            :
                          </span>
                        )}
                      </span>
                    ))}
                  </p>
                )}
                {state.phase === "day-of" && (
                  <p className="oc-premiere__big" {...langAttrs(lang)}>
                    {view.timeLabel}
                  </p>
                )}
                {state.phase === "after" && (
                  <p className="oc-premiere__big" {...langAttrs(lang)}>
                    {fill(t(OC.marriedDays), { n: married })}
                  </p>
                )}
                <p className="oc-premiere__bill" {...langAttrs(lang)}>
                  {view.title} · {view.dayLabel} · {view.timeLabel}
                  <br />
                  <span className="oc-premiere__venue">{view.venueName}</span>
                </p>
              </Reveal>
            </LoopZone>
          );
        }}
      </Countdown>
    </section>
  );
}
