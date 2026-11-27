/**
 * Tana Bana Signature Moment & Hero:
 * Two family threads (Tana warp in Partner A's silk colour, Bana weft in Partner B's antique gold)
 * travel across the loom and weave into a handloom silk panel with geometric zari borders while
 * the couple's names emerge directly in the weave.
 *
 * 7 depth bands (back to front):
 * 1. Deep handloom silk ground (CC0 weave tile + candlelit radial glow)
 * 2. Editorial couple portrait plate (slow Ken Burns push-in + velvety scrim)
 * 3. Interlacing Tana & Bana family silk threads weaving into the zari panel (SVG pathLength=1)
 * 4. Directional silk sheen & metallic zari light-sweep (compositor-only translateX)
 * 5. Geometric SVG zari kinari frame & gently swaying corner silk tassels (latkans)
 * 6. Crown invocation, breathing gathbandhan crest, emerging bilingual names, dates & scroll thread
 * 7. Parting silk drape doors + stitching central zari seam (handoff from Gate, 5.8 s choreography)
 */
import { useRef } from "react";
import {
  LoopZone,
  formatDateSpan,
  langAttrs,
  supportsScrollTimeline,
  useInvite,
  useScrollProgress,
} from "../core";
import { Photo } from "./assets";
import { TB } from "./copy";
import { GathbandhanCrest, InvocationEmblem, ZariKinariBorder, ZariTassel } from "./motifs";

const NATIVE = typeof window !== "undefined" && supportsScrollTimeline();

