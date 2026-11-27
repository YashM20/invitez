/**
 * Two Threads / Family Blessings (raw tussar ivory #F4EDE0 for effortless elder legibility).
 * Honours Partner A's household (Tana / Warp) and Partner B's household (Bana / Weft)
 * symmetrically, joined by a geometric SVG gathbandhan knot that stitches into view on scroll.
 */
import { useRef } from "react";
import { Reveal, langAttrs, useInView, useInvite } from "../core";
import { Photo } from "./assets";
import { TB } from "./copy";
import { ButiDivider, ZariKinariBorder } from "./motifs";

export function Families({ partnerA, partnerB }: { partnerA: string; partnerB: string }) {
  const { config, t, lang } = useInvite();
  const knotRef = useRef<HTMLDivElement>(null);
  const knotVisible = useInView(knotRef, { once: true, rootMargin: "0px 0px -12% 0px" });

  const a = config.partnerA;
  const b = config.partnerB;
  const famA = config.families.find((f) => f.side === "partnerA");
  const famB = config.families.find((f) => f.side === "partnerB");

  return (
    <section
      id="tb-families"
      className="tb-section tb-tussar tb-families"
      aria-labelledby="tb-families-h"
    >
      <div className="tb-section__edge tb-section__edge--top">
        <ZariKinariBorder patternId="tb-fam-kinari-t" />
      </div>

      <div className="tb-wrap">
        <Reveal effect="rise" className="tb-head">
          <p className="tb-kicker" {...langAttrs(lang)}>
            {t(TB.familiesKicker)}
          </p>
          <h2 id="tb-families-h" className="tb-heading" {...langAttrs(lang)}>
            {t(TB.familiesTitle)}
          </h2>
          {config.invocation?.eldersBlessing && (
            <p className="tb-families__elders" {...langAttrs(lang)}>
              {t(config.invocation.eldersBlessing)}
            </p>
          )}
          <ButiDivider tone="tussar" className="tb-head__divider" />
        </Reveal>

        <div className="tb-families__grid">
          {/* Partner A — Tana (Warp) */}
          <Reveal effect="rise" className="tb-family-card tb-family-card--a">
            <div className="tb-family-card__thread" aria-hidden="true" />
            <div className="tb-family-card__media">
              <Photo
                name={partnerA}
                sizes="(min-width: 900px) 34vw, 88vw"
                className="tb-family-card__img"
              />
            </div>
            <div className="tb-family-card__body" {...langAttrs(lang)}>
              <p className="tb-family-card__role">{t(TB.warpLabel)}</p>
              <h3 className="tb-family-card__name">{t(a.displayName)}</h3>
              {a.hometown && <p className="tb-family-card__city">{t(a.hometown)}</p>}
              {famA && <p className="tb-family-card__house">{t(famA.name)}</p>}
              {a.parents && <p className="tb-family-card__parents">{t(a.parents)}</p>}
              {a.bio && <p className="tb-family-card__bio">{t(a.bio)}</p>}
            </div>
          </Reveal>

          {/* Center SVG Gathbandhan Knot joining Tana & Bana */}
          <div
            ref={knotRef}
            className="tb-gathbandhan"
            data-drawn={knotVisible ? "true" : undefined}
            aria-hidden="true"
          >
            <svg viewBox="0 0 120 260" width="100" height="220">
              {/* Partner A thread entering from top-left */}
              <path
                className="tb-knot-path tb-knot-path--a"
                d="M 16 14 C 16 86, 98 94, 60 130 C 26 162, 102 184, 104 246"
                pathLength={1}
              />
              {/* Partner B thread entering from top-right */}
              <path
                className="tb-knot-path tb-knot-path--b"
                d="M 104 14 C 104 86, 22 94, 60 130 C 94 162, 18 184, 16 246"
                pathLength={1}
              />
              {/* Central chauk knot medallion */}
              <polygon
                className="tb-knot-center"
                points="60,114 76,130 60,146 44,130"
                fill="var(--tb-tussar-card)"
                stroke="url(#tb-zari-d)"
                strokeWidth="1.2"
              />
              <circle className="tb-knot-dot" cx="60" cy="130" r="3" fill="var(--tb-zari-ink)" />
            </svg>
          </div>

          {/* Partner B — Bana (Weft) */}
          <Reveal effect="rise" className="tb-family-card tb-family-card--b">
            <div className="tb-family-card__thread" aria-hidden="true" />
            <div className="tb-family-card__media">
              <Photo
                name={partnerB}
                sizes="(min-width: 900px) 34vw, 88vw"
                className="tb-family-card__img"
              />
            </div>
            <div className="tb-family-card__body" {...langAttrs(lang)}>
              <p className="tb-family-card__role">{t(TB.weftLabel)}</p>
              <h3 className="tb-family-card__name">{t(b.displayName)}</h3>
              {b.hometown && <p className="tb-family-card__city">{t(b.hometown)}</p>}
              {famB && <p className="tb-family-card__house">{t(famB.name)}</p>}
              {b.parents && <p className="tb-family-card__parents">{t(b.parents)}</p>}
              {b.bio && <p className="tb-family-card__bio">{t(b.bio)}</p>}
            </div>
          </Reveal>
        </div>

        {/* Host invitation line */}
        <Reveal effect="fade" className="tb-families__invite-note" {...langAttrs(lang)}>
          <p className="tb-kicker">{t(config.copy.hostLine)}</p>
          <p className="tb-families__request">{t(config.copy.requestLine)}</p>
        </Reveal>
      </div>
    </section>
  );
}
