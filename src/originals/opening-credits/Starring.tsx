/** "Starring": the couple's billing cards. Roles only when the couple set them ("as …"), parents as "with". */
import { LoopZone, Reveal, langAttrs, useInvite, type Partner } from "../core";
import { Photo } from "./assets";
import { OC } from "./copy";

function Card({ partner, photo, index }: { partner: Partner; photo: string; index: number }) {
  const { t, lang } = useInvite();
  const deva = partner.displayName.hi;
  return (
    <article className="oc-star" data-side={index === 0 ? "a" : "b"}>
      <Reveal effect="clip" className="oc-star__frame">
        <LoopZone className="oc-star__push">
          <Photo name={photo} sizes="(min-width: 768px) 40vw, 86vw" className="oc-star__img" />
        </LoopZone>
        <span className="oc-star__frame-no" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}A
        </span>
      </Reveal>
      <Reveal effect="rise" className="oc-star__bill">
        <h3 className="oc-star__name" lang="en">
          {partner.displayName.en}
        </h3>
        {deva && (
          <p className="oc-star__deva" lang="hi" data-script="indic">
            {deva}
          </p>
        )}
        {partner.role && (
          <p className="oc-star__role" {...langAttrs(lang)}>
            <span className="oc-star__as">{t(OC.as)}</span> {t(partner.role)}
          </p>
        )}
        {partner.bio && (
          <p className="oc-star__bio" {...langAttrs(lang)}>
            {t(partner.bio)}
          </p>
        )}
        {partner.parents && (
          <p className="oc-star__with" {...langAttrs(lang)}>
            <span className="oc-credit">{t(OC.with)}</span>
            <span>{t(partner.parents)}</span>
          </p>
        )}
      </Reveal>
    </article>
  );
}

export function Starring({ a, b }: { a: string; b: string }) {
  const { config, t, lang } = useInvite();
  return (
    <section id="oc-starring" className="oc-section oc-starring" aria-labelledby="oc-starring-h">
      <Reveal effect="fade" className="oc-section__head">
        <h2 id="oc-starring-h" className="oc-title-card" {...langAttrs(lang)}>
          {t(OC.starring)}
        </h2>
      </Reveal>
      <div className="oc-starring__cast">
        <Card partner={config.partnerA} photo={a} index={0} />
        <Card partner={config.partnerB} photo={b} index={1} />
      </div>
    </section>
  );
}
