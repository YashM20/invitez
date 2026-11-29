/**
 * Section 7 · Countdown, the precision monolith: a full-bleed accent block with oversized tabular
 * numerals between hairlines and the monogram as a 6 % watermark. Before → DD : HH : MM : SS;
 * day-of → "Today · The Celebration Begins"; after → "Married N Days".
 */
import {
  Countdown,
  eventTimes,
  eventZone,
  fill,
  formatDay,
  isIndic,
  langAttrs,
  useInvite,
} from "../core";
import { MG } from "./copy";
import { MonogramMark } from "./MonogramMark";
import type { MonogramModePreference } from "./monogramEngine";
import { Rise, plate } from "./ui";

export function CountdownBand({ year, mode }: { year: string; mode: MonogramModePreference }) {
  const { config, t, lang } = useInvite();
  const indic = isIndic(lang);
  const num = (n: number) => plate(n, indic);
  return (
    <section id="mg-countdown" className="mg-countdown" aria-labelledby="mg-countdown-h">
      <div className="mg-countdown__mark" aria-hidden="true">
        <MonogramMark
          partnerA={t(config.partnerA.firstName)}
          partnerB={t(config.partnerB.firstName)}
          lang={lang}
          year={year}
          mode={mode}
          variant="crest"
          haloColor="var(--mg-mono-bg)"
        />
      </div>
      <div className="mg-container mg-countdown__inner">
        <Rise>
          <p id="mg-countdown-h" className="mg-kicker mg-countdown__kicker" {...langAttrs(lang)}>
            {t(MG.countdownKicker)}
          </p>
        </Rise>
        <Countdown>
          {(state, event) => (
            <Rise className="mg-countdown__body">
              {state.phase === "before" ? (
                <div className="mg-dial" role="timer" aria-live="off">
                  {(
                    [
                      [state.days, MG.days],
                      [state.hours, MG.hours],
                      [state.minutes, MG.minutes],
                      [state.seconds, MG.seconds],
                    ] as const
                  ).map(([value, label], i) => (
                    <div
                      key={i}
                      className={i === 3 ? "mg-dial__cell mg-dial__cell--sec" : "mg-dial__cell"}
                    >
                      <span className="mg-dial__num">{num(value)}</span>
                      <span className="mg-dial__label" {...langAttrs(lang)}>
                        {t(label)}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mg-countdown__state" {...langAttrs(lang)}>
                  {state.phase === "day-of"
                    ? t(MG.todayLine)
                    : fill(t(MG.afterLine), {
                        n: num(
                          Math.max(
                            1,
                            Math.floor((Date.now() - eventTimes(config, event).start) / 86_400_000),
                          ),
                        ),
                      })}
                </p>
              )}
              <p className="mg-countdown__event" {...langAttrs(lang)}>
                {t(event.title)} ·{" "}
                {formatDay(eventTimes(config, event).start, eventZone(config, event), lang)}
              </p>
            </Rise>
          )}
        </Countdown>
      </div>
    </section>
  );
}
