/**
 * Opening Night — Architectural gallery countdown supporting before, day-of, and after states.
 */
import { Countdown, LoopZone, Reveal, eventTimes, fill, langAttrs, useInvite } from "../core";
import { AT } from "./copy";

export function OpeningNight() {
  const { config, t, lang } = useInvite();

  return (
    <section
      className="at-section at-countdown at-section--lazy"
      id="opening-night"
      aria-labelledby="at-countdown-heading"
    >
      <LoopZone>
        <div className="at-countdown__ring" aria-hidden="true" />
      </LoopZone>

      <div className="at-container">
        <Reveal effect="fade" mode="once">
          <div className="at-countdown__inner">
            <p className="at-eyebrow" {...langAttrs(lang)}>
              {t(AT.countdownEyebrow)}
            </p>

            <Countdown>
              {(state, targetEvent) => {
                if (state.phase === "day-of") {
                  return (
                    <>
                      <h2 className="at-h2" id="at-countdown-heading" {...langAttrs(lang)}>
                        {t(AT.countdownDayOf)}
                      </h2>
                      <p className="at-countdown__status" {...langAttrs(lang)}>
                        {config.dateLine ? t(config.dateLine) : ""} · {t(config.city)}
                      </p>
                    </>
                  );
                }

                if (state.phase === "after") {
                  const days = Math.max(
                    1,
                    Math.floor((Date.now() - eventTimes(config, targetEvent).start) / 86_400_000),
                  );
                  return (
                    <>
                      <h2 className="at-h2" id="at-countdown-heading" {...langAttrs(lang)}>
                        {fill(t(AT.countdownAfter), { days })}
                      </h2>
                      <p className="at-countdown__status" {...langAttrs(lang)}>
                        {t(config.partnerA.firstName)} &amp; {t(config.partnerB.firstName)}
                      </p>
                    </>
                  );
                }

                const cells = [
                  { value: state.days, label: AT.unitDays },
                  { value: state.hours, label: AT.unitHours },
                  { value: state.minutes, label: AT.unitMinutes },
                  { value: state.seconds, label: AT.unitSeconds },
                ];

                return (
                  <>
                    <h2 className="at-h2" id="at-countdown-heading" {...langAttrs(lang)}>
                      {t(AT.countdownBefore)}
                    </h2>
                    <div className="at-countdown__grid">
                      {cells.map((cell) => (
                        <div key={cell.label.en} className="at-countdown__cell">
                          <span className="at-countdown__num">
                            {String(cell.value).padStart(2, "0")}
                          </span>
                          <span className="at-countdown__unit" {...langAttrs(lang)}>
                            {t(cell.label)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </>
                );
              }}
            </Countdown>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
