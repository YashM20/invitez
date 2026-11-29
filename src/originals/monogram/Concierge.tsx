/**
 * Section 8 · Venue, Travel & Concierge: the venue plate and an Aesop-style tabbed index
 * (Getting there · Stay & blocks · Weather & notes · FAQ), plus understated "No boxed gifts" and
 * livestream cards and the hospitality desk on WhatsApp.
 */
import { useId, useRef, useState, type KeyboardEvent } from "react";
import {
  MapLink,
  formatShortDate,
  formatTime,
  formatZoneName,
  langAttrs,
  useInvite,
  whatsappUrl,
  zonedToEpoch,
  type Localized,
} from "../core";
import { Photo, type PhotoKey } from "./assets";
import { MG } from "./copy";
import { Rise, SectionHead, Wipe } from "./ui";

type TabId = "travel" | "stay" | "weather" | "faq";
const TABS: readonly { id: TabId; label: Localized }[] = [
  { id: "travel", label: MG.tabGettingThere },
  { id: "stay", label: MG.tabStays },
  { id: "weather", label: MG.tabWeather },
  { id: "faq", label: MG.tabFaq },
];

function CopyCode({ code }: { code: string }) {
  const { t, lang } = useInvite();
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="mg-code"
      onClick={() => {
        void navigator.clipboard.writeText(code).then(() => {
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1800);
        });
      }}
    >
      <span className="mg-code__value">{code}</span>
      <span className="mg-code__hint" {...langAttrs(lang)}>
        {copied ? t(MG.copied) : t(MG.copy)}
      </span>
    </button>
  );
}

export function Concierge({
  venuePhoto,
  venueTitle,
}: {
  venuePhoto: PhotoKey;
  venueTitle: Localized;
}) {
  const { config, t, lang } = useInvite();
  const [tab, setTab] = useState<TabId>("travel");
  const baseId = useId();
  const tabRefs = useRef<Record<TabId, HTMLButtonElement | null>>({
    travel: null,
    stay: null,
    weather: null,
    faq: null,
  });
  const travel = config.travel;
  const venue = config.venues[0];
  const desk = travel?.desk;
  const live = config.livestream;
  const liveAt = live ? zonedToEpoch(live.starts.local, live.starts.zone ?? config.timeZone) : 0;

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = TABS.findIndex((x) => x.id === tab);
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = TABS[(i + step + TABS.length) % TABS.length].id;
    setTab(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="mg-concierge" className="mg-section mg-concierge" aria-labelledby="mg-concierge-h">
      <div className="mg-container">
        <SectionHead
          id="mg-concierge-h"
          kicker={MG.conciergeKicker}
          heading={MG.conciergeHeading}
        />

        <div className="mg-concierge__venue">
          <Wipe className="mg-concierge__media">
            <Photo
              name={venuePhoto}
              sizes="(min-width: 900px) 56vw, 92vw"
              className="mg-cover-img"
            />
          </Wipe>
          <Rise className="mg-concierge__venue-body">
            <p className="mg-plate">{t(MG.venueLabel)}</p>
            <h3 className="mg-concierge__venue-name" {...langAttrs(lang)}>
              {t(venueTitle)}
            </h3>
            <p className="mg-concierge__addr" {...langAttrs(lang)}>
              {t(venue.address)}
            </p>
            <div className="mg-concierge__venue-actions">
              <MapLink venue={venue}>
                {({ preferred }) => (
                  <a
                    className="mg-btn mg-btn--primary"
                    href={preferred}
                    target="_blank"
                    rel="noopener noreferrer"
                    {...langAttrs(lang)}
                  >
                    {t(MG.mapsBtn)}
                  </a>
                )}
              </MapLink>
              {desk?.phone && (
                <a
                  className="mg-btn mg-btn--outline"
                  href={whatsappUrl(desk.phone, t(MG.deskHello))}
                  target="_blank"
                  rel="noopener noreferrer"
                  {...langAttrs(lang)}
                >
                  {t(MG.whatsappDesk)}
                </a>
              )}
            </div>
          </Rise>
        </div>

        <Rise className="mg-index">
          <div
            className="mg-index__tabs"
            role="tablist"
            aria-label={t(MG.conciergeHeading)}
            onKeyDown={onKey}
          >
            {TABS.map((x) => (
              <button
                key={x.id}
                ref={(el) => {
                  tabRefs.current[x.id] = el;
                }}
                type="button"
                role="tab"
                id={`${baseId}-${x.id}-tab`}
                aria-controls={`${baseId}-${x.id}-panel`}
                aria-selected={tab === x.id}
                tabIndex={tab === x.id ? 0 : -1}
                className="mg-index__tab"
                onClick={() => setTab(x.id)}
                {...langAttrs(lang)}
              >
                {t(x.label)}
              </button>
            ))}
          </div>

          <div
            role="tabpanel"
            id={`${baseId}-${tab}-panel`}
            aria-labelledby={`${baseId}-${tab}-tab`}
            className="mg-index__panel"
            key={tab}
            {...langAttrs(lang)}
          >
            {tab === "travel" && travel?.airport && (
              <dl className="mg-index__rows">
                <div>
                  <dt>{t(MG.byAir)}</dt>
                  <dd>
                    <strong>{t(travel.airport.name)}</strong>
                    <span>{t(travel.airport.note)}</span>
                  </dd>
                </div>
                {desk && (
                  <div>
                    <dt>{t(MG.conciergeDesk)}</dt>
                    <dd>
                      <strong>{t(desk.name)}</strong>
                      {desk.phone && <span className="mg-tabular">{desk.phone}</span>}
                    </dd>
                  </div>
                )}
              </dl>
            )}
            {tab === "stay" && (
              <dl className="mg-index__rows">
                {travel?.stays?.map((s) => (
                  <div key={s.code ?? t(s.name)}>
                    <dt>{t(MG.roomCode)}</dt>
                    <dd>
                      <strong>{t(s.name)}</strong>
                      <span>{t(s.note)}</span>
                      {s.code && <CopyCode code={s.code} />}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
            {tab === "weather" && (
              <dl className="mg-index__rows">
                {travel?.weather && (
                  <div>
                    <dt>{t(MG.weatherLabel)}</dt>
                    <dd>
                      <span>{t(travel.weather)}</span>
                    </dd>
                  </div>
                )}
                {config.gifting && (
                  <div>
                    <dt>{t(MG.giftingTitle)}</dt>
                    <dd>
                      <span>{t(config.gifting)}</span>
                    </dd>
                  </div>
                )}
                {live && (
                  <div>
                    <dt>{t(MG.livestreamTitle)}</dt>
                    <dd>
                      <span>{t(live.note)}</span>
                      <span className="mg-tabular">
                        {formatShortDate(liveAt, config.timeZone, lang)} ·{" "}
                        {formatTime(liveAt, config.timeZone, lang)}{" "}
                        {formatZoneName(liveAt, config.timeZone, lang)}
                      </span>
                      <a
                        className="mg-link"
                        href={live.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t(MG.livestreamLink)} →
                      </a>
                    </dd>
                  </div>
                )}
              </dl>
            )}
            {tab === "faq" && (
              <div className="mg-faq">
                {config.faq?.map((f) => (
                  <details key={f.id} className="mg-faq__item">
                    <summary>{t(f.q)}</summary>
                    <p>{t(f.a)}</p>
                  </details>
                ))}
              </div>
            )}
          </div>
        </Rise>
      </div>
    </section>
  );
}
