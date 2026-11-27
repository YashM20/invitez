/**
 * Zero-KB Web Audio pentatonic star chime seeded from a couple or guest name.
 * Plays gently on "Tap to look up" and when a guest lights a named star in RSVP.
 * Respects mute state and gracefully no-ops if Web Audio is unavailable.
 */

const PENTATONIC = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5] as const;

let sharedCtx: AudioContext | null = null;

function getAudioCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!sharedCtx) {
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    try {
      sharedCtx = new Ctor();
    } catch {
      return null;
    }
  }
  if (sharedCtx.state === "suspended") {
    void sharedCtx.resume().catch(() => undefined);
  }
  return sharedCtx;
}

export function playStarChime(seed: number, muted: boolean): void {
  if (muted) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const base = PENTATONIC[Math.abs(seed) % PENTATONIC.length];
  [base, base * 1.5].forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    const start = now + i * 0.09;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(i === 0 ? 0.075 : 0.035, start + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0004, start + 1.75);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 1.8);
  });
}
