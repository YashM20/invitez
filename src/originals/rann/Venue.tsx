import { langAttrs, MapLink, useInvite, UI } from "../core";
import { Art } from "./assets";
import { Patch, SectionHead } from "./stitch";

/** The stitched route: a running stitch draws from the airport to the venue over a quilted map. */
export function Venue() {
  const { config, events, t, lang } = useInvite();
  const venue =
    config.venues.find((v) => v.id === events[0]?.venueId) ?? config.venues[0] ?? undefined;
  if (!venue) return null;
  const travel = config.travel;
  return (
    <section id="rann-venue" className="rv rann-cloth" aria-label={t({ en: "Venue" })}>
      <SectionHead
        kicker={t({ en: "Finding your way", hi: "रास्ता" })}
        title={t({ en: "Where we gather", hi: "कहाँ मिलेंगे" })}
        titleLang={langAttrs(lang)}
      />
      <Patch className="rv-map" radius={20}>
        <Art name="quilt" alt="" sizes="(min-width: 900px) 760px, 92vw" />
        <svg
          className="rv-route"
          viewBox="0 0 400 250"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            className="rv-route__under"
            d="M52 206 C 96 150, 70 110, 150 118 S 250 160, 268 100 S 320 46, 350 50"
          />
          <path
            className="rv-route__thread"
            d="M52 206 C 96 150, 70 110, 150 118 S 250 160, 268 100 S 320 46, 350 50"
            pathLength={100}
          />
        </svg>
        <span className="rv-pin rv-pin--from" aria-hidden="true" />
        <span className="rv-pin rv-pin--to" aria-hidden="true" />
        {travel?.airport && <span className="rv-tag rv-tag--from">{t(travel.airport.name)}</span>}
        <span className="rv-tag rv-tag--to">{t(venue.name)}</span>
      </Patch>
      <div className="rv-info" {...langAttrs(lang)}>
        <p className="rv-address">{t(venue.address)}</p>
        {travel?.airport && <p className="rv-note">{t(travel.airport.note)}</p>}
        <MapLink venue={venue}>
          {(links) => (
            <a
              className="rann-btn rann-btn--mirror"
              href={links.preferred}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t(UI.openMap)}
            </a>
          )}
        </MapLink>
        {travel?.stays && travel.stays.length > 0 && (
          <ul className="rv-stays">
            {travel.stays.map((s) => (
              <li key={s.name.en} className="rv-stay">
                <p className="rv-stay__name">{t(s.name)}</p>
                {s.code && (
                  <p className="rv-stay__code">
                    {t({ en: "Room block", hi: "बुकिंग कोड" })} <code>{s.code}</code>
                  </p>
                )}
                <p className="rv-stay__note">{t(s.note)}</p>
              </li>
            ))}
          </ul>
        )}
        {travel?.weather && <p className="rv-weather">{t(travel.weather)}</p>}
      </div>
    </section>
  );
}
