/**
 * Weekend Hero & Signature Moment: The Live Horizon & Day-to-Night Switcher.
 *
 * Six compositor-friendly depth bands, back to front:
 * 1. Ambient atmospheric sky wash (3 stacked layers crossfading opacity)
 * 2. Architectural solar horizon arc + drifting orb (LoopZone)
 * 3. Breathing hero photography (Morning / Golden / Evening crossfade + subtle Ken Burns)
 * 4. Soft horizon vignette scrim
 * 5. Live status ribbon, monumental serif/Devanagari names & tactile Live Horizon Switcher
 * 6. Whisper-quiet mineral linen texture
 */
import {
  LANG_NAMES,
  LangToggle,
  LoopZone,
  countdownFor,
  fill,
  formatDateSpan,
  langAttrs,
  useAudioGate,
  useInvite,
  type Lang,
} from "../core";
import { Photo } from "./assets";
import type { HorizonPhase, WeekendConfig } from "./config";
import { WK } from "./copy";
import { useHorizon } from "./HorizonContext";

const SHORT_LANG: Partial<Record<Lang, string>> = { en: "EN", hi: "हि", mr: "मर" };

function HorizonIcon({ phase }: { phase: HorizonPhase }) {
  if (phase === "morning") {
    return (
      <svg className="wk-hicon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="10" cy="10" r="3.6" stroke="currentColor" strokeWidth="1.35" />
        <path
          d="M10 2.5v2M10 15.5v2M2.5 10h2M15.5 10h2M4.7 4.7l1.4 1.4M13.9 13.9l1.4 1.4M15.3 4.7l-1.4 1.4M6.1 13.9l-1.4 1.4"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (phase === "golden") {
    return (
      <svg className="wk-hicon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M2.5 13.5h15" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
        <path
          d="M6.2 13.5a3.8 3.8 0 0 1 7.6 0"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <path
          d="M10 5.2v1.8M5.1 8.4l1.3 1.2M14.9 8.4l-1.3 1.2"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg className="wk-hicon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M14.8 11.7A5.6 5.6 0 0 1 8.3 5.2a5.6 5.6 0 1 0 6.5 6.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Hero({ cfg }: { cfg: WeekendConfig }) {
  const { config, t, lang, events, greeting } = useInvite();
  const { phase, locked, selectPhase, unlockFollow } = useHorizon();
  const audio = useAudioGate();

  const a = config.partnerA;
  const b = config.partnerB;
  const dateLine = config.dateLine ? t(config.dateLine) : formatDateSpan(config, events, lang);
  const cityShort = t(config.city).split(",")[0].trim();

  // Compute live days-away telemetry once for the quiet status ribbon.
  const cd = countdownFor(config, Date.now());
  const statusCountdown =
    cd.phase === "before"
      ? fill(t(WK.daysAway), { n: String(cd.days) })
      : cd.phase === "day-of"
        ? t(WK.todayBanner)
        : t(WK.marriedBanner);

  const handleAudioToggle = () => {
    if (!audio.opened) audio.open();
    else audio.toggleMute();
  };
  const audioActive = audio.opened && !audio.muted;

  const switcherItems: { id: HorizonPhase; day: string; label: string; sub: string }[] = [
    {
      id: "morning",
      day: `${t(WK.dayPrefix)} 01`,
      label: t(WK.morning),
      sub: t(WK.morningSub),
    },
    {
      id: "golden",
      day: `${t(WK.dayPrefix)} 02`,
      label: t(WK.golden),
      sub: t(WK.goldenSub),
    },
    {
      id: "evening",
      day: `${t(WK.dayPrefix)} 03`,
      label: t(WK.evening),
      sub: t(WK.eveningSub),
    },
  ];

  const photoCaption: Record<HorizonPhase, { en: string; hi: string }> = {
    morning: {
      en: "Surya Vilas Haveli · Fateh Sagar Lake · Morning Linen",
      hi: "सूर्य विलास हवेली · फ़तेह सागर झील · प्रातःकाल",
    },
    golden: {
      en: "Lakeside Waterfront & Lanterns · Golden Hour Sandstone",
      hi: "झील किनारा एवं दीपमाला · सुनहरी साँझ",
    },
    evening: {
      en: "The Courtyard Lawns · Candlelit Evening",
      hi: "आँगन लॉन · दीपों की संध्या",
    },
  };

  return (
    <header id="wk-top" className="wk-hero" aria-labelledby="wk-hero-title">
      <LoopZone className="wk-hero__ambient" aria-hidden="true">
        <div className="wk-hero__wash wk-hero__wash--morning" />
        <div className="wk-hero__wash wk-hero__wash--golden" />
        <div className="wk-hero__wash wk-hero__wash--evening" />
        <svg className="wk-hero__arc" viewBox="0 0 1200 260" preserveAspectRatio="none">
          <path
            className="wk-hero__arc-path"
            d="M 40 230 Q 600 -40 1160 230"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="3 6"
          />
          <line
            x1="40"
            y1="230"
            x2="1160"
            y2="230"
            stroke="currentColor"
            strokeWidth="0.75"
            opacity="0.35"
          />
        </svg>
        <div className="wk-hero__orb" />
      </LoopZone>

      {/* Quiet Live Status Ribbon */}
      <nav className="wk-ribbon" aria-label={t(WK.guideLabel)}>
        <div className="wk-ribbon__telemetry" {...langAttrs(lang)}>
          <LoopZone as="span" className="wk-beacon" aria-hidden="true" />
          <span className="wk-ribbon__city">{cityShort}</span>
          <span className="wk-ribbon__sep" aria-hidden="true">
            ·
          </span>
          <span className="wk-mono">{cfg.weatherSummary.tempC}°C</span>
          <span className="wk-ribbon__sep wk-hide-xs" aria-hidden="true">
            ·
          </span>
          <span className="wk-ribbon__away wk-hide-xs">{statusCountdown}</span>
        </div>

        <div className="wk-ribbon__actions">
          <LangToggle>
            {({ lang: cur, available, setLang }) => (
              <div className="wk-lang" role="group" aria-label={t(WK.language)}>
                {available.map((code) => (
                  <button
                    key={code}
                    type="button"
                    className={code === cur ? "wk-chip is-active" : "wk-chip"}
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
              className={
                audioActive ? "wk-chip wk-chip--sound is-active" : "wk-chip wk-chip--sound"
              }
              aria-pressed={audioActive}
              aria-label={t(audioActive ? WK.soundPlaying : WK.soundOn)}
              onClick={handleAudioToggle}
              {...langAttrs(lang)}
            >
              <LoopZone
                as="span"
                className="wk-eq"
                data-on={audioActive ? "" : undefined}
                aria-hidden="true"
              >
                <i />
                <i />
                <i />
              </LoopZone>
              <span className="wk-chip__text">{t(audioActive ? WK.soundPlaying : WK.soundOn)}</span>
            </button>
          )}
        </div>
      </nav>

      {/* Editorial Header + Breathing Photography Stage */}
      <div className="wk-shell wk-hero__body">
        <div className="wk-hero__head">
          {config.invocation?.text && config.invocation.symbol !== "none" && (
            <p className="wk-hero__invocation" {...langAttrs(lang)}>
              {t(config.invocation.text)}
            </p>
          )}

          <p className="wk-hero__guest" {...langAttrs(lang)}>
            <span className="wk-hero__guest-rule" aria-hidden="true" />
            <span>{greeting}</span>
            <span className="wk-hero__guest-rule" aria-hidden="true" />
          </p>

          <h1 id="wk-hero-title" className="wk-hero__names" {...langAttrs(lang)}>
            <span>{t(a.firstName)}</span>
            <em className="wk-hero__amp" aria-hidden="true">
              {lang === "hi" ? "एवं" : "&"}
            </em>
            <span>{t(b.firstName)}</span>
          </h1>

          {lang === "en" && a.firstName.hi && b.firstName.hi && (
            <p className="wk-hero__deva" lang="hi" data-script="indic">
              {a.firstName.hi} एवं {b.firstName.hi}
            </p>
          )}

          <p className="wk-hero__meta" {...langAttrs(lang)}>
            <span>{dateLine}</span>
            <span className="wk-hero__dot" aria-hidden="true" />
            <span>{t(config.city)}</span>
          </p>
        </div>

        {/* Breathing Editorial Hero Frame — smooth GPU crossfade across Morning / Golden / Evening */}
        <figure className="wk-hero__frame">
          <LoopZone className="wk-hero__stage">
            <div className="wk-hero__layer wk-hero__layer--morning">
              <Photo
                name={cfg.heroPhotos.morning}
                priority
                sizes="(min-width: 1120px) 1080px, 94vw"
                className="wk-hero__img"
              />
            </div>
            <div className="wk-hero__layer wk-hero__layer--golden">
              <Photo
                name={cfg.heroPhotos.golden}
                sizes="(min-width: 1120px) 1080px, 94vw"
                className="wk-hero__img"
              />
            </div>
            <div className="wk-hero__layer wk-hero__layer--evening">
              <Photo
                name={cfg.heroPhotos.evening}
                sizes="(min-width: 1120px) 1080px, 94vw"
                className="wk-hero__img"
              />
            </div>
            <div className="wk-hero__scrim" aria-hidden="true" />
          </LoopZone>
          <figcaption className="wk-hero__caption" {...langAttrs(lang)}>
            <span>{t(photoCaption[phase])}</span>
            <span className="wk-mono wk-hide-xs">24.60° N · 73.67° E</span>
          </figcaption>
        </figure>

        {/* Signature Interactive Control: The Live Horizon & 3-Day Switcher */}
        <div className="wk-horizon-bar">
          <div className="wk-horizon-bar__head" {...langAttrs(lang)}>
            <span className="wk-kicker">{t(WK.horizonLabel)}</span>
            {locked ? (
              <button type="button" className="wk-link-btn" onClick={unlockFollow}>
                {t(WK.manualLight)}
              </button>
            ) : (
              <span className="wk-horizon-bar__hint">{t(WK.followEvents)}</span>
            )}
          </div>

          <div
            className="wk-switcher"
            role="radiogroup"
            aria-label={t(WK.horizonLabel)}
            {...langAttrs(lang)}
          >
            {switcherItems.map((item) => {
              const active = phase === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  data-horizon-btn={item.id}
                  className={active ? "wk-switcher__btn is-active" : "wk-switcher__btn"}
                  onClick={() => selectPhase(item.id)}
                >
                  <span className="wk-switcher__top">
                    <HorizonIcon phase={item.id} />
                    <span className="wk-mono wk-switcher__day">{item.day}</span>
                  </span>
                  <span className="wk-switcher__label">{item.label}</span>
                  <span className="wk-switcher__sub">{item.sub}</span>
                </button>
              );
            })}
          </div>

          <div className="wk-hero__cta-row" {...langAttrs(lang)}>
            <a href="#wk-glance" className="wk-btn wk-btn--primary">
              {t(WK.exploreSchedule)}
            </a>
            <a href="#wk-rsvp" className="wk-btn wk-btn--quiet">
              {t(WK.jumpRsvp)}
            </a>
            <LoopZone as="span" className="wk-scroll-cue wk-hide-xs" aria-hidden="true">
              <span>{t(WK.scrollCue)}</span>
              <i className="wk-scroll-cue__line" />
            </LoopZone>
          </div>
        </div>
      </div>
    </header>
  );
}
