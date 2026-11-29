/**
 * Section 3 · The Couple ("the founders"): two portraits as plates A and B, names, roots and
 * a short note each, under the hosts' invitation line.
 */
import { langAttrs, useInvite, type Partner } from "../core";
import { Photo, type PhotoKey } from "./assets";
import { MG } from "./copy";
import { Rise, SectionHead, Wipe } from "./ui";

function Founder({ partner, photo, plate }: { partner: Partner; photo: PhotoKey; plate: string }) {
  const { t, lang } = useInvite();
  return (
    <article className="mg-founder">
      <Wipe className="mg-founder__media">
        <Photo name={photo} sizes="(min-width: 900px) 34vw, 88vw" className="mg-cover-img" />
        <span className="mg-plate mg-plate--on-photo">{plate}</span>
      </Wipe>
      <Rise className="mg-founder__body">
        <h3 className="mg-founder__name" {...langAttrs(lang)}>
          {t(partner.displayName)}
        </h3>
        {partner.bio && (
          <p className="mg-founder__bio" {...langAttrs(lang)}>
            {t(partner.bio)}
          </p>
        )}
        <dl className="mg-facts" {...langAttrs(lang)}>
          {partner.hometown && (
            <div>
              <dt>{t(MG.fromCity)}</dt>
              <dd>{t(partner.hometown)}</dd>
            </div>
          )}
          {partner.parents && (
            <div>
              <dt>{t(MG.childOf)}</dt>
              <dd>{t(partner.parents)}</dd>
            </div>
          )}
        </dl>
      </Rise>
    </article>
  );
}

export function Couple({ photos }: { photos: { partnerA: PhotoKey; partnerB: PhotoKey } }) {
  const { config, t, lang } = useInvite();
  return (
    <section id="mg-couple" className="mg-section mg-couple" aria-labelledby="mg-couple-h">
      <div className="mg-container">
        <SectionHead id="mg-couple-h" kicker={MG.coupleKicker} heading={MG.coupleHeading} />
        <Rise className="mg-couple__statement">
          <p className="mg-statement" {...langAttrs(lang)}>
            <span className="mg-statement__host">{t(config.copy.hostLine)},</span>{" "}
            {t(config.copy.requestLine)}
          </p>
        </Rise>
        <div className="mg-couple__grid">
          <Founder partner={config.partnerA} photo={photos.partnerA} plate="FIG. A" />
          <Founder partner={config.partnerB} photo={photos.partnerB} plate="FIG. B" />
        </div>
      </div>
    </section>
  );
}
