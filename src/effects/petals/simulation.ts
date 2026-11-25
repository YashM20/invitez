import type { ParticleState } from "./types";

export const FIXED_DT = 1 / 240;
export const DT_ALPHA = 0.1;
export const MAX_FRAME_DT = 0.033;
export const MAX_ACCUMULATOR = 0.1;
export const EDGE_PAD = 40;
export const REINIT_DIM_THRESHOLD = 24;
export const TWO_PI = Math.PI * 2;

export interface SimConfig {
  particleCount: number;
  particleSize: number;
  speed: number;
  rotationSpeed: number;
  fadeDuration: number;
  density: number;
}

export interface RngCursor {
  state: number;
}

/**
 * Mulberry32 PRNG matching `scripts/verify_runner.py` (`build_seed_random_script`)
 * and mirrored bit-for-bit in WGSL (`mulberryStep` / `mulberryFloat` in
 * `PetalsWebGPU.tsx`) so ORIGINAL `ParticlesBackground_1.js`, `PetalsCanvas2D`,
 * and `PetalsWebGPU` consume the exact same random sequence in the exact same
 * order across initialization and wrap-around respawns.
 */
export function mulberry32Step(state: number): number {
  return (state + 0x6d2b79f5) >>> 0;
}

export function mulberry32Float(state: number): number {
  const s = state >>> 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

/** Advance a Mulberry32 state by `steps` draws without computing floats. */
export function mulberry32Advance(seed: number, steps: number): number {
  return ((seed >>> 0) + Math.imul(steps >>> 0, 0x6d2b79f5)) >>> 0;
}

export interface InitializedParticles {
  particles: ParticleState[];
  rngState: number;
}

/**
 * Exact particle initialization ported from `ParticlesBackground_1.js` line 10.
 * Note: init intentionally uses `44.94 * speed * density`, while wrap-around
 * respawn uses `42 * speed * density` — preserved verbatim from the original.
 *
 * Consumes EXACTLY 11 random draws per particle in the exact order of
 * `ParticlesBackground_1.js` (no extra `Math.random()` calls).
 */
export function initializeParticles(
  width: number,
  height: number,
  config: SimConfig,
  seed?: number,
): InitializedParticles {
  const { particleCount, particleSize, speed, rotationSpeed, fadeDuration, density } = config;
  const count = Math.max(0, Math.floor(particleCount));
  const particles: ParticleState[] = [];
  const baseRotationSpeed = (rotationSpeed * 2.25 * Math.PI) / 180;
  const speedPx = 44.94 * speed * density;
  const fadeMax = Math.max(0.001, fadeDuration);

  let state = seed !== undefined ? seed >>> 0 : 0;
  const rand =
    seed !== undefined
      ? () => {
          state = mulberry32Step(state);
          return mulberry32Float(state);
        }
      : () => Math.random();

  for (let i = 0; i < count; i++) {
    const x = rand() * width;
    const y = rand() * height;
    const rotation = rand() * TWO_PI;
    const vx = (rand() - 0.5) * speedPx * 0.08;
    const vy = (rand() * 0.6 + 0.4) * speedPx;
    const vyMax = (rand() * 0.35 + 0.85) * speedPx;
    const size = rand() * particleSize + particleSize;
    const rotSpeed = (rand() * 0.6 + 0.7) * baseRotationSpeed;
    const fade = rand() * fadeMax;
    const windPhase = rand() * TWO_PI;
    const windSpeed = rand() * 0.06 + 0.02;

    particles.push({
      x,
      y,
      prevX: x,
      prevY: y,
      vx,
      vy,
      vyMax,
      size,
      rotation,
      prevRotation: rotation,
      rotationSpeed: rotSpeed,
      fade,
      windPhase,
      windSpeed,
      rngState: 0,
    });
  }

  // When unseeded, derive the GPU wrap-around Mulberry32 seed from the initialized
  // particle positions without consuming any extra Math.random() calls.
  const rngState =
    seed !== undefined
      ? state
      : (Math.imul(count + 1, 2654435761) ^
          Math.floor((particles[0]?.x ?? 1) * 65536) ^
          Math.floor((particles[0]?.y ?? 1) * 65536)) >>>
          0 || 1;

  return { particles, rngState };
}

/**
 * Exact physics step ported from `ParticlesBackground_1.js` lines 11–15.
 * Uses the shared `rngCursor` (Mulberry32) when provided so GPU and CPU stay
 * bit-locked with a Mulberry32-seeded `ParticlesBackground_1.js` across wraps;
 * otherwise calls `Math.random()` like the original.
 */
export function stepParticles(
  particles: ParticleState[],
  width: number,
  height: number,
  dt: number,
  speed: number,
  density: number,
  rngCursor: RngCursor | null,
): void {
  const speedPx = 42 * speed * density;
  const gravity = 21.6 * speed * density;
  const windStrength = 3.6 * speed * density;
  const damping = 0.995;

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i]!;
    p.prevX = p.x;
    p.prevY = p.y;
    p.prevRotation = p.rotation;

    const wind = Math.sin(p.windPhase) * windStrength;
    p.windPhase += p.windSpeed * dt;

    p.vx += wind * dt;
    p.vx *= damping;
    p.vy += gravity * dt;
    if (p.vy > p.vyMax) p.vy = p.vyMax;

    p.x += (p.vx + wind * 0.08) * dt;
    p.y += p.vy * dt;
    p.rotation += p.rotationSpeed * dt;
    if (p.rotation > TWO_PI) p.rotation -= TWO_PI;

    p.fade += dt;

    if (p.x < -EDGE_PAD) {
      p.x = width + EDGE_PAD;
      p.fade = 0;
    }
    if (p.x > width + EDGE_PAD) {
      p.x = -EDGE_PAD;
      p.fade = 0;
    }
    if (p.y > height + EDGE_PAD) {
      p.y = -EDGE_PAD;
      if (rngCursor !== null) {
        let s = mulberry32Step(rngCursor.state);
        p.x = mulberry32Float(s) * width;
        s = mulberry32Step(s);
        p.vy = (mulberry32Float(s) * 0.6 + 0.4) * speedPx;
        s = mulberry32Step(s);
        p.vyMax = (mulberry32Float(s) * 0.35 + 0.85) * speedPx;
        s = mulberry32Step(s);
        p.vx = (mulberry32Float(s) - 0.5) * speedPx * 0.08;
        s = mulberry32Step(s);
        p.windPhase = mulberry32Float(s) * TWO_PI;
        rngCursor.state = s;
      } else {
        p.x = Math.random() * width;
        p.vy = (Math.random() * 0.6 + 0.4) * speedPx;
        p.vyMax = (Math.random() * 0.35 + 0.85) * speedPx;
        p.vx = (Math.random() - 0.5) * speedPx * 0.08;
        p.windPhase = Math.random() * TWO_PI;
      }
      p.fade = 0;
    }
  }
}

export function computeSizeScale(width: number): number {
  return Math.min(1, Math.max(0.67, width / 800));
}

export function computeFadeAlpha(fade: number, fadeDuration: number): number {
  const t = Math.max(0, Math.min(1, fadeDuration <= 0 ? 1 : fade / fadeDuration));
  return t * t * (3 - 2 * t);
}
