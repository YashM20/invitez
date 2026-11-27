/**
 * The Spoken Thread — Vachan's signature spun-gold acoustic filament.
 *
 * - Symmetric knots & 2-stroke quadratic Bézier `<path>` inside a bounded viewBox (`0 0 600 44`),
 *   so it never overflows 390 px containers or clips borders.
 * - Zero `<feGaussianBlur>` filters; throttled to ~26 fps ONLY while visible in viewport.
 * - Works with sound ON (live AnalyserNode + peaks) AND sound OFF (precomputed peaks clock).
 * - Under `prefers-reduced-motion` or Elder Mode, renders a serene straight gold thread.
 */
import { useEffect, useId, useRef } from "react";
import { useInView, usePrefersReducedMotion } from "../core";
import { useVachanAudio, type VoiceKind } from "./sound";

const WIDTH = 600;
const HEIGHT = 44;
const MID = HEIGHT / 2;
const PAD = 16;

function buildHorizontalFilament(amp: number, phase: number, idleBreath: number): string {
  const effectiveAmp = Math.max(amp, idleBreath);
  const maxSwing = 13.5 * effectiveAmp;
  const span = WIDTH - PAD * 2;
  const steps = 12;
  const pts: [number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const env = Math.sin(t * Math.PI);
    const envelope = env * env;
    const wave =
      Math.sin(t * Math.PI * 3.0 + phase) * 0.62 +
      Math.sin(t * Math.PI * 5.5 - phase * 1.35) * 0.28 +
      Math.sin(t * Math.PI * 8.0 + phase * 0.7) * 0.1;
    const x = PAD + t * span;
    const y = MID + envelope * maxSwing * wave;
    pts.push([Number(x.toFixed(1)), Number(y.toFixed(2))]);
  }
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = ((pts[i][0] + pts[i + 1][0]) / 2).toFixed(1);
    const my = ((pts[i][1] + pts[i + 1][1]) / 2).toFixed(2);
    d += ` Q ${pts[i][0]} ${pts[i][1]}, ${mx} ${my}`;
  }
  const last = pts[pts.length - 1];
  return `${d} T ${last[0]} ${last[1]}`;
}

const FLAT_PATH = `M ${PAD} ${MID} L ${WIDTH - PAD} ${MID}`;

export interface AcousticFilamentProps {
  kind: VoiceKind;
  elderMode?: boolean;
  className?: string;
}

export function AcousticFilament({ kind, elderMode = false, className }: AcousticFilamentProps) {
  const { opened, sampleAmplitude, playback } = useVachanAudio();
  const reducedMotion = usePrefersReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<SVGPathElement>(null);
  const coreRef = useRef<SVGPathElement>(null);
  const inView = useInView(wrapRef, { rootMargin: "120px" });
  const gradId = useId();

  const isThisPlaying = playback?.kind === kind && playback.playing;

  useEffect(() => {
    const halo = haloRef.current;
    const core = coreRef.current;
    if (!halo || !core) return;
    if (!opened || reducedMotion || elderMode || !inView) {
      halo.setAttribute("d", FLAT_PATH);
      core.setAttribute("d", FLAT_PATH);
      return;
    }

    let rafId = 0;
    let last = 0;
    let phase = 0;

    const frame = (now: number) => {
      rafId = requestAnimationFrame(frame);
      if (now - last < 38) return;
      const dt = Math.min(0.08, (now - last) / 1000 || 0.038);
      last = now;

      const amp = sampleAmplitude(kind);
      const breath = isThisPlaying ? 0.14 : 0.075 * (0.65 + 0.35 * Math.sin(now * 0.0014));
      phase += dt * (isThisPlaying ? 4.4 + amp * 3.8 : 1.15);

      const d = buildHorizontalFilament(amp, phase, breath);
      halo.setAttribute("d", d);
      core.setAttribute("d", d);
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [elderMode, inView, isThisPlaying, kind, opened, reducedMotion, sampleAmplitude]);

  return (
    <div
      ref={wrapRef}
      className={className ? `vc-filament ${className}` : "vc-filament"}
      data-playing={isThisPlaying ? "" : undefined}
      aria-hidden="true"
    >
      <svg
        className="vc-filament__svg"
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9E7432" stopOpacity="0.55" />
            <stop offset="22%" stopColor="#D9B262" />
            <stop offset="50%" stopColor="#F5E4BC" />
            <stop offset="78%" stopColor="#D9B262" />
            <stop offset="100%" stopColor="#9E7432" stopOpacity="0.55" />
          </linearGradient>
        </defs>

        <path
          ref={haloRef}
          d={FLAT_PATH}
          fill="none"
          stroke="rgba(217, 178, 98, 0.24)"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          ref={coreRef}
          d={FLAT_PATH}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Symmetric spun-gold endpoint knots cleanly inset inside the viewBox */}
        <circle cx={PAD} cy={MID} r="5.5" fill="rgba(217, 178, 98, 0.22)" />
        <circle cx={PAD} cy={MID} r="2.8" fill="#F0D9A3" />
        <circle cx={WIDTH - PAD} cy={MID} r="5.5" fill="rgba(217, 178, 98, 0.22)" />
        <circle cx={WIDTH - PAD} cy={MID} r="2.8" fill="#F0D9A3" />
      </svg>
    </div>
  );
}
