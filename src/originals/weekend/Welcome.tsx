/**
 * Welcome & Families: the hosts' letter beside a matted photograph, both families billed
 * equally, and the elders' blessing in quiet italic. Atithi Devo Bhava, right below the hero.
 */
import { Reveal, langAttrs, useInvite } from "../core";
import { Photo } from "./assets";
import type { WeekendConfig } from "./config";
import { WK } from "./copy";

export function Welcome({ cfg }: { cfg: WeekendConfig }) {
  const { config, t, lang } = useInvite();
  const sides = [config.partnerA, config.partnerB];
  return (
    <section id="wk-welcome" className="wk-section wk-welcome" aria-labelledby="wk-welcome-h">
      <div className="wk-shell wk-welcome__grid">
        <Reveal effect="clip" className="wk-welcome__photo">
          <figure className="wk-mat">
            <Photo name={cfg.welcomePhoto} sizes="(min-width: 900px) 40vw, 92vw" />
          </figure>
        </Reveal>
        <div className="wk-welcome__letter" {...langAttrs(lang)}>
          <Reveal effect="rise">
            <p className="wk-kicker">{t(WK.welcomeKicker)}</p>
            <h2 id="wk-welcome-h" className="wk-title">
              {t(WK.welcomeHeading)}
            </h2>
            <p className="wk-welcome__host">{t(config.copy.hostLine)},</p>
            <p className="wk-welcome__body">{t(config.copy.requestLine)}</p>
            {config.copy.closingLine && (
              <p className="wk-welcome__body">{t(config.copy.closingLine)}</p>
            )}
          </Reveal>
          <Reveal effect="rise" className="wk-families">
            <h3 className="wk-families__h">{t(WK.familiesHeading)}</h3>
            <div className="wk-families__row">
              {sides.map((p, i) => {
                const family = config.families.find(
                  (f) => f.side === (i === 0 ? "partnerA" : "partnerB"),
                );
                return (
                  <div key={i} className="wk-family">
                    <p className="wk-family__name">{family ? t(family.name) : t(p.firstName)}</p>
                    {p.parents && <p className="wk-family__parents">{t(p.parents)}</p>}
                    {p.hometown && <p className="wk-family__town">{t(p.hometown)}</p>}
                  </div>
                );
              })}
            </div>
            {config.invocation?.eldersBlessing && (
              <p className="wk-families__blessing">{t(config.invocation.eldersBlessing)}</p>
            )}
            {config.copy.signOff && <p className="wk-families__sign">{t(config.copy.signOff)}</p>}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
