/**
 * Footer · Closing Sign-Off, Families' Gratitude & Visible Credits.
 */
import { langAttrs, Reveal, useInvite } from "../core";
import { VC } from "./copy";

export function Footer() {
  const { config, t, lang } = useInvite();
  return (
    <footer id="vc-footer" className="vc-footer">
      <div className="vc-wrap vc-footer__inner" {...langAttrs(lang)}>
        <span className="vc-footer__thread" aria-hidden="true" />
        <span className="vc-footer__knot" aria-hidden="true" />

        <Reveal effect="fade" className="vc-footer__signoff">
          <p className="vc-eyebrow">{t(VC.footerSignOffTitle)}</p>
          <p className="vc-footer__closing">{t(config.copy.closingLine)}</p>
          <p className="vc-footer__names">
            <span className="vc-gold-foil">{t(config.copy.signOff)}</span>
          </p>
          <p className="vc-footer__families">
            {config.families.map((f, i) => (
              <span key={f.id}>
                {i > 0 && <span className="vc-dot" aria-hidden="true" />}
                {t(f.name)}
              </span>
            ))}
          </p>
        </Reveal>

        <div className="vc-footer__credits">
          <p className="vc-footer__credits-title">{t(VC.creditsToggle)}</p>
          <p className="vc-footer__credits-body">{t(VC.creditsSummary)}</p>
        </div>
      </div>
    </footer>
  );
}
