/**
 * Section 1 · House Gate / Opening (`100svh`).
 * Tactile bone canvas, razor-thin 1 px architectural outer frame, centred monogram,
 * opt-in sacred invocation, personalised guest inscription, language switcher, and Enter CTA.
 */
import {
  LANG_NAMES,
  LangToggle,
  langAttrs,
  useInvite,
  type AudioGateApi,
  type Lang,
} from "../core";
import { MG } from "./copy";
import type { MonogramModePreference } from "./monogramEngine";
import { MonogramMark } from "./MonogramMark";

const SHORT_LANG: Partial<Record<Lang, string>> = { en: "EN", hi: "हि", mr: "मर" };

export function Gate({
  api,
  year,
  mode,
}: {
  api: AudioGateApi;
  year: string;
  mode: MonogramModePreference;
}) {
  const { config, t, lang, greeting } = useInvite();
  const aName = t(config.partnerA.firstName);
  const bName = t(config.partnerB.firstName);
  const rawInvocation =
    config.invocation && config.invocation.symbol !== "none" && config.invocation.text
      ? t(config.invocation.text)
      : null;
  // Replace ASCII double-pipes ("||") from demo config with authentic Devanagari double dandas ("॥")
  // or clean unpiped text framed by quiet flanking hairlines.
  const invocationText = rawInvocation
    ? rawInvocation.replace(/^\|\|\s*|\s*\|\|$/g, "").trim()
    : null;

  return (
    <div className="mg-gate" role="dialog" aria-modal="true" aria-labelledby="mg-gate-title">
      <div className="mg-gate__frame">
        <div className="mg-gate__top">
          <div className="mg-gate__meta">
            {invocationText ? (
              <span className="mg-gate__invocation" {...langAttrs(lang)}>
                {invocationText}
              </span>
            ) : (
              <span className="mg-gate__edition" {...langAttrs(lang)}>
                {t(MG.editionLabel)}
              </span>
            )}
          </div>

          <LangToggle>
            {({ lang: activeLang, available, setLang }) => (
              <div className="mg-lang-group" role="group" aria-label={t(MG.language)}>
                {available.map((code) => (
                  <button
                    key={code}
                    type="button"
                    className={code === activeLang ? "mg-lang-btn is-active" : "mg-lang-btn"}
                    aria-pressed={code === activeLang}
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

        <div className="mg-gate__center">
          <p className="mg-gate__guest" {...langAttrs(lang)}>
            <span className="mg-gate__guest-label">{t(MG.invitationFor)}</span>
            <span className="mg-gate__guest-sep" aria-hidden="true">
              ·
            </span>
            <strong className="mg-gate__guest-name">{greeting}</strong>
          </p>

          <div className="mg-gate__emblem">
            <MonogramMark
              partnerA={aName}
              partnerB={bName}
              lang={lang}
              year={year}
              mode={mode}
              label={`${aName} & ${bName}`}
            />
          </div>

          <h1 id="mg-gate-title" className="mg-gate__names" {...langAttrs(lang)}>
            {aName}
            <span className="mg-gate__amp" aria-hidden="true">
              &amp;
            </span>
            {bName}
          </h1>

          <p className="mg-gate__dateline" {...langAttrs(lang)}>
            <span>{config.dateLine ? t(config.dateLine) : ""}</span>
            <span className="mg-gate__dot" aria-hidden="true" />
            <span>{t(config.city)}</span>
          </p>

          <div className="mg-gate__actions">
            <button
              type="button"
              className="mg-btn mg-btn--primary mg-gate__enter"
              onClick={api.open}
              {...langAttrs(lang)}
            >
              <span>{t(MG.enter)}</span>
              <span className="mg-btn__arrow" aria-hidden="true">
                →
              </span>
            </button>
            <p className="mg-gate__hint" {...langAttrs(lang)}>
              {t(MG.enterSub)}
            </p>
          </div>
        </div>

        <div className="mg-gate__foot">
          <span className="mg-mono">{t(MG.editionLabel)}</span>
          <span className="mg-mono">{t(config.city)}</span>
        </div>
      </div>
    </div>
  );
}
