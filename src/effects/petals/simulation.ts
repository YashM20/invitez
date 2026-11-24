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

/**
 * PCG-hash-based 32-bit PRNG whose exact arithmetic is mirrored in WGSL
 * (`nextRand` in `PetalsWebGPU.tsx`) so seeded Canvas2D and WebGPU runs
 * evolve identically even across wrap-around respawns.
 */
export function pcgStep(state: number): number {
  // LCG step in uint32 matching WGSL `state * 747796405u + 2891336453u`
  return (Math.imul(state >>> 0, 747796405) + 2891336453) >>> 0;
}

export function pcgFloat(state: number): number {
  const s = state >>> 0;
  const shifted = (s >>> ((s >>> 28) + 4)) ^ s;
  const word = Math.imul(shifted, 277803737) >>> 0;
  const out = ((word >>> 22) ^ word) >>> 0;
  return out / 4294967296;
}

export function createInitRng(seed?: number): () => number {
  if (seed === undefined) {
    return () => Math.random();
  }
  let state = seed >>> 0 || 0x9e3779b9;
  return () => {
    state = pcgStep(state);
    return pcgFloat(state);
  };
}

/**
 * Exact particle initialization ported from `ParticlesBackground_1.js` line 8.
 * Note: init intentionally uses `44.94 * speed * density`, while wrap-around
 * respawn uses `42 * speed * density` — preserved verbatim from the original.
 */
export function initializeParticles(
  width: number,
  height: number,
  config: SimConfig,
  seed?: number,
): ParticleState[] {
  const { particleCount, particleSize, speed, rotationSpeed, fadeDuration, density } = config;
  const count = Math.max(0, Math.floor(particleCount));
  const particles: ParticleState[] = [];
  const baseRotationSpeed = (rotationSpeed * 2.25 * Math.PI) / 180;
  const speedPx = 44.94 * speed * density;
  const rand = createInitRng(seed);
  const fadeMax = Math.max(0.001, fadeDuration);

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

    // Seed per-particle PRNG stream for wrap-around respawns
    const rngState =
      seed !== undefined
        ? pcgStep(((seed >>> 0) ^ Math.imul(i + 1, 2654435761)) >>> 0)
        : Math.floor(Math.random() * 0xffffffff) >>> 0 || i + 1;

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
      rngState,
    });
  }

  return particles;
}

/**
 * Exact physics step ported from `ParticlesBackground_1.js` lines 9–13.
 * Uses `particle.rngState` (PCG32) when `deterministic` is true so GPU and CPU
 * stay locked after edge wraps; otherwise uses `Math.random()` like the original.
 */
export function stepParticles(
  particles: ParticleState[],
  width: number,
  height: number,
  dt: number,
  speed: number,
  density: number,
  deterministic: boolean,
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
      if (deterministic) {
        let s = pcgStep(p.rngState);
        p.x = pcgFloat(s) * width;
        s = pcgStep(s);
        p.vy = (pcgFloat(s) * 0.6 + 0.4) * speedPx;
        s = pcgStep(s);
        p.vyMax = (pcgFloat(s) * 0.35 + 0.85) * speedPx;
        s = pcgStep(s);
        p.vx = (pcgFloat(s) - 0.5) * speedPx * 0.08;
        s = pcgStep(s);
        p.windPhase = pcgFloat(s) * TWO_PI;
        p.rngState = s;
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
