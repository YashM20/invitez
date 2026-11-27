/** "Locations": a location still and a call-sheet list of sets, getting there, stay, weather and the desk. */
import { MapLink, Reveal, langAttrs, useInvite, type Venue } from "../core";
import { Photo } from "./assets";
import { OC } from "./copy";

export function Locations({ photo }: { photo: string }) {
  const { config, events, t, lang } = useInvite();
  const used = new Set(events.map((e) => e.venueId));
  const sets: Venue[] = config.venues.filter((v) => used.has(v.id));
  const travel = config.travel;
  return (
    <section id="oc-locations" className="oc-section oc-locations" aria-labelledby="oc-locations-h">
      <Reveal effect="fade" className="oc-section__head">
        <h2 id="oc-locations-h" className="oc-title-card" {...langAttrs(lang)}>
          {t(OC.locations)}
        </h2>
        <p className="oc-section__kicker" {...langAttrs(lang)}>
          {t(config.city)}
        </p>
      </Reveal>
      <div className="oc-locations__grid">
        <Reveal effect="clip" className="oc-locations__still">
          <Photo
            name={photo}
            sizes="(min-width: 1024px) 38vw, 100vw"
            className="oc-locations__img"
          />
        </Reveal>
        <div className="oc-locations__sheet" {...langAttrs(lang)}>
          <Reveal effect="rise" as="ol" className="oc-locations__sets">
            {sets.map((venue, i) => (
              <li key={venue.id} className="oc-locations__set">
                <span className="oc-locations__no">{String(i + 1).padStart(2, "0")}</span>
                <span className="oc-locations__name">{t(venue.name)}</span>
                <MapLink
                  venue={venue}
                  className="oc-btn oc-btn--quiet oc-btn--small"
                  label={t(OC.map)}
                />
              </li>
            ))}
          </Reveal>
          {sets[0] && <p className="oc-locations__address">{t(sets[0].address)}</p>}
          <Reveal effect="rise" as="dl" className="oc-locations__notes">
            {travel?.airport && (
              <div>
                <dt className="oc-credit">{t(OC.gettingThere)}</dt>
                <dd>
                  <strong>{t(travel.airport.name)}</strong> {t(travel.airport.note)}
                </dd>
              </div>
            )}
            {travel?.stays && travel.stays.length > 0 && (
              <div>
                <dt className="oc-credit">{t(OC.stay)}</dt>
                <dd>
                  {travel.stays.map((s) => (
                    <p key={t(s.name)}>
                      <strong>{t(s.name)}</strong>
                      {s.code && <code className="oc-locations__code">{s.code}</code>} {t(s.note)}
                    </p>
                  ))}
                </dd>
              </div>
            )}
            {travel?.weather && (
              <div>
                <dt className="oc-credit">{t(OC.weather)}</dt>
                <dd>{t(travel.weather)}</dd>
              </div>
            )}
            {travel?.desk && (
              <div>
                <dt className="oc-credit">{t(OC.unitDesk)}</dt>
                <dd>
                  <strong>{t(travel.desk.name)}</strong>
                  {travel.desk.phone && (
                    <>
                      {" · "}
                      <a
                        href={`https://wa.me/${travel.desk.phone.replace(/\D/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        WhatsApp
                      </a>
                    </>
                  )}
                  {travel.desk.email && (
                    <>
                      {" · "}
                      <a href={`mailto:${travel.desk.email}`}>{travel.desk.email}</a>
                    </>
                  )}
                </dd>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
