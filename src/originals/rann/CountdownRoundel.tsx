import { Countdown, eventTimes, langAttrs, useInvite, UI, type CountdownState } from "../core";
import { Art } from "./assets";
import { Patch, SectionHead } from "./stitch";

const DAY_MS = 86_400_000;

function Digits({ state, start }: { state: CountdownState; start: number }) {
  const { t, lang } = useInvite();
  if (state.phase === "day-of") {
    return (
      <div className="rcd-face rcd-face--today" {...langAttrs(lang)}>
        <span className="rcd-big rcd-big--word">{t({ en: "Today", hi: "आज" })}</span>
        <span className="rcd-label">{t(UI.today)}</span>
      </div>
    );
  }
  if (state.phase === "after") {
    const n = Math.max(1, Math.floor((Date.now() - start) / DAY_MS));
    return (
      <div className="rcd-face" {...langAttrs(lang)}>
        <span className="rcd-big">{n}</span>
        <span className="rcd-label">
          {t({ en: n === 1 ? "day married" : "days married", hi: "दिन से विवाहित" })}
        </span>
      </div>
    );
  }
  return (
    <div className="rcd-face" {...langAttrs(lang)}>
      <span className="rcd-big">{state.days}</span>
      <span className="rcd-label">{t(UI.days)}</span>
    </div>
  );
}

export function CountdownRoundel() {
  const { config, t, lang } = useInvite();
  return (
    <section id="rann-countdown" className="rcd rann-cloth" aria-label={t({ en: "Countdown" })}>
      <SectionHead
        kicker={t({ en: "Until the big day", hi: "शुभ दिन तक" })}
        title={t({ en: "Counting the moons", hi: "दिन गिनते हुए" })}
        titleLang={langAttrs(lang)}
      />
      <Countdown>
        {(state, event) => {
          const start = eventTimes(config, event).start;
          return (
            <Patch className="rcd-body" frame={false}>
              <div className="rcd-roundel" role="timer" aria-live="off">
                <Art name="moon" alt="" sizes="(min-width: 700px) 380px, 78vw" />
                <i className="rcd-disc" aria-hidden="true" />
                <Digits state={state} start={start} />
              </div>
              {state.phase === "before" && (
                <dl className="rcd-rest" {...langAttrs(lang)}>
                  {(
                    [
                      [state.hours, UI.hours],
                      [state.minutes, UI.minutes],
                      [state.seconds, UI.seconds],
                    ] as const
                  ).map(([v, label]) => (
                    <div key={label.en} className="rcd-unit">
                      <dt>{t(label)}</dt>
                      <dd>{String(v).padStart(2, "0")}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <p className="rcd-event" {...langAttrs(lang)}>
                {t(event.title)}
              </p>
            </Patch>
          );
        }}
      </Countdown>
    </section>
  );
}
