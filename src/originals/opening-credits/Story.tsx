/**
 * Story: a scroll-scrubbed photo sequence. Frames cut (never fade) as you scroll, the timecode runs
 * with the scroll, grain is stepped at 24 fps, and the letterbox bars open at the start and close at
 * the end. Beats play as subtitles across their frames.
 */
import { useCallback, useRef } from "react";
import { LoopZone, langAttrs, useInvite, useScrollProgress, supportsScrollTimeline } from "../core";
import { Photo } from "./assets";
import { OC } from "./copy";
import { Grain, timecodeAt } from "./film";

const NATIVE = typeof window !== "undefined" && supportsScrollTimeline();
/** Nominal running time of the sequence, for the timecode. */
const RUNNING_SECONDS = 94;

export function Story({ frames }: { frames: string[] }) {
  const { config, t, lang } = useInvite();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const tcRef = useRef<HTMLSpanElement>(null);
  const beats = config.story?.beats ?? [];
  const n = frames.length;

  const last = useRef({ frame: -1, beat: -1 });
  const onProgress = useCallback(
    (p: number) => {
      const stage = stageRef.current;
      if (!stage) return;
      // Frames occupy the middle 84% of the scroll; the bars open and close around them.
      const k = Math.min(0.9999, Math.max(0, (p - 0.08) / 0.84));
      const frame = Math.floor(k * n);
      if (frame !== last.current.frame) {
        last.current.frame = frame;
        stage.dataset.frame = String(frame);
        stage.querySelectorAll<HTMLElement>(".oc-story__frame").forEach((el, i) => {
          el.toggleAttribute("data-on", i === frame);
        });
      }
      const beat = beats.length
        ? Math.min(beats.length - 1, Math.floor((frame * beats.length) / n))
        : -1;
      if (beat !== last.current.beat) {
        last.current.beat = beat;
        stage.querySelectorAll<HTMLElement>(".oc-story__sub").forEach((el, i) => {
          el.toggleAttribute("data-on", i === beat);
        });
      }
      if (tcRef.current) tcRef.current.textContent = timecodeAt(k, RUNNING_SECONDS);
    },
    [n, beats.length],
  );
  useScrollProgress(sectionRef, { range: "contain", cssVar: NATIVE ? null : "--p", onProgress });

  if (n === 0) return null;
  return (
    <section
      id="oc-story"
      ref={sectionRef}
      className="oc-story"
      data-native={NATIVE ? "" : undefined}
      style={{ height: `calc(${n} * 42svh + 100svh)` }}
      aria-labelledby="oc-story-h"
    >
      <LoopZone className="oc-story__stage">
        <div ref={stageRef} className="oc-story__frames">
          {frames.map((key, i) => (
            <div key={key} className="oc-story__frame" data-on={i === 0 ? "" : undefined}>
              <div className="oc-story__push">
                <Photo name={key} sizes="100vw" className="oc-story__img" />
              </div>
            </div>
          ))}
          <div className="oc-story__subs">
            {beats.map((beat, i) => (
              <div
                key={beat.id}
                className="oc-story__sub"
                data-on={i === 0 ? "" : undefined}
                {...langAttrs(lang)}
              >
                {beat.when && <p className="oc-story__when">{t(beat.when)}</p>}
                <h3 className="oc-story__beat">{t(beat.title)}</h3>
                <p className="oc-story__body">{t(beat.body)}</p>
              </div>
            ))}
          </div>
        </div>
        <Grain />
        <div className="oc-story__bars" aria-hidden="true">
          <div className="oc-story__bar oc-story__bar--top" />
          <div className="oc-story__bar oc-story__bar--bottom" />
        </div>
        <div className="oc-story__slate">
          <h2 id="oc-story-h" className="oc-story__title" {...langAttrs(lang)}>
            {config.story ? t(config.story.heading) : t(OC.storyTitle)}
          </h2>
          <span className="oc-story__tc" aria-hidden="true">
            {t(OC.reel)} 2 <span ref={tcRef}>00:00:00:00</span>
          </span>
        </div>
      </LoopZone>
    </section>
  );
}
