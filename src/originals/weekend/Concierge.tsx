/**
 * Stay & travel concierge: a wide lake banner, then four quiet panels (stays with one-tap room
 * codes, airport and shuttles, weather and packing, the hospitality desk) and the livestream.
 */
import { useState } from "react";
import { Reveal, langAttrs, useInvite, whatsappUrl } from "../core";
import { Photo } from "./assets";
import type { WeekendConfig } from "./config";
import { WK } from "./copy";
import { SectionHead } from "./SectionHead";

function CopyCode({ code }: { code: string }) {
  const { t } = useInvite();
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const copy = () => {
    navigator.clipboard.writeText(code).then(
      () => {
        setState("copied");
        window.setTimeout(() => setState("idle"), 2200);
      },
      (err: unknown) => {
        console.error("[weekend] clipboard write failed", err);
        setState("failed");
      },
    );
  };
  const label =
    state === "copied" ? t(WK.copiedCode) : state === "failed" ? t(WK.copyFailed) : t(WK.copyCode);
  return (
    <span className="wk-code">
      <span className="wk-num wk-code__value">{code}</span>
      <button type="button" className="wk-code__btn" onClick={copy} aria-live="polite">
        {label}
      </button>
    </span>
  );
}

export function Concierge({ cfg }: { cfg: WeekendConfig }) {
  const { config, t, lang } = useInvite();
  const travel = config.travel;
  if (!travel) throw new Error("[weekend] the concierge section needs config.travel");
  const w = cfg.weatherSummary;
  const desk = travel.desk;
  const stream = config.livestream;

  return (
    <section id="wk-concierge" className="wk-section wk-concierge" aria-labelledby="wk-conc-h">
      <div className="wk-shell">
        <SectionHead id="wk-conc-h" kicker={t(WK.conciergeKicker)} title={t(WK.conciergeHeading)} />
      </div>
      <Reveal effect="clip" className="wk-shell wk-concierge__banner">
        <figure>
          <Photo name={cfg.conciergePhoto} sizes="(min-width: 1360px) 1280px, 94vw" />
          <figcaption className="wk-num">
            {t(config.city)} · {cfg.coordinates}
          </figcaption>
        </figure>
      </Reveal>

      <div className="wk-shell wk-panels" {...langAttrs(lang)}>
        {travel.stays && travel.stays.length > 0 && (
          <Reveal effect="rise" className="wk-panel">
            <p className="wk-panel__no wk-num">01</p>
            <h3 className="wk-panel__h">{t(WK.tabStays)}</h3>
            <ul className="wk-panel__list">
              {travel.stays.map((s) => (
                <li key={t(s.name)}>
                  <p className="wk-panel__item">{t(s.name)}</p>
                  <p className="wk-panel__soft">{t(s.note)}</p>
                  {s.code && (
                    <p className="wk-panel__code">
                      <span className="wk-panel__label">{t(WK.roomCodeLabel)}</span>
                      <CopyCode code={s.code} />
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        {travel.airport && (
          <Reveal effect="rise" delay={80} className="wk-panel">
            <p className="wk-panel__no wk-num">02</p>
            <h3 className="wk-panel__h">{t(WK.tabTransfers)}</h3>
            <p className="wk-panel__item">{t(travel.airport.name)}</p>
            {travel.airport.note && <p className="wk-panel__soft">{t(travel.airport.note)}</p>}
            <p className="wk-panel__soft">{t(WK.transferNote)}</p>
          </Reveal>
        )}

        <Reveal effect="rise" delay={160} className="wk-panel">
          <p className="wk-panel__no wk-num">03</p>
          <h3 className="wk-panel__h">{t(WK.tabWeather)}</h3>
          <div className="wk-temps">
            <p>
              <span className="wk-num wk-temps__n">{w.dayHighC}°</span>
              <span className="wk-panel__label">{t(WK.dayHigh)}</span>
            </p>
            <p>
              <span className="wk-num wk-temps__n">{w.nightLowC}°</span>
              <span className="wk-panel__label">{t(WK.nightLow)}</span>
            </p>
          </div>
          {travel.weather && <p className="wk-panel__soft">{t(travel.weather)}</p>}
          <ul className="wk-pack">
            {cfg.packingList.map((p) => (
              <li key={p.label.en}>
                <strong>{t(p.label)}</strong> {t(p.detail)}
              </li>
            ))}
          </ul>
        </Reveal>

        {desk && (
          <Reveal effect="rise" delay={240} className="wk-panel">
            <p className="wk-panel__no wk-num">04</p>
            <h3 className="wk-panel__h">{t(WK.tabDesk)}</h3>
            <p className="wk-panel__item">{t(desk.name)}</p>
            <p className="wk-panel__soft">{t(WK.deskNote)}</p>
            <div className="wk-panel__actions">
              {desk.phone && (
                <a
                  className="wk-btn wk-btn--primary"
                  href={whatsappUrl(desk.phone, t(WK.deskHello))}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t(WK.messageConcierge)}
                </a>
              )}
              {desk.email && (
                <a className="wk-btn" href={`mailto:${desk.email}`}>
                  {t(WK.emailDesk)}
                </a>
              )}
            </div>
          </Reveal>
        )}
      </div>

      {stream && (
        <Reveal effect="rise" className="wk-shell">
          <div className="wk-stream" {...langAttrs(lang)}>
            <div>
              <p className="wk-kicker">{t(WK.livestreamKicker)}</p>
              <h3 className="wk-stream__h">{t(WK.livestreamTitle)}</h3>
              <p className="wk-panel__soft">{t(stream.note)}</p>
            </div>
            <a className="wk-btn" href={stream.url} target="_blank" rel="noopener noreferrer">
              {t(WK.livestreamBtn)}
            </a>
          </div>
        </Reveal>
      )}
    </section>
  );
}