export function Hero({ photo, unfolded }: { photo: string; unfolded: boolean }) {
  const { config, t, lang, events } = useInvite();
  const sectionRef = useRef<HTMLElement>(null);

  useScrollProgress(sectionRef, { range: "cover", cssVar: NATIVE ? null : "--p" });

  const a = config.partnerA;
  const b = config.partnerB;
  const famA = a.lastName ? t(a.lastName) : t(a.firstName);
  const famB = b.lastName ? t(b.lastName) : t(b.firstName);
  const dateLine = config.dateLine ? t(config.dateLine) : formatDateSpan(config, events, lang);

  // Secondary script display so both scripts are honoured with zero clutter.
  const secondaryNames =
    lang === "en" && a.firstName.hi && b.firstName.hi
      ? { text: `${a.firstName.hi} और ${b.firstName.hi}`, scriptLang: "hi" as const }
      : lang !== "en"
        ? { text: `${a.firstName.en} & ${b.firstName.en}`, scriptLang: "en" as const }
        : null;

  return (
    <section
      ref={sectionRef}
      id="tb-hero"
      className="tb-hero"
      data-unfolded={unfolded ? "" : undefined}
      data-native={NATIVE ? "" : undefined}
      aria-labelledby="tb-hero-names"
    >
      <LoopZone className="tb-hero__stage">
        {/* Band 1: Deep heritage silk loom ground */}
        <div className="tb-hero__ground tb-silk" aria-hidden="true" />

        {/* Band 2: Framed couple portrait plate with slow push-in and velvet scrim */}
        <div className="tb-hero__panel">
          <div className="tb-hero__portrait-wrap">
            <div className="tb-hero__push">
              <Photo
                name={photo}
                priority
                sizes="(min-width: 1024px) 78vw, 94vw"
                className="tb-hero__img"
              />
            </div>
            <div className="tb-hero__scrim" aria-hidden="true" />
          </div>

          {/* Band 3: Two family threads (Tana warp & Bana weft) weaving across the silk panel */}
          <svg
            className="tb-hero__loom"
            viewBox="0 0 1000 1200"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {/* Tana (Warp — Partner A's family silk threads travelling vertically) */}
            <g className="tb-loom-warp">
              <path className="tb-thread tb-thread--warp-1" d="M 28 0 L 28 1200" pathLength={1} />
              <path className="tb-thread tb-thread--warp-2" d="M 40 0 L 40 1200" pathLength={1} />
              <path className="tb-thread tb-thread--warp-3" d="M 960 0 L 960 1200" pathLength={1} />
              <path className="tb-thread tb-thread--warp-4" d="M 972 0 L 972 1200" pathLength={1} />
              {/* Interlacing warp fibres entering the lower woven name panel */}
              <path
                className="tb-thread tb-thread--warp-weave"
                d="M 140 870 L 140 1164"
                pathLength={1}
              />
              <path
                className="tb-thread tb-thread--warp-weave"
                d="M 260 885 L 260 1164"
                pathLength={1}
              />
              <path
                className="tb-thread tb-thread--warp-weave"
                d="M 740 885 L 740 1164"
                pathLength={1}
              />
              <path
                className="tb-thread tb-thread--warp-weave"
                d="M 860 870 L 860 1164"
                pathLength={1}
              />
            </g>

            {/* Bana (Weft — Partner B's antique-gold threads shuttling horizontally to weave the zari border) */}
            <g className="tb-loom-weft">
              <path className="tb-thread tb-thread--weft-1" d="M 0 32 L 1000 32" pathLength={1} />
              <path className="tb-thread tb-thread--weft-2" d="M 1000 44 L 0 44" pathLength={1} />
              <path
                className="tb-thread tb-thread--weft-3"
                d="M 0 1156 L 1000 1156"
                pathLength={1}
              />
              <path
                className="tb-thread tb-thread--weft-4"
                d="M 1000 1168 L 0 1168"
                pathLength={1}
              />
              {/* Interlacing weft shuttle threads framing the couple's name weave */}
              <path
                className="tb-thread tb-thread--weft-weave-a"
                d="M 28 896 L 972 896"
                pathLength={1}
              />
              <path
                className="tb-thread tb-thread--weft-weave-b"
                d="M 972 1126 L 28 1126"
                pathLength={1}
              />
            </g>

            {/* Corner woven chauk knots where Tana meets Bana */}
            <g className="tb-loom-knots">
              <polygon points="34,28 44,38 34,48 24,38" />
              <polygon points="966,28 976,38 966,48 956,38" />
              <polygon points="34,1152 44,1162 34,1172 24,1162" />
              <polygon points="966,1152 976,1162 966,1172 956,1162" />
            </g>
          </svg>

          {/* Band 4: Realistic silk sheen drift + metallic light sweep (compositor-only translateX) */}
          <div className="tb-hero__sheen" aria-hidden="true">
            <span className="tb-hero__sheen-sweep" />
            <span className="tb-hero__sheen-drift" />
          </div>

          {/* Band 5: Geometric zari kinari border strips & gently swaying corner silk tassels */}
          <div className="tb-hero__kinari tb-hero__kinari--top" aria-hidden="true">
            <ZariKinariBorder patternId="tb-hero-kinari-t" />
          </div>
          <div className="tb-hero__kinari tb-hero__kinari--bottom" aria-hidden="true">
            <ZariKinariBorder patternId="tb-hero-kinari-b" flip />
          </div>
          <div className="tb-hero__tassels" aria-hidden="true">
            <ZariTassel side="left" className="tb-hero__tassel tb-hero__tassel--l" />
            <ZariTassel side="right" className="tb-hero__tassel tb-hero__tassel--r" />
          </div>

          {/* Band 6: Crown invocation, monogram crest & couple's names emerging in the weave */}
          <div className="tb-hero__content">
            <header className="tb-hero__crown">
              {config.invocation?.text && (
                <p className="tb-hero__invocation" {...langAttrs(lang)}>
                  <InvocationEmblem symbol={config.invocation.symbol} />
                  <span>{t(config.invocation.text).replace(/\|\|/g, "॥")}</span>
                  <InvocationEmblem symbol={config.invocation.symbol} />
                </p>
              )}
              <GathbandhanCrest monogram={config.monogram} size={62} className="tb-hero__crest" />
            </header>

            <div className="tb-hero__weave-band">
              <p className="tb-hero__families" {...langAttrs(lang)}>
                <span className="tb-hero__fam tb-hero__fam--a">{famA}</span>
                <span className="tb-hero__fam-sep" aria-hidden="true" />
                <span className="tb-hero__fam tb-hero__fam--b">{famB}</span>
              </p>

              <h1 id="tb-hero-names" className="tb-hero__names" {...langAttrs(lang)}>
                <span className="tb-hero__name-line">
                  {t(a.firstName)}{" "}
                  <span
                    className="tb-hero__amp"
                    aria-hidden={lang !== "en" ? undefined : undefined}
                  >
                    {lang === "en" ? "&" : "और"}
                  </span>{" "}
                  {t(b.firstName)}
                </span>
              </h1>

              {secondaryNames && (unfolded || lang !== "en") && (
                <p className="tb-hero__secondary" {...langAttrs(secondaryNames.scriptLang)}>
                  {secondaryNames.text}
                </p>
              )}

              <p className="tb-hero__meta" {...langAttrs(lang)}>
                <span>{dateLine}</span>
                <span className="tb-hero__meta-dot" aria-hidden="true" />
                <span>{t(config.city)}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Quiet scroll thread cue beneath the silk frame */}
        <div className="tb-hero__cue" aria-hidden="true">
          <span {...langAttrs(lang)}>{t(TB.scrollCue)}</span>
          <span className="tb-hero__cue-thread" />
        </div>

        {/* Band 7: Parting silk drapes & stitching zari seam (handoff from Gate) */}
        <div className="tb-hero__drapes" aria-hidden="true">
          <div className="tb-drape tb-drape--left tb-silk">
            <div className="tb-drape__selvedge tb-drape__selvedge--left" />
          </div>
          <div className="tb-drape tb-drape--right tb-silk">
            <div className="tb-drape__selvedge tb-drape__selvedge--right" />
          </div>
          <svg className="tb-drape__seam" viewBox="0 0 120 1000" preserveAspectRatio="none">
            <path
              className="tb-drape__seam-path"
              d="M 60 0 L 60 1000"
              pathLength={1}
              stroke="url(#tb-zari-v)"
              strokeWidth="2"
              fill="none"
            />
          </svg>
          <div className="tb-drape__knot">
            <GathbandhanCrest monogram={config.monogram} size={82} />
          </div>
        </div>
      </LoopZone>
    </section>
  );
}
