/**
 * The quiet live status ribbon: city, expected weather and days to go on the left; language,
 * sound and a compact horizon control on the right. Sticky, so the light can be changed from
 * anywhere on the page (it is also the "floating horizon dock" of the spec).
 */
import {
  LANG_NAMES,
  LangToggle,
  LoopZone,
  countdownFor,
  fill,
  langAttrs,
  useAudioGate,
  useInvite,
  type Lang,
} from "../core";
import type { HorizonPhase, WeekendConfig } from "./config";
import { WK } from "./copy";
import { PHASES } from "./horizon";
import { useHorizon } from "./HorizonContext";
import { HorizonIcon } from "./icons";

const SHORT_LANG: Partial<Record<Lang, string>> = { en: "EN", hi: "हि", mr: "मर" };

export const PHASE_LABEL: Record<HorizonPhase, keyof typeof WK> = {
  morning: "morning",
  golden: "golden",
  evening: "evening",
};

export function Ribbon({ cfg }: { cfg: WeekendConfig }) {
  const { config, t, lang } = useInvite();
  const { phase, locked, selectPhase, unlockFollow } = useHorizon();
  const audio = useAudioGate();
  const cd = countdownFor(config, Date.now());
  const status =
    cd.phase === "before"
      ? fill(t(WK.daysAway), { n: cd.days })
      : cd.phase === "day-of"
        ? t(WK.todayBanner)
        : t(WK.marriedBanner);
  const city = t(config.city).split(/[,،]/)[0].trim();
  const soundOn = audio.opened && !audio.muted;

  return (
    <div className="wk-ribbon" role="region" aria-label={t(WK.guideLabel)}>
      <p className="wk-ribbon__status" {...langAttrs(lang)}>
        <LoopZone as="span" className="wk-beacon-zone">
          <span className="wk-beacon" aria-hidden="true" />
        </LoopZone>
        <span>{city}</span>
        <span className="wk-ribbon__sep wk-hide-xs" aria-hidden="true" />
        <span className="wk-num wk-hide-xs">{cfg.weatherSummary.tempC}°C</span>
        <span className="wk-ribbon__sep" aria-hidden="true" />
        <span className="wk-ribbon__away">{status}</span>
      </p>

      <div className="wk-ribbon__actions">
        <div className="wk-dock" role="group" aria-label={t(WK.horizonLabel)}>
          {PHASES.map((p) => (
            <button
              key={p}
              type="button"
              className="wk-dock__btn"
              aria-pressed={phase === p}
              aria-label={t(WK[PHASE_LABEL[p]])}
              title={t(WK[PHASE_LABEL[p]])}
              onClick={() => selectPhase(p)}
            >
              <HorizonIcon phase={p} />
            </button>
          ))}
          <button
            type="button"
            className="wk-dock__auto"
            aria-pressed={!locked}
            onClick={unlockFollow}
            {...langAttrs(lang)}
          >
            {t(WK.auto)}
          </button>
        </div>

        <LangToggle>
          {({ lang: cur, available, setLang }) => (
            <div className="wk-lang" role="group" aria-label={t(WK.language)}>
              {available.map((code) => (
                <button
                  key={code}
                  type="button"
                  className="wk-chip"
                  aria-pressed={code === cur}
                  aria-label={LANG_NAMES[code]}
                  onClick={() => setLang(code)}
                  {...langAttrs(code)}
                >
                  {SHORT_LANG[code] ?? code.toUpperCase()}
                </button>
              ))}
            </div>
          )}
        </LangToggle>

        {audio.hasMusic && (
          <button
            type="button"
            className="wk-chip wk-chip--sound"
            aria-pressed={soundOn}
            aria-label={t(soundOn ? WK.soundPause : WK.soundPlay)}
            onClick={() => (audio.opened ? audio.toggleMute() : audio.open())}
          >
            <LoopZone as="span" className="wk-eq-zone">
              <span className="wk-eq" data-on={soundOn ? "" : undefined} aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </LoopZone>
            <span className="wk-chip__text" {...langAttrs(lang)}>
              {t(WK.sound)}
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
