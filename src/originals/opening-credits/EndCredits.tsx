/**
 * End credits: a roll at constant speed (linear in scroll) with the cast, the families, the guest
 * family from `?g=` ("and introducing …"), special thanks, the music licence and a discreet studio
 * credit. It ends, held, on "The beginning."
 */
import { useRef } from "react";
import { langAttrs, supportsScrollTimeline, useInvite, useScrollProgress } from "../core";
import { OC } from "./copy";

const NATIVE = typeof window !== "undefined" && supportsScrollTimeline();

export function EndCredits() {
  const { config, t, lang, guest, greeting } = useInvite();
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, { range: "contain", cssVar: NATIVE ? null : "--p" });
  const a = config.partnerA;
  const b = config.partnerB;
  const music = config.music;
  // "Dear Sharma Family" → "the Sharma family" reads better in a billing block; keep the greeting
  // as written otherwise.
  const introducing = guest ? greeting.replace(/^(Dear|प्रिय)\s+/u, "") : null;

  return (
    <section
      id="oc-credits"
      ref={ref}
      className="oc-credits"
      data-native={NATIVE ? "" : undefined}
      aria-labelledby="oc-credits-h"
    >
      <div className="oc-credits__stage">
        <div className="oc-credits__roll" {...langAttrs(lang)}>
          <h2 id="oc-credits-h" className="oc-visually-hidden">
            {t(OC.endCredits)}
          </h2>
          <div className="oc-credits__block">
            <p className="oc-credits__role">{t(OC.starring)}</p>
            <p className="oc-credits__star" lang="en">
              {a.displayName.en}
            </p>
            <p className="oc-credits__star" lang="en">
              {b.displayName.en}
            </p>
          </div>

          {introducing && (
            <div className="oc-credits__block oc-credits__block--intro">
              <p className="oc-credits__role">{t(OC.andIntroducing)}</p>
              <p className="oc-credits__guest">{introducing}</p>
              {guest && guest.members.length > 0 && (
                <p className="oc-credits__names">{guest.members.join(" · ")}</p>
              )}
            </div>
          )}

          <div className="oc-credits__block">
            <p className="oc-credits__role">{t(OC.families)}</p>
            {config.families.map((f) => (
              <div key={f.id} className="oc-credits__pair">
                <span className="oc-credits__name">{t(f.name)}</span>
                {f.members && f.members.length > 0 && (
                  <span className="oc-credits__names">
                    {f.members.map((m) => t(m.name)).join(" · ")}
                  </span>
                )}
              </div>
            ))}
            {a.parents && <p className="oc-credits__name">{t(a.parents)}</p>}
            {b.parents && <p className="oc-credits__name">{t(b.parents)}</p>}
          </div>

          {config.invocation?.eldersBlessing && (
            <div className="oc-credits__block">
              <p className="oc-credits__role">{t(OC.blessings)}</p>
              <p className="oc-credits__prose">{t(config.invocation.eldersBlessing)}</p>
            </div>
          )}

          <div className="oc-credits__block">
            <p className="oc-credits__role">{t(OC.directedBy)}</p>
            <p className="oc-credits__name">
              {t(a.firstName)} &amp; {t(b.firstName)}
            </p>
          </div>

          <div className="oc-credits__block">
            <p className="oc-credits__role">{t(OC.specialThanks)}</p>
            <p className="oc-credits__prose">{t(OC.specialThanksLine)}</p>
          </div>

          {music && (
            <div className="oc-credits__block">
              <p className="oc-credits__role">{t(OC.music)}</p>
              <p className="oc-credits__name" lang="en">
                “{music.title}”
              </p>
              <p className="oc-credits__small" lang="en">
                {music.artist} · {music.licence.replace(/-/g, " ").replace(" 4 0", " 4.0")}
              </p>
            </div>
          )}

          <div className="oc-credits__block">
            <p className="oc-credits__role">{t(OC.photographs)}</p>
            <p className="oc-credits__small">{t(OC.photoCredit)}</p>
          </div>

          <p className="oc-credits__studio">{t(OC.madeWith)}</p>
        </div>
        <p className="oc-credits__end" {...langAttrs(lang)}>
          {t(OC.theBeginning)}
        </p>
      </div>
    </section>
  );
}
