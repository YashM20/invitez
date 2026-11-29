/**
 * Feature 04 (P. 10) — Countdown Folio.
 * High-contrast obsidian editorial interlude powered by core `<Countdown>`, handling
 * before, day-of, and after states with a slow rotating print-registration compass loop.
 */
import { Countdown, LoopZone, Reveal, langAttrs, useInvite } from "../core";
import { IS } from "./copy";

export function CountdownFolio() {
  const { config, lang, t } = useInvite();

  return (
    <section
      id="countdown"
      className="is-section is-section--obsidian is-section--deferred is-countdown"
      aria-labelledby="countdown-heading"
    >
      <div className="is-wrap">
        <Reveal effect="fade">
          <div className="is-countdown__inner">
            <div className="is-countdown__head">
              <div className="is-countdown__meta">
                <span className="is-mono is-countdown__eyebrow" {...langAttrs(lang)}>
                  {t(IS.countdownEyebrow)}
                </span>
                <span className="is-mono is-countdown__pg">{t(IS.pagePrefix)} 10</span>
              </div>

              <LoopZone className="is-register-mark" aria-hidden="true">
                <svg viewBox="0 0 64 64" width="44" height="44" fill="none">
                  <circle cx="32" cy="32" r="22" stroke="currentColor" strokeWidth="1" />
                  <circle cx="32" cy="32" r="4" stroke="currentColor" strokeWidth="1" />
                  <line x1="32" y1="2" x2="32" y2="16" stroke="currentColor" strokeWidth="1" />
                  <line x1="32" y1="48" x2="32" y2="62" stroke="currentColor" strokeWidth="1" />
                  <line x1="2" y1="32" x2="16" y2="32" stroke="currentColor" strokeWidth="1" />
                  <line x1="48" y1="32" x2="62" y2="32" stroke="currentColor" strokeWidth="1" />
                </svg>
              </LoopZone>
            </div>

            <Countdown>
              {(state) => {
                if (state.phase === "day-of") {
                  return (
                    <div className="is-countdown__message">
                      <h2
                        id="countdown-heading"
                        className="is-display-lg is-countdown__title"
                        {...langAttrs(lang)}
                      >
                        {t(IS.countdownDayOfTitle)}
                      </h2>
                      <p className="is-mono is-countdown__sub" {...langAttrs(lang)}>
                        {t(config.city)} · {config.dateLine ? t(config.dateLine) : ""}
                      </p>
                    </div>
                  );
                }

                if (state.phase === "after") {
                  return (
                    <div className="is-countdown__message">
                      <h2
                        id="countdown-heading"
                        className="is-display-lg is-countdown__title"
                        {...langAttrs(lang)}
                      >
                        {t(IS.countdownAfterTitle)}
                      </h2>
                      <p className="is-mono is-countdown__sub" {...langAttrs(lang)}>
                        {t(config.copy.signOff)}
                      </p>
                    </div>
                  );
                }

                const units = [
                  { value: state.days, label: IS.days },
                  { value: state.hours, label: IS.hours },
                  { value: state.minutes, label: IS.minutes },
                  { value: state.seconds, label: IS.seconds },
                ];

                return (
                  <>
                    <h2
                      id="countdown-heading"
                      className="is-display-md is-countdown__title"
                      {...langAttrs(lang)}
                    >
                      {t(IS.countdownBeforeTitle)}
                    </h2>
                    <div className="is-countdown__grid">
                      {units.map((u) => (
                        <div key={u.label.en} className="is-countdown__cell">
                          <span className="is-countdown__val">
                            {String(u.value).padStart(2, "0")}
                          </span>
                          <span className="is-mono is-countdown__label" {...langAttrs(lang)}>
                            {t(u.label)}
                          </span>
                        </div>
                      ))}
                    </div>
                    <p className="is-mono is-countdown__sub" {...langAttrs(lang)}>
                      {config.dateLine ? t(config.dateLine) : "19 – 21 February 2027"} ·{" "}
                      {t(config.city)}
                    </p>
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
