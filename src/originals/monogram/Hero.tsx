/**
 * Section 2 · Hero: the kinetic lock-up (`200svh` track, `100svh` sticky stage).
 *
 * Partner A's initial sits at the left edge, Partner B's at the right, flanking a 3:4 portrait.
 * Scrolling glides them inward and down until they lock into the house monogram in the lower
 * third of the photo (below the couple's faces); the rule draws in, the year stamp settles, and
 * the header crest takes over.
 *
 * Every moving piece is an SVG drawn in the engine's 400×400 space, so the locked frame is the
 * exact `<MonogramMark>`. Each glyph is rendered twice: espresso ink behind the portrait, and
 * ivory inside the portrait's clip, so a letter is ink on bone and ivory on the photo at every
 * scroll position (no washed-out veil, no sticker halo). Only transform and opacity animate:
 * native `animation-timeline` where supported, the core `--p` hub otherwise.
 */
import { useCallback, useRef, type CSSProperties } from "react";
import {
  LoopZone,
  formatDateSpan,
  langAttrs,
  supportsScrollTimeline,
  useInvite,
  useAudioGate,
  usePrefersReducedMotion,
  useScrollProgress,
} from "../core";
import { Photo, type PhotoKey } from "./assets";
import { MG } from "./copy";
import {
  computeMonogramLayout,
  type MonogramLayout,
  type MonogramModePreference,
} from "./monogramEngine";
import { MonogramSvg } from "./MonogramMark";

const NATIVE = typeof window !== "undefined" && supportsScrollTimeline();
/** Progress at which the header crest takes over. */
const LOCK_AT = 0.9;

function glyphVars(layout: MonogramLayout, which: "a" | "b"): CSSProperties {
  const g = layout[which];
  return {
    "--gx": ((g.cx - 200) / 400).toFixed(4),
    "--gy": ((g.cy - 200) / 400).toFixed(4),
    "--fs": (g.fontSize / 400).toFixed(4),
    "--dir": which === "a" ? -1 : 1,
  } as CSSProperties;
}

function Kinetic({ layout, tone }: { layout: MonogramLayout; tone: "ink" | "ivory" }) {
  const ivory = tone === "ivory";
  return (
    <div className={`mg-kin mg-kin--${tone}`} aria-hidden="true">
      {ivory && <MonogramSvg layout={layout} parts={["structure"]} className="mg-kin__structure" />}
      <MonogramSvg
        layout={layout}
        parts={["a"]}
        className="mg-kin__glyph mg-kin__glyph--a"
        style={glyphVars(layout, "a")}
      />
      <MonogramSvg
        layout={layout}
        parts={["b"]}
        halo={false}
        className="mg-kin__glyph mg-kin__glyph--b"
        style={glyphVars(layout, "b")}
      />
      {ivory && <MonogramSvg layout={layout} parts={["stamp"]} className="mg-kin__stamp" />}
    </div>
  );
}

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
  const { opened } = useAudioGate();
  const lockedRef = useRef(false);

  const aFull = t(config.partnerA.displayName);
  const bFull = t(config.partnerB.displayName);
  const dateLine = config.dateLine ? t(config.dateLine) : formatDateSpan(config, events, lang);
  const layout = computeMonogramLayout({
    partnerA: t(config.partnerA.firstName),
    partnerB: t(config.partnerB.firstName),
    lang,
    year,
    mode,
  });

  const onProgress = useCallback(
    (p: number) => {
      const next = p >= LOCK_AT;
      if (next !== lockedRef.current) {
        lockedRef.current = next;
        onLockChange?.(next);
      }
    },
    [onLockChange],
  );
  // Native timelines need no `--p`; the hub still reports progress for the header hand-off.
  useScrollProgress(sectionRef, {
    range: "contain",
    cssVar: NATIVE || reduced ? null : "--p",
    onProgress,
  });

  return (
    <section
      ref={sectionRef}
      id="mg-hero"
      className="mg-hero"
      data-native={NATIVE ? "" : undefined}
      data-open={opened ? "" : undefined}
      data-reduced={reduced ? "" : undefined}
      data-script={layout.script === "devanagari" ? "indic" : "latin"}
      data-mode={layout.mode}
      aria-labelledby="mg-hero-names"
    >
      <div className="mg-hero__sticky">
        <div className="mg-hero__bar">
          <p className="mg-hero__inscription" {...langAttrs(lang)}>
            <span className="mg-hero__inscription-kicker">{t(MG.invitationFor)}</span>
            <span className="mg-hero__inscription-guest">{greeting}</span>
          </p>
          <p className="mg-hero__edition-tag" {...langAttrs(lang)}>
            {t(MG.editionLabel)} · {t(config.city)}
          </p>
        </div>

        <div className="mg-hero__theatre">
          <div className="mg-hero__stage">
            <Kinetic layout={layout} tone="ink" />
            <LoopZone className="mg-hero__portrait">
              <div className="mg-hero__drift">
                <Photo
                  name={photo}
                  priority
                  sizes="(min-width: 900px) 420px, 74vw"
                  className="mg-hero__img"
                />
              </div>
              <div className="mg-hero__veil" aria-hidden="true" />
              <Kinetic layout={layout} tone="ivory" />
            </LoopZone>
          </div>
        </div>

        <div className="mg-hero__band">
          <div className="mg-hero__band-inner">
            <div className="mg-hero__identity">
              <h1 id="mg-hero-names" className="mg-hero__names" {...langAttrs(lang)}>
                <span className="mg-nowrap">{aFull}</span>{" "}
                <span className="mg-nowrap">
                  <span className="mg-hero__amp" aria-hidden="true">
                    &amp;
                  </span>{" "}
                  {bFull}
                </span>
              </h1>
              <p className="mg-hero__sub" {...langAttrs(lang)}>
                <span className="mg-nowrap">{dateLine}</span>
                <span className="mg-hero__sub-sep" aria-hidden="true" />
                <span className="mg-nowrap">{t(config.city)}</span>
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
