/**
 * Footer & colophon: the couple's monogram, the families' sign-off, the note on gifts, quick
 * links for language and light, and the visible credits (matching public/o/weekend/CREDITS.md).
 */
import { LANG_NAMES, LangToggle, Reveal, langAttrs, useInvite } from "../core";
import { WK } from "./copy";
import { PHASES } from "./horizon";
import { useHorizon } from "./HorizonContext";
import { HorizonIcon } from "./icons";
import { PHASE_LABEL } from "./Ribbon";

export function Footer() {
  const { config, t, lang } = useInvite();
  const { phase, selectPhase } = useHorizon();
  return (
    <footer id="wk-footer" className="wk-footer" {...langAttrs(lang)}>
      <Reveal effect="rise" className="wk-shell wk-footer__inner">
        <p className="wk-footer__mono" lang="en">
          {config.monogram ??
            `${config.partnerA.firstName.en[0]} & ${config.partnerB.firstName.en[0]}`}
        </p>
        {config.copy.signOff && <p className="wk-footer__sign">{t(config.copy.signOff)}</p>}
        {config.gifting && (
          <div className="wk-footer__gift">
            <p className="wk-kicker">{t(WK.giftingLabel)}</p>
            <p>{t(config.gifting)}</p>
          </div>
        )}

        <div className="wk-footer__links">
          <LangToggle>
            {({ lang: cur, available, setLang }) => (
              <div className="wk-lang" role="group" aria-label={t(WK.language)}>
                {available.map((code) => (
                  <button
                    key={code}
                    type="button"
                    className="wk-chip"
                    aria-pressed={code === cur}
                    onClick={() => setLang(code)}
                    {...langAttrs(code)}
                  >
                    {LANG_NAMES[code]}
                  </button>
                ))}
              </div>
            )}
          </LangToggle>
          <div className="wk-lang" role="group" aria-label={t(WK.horizonLabel)}>
            {PHASES.map((p) => (
              <button
                key={p}
                type="button"
                className="wk-chip"
                aria-pressed={phase === p}
                onClick={() => selectPhase(p)}
              >
                <HorizonIcon phase={p} />
                {t(WK[PHASE_LABEL[p]])}
              </button>
            ))}
          </div>
          <a className="wk-chip" href="#wk-top">
            {t(WK.backToTop)} ↑
          </a>
        </div>

        <div className="wk-credits">
          <p className="wk-kicker">{t(WK.creditsLabel)}</p>
          <p>{t(WK.creditsText)}</p>
          <p className="wk-credits__flag">{t(WK.copyrightNote)}</p>
        </div>
      </Reveal>
    </footer>
  );
}
