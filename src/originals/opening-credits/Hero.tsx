/**
 * The signature shot, "into the letter". The couple's photo lives inside their names (a knockout
 * layer: black field, white type, `mix-blend-mode: multiply` over the photo), and scrolling flies
 * the camera into the "&" until the photo is full-bleed.
 *
 * Five depth bands, back to front: black field, photo, type, credits, grain, letterbox bars. Every
 * scroll-linked property is transform or opacity: CSS scroll timelines where supported, core's
 * scroll hub writing `--p` elsewhere.
 */
import {
  useInvite,
  langAttrs,
  LoopZone,
  useScrollProgress,
  supportsScrollTimeline,
  formatDateSpan,
} from "../core";
import { useLayoutEffect, useRef } from "react";
import { Photo } from "./assets";
import { OC } from "./copy";
import { Grain, Letterbox, RunningTimecode } from "./film";
import { useProductionLine } from "./Gate";

const NATIVE = typeof window !== "undefined" && supportsScrollTimeline();

export function Hero({ photo }: { photo: string }) {
  const { config, t, lang, events } = useInvite();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const ampRef = useRef<HTMLSpanElement>(null);
  const production = useProductionLine();

  // Fallback path only: the hub writes the pinned progress into --p.
  useScrollProgress(sectionRef, { range: "contain", cssVar: NATIVE ? null : "--p" });

  // The camera flies towards the ampersand: measure its centre as the transform origin.
  useLayoutEffect(() => {
    const stage = stageRef.current;
    const amp = ampRef.current;
    if (!stage || !amp) return;
    const measure = () => {
      const s = stage.getBoundingClientRect();
      const a = amp.getBoundingClientRect();
      // The & in Bodoni Moda italic: its heaviest stroke sits just right of and below centre.
      stage.style.setProperty("--ox", `${(a.left - s.left + a.width * 0.56).toFixed(1)}px`);
      stage.style.setProperty("--oy", `${(a.top - s.top + a.height * 0.6).toFixed(1)}px`);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    void document.fonts.ready.then(measure);
    return () => ro.disconnect();
  }, []);

  const a = config.partnerA;
  const b = config.partnerB;
  const dateLine = config.dateLine ? t(config.dateLine) : formatDateSpan(config, events, lang);

  return (
    <section
      ref={sectionRef}
      className="oc-hero"
      data-native={NATIVE ? "" : undefined}
      aria-labelledby="oc-hero-title"
    >
      <LoopZone className="oc-hero__stage">
        <div ref={stageRef} className="oc-hero__frame">
          <div className="oc-hero__field" aria-hidden="true" />

          <div className="oc-hero__knock">
            <div className="oc-hero__photo">
              <div className="oc-hero__push">
                <Photo name={photo} priority sizes="100vw" className="oc-hero__img" />
              </div>
            </div>
            <div className="oc-hero__lamp" aria-hidden="true" />
            <div className="oc-hero__type">
              <h1 id="oc-hero-title" className="oc-names" lang="en">
                <span className="oc-names__a">{a.firstName.en}</span>
                <span ref={ampRef} className="oc-names__amp" aria-label="and">
                  &amp;
                </span>
                <span className="oc-names__b">{b.firstName.en}</span>
              </h1>
            </div>
          </div>

          <div className="oc-hero__credits">
            {a.firstName.hi && b.firstName.hi && (
              <p className="oc-hero__deva" lang="hi" data-script="indic">
                {a.firstName.hi} <span className="oc-hero__deva-amp">और</span> {b.firstName.hi}
              </p>
            )}
            <p className="oc-hero__date" {...langAttrs(lang)}>
              <span>{dateLine}</span>
              <span className="oc-hero__dot" aria-hidden="true" />
              <span>{t(config.city)}</span>
            </p>
            <div className="oc-hero__cue" aria-hidden="true">
              <span {...langAttrs(lang)}>{t(OC.scroll)}</span>
              <span className="oc-hero__cue-line" />
            </div>
          </div>

          <div className="oc-hero__lower">
            <p className="oc-hero__host" {...langAttrs(lang)}>
              {t(config.copy.hostLine)}
            </p>
            <p className="oc-hero__request" {...langAttrs(lang)}>
              {t(config.copy.requestLine)}
            </p>
          </div>

          <Grain />
          <Letterbox />

          <div className="oc-hero__slate" aria-hidden="true">
            <span className="oc-hero__reel" {...langAttrs(lang)}>
              {t(OC.reel)} 1
            </span>
            <RunningTimecode />
          </div>

          {/* The gate's title card, held for a beat after Begin, then dissolved. */}
          <p className="oc-hero__leader" aria-hidden="true" {...langAttrs(lang)}>
            {production}
          </p>
        </div>
      </LoopZone>
    </section>
  );
}
