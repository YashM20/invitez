/**
 * Section 2 · Hero — The Kinetic Lock-Up (`185vh` scroll track, `100svh` sticky stage).
 *
 * Signature Moment: Partner A's monumental initial sits near the left edge and Partner B's
 * near the right edge, framing the crisp 3:4 editorial couple portrait between them.
 * On scroll, both initials glide steadily inward via compositor-only `translate3d` and lock
 * into the couple's unified house monogram with architectural hairline rule & year stamp.
 */
import { useEffect, useRef, type CSSProperties } from "react";
import {
  LoopZone,
  formatDateSpan,
  langAttrs,
  useInvite,
  usePrefersReducedMotion,
  useScrollProgress,
} from "../core";
import { Photo, type PhotoKey } from "./assets";
import { MG } from "./copy";
import { computeMonogramLayout, type MonogramModePreference } from "./monogramEngine";

export function Hero({
  photo,
  year,
  mode,
  onLockChange,
}: {
  photo: PhotoKey;
  year: string;
  mode: MonogramModePreference;
  onLockChange?: (locked: boolean) => void;
}) {
  const { config, t, lang, events, greeting } = useInvite();
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const lockedRef = useRef(false);

  const aFirst = t(config.partnerA.firstName);
  const bFirst = t(config.partnerB.firstName);
  const aFull = t(config.partnerA.displayName);
  const bFull = t(config.partnerB.displayName);
  const dateLine = config.dateLine ? t(config.dateLine) : formatDateSpan(config, events, lang);

  const layout = computeMonogramLayout({
    partnerA: aFirst,
    partnerB: bFirst,
    lang,
    year,
    mode,
  });

  // Shared core scroll hub writes `--p` (0..1) while hero is in view; drives compositor transforms.
  useScrollProgress(sectionRef, {
    range: "contain",
    cssVar: "--p",
    onProgress: (p) => {
      const nextLocked = p >= 0.88;
      if (nextLocked !== lockedRef.current) {
        lockedRef.current = nextLocked;
        onLockChange?.(nextLocked);
      }
    },
  });

  // Under reduced motion, immediately lock the emblem and keep the header crest ready on scroll.
  useEffect(() => {
    if (!reduced) return;
    const el = sectionRef.current;
    if (el) el.style.setProperty("--p", "1");
  }, [reduced]);

  const isIndic = layout.script === "devanagari";
  // Convert the engine's exact locked target coordinates (in 400×400 space) to em offsets
  // relative to stage centre so the kinetic HTML glyphs land on the exact monogram lockup.
  const lockedOffsetAx = ((layout.a.x - 200) / 400) * 1.45;
  const lockedOffsetAy = ((layout.a.y - 235) / 400) * 1.45;
  const lockedOffsetBx = ((layout.b.x - 200) / 400) * 1.45;
  const lockedOffsetBy = ((layout.b.y - 235) / 400) * 1.45;

  const lockVars = {
    "--mg-lock-ax": `${lockedOffsetAx.toFixed(3)}em`,
    "--mg-lock-ay": `${lockedOffsetAy.toFixed(3)}em`,
    "--mg-lock-bx": `${lockedOffsetBx.toFixed(3)}em`,
    "--mg-lock-by": `${lockedOffsetBy.toFixed(3)}em`,
  } as CSSProperties;

  return (
    <section
      ref={sectionRef}
      id="mg-hero"
      className="mg-hero"
      data-script={isIndic ? "indic" : "latin"}
      data-mode={layout.latinMode ?? layout.devaMode}
      data-reduced={reduced ? "" : undefined}
      aria-labelledby="mg-hero-names"
    >
      <div className="mg-hero__sticky">
        {/* Architectural top inscription strip */}
        <div className="mg-hero__bar">
          <p className="mg-hero__inscription" {...langAttrs(lang)}>
            <span className="mg-hero__inscription-kicker">{t(MG.invitationFor)}</span>
            <span className="mg-hero__inscription-sep" aria-hidden="true">
              ·
            </span>
            <span className="mg-hero__inscription-guest">{greeting}</span>
          </p>
          <p className="mg-hero__edition-tag" {...langAttrs(lang)}>
            <span>{t(MG.editionLabel)}</span>
            <span className="mg-hero__inscription-sep" aria-hidden="true">
              ·
            </span>
            <span>{t(config.city)}</span>
          </p>
        </div>

        {/* Central kinetic theatre: 3:4 portrait flanked by monumental gliding initials */}
        <div className="mg-hero__theatre" style={lockVars}>
          <LoopZone className="mg-hero__portrait-wrap">
            <div className="mg-hero__portrait-frame">
              <div className="mg-hero__portrait-drift">
                <Photo
                  name={photo}
                  priority
                  sizes="(min-width: 1024px) 34vw, (min-width: 768px) 52vw, 76vw"
                  className="mg-hero__portrait-img"
                />
              </div>
              <div className="mg-hero__portrait-veil" aria-hidden="true" />
            </div>
          </LoopZone>

          {/* Gliding initials: dark ink on bone flanks crossfading compositor-only to luminous ivory
              over the lower warm editorial gradient — keeping faces bright & zero white sticker stroke. */}
          <div className="mg-hero__kinetic" aria-hidden="true">
            {layout.devaMode === "shirorekha-rail" && <span className="mg-hero__shirorekha" />}

            <span
              className="mg-hero__initial mg-hero__initial--a"
              lang={lang}
              data-script={isIndic ? "indic" : undefined}
            >
              <span className="mg-hero__glyph mg-hero__glyph--ink">{layout.glyphA}</span>
              <span className="mg-hero__glyph mg-hero__glyph--light">{layout.glyphA}</span>
            </span>

            {/* Axis hairline / diagonal slash / bindu that draws in as initials lock */}
            <span className="mg-hero__axis">
              {layout.bindu ? <span className="mg-hero__bindu" /> : null}
            </span>

            <span
              className={
                layout.b.italic
                  ? "mg-hero__initial mg-hero__initial--b is-italic"
                  : "mg-hero__initial mg-hero__initial--b"
              }
              lang={lang}
              data-script={isIndic ? "indic" : undefined}
            >
              <span className="mg-hero__glyph mg-hero__glyph--ink">{layout.glyphB}</span>
              <span className="mg-hero__glyph mg-hero__glyph--light">{layout.glyphB}</span>
            </span>

            {/* Year stamp reveals cleanly beneath the hairline bar once lock-up completes */}
            {layout.stamp && (
              <span className="mg-hero__stamp" {...langAttrs(lang)}>
                {layout.stamp.text}
              </span>
            )}
          </div>
        </div>

        {/* Colour-block lower editorial band */}
        <div className="mg-hero__band">
          <div className="mg-hero__band-inner">
            <div className="mg-hero__identity">
              <h1 id="mg-hero-names" className="mg-hero__names" {...langAttrs(lang)}>
                <span>{aFull}</span>
                <span className="mg-hero__names-amp" aria-hidden="true">
                  &amp;
                </span>
                <span>{bFull}</span>
              </h1>
              <p className="mg-hero__sub" {...langAttrs(lang)}>
                <span>{dateLine}</span>
                <span className="mg-hero__sub-sep" aria-hidden="true">
                  /
                </span>
                <span>{t(config.city)}</span>
              </p>
            </div>

            <div className="mg-hero__cue" aria-hidden="true">
              <span className="mg-hero__cue-text" {...langAttrs(lang)}>
                {t(MG.scrollToLock)}
              </span>
              <span className="mg-hero__cue-track">
                <span className="mg-hero__cue-fill" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
