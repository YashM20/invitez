import {
  type AudioGateApi,
  LANG_NAMES,
  LangToggle,
  langAttrs,
  useInvite,
  type Lang,
} from "../core";
import { Photo } from "./assets";
import { VC } from "./copy";

const SHORT_LANG: Partial<Record<Lang, string>> = { en: "EN", hi: "हि" };

function formatInvocation(raw: string): string {
  return raw.replace(/\|\|/g, "॥");
}

export interface GateProps {
  api: AudioGateApi;
  heroPhoto: string;
  onEnterWithSound: () => void;
  onEnterQuietly: () => void;
}

/**
 * Section 1 · The Thread & Gate.
 * Deep Banarasi emerald-obsidian silk with a softly veiled portrait hint, a single vertical
 * spun-gold thread, optional invocation, guest household credit, and two equal-dignity actions:
 * "Hear Their Promise" (earns audio gesture) and "Enter Quietly" (visual captions + filament).
 */
export function Gate({ heroPhoto, onEnterWithSound, onEnterQuietly }: GateProps) {
  const { config, t, lang, greeting } = useInvite();
  const inv = config.invocation;
  const dateLine = config.dateLine ? t(config.dateLine) : "";

  return (
    <div
      className="vc-gate"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vc-gate-names"
      aria-describedby="vc-gate-note"
    >
      {/* Whisper-soft veiled portrait hint beneath Banarasi emerald silk */}
      <div className="vc-gate__bg" aria-hidden="true">
        <Photo name={heroPhoto} priority sizes="100vw" className="vc-gate__bg-img" decorative />
        <div className="vc-gate__veil" />
        <div className="vc-gate__silk" />
        <div className="vc-gate__buti" />
        <div className="vc-gate__sheen" />
      </div>

      <div className="vc-gate__top">
        <LangToggle>
          {({ lang: cur, available, setLang }) => (
            <div className="vc-lang-group" role="group" aria-label={t(VC.language)}>
              {available.map((code) => (
                <button
                  key={code}
                  type="button"
                  className={code === cur ? "vc-pill is-active" : "vc-pill"}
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
      </div>

      <div className="vc-gate__thread-top" aria-hidden="true" />

      <div className="vc-gate__inner">
        {inv?.text && (
          <p className="vc-gate__invocation" {...langAttrs(lang)}>
            {formatInvocation(t(inv.text))}
          </p>
        )}

        <div className="vc-gate__knot" aria-hidden="true">
          <span className="vc-knot__core" />
          <span className="vc-knot__halo" />
        </div>

        <p className="vc-gate__witness" {...langAttrs(lang)}>
          <span className="vc-gate__witness-label">{t(VC.witnessesPrefix)}</span>
          <strong className="vc-gate__guest">{greeting}</strong>
        </p>

        <h1 id="vc-gate-names" className="vc-gate__names" {...langAttrs(lang)}>
          <span className="vc-gold-foil">
            {t(config.partnerA.firstName)}
            <span className="vc-gate__amp" aria-hidden="true">
              {lang === "hi" ? " और " : " & "}
            </span>
            {t(config.partnerB.firstName)}
          </span>
        </h1>

        <p className="vc-gate__meta" {...langAttrs(lang)}>
          <span className="vc-nowrap">{dateLine}</span>
          <span className="vc-dot" aria-hidden="true" />
          <span className="vc-nowrap">{t(config.city)}</span>
        </p>

        <div className="vc-gate__actions">
          <button
            type="button"
            className="vc-btn vc-btn--gold vc-gate__primary"
            onClick={onEnterWithSound}
            {...langAttrs(lang)}
          >
            <span className="vc-play-ring" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
                <path d="M8.5 5.8v12.4a.8.8 0 0 0 1.24.67l9.5-6.2a.8.8 0 0 0 0-1.34l-9.5-6.2A.8.8 0 0 0 8.5 5.8Z" />
              </svg>
            </span>
            <span>{t(VC.hearPromise)}</span>
          </button>

          <button
            type="button"
            className="vc-btn vc-btn--quiet vc-gate__secondary"
            onClick={onEnterQuietly}
            {...langAttrs(lang)}
          >
            {t(VC.enterQuietly)}
          </button>
        </div>

        <p id="vc-gate-note" className="vc-gate__note" {...langAttrs(lang)}>
          {t(VC.gateNote)}
        </p>
      </div>

      <div className="vc-gate__thread-bottom" aria-hidden="true" />
    </div>
  );
}
