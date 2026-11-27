import { useEffect, useRef, useState, type ReactNode } from "react";
import { useInvite } from "../context";
import { countdownEvent, countdownFor, type CountdownState } from "../countdown";
import { t, UI } from "../i18n";
import { observeInView } from "../motion/hub";
import type { InviteEvent, Lang } from "../types";

export type CountdownSlot = "unit" | "value" | "label" | "message";

export interface CountdownProps {
  /** Defaults to `config.countdownTo`, then the first wedding-like event. */
  event?: InviteEvent;
  /** Full control per state: `before` (days/hours/minutes/seconds), `day-of`, `after`. */
  children?: (state: CountdownState, event: InviteEvent) => ReactNode;
  className?: string;
  classNames?: Partial<Record<CountdownSlot, string>>;
  /** Injectable clock for previews and tests (e.g. to show the `after` state). */
  now?: () => number;
}

/** Ticks once a second while on-screen, stops off-screen. `data-phase` mirrors the state. */
export function Countdown({
  event,
  children,
  className,
  classNames = {},
  now = Date.now,
}: CountdownProps) {
  const { config, lang } = useInvite();
  const target = event ?? countdownEvent(config);
  const [tick, setTick] = useState(() => now());
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const stop = () => {
      clearInterval(timer);
      timer = undefined;
    };
    const unobserve = observeInView(el, (entry) => {
      if (!entry.isIntersecting) return stop();
      if (timer) return;
      setTick(now());
      timer = setInterval(() => setTick(now()), 1000);
    });
    return () => {
      unobserve();
      stop();
    };
  }, [now]);

  const state = countdownFor(config, tick, target);
  return (
    <div ref={ref} className={className} data-phase={state.phase} role="timer">
      {children ? (
        children(state, target)
      ) : (
        <DefaultCountdown state={state} lang={lang} classNames={classNames} />
      )}
    </div>
  );
}

function DefaultCountdown({
  state,
  lang,
  classNames,
}: {
  state: CountdownState;
  lang: Lang;
  classNames: Partial<Record<CountdownSlot, string>>;
}) {
  if (state.phase === "day-of") return <p className={classNames.message}>{t(UI.today, lang)}</p>;
  if (state.phase === "after") return <p className={classNames.message}>{t(UI.married, lang)}</p>;
  const units = [
    [state.days, UI.days],
    [state.hours, UI.hours],
    [state.minutes, UI.minutes],
    [state.seconds, UI.seconds],
  ] as const;
  return (
    <>
      {units.map(([value, label]) => (
        <span key={label.en} className={classNames.unit}>
          <span className={classNames.value}>{String(value).padStart(2, "0")}</span>{" "}
          <span className={classNames.label}>{t(label, lang)}</span>
        </span>
      ))}
    </>
  );
}
