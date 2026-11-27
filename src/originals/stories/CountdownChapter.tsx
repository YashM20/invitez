/**
 * Chapter 9 · Countdown.
 * Quiet atmospheric dusk-water video loop with crisp tabular numerals (DD · HH · MM · SS)
 * and automatic lifecycle states: before, day-of ("Today, we begin."), and after ("Married N days").
 */
import { Countdown, eventTimes, fill, langAttrs, useInvite } from "../core";
import { StoryVideo } from "./assets";
import { ST } from "./copy";

export interface CountdownChapterProps {
  video: string;
  active: boolean;
  preloadNext: boolean;
  paused: boolean;
  reducedMotion: boolean;
}

export function CountdownChapter({
  video,
  active,
  preloadNext,
  paused,
  reducedMotion,
}: CountdownChapterProps) {
  const { config, lang, t } = useInvite();

  return (
    <article
      className={active ? "st-chapter st-countdown is-active" : "st-chapter st-countdown"}
      aria-label={t(ST.chCountdown)}
      {...langAttrs(lang)}
    >
      <div className="st-media">
        <StoryVideo
          name={video}
          active={active}
          preloadNext={preloadNext}
          paused={paused}
          reducedMotion={reducedMotion}
        />
      </div>
      <div className="st-scrim st-scrim--linen" aria-hidden="true" />

      <div className="st-countdown__inner">
        <p className="st-eyebrow st-rise">{t(ST.countdownEyebrow)}</p>

        <Countdown className="st-countdown__widget st-rise st-rise--d2">
          {(state, targetEvent) => {
            if (state.phase === "day-of") {
              return <h2 className="st-countdown__state">{t(ST.countdownToday)}</h2>;
            }
            if (state.phase === "after") {
              const daysSince = Math.max(
                1,
                Math.floor((Date.now() - eventTimes(config, targetEvent).start) / 86_400_000),
              );
              return (
                <div className="st-countdown__after">
                  <h2 className="st-countdown__state">
                    {fill(t(ST.marriedDays), { n: daysSince })}
                  </h2>
                  <p className="st-countdown__sub">{t(ST.countdownAfter)}</p>
                </div>
              );
            }
            return (
              <div className="st-countdown__grid">
                <div className="st-countdown__cell">
                  <span className="st-countdown__num">
                    {String(state.days).padStart(2, "0")}
                  </span>
                  <span className="st-countdown__unit">{t(ST.unitDays)}</span>
                </div>
                <span className="st-countdown__sep" aria-hidden="true">
                  :
                </span>
                <div className="st-countdown__cell">
                  <span className="st-countdown__num">
                    {String(state.hours).padStart(2, "0")}
                  </span>
                  <span className="st-countdown__unit">{t(ST.unitHours)}</span>
                </div>
                <span className="st-countdown__sep" aria-hidden="true">
                  :
                </span>
                <div className="st-countdown__cell">
                  <span className="st-countdown__num">
                    {String(state.minutes).padStart(2, "0")}
                  </span>
                  <span className="st-countdown__unit">{t(ST.unitMins)}</span>
                </div>
                <span className="st-countdown__sep" aria-hidden="true">
                  :
                </span>
                <div className="st-countdown__cell">
                  <span className="st-countdown__num">
                    {String(state.seconds).padStart(2, "0")}
                  </span>
                  <span className="st-countdown__unit">{t(ST.unitSecs)}</span>
                </div>
              </div>
            );
          }}
        </Countdown>

        <div className="st-countdown__foot st-rise st-rise--d3">
          <p className="st-countdown__couple">
            {t(config.partnerA.firstName)} &amp; {t(config.partnerB.firstName)}
          </p>
          <p className="st-countdown__place">
            {config.dateLine ? t(config.dateLine) : ""} · {t(config.city)}
          </p>
        </div>
      </div>
    </article>
  );
}
