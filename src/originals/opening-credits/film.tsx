/**
 * Film primitives shared by the Opening Credits scenes: grain stepped at 24 fps, letterbox bars and
 * a running timecode. All loops are CSS (transform only) and pause off-screen via core's LoopZone.
 */
import type { CSSProperties } from "react";
import { GRAIN_URL } from "./assets";

/** Film grain: a 256 px tile jumped to a new offset every 1/24 s (steps, never tweened). */
export function Grain({ className }: { className?: string }) {
  return (
    <div className={className ? `oc-grain ${className}` : "oc-grain"} aria-hidden="true">
      <div
        className="oc-grain__tile"
        style={{ backgroundImage: `url(${GRAIN_URL})` } as CSSProperties}
      />
    </div>
  );
}

/** Two black bars; their scale is driven by the parent scene's scroll timeline. */
export function Letterbox({ className }: { className?: string }) {
  return (
    <div className={className ? `oc-bars ${className}` : "oc-bars"} aria-hidden="true">
      <div className="oc-bars__bar oc-bars__bar--top" />
      <div className="oc-bars__bar oc-bars__bar--bottom" />
    </div>
  );
}

/** One rolling digit: a 0..n-1 strip stepped through over `period` seconds. */
function Digit({ n, period }: { n: number; period: number }) {
  return (
    <span className="oc-tc__digit">
      <span
        className="oc-tc__strip"
        style={{ "--n": n, "--period": `${period}s` } as CSSProperties}
      >
        {Array.from({ length: n }, (_, i) => (
          <span key={i}>{i}</span>
        ))}
      </span>
    </span>
  );
}

/** Two-digit frame counter 00..23 at 24 fps. */
function Frames() {
  return (
    <span className="oc-tc__digit oc-tc__digit--ff">
      <span className="oc-tc__strip" style={{ "--n": 24, "--period": "1s" } as CSSProperties}>
        {Array.from({ length: 24 }, (_, i) => (
          <span key={i}>{String(i).padStart(2, "0")}</span>
        ))}
      </span>
    </span>
  );
}

/**
 * A running SMPTE-style timecode (MM:SS:FF), counting from when it mounts or `data-running` turns
 * on. Pure CSS: each digit is a strip translated in steps, so it costs no JS per frame.
 */
export function RunningTimecode({ className }: { className?: string }) {
  return (
    <span className={className ? `oc-tc ${className}` : "oc-tc"} aria-hidden="true">
      <span className="oc-tc__static">00:</span>
      <Digit n={6} period={3600} />
      <Digit n={10} period={600} />
      <span className="oc-tc__static">:</span>
      <Digit n={6} period={60} />
      <Digit n={10} period={10} />
      <span className="oc-tc__static">:</span>
      <Frames />
    </span>
  );
}

/** Formats a scroll progress as a timecode over a nominal running time (seconds). */
export function timecodeAt(progress: number, seconds: number): string {
  const totalFrames = Math.round(progress * seconds * 24);
  const ff = totalFrames % 24;
  const s = Math.floor(totalFrames / 24);
  const pad = (v: number) => String(v).padStart(2, "0");
  return `00:${pad(Math.floor(s / 60))}:${pad(s % 60)}:${pad(ff)}`;
}
