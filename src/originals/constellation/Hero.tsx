import { useCallback, useRef } from "react";
import { fill, formatDateSpan, langAttrs, LoopZone, useInvite, useScrollProgress } from "../core";
import { COPY } from "./copy";
import type { CoupleSky } from "./seed";
import { SkyCanvas } from "./SkyCanvas";

export interface HeroProps {
  sky: CoupleSky;
  coordinates: string;
  opened: boolean;
}

/**
 * Hero — "Two lights, one sky".
 *
 * Depth bands, back to front:
 * 1. Deep navy-black celestial dome + seeded Milky Way stardust (WebGL2 / Canvas2D)
 * 2. 260 deterministic twinkling stars across 3 parallax strata (WebGL2 / Canvas2D)
 * 3. Subtle starlight atmospheric drift layer (CSS LoopZone)
 * 4. Rotating astronomical meridian graticule SVG (CSS LoopZone)
 * 5. Two glowing lights seeded from each partner's name, orbiting and merging into one on scroll
 * 6. Editorial serif typography (names → conjunction date + host invitation) & observatory reticle
 */
export function Hero({ sky, coordinates, opened }: HeroProps) {
  const { config, events, guest, greeting, lang, t } = useInvite();
  const sectionRef = useRef<HTMLElement>(null);
  const mergeRef = useRef(0);

  const onProgress = useCallback((p: number) => {
    mergeRef.current = p;
  }, []);

  useScrollProgress(sectionRef, {
    range: "contain",
    cssVar: "--p",
    onProgress,
  });

  const a = config.partnerA;
  const b = config.partnerB;
  const aName = t(a.firstName);
  const bName = t(b.firstName);
  const dateLine = config.dateLine ? t(config.dateLine) : formatDateSpan(config, events, lang);
  const inv = config.invocation;
  const showInvocation = inv && inv.symbol !== "none" && inv.text;

  return (
    <section
      ref={sectionRef}
      id="cs-hero"
      className="cs-hero"
      data-opened={opened ? "" : undefined}
      aria-labelledby="cs-hero-title"
    >
      <div className="cs-hero__sticky">
        {/* Band 1 & 2 & 5: Real-time generative night sky + two orbiting lights */}
        <SkyCanvas sky={sky} mergeRef={mergeRef} opened={opened} className="cs-hero__canvas" />

        {/* Band 3: Subtle breathing aurora atmosphere */}
        <LoopZone className="cs-hero__veil" aria-hidden="true">
          <div className="cs-hero__veil-glow" />
        </LoopZone>

        {/* Band 4: Celestial meridian graticule (rotates glacially, pauses off-screen) */}
        <LoopZone className="cs-hero__graticule" aria-hidden="true">
          <svg viewBox="0 0 800 800" className="cs-hero__svg" fill="none">
            <g className="cs-hero__ring-outer">
              <circle
                cx="400"
                cy="400"
                r="340"
                stroke="currentColor"
                strokeOpacity="0.13"
                strokeDasharray="2 8"
              />
              <circle cx="400" cy="400" r="268" stroke="currentColor" strokeOpacity="0.09" />
            </g>
            <g className="cs-hero__ring-inner">
              <ellipse
                cx="400"
                cy="400"
                rx="220"
                ry="128"
                stroke="currentColor"
                strokeOpacity="0.14"
                strokeDasharray="1 6"
              />
              <ellipse
                cx="400"
                cy="400"
                rx="180"
                ry="180"
                stroke="currentColor"
                strokeOpacity="0.07"
              />
            </g>
            <line x1="400" y1="36" x2="400" y2="96" stroke="currentColor" strokeOpacity="0.22" />
            <line x1="400" y1="704" x2="400" y2="764" stroke="currentColor" strokeOpacity="0.22" />
            <line x1="36" y1="400" x2="96" y2="400" stroke="currentColor" strokeOpacity="0.22" />
            <line x1="704" y1="400" x2="764" y2="400" stroke="currentColor" strokeOpacity="0.22" />
          </svg>
        </LoopZone>

        {/* Band 6: Top observatory metadata (clear of top-right floating controls) */}
        <header className="cs-hero__meta">
          <span className="cs-hero__catalog">
            {sky.catalog}
            <span className="cs-hero__ra"> · {sky.celestialRef}</span>
          </span>
          {showInvocation ? (
            <span className="cs-hero__invocation" {...langAttrs(lang)}>
              {t(inv.text!)}
            </span>
          ) : (
            <span className="cs-hero__coords">{coordinates}</span>
          )}
        </header>

        {/* Phase A: Opening title over the orbiting pair (fades out as lights converge) */}
        <div className="cs-hero__opening">
          {guest && (
            <p className="cs-hero__guest" {...langAttrs(lang)}>
              {greeting}
            </p>
          )}

          <p className="cs-hero__eyebrow" {...langAttrs(lang)}>
            {t(COPY.gateEyebrow)}
          </p>

          <h1 id="cs-hero-title" className="cs-hero__names" {...langAttrs(lang)}>
            <span className="cs-hero__name-a">{aName}</span>
            <span className="cs-hero__amp" aria-label={t(COPY.heroAnd)}>
              &amp;
            </span>
            <span className="cs-hero__name-b">{bName}</span>
          </h1>

          {lang === "en" && a.firstName.hi && b.firstName.hi && (
            <p className="cs-hero__deva" lang="hi" data-script="indic">
              {a.firstName.hi} और {b.firstName.hi}
            </p>
          )}

          <p className="cs-hero__date" {...langAttrs(lang)}>
            <span>{dateLine}</span>
            <span className="cs-dot" aria-hidden="true" />
            <span>{t(config.city)}</span>
          </p>

          {/* Subtle legend identifying the two orbiting stars */}
          <div className="cs-hero__legend" aria-hidden="true">
            <span className="cs-hero__legend-item" {...langAttrs(lang)}>
              <i className="cs-hero__swatch cs-hero__swatch--a" />
              {fill(t(COPY.heroStarLabel), { name: aName })}
            </span>
            <span className="cs-hero__legend-item" {...langAttrs(lang)}>
              <i className="cs-hero__swatch cs-hero__swatch--b" />
              {fill(t(COPY.heroStarLabel), { name: bName })}
            </span>
          </div>
        </div>

        {/* Phase B: Conjunction reveal as the two lights unite at the wedding date */}
        <div className="cs-hero__conjunction">
          <p className="cs-hero__conj-tag" {...langAttrs(lang)}>
            {t(COPY.heroConjunction)} · {dateLine}
          </p>
          <p className="cs-hero__conj-host" {...langAttrs(lang)}>
            {t(config.copy.hostLine)}
          </p>
          <p className="cs-hero__conj-request" {...langAttrs(lang)}>
            {t(config.copy.requestLine)}
          </p>
        </div>

        {/* Bottom scroll cue (outer fades instantly on scroll; inner delays on intro) */}
        <div className="cs-hero__cue-fade" aria-hidden="true">
          <LoopZone className="cs-hero__cue">
            <span className="cs-hero__cue-text" {...langAttrs(lang)}>
              {t(COPY.heroScroll)}
            </span>
            <span className="cs-hero__cue-line" />
          </LoopZone>
        </div>
      </div>
    </section>
  );
}
