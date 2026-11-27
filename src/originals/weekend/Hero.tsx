/**
 * Hero and the signature moment: the Live Horizon.
 *
 * Depth bands, back to front:
 * 1. Atmospheric wash (three fixed layers crossfading opacity; `index.tsx`)
 * 2. The solar arc: a hairline horizon and a sun that travels a true circular arc by `rotate()`
 * 3. The panorama: one photograph per light, crossfading, with a slow Ken Burns drift
 * 4. A directional scrim that deepens towards evening
 * 5. Names, greeting, the couple's inset portrait and the light switcher
 * 6. Linen grain (`index.tsx`)
 */
import { useEffect, useState } from "react";
import { LoopZone, formatDateSpan, langAttrs, useInvite } from "../core";
import { Photo } from "./assets";
import type { HorizonPhase, WeekendConfig } from "./config";
import { WK } from "./copy";
import { PHASES, phaseForEvent } from "./horizon";
import { useHorizon } from "./HorizonContext";
import { HorizonIcon } from "./icons";
import { PHASE_LABEL } from "./Ribbon";

const HERO_SIZES = "(min-width: 1360px) 1280px, (min-width: 700px) 94vw, 100vw";

/** The golden and evening panoramas wait for the first idle moment after load (or a tap). */
function useExtrasReady(phase: HorizonPhase): boolean {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (ready) return;
    if (phase !== "morning") {
      setReady(true);
      return;
    }
    let idle = 0;
    const go = () => {
      idle = window.requestIdleCallback
        ? window.requestIdleCallback(() => setReady(true), { timeout: 4000 })
        : window.setTimeout(() => setReady(true), 1500);
    };
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    return () => {
      window.removeEventListener("load", go);
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
    };
  }, [phase, ready]);
  return ready;
}

export function Hero({ cfg }: { cfg: WeekendConfig }) {
  const { config, t, lang, events, greeting } = useInvite();
  const { phase, locked, selectPhase, unlockFollow } = useHorizon();
  const extras = useExtrasReady(phase);
  const a = config.partnerA;
  const b = config.partnerB;
  const dateLine = config.dateLine ? t(config.dateLine) : formatDateSpan(config, events, lang);
  const venueShort = t(config.venues[0].name).split(",").pop()?.trim() ?? "";
  const amp = lang === "en" ? "&" : "एवं";

  const byPhase = (p: HorizonPhase) => events.filter((e) => phaseForEvent(cfg, e) === p);

  return (
    <header id="wk-top" className="wk-hero" aria-labelledby="wk-hero-title">
      <div className="wk-shell wk-hero__head">
        {config.invocation?.text && config.invocation.symbol !== "none" && (
          <p className="wk-hero__invocation wk-in wk-in--1" {...langAttrs(lang)}>
            {t(config.invocation.text)}
          </p>
        )}
        <p className="wk-hero__greet wk-in wk-in--2" {...langAttrs(lang)}>
          {greeting}
        </p>
        <h1 id="wk-hero-title" className="wk-hero__names" {...langAttrs(lang)}>
          <span className="wk-hero__name wk-in wk-in--3">{t(a.firstName)}</span>
          <span className="wk-hero__amp wk-in wk-in--4">{amp}</span>
          <span className="wk-hero__name wk-in wk-in--5">{t(b.firstName)}</span>
        </h1>
        {lang === "en" && a.firstName.hi && b.firstName.hi && (
          <p className="wk-hero__deva wk-in wk-in--5" lang="hi" data-script="indic">
            {a.firstName.hi} एवं {b.firstName.hi}
          </p>
        )}
        <p className="wk-hero__meta wk-in wk-in--6" {...langAttrs(lang)}>
          <span>{dateLine}</span>
          <span className="wk-hero__dot" aria-hidden="true" />
          <span>{t(config.city)}</span>
        </p>
      </div>

      <div className="wk-hero__stage">
        <LoopZone className="wk-sky">
          <div className="wk-sky__inner" aria-hidden="true">
            <svg className="wk-sky__arc" viewBox="0 0 1000 190" preserveAspectRatio="xMidYMax meet">
              <path d="M0 190 A 784 784 0 0 1 1000 190" fill="none" strokeDasharray="2 7" />
            </svg>
            <span className="wk-sky__moon" />
            <span className="wk-sun">
              <span className="wk-sun__orb" />
            </span>
            <span className="wk-sky__line" />
          </div>
        </LoopZone>

        <figure className="wk-hero__frame">
          <LoopZone className="wk-hero__drift">
            {PHASES.map((p) => (
              <div key={p} className={`wk-hero__layer wk-hero__layer--${p}`}>
                {(p === "morning" || extras) && (
                  <Photo
                    name={cfg.heroPhotos[p]}
                    priority={p === "morning"}
                    sizes={HERO_SIZES}
                    className="wk-hero__img"
                  />
                )}
              </div>
            ))}
          </LoopZone>
          <div className="wk-hero__scrim" aria-hidden="true" />
          <figcaption className="wk-hero__caption" {...langAttrs(lang)}>
            {venueShort} · {t(WK[PHASE_LABEL[phase]])}
            <span className="wk-hide-sm"> · {cfg.coordinates}</span>
          </figcaption>
        </figure>

        <figure className="wk-hero__portrait wk-in wk-in--6">
          <Photo name={cfg.portrait} priority sizes="(min-width: 700px) 260px, 132px" />
        </figure>
      </div>

      <div className="wk-shell wk-switch">
        <div className="wk-switch__head" {...langAttrs(lang)}>
          <p className="wk-kicker">{t(WK.horizonLabel)}</p>
          <button
            type="button"
            className="wk-switch__auto"
            aria-pressed={!locked}
            onClick={unlockFollow}
          >
            <span className="wk-switch__tick" aria-hidden="true" />
            {t(WK.followEvents)}
          </button>
        </div>
        <div className="wk-switch__row" role="radiogroup" aria-label={t(WK.horizonLabel)}>
          {PHASES.map((p) => {
            const own = byPhase(p);
            return (
              <button
                key={p}
                type="button"
                role="radio"
                aria-checked={phase === p}
                className="wk-switch__btn"
                data-horizon-btn={p}
                onClick={() => selectPhase(p)}
                {...langAttrs(lang)}
              >
                <span className="wk-switch__top">
                  <HorizonIcon phase={p} />
                  <span className="wk-switch__label">{t(WK[PHASE_LABEL[p]])}</span>
                </span>
                <span className="wk-switch__sub">
                  {own.length > 0
                    ? own.map((e) => t(e.title).split(/ & | एवं /)[0]).join(" · ")
                    : t(WK[`${p}Sub`])}
                </span>
              </button>
            );
          })}
        </div>
        <div className="wk-hero__cta" {...langAttrs(lang)}>
          <a href="#wk-glance" className="wk-btn wk-btn--primary">
            {t(WK.exploreSchedule)}
          </a>
          <a href="#wk-rsvp" className="wk-btn">
            {t(WK.jumpRsvp)}
          </a>
          <LoopZone as="span" className="wk-cue">
            <span className="wk-cue__line" aria-hidden="true" />
          </LoopZone>
        </div>
      </div>
    </header>
  );
}
