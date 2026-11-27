/** Countdown: a calm band between hairlines, a slowly turning solar ring and tabular numerals. */
import { Countdown, LoopZone, Reveal, UI, langAttrs, useInvite } from "../core";
import { WK } from "./copy";

export function CountdownBand() {
  const { t, lang } = useInvite();
  return (
    <section id="wk-countdown" className="wk-section wk-count" aria-labelledby="wk-count-h">
      <div className="wk-shell wk-count__inner">
        <LoopZone className="wk-count__ring">
          <svg viewBox="0 0 200 200" aria-hidden="true">
            <circle cx="100" cy="100" r="96" />
            <circle cx="100" cy="100" r="80" strokeDasharray="1 6" />
            <circle className="wk-count__mark" cx="100" cy="4" r="3.2" />
          </svg>
        </LoopZone>
        <Reveal effect="rise" className="wk-count__body">
          <p className="wk-kicker" {...langAttrs(lang)}>
            {t(WK.countdownKicker)}
          </p>
          <Countdown>
            {(state) => (
              <div {...langAttrs(lang)}>
                {state.phase === "before" ? (
                  <>
                    <h2 id="wk-count-h" className="wk-count__title">
                      {t(WK.countdownBefore)}
                    </h2>
                    <dl className="wk-count__units">
                      {(
                        [
                          [state.days, UI.days],
                          [state.hours, UI.hours],
                          [state.minutes, UI.minutes],
                          [state.seconds, UI.seconds],
                        ] as const
                      ).map(([n, label]) => (
                        <div key={label.en}>
                          <dd className="wk-num">{String(n).padStart(2, "0")}</dd>
                          <dt>{t(label)}</dt>
                        </div>
                      ))}
                    </dl>
                  </>
                ) : (
                  <h2 id="wk-count-h" className="wk-count__title wk-count__title--big">
                    {t(state.phase === "day-of" ? WK.countdownToday : WK.countdownAfter)}
                  </h2>
                )}
              </div>
            )}
          </Countdown>
        </Reveal>
      </div>
    </section>
  );
}
