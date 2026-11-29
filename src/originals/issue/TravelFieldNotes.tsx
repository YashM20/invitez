/**
 * Feature 05 (P. 11) — Field Notes: Udaipur (Travel, Stays, Weather, Concierge, Livestream & FAQ).
 * Cereal-style city guide led by an architectural Udaipur plate, 4-cell dossier grid with
 * 1-tap copyable room-block codes, and zero-JS `<details>` Q&A index.
 */
import { useState } from "react";
import { Reveal, formatDay, formatTime, langAttrs, useInvite, whatsappUrl } from "../core";
import { IssuePhoto } from "./assets";
import { IS } from "./copy";

export interface TravelFieldNotesProps {
  venuePhoto: string;
}

export function TravelFieldNotes({ venuePhoto }: TravelFieldNotesProps) {
  const { config, lang, t } = useInvite();
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const travel = config.travel;
  const faq = config.faq ?? [];
  const stream = config.livestream;

  const copyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      window.setTimeout(() => setCopiedCode((prev) => (prev === code ? null : prev)), 2200);
    } catch {
      // Fallback: select/copy not available in restricted context
      setCopiedCode(code);
    }
  };

  const deskWa = travel?.desk?.phone
    ? whatsappUrl(
        travel.desk.phone,
        lang === "hi"
          ? `नमस्ते! ${t(config.partnerA.firstName)} और ${t(config.partnerB.firstName)} के विवाह के संदर्भ में सहायता चाहिए।`
          : `Hello! Reaching out regarding ${t(config.partnerA.firstName)} & ${t(config.partnerB.firstName)}'s wedding in Udaipur.`,
      )
    : null;

  return (
    <section
      id="travel"
      className="is-section is-section--deferred is-travel"
      aria-labelledby="travel-heading"
    >
      <div className="is-wrap">
        <Reveal effect="rise">
          <div className="is-spread-head">
            <div className="is-spread-head__meta">
              <span className="is-mono is-eyebrow" {...langAttrs(lang)}>
                {t(IS.featureLabel)} 05
              </span>
              <span className="is-mono is-folio-tag">{t(IS.pagePrefix)} 11</span>
            </div>
            <h2 id="travel-heading" className="is-display-lg" {...langAttrs(lang)}>
              {t(IS.secTravel)}
            </h2>
            <p className="is-standfirst is-spread-head__sub" {...langAttrs(lang)}>
              {t(IS.secTravelSub)}
            </p>
          </div>
        </Reveal>

        {/* Architectural Udaipur Banner Plate */}
        <Reveal effect="clip">
          <figure className="is-plate is-travel__hero">
            <div className="is-plate__frame is-plate__frame--16x10">
              <IssuePhoto
                name={venuePhoto}
                sizes="(min-width: 1200px) 1160px, 100vw"
                className="is-plate__img"
              />
            </div>
            <figcaption className="is-plate__cap">
              <span className="is-mono">FIG. 12</span>
              <span {...langAttrs(lang)}>
                {t(config.city)} · {config.dateLine ? t(config.dateLine) : ""}
              </span>
            </figcaption>
          </figure>
        </Reveal>

        {/* 4-Cell Editorial Hospitality Dossier */}
        {travel && (
          <div className="is-dossier-grid">
            {travel.airport && (
              <Reveal effect="rise" className="is-dossier-cell">
                <span className="is-mono is-eyebrow" {...langAttrs(lang)}>
                  01 · {t(IS.travelArrivals)}
                </span>
                <h3 className="is-dossier-cell__title" {...langAttrs(lang)}>
                  {t(travel.airport.name)}
                </h3>
                <p className="is-body" {...langAttrs(lang)}>
                  {t(travel.airport.note)}
                </p>
              </Reveal>
            )}

            {travel.stays && travel.stays.length > 0 && (
              <Reveal effect="rise" className="is-dossier-cell">
                <span className="is-mono is-eyebrow" {...langAttrs(lang)}>
                  02 · {t(IS.travelStays)}
                </span>
                <div className="is-stays-list">
                  {travel.stays.map((stay) => (
                    <div key={stay.name.en} className="is-stay-item">
                      <h3 className="is-dossier-cell__title" {...langAttrs(lang)}>
                        {t(stay.name)}
                      </h3>
                      <p className="is-body" {...langAttrs(lang)}>
                        {t(stay.note)}
                      </p>
                      {stay.code && (
                        <div className="is-code-row">
                          <span className="is-mono is-folio-tag" {...langAttrs(lang)}>
                            {t(IS.roomCodeLabel)}:
                          </span>
                          <code className="is-mono is-code-pill">{stay.code}</code>
                          <button
                            type="button"
                            className="is-btn is-btn--mini"
                            onClick={() => void copyCode(stay.code!)}
                            {...langAttrs(lang)}
                          >
                            {copiedCode === stay.code ? t(IS.copiedCode) : t(IS.copyCode)}
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </Reveal>
            )}

            {travel.weather && (
              <Reveal effect="rise" className="is-dossier-cell">
                <span className="is-mono is-eyebrow" {...langAttrs(lang)}>
                  03 · {t(IS.travelWeather)}
                </span>
                <p className="is-body" {...langAttrs(lang)}>
                  {t(travel.weather)}
                </p>
              </Reveal>
            )}

            {travel.desk && (
              <Reveal effect="rise" className="is-dossier-cell">
                <span className="is-mono is-eyebrow" {...langAttrs(lang)}>
                  04 · {t(IS.travelConcierge)}
                </span>
                <h3 className="is-dossier-cell__title" {...langAttrs(lang)}>
                  {t(travel.desk.name)}
                </h3>
                <div className="is-concierge-actions">
                  {deskWa && (
                    <a
                      className="is-btn is-btn--outline"
                      href={deskWa}
                      target="_blank"
                      rel="noopener noreferrer"
                      {...langAttrs(lang)}
                    >
                      {t(IS.messageDesk)} ↗
                    </a>
                  )}
                  {travel.desk.email && (
                    <span className="is-mono is-folio-tag">{travel.desk.email}</span>
                  )}
                </div>

                {stream && (
                  <div className="is-livestream-box">
                    <span className="is-mono is-eyebrow" {...langAttrs(lang)}>
                      {t(IS.livestreamLabel)} ·{" "}
                      {formatDay(
                        new Date(`${stream.starts.local}:00+05:30`).getTime(),
                        config.timeZone,
                        lang,
                      )}{" "}
                      ·{" "}
                      {formatTime(
                        new Date(`${stream.starts.local}:00+05:30`).getTime(),
                        config.timeZone,
                        lang,
                      )}
                    </span>
                    <p className="is-body" {...langAttrs(lang)}>
                      {t(stream.note)}
                    </p>
                  </div>
                )}
              </Reveal>
            )}
          </div>
        )}

        {/* Readers' Questions (FAQ) */}
        {faq.length > 0 && (
          <Reveal effect="rise" className="is-faq">
            <h3 className="is-display-md is-faq__heading" {...langAttrs(lang)}>
              {t(IS.faqHeading)}
            </h3>
            <div className="is-faq__list">
              {faq.map((item, idx) => (
                <details key={item.id} className="is-faq__item">
                  <summary className="is-faq__summary">
                    <span className="is-mono is-faq__num">{String(idx + 1).padStart(2, "0")}</span>
                    <span className="is-faq__q" {...langAttrs(lang)}>
                      {t(item.q)}
                    </span>
                    <span className="is-faq__icon" aria-hidden="true" />
                  </summary>
                  <p className="is-body is-faq__a" {...langAttrs(lang)}>
                    {t(item.a)}
                  </p>
                </details>
              ))}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
