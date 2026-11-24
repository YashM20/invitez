import type { CSSProperties } from "react";

export interface PetalImageProp {
  src: string;
  srcSet?: string;
  alt?: string;
  pixelWidth?: number;
  pixelHeight?: number;
}

export type PetalsRendererKind = "webgpu" | "canvas2d";

export interface PetalsFrameStats {
  backend: PetalsRendererKind;
  frameCpuMs: number;
  avgCpuMs: number;
  particleCount: number;
  stepsThisFrame: number;
  width: number;
  height: number;
  dpr: number;
}

/**
 * Props matching the original Framer `ParticlesBackground_1.js` component
 * (`city-3`, `raabta-2`, `meenaya-2`), plus optional diagnostic/harness props.
 */
export interface PetalsProps {
  /** Number of falling petal sprites. Original default: 50; templates pass 60 (30 on phone). */
  particleCount?: number;
  /** Base size multiplier (drawn at `size * 10 * sizeScale`). Original default: 2; templates pass 4. */
  particleSize?: number;
  /** Fall speed multiplier. Original default: 1; templates pass 0.5. */
  speed?: number;
  /** Angular rotation control (deg/s scaled by 2.25). Original default: 0.2; templates pass 5. */
  rotationSpeed?: number;
  /** Fade-in duration in seconds after spawn/wrap. Original default: 2; templates pass 1. */
  fadeDuration?: number;
  /** Container background color. Original default: "#000000"; templates pass "rgba(0, 0, 0, 0)". */
  backgroundColor?: string;
  /** Velocity/gravity density multiplier. Original default: 1; templates pass 3. */
  density?: number;
  /** Responsive image object passed by Framer (`{ src, srcSet, alt, pixelWidth, pixelHeight }`). */
  petalImage?: PetalImageProp;
  style?: CSSProperties;
  className?: string;
  // Framer passthrough metadata props (accepted cleanly so ported pages need no prop stripping)
  id?: string;
  layoutId?: string;
  name?: string;
  width?: string | number;
  height?: string | number;
  // Harness / verification controls (optional)
  renderer?: "auto" | PetalsRendererKind;
  /** Optional deterministic PRNG seed for bit-exact Canvas2D vs WebGPU frame parity tests. */
  seed?: number;
  /** Force pause regardless of viewport/visibility. */
  paused?: boolean;
  /** Optional number of fixed-240Hz steps to run right after initialization (for deterministic parity frames). */
  initialSteps?: number;
  /** Override fixed-step dt per frame for deterministic stepping in tests (seconds). */
  fixedStepSeconds?: number;
  /** Called once backend initializes or falls back. */
  onBackendChange?: (backend: PetalsRendererKind, reason?: string) => void;
  /** Optional per-frame CPU timing callback (used by effects-lab benchmark). */
  onFrameStats?: (stats: PetalsFrameStats) => void;
}

export const DEFAULT_PETAL_IMAGE: PetalImageProp = {
  src: "https://framerusercontent.com/images/0TbeToJpZ0axXLhIwO9c4AInc8.png",
  alt: "Rose petal",
};

/** Exact defaults from `ParticlesBackground_1.js` component destructuring. */
export const PETALS_DEFAULTS = {
  particleCount: 50,
  particleSize: 2,
  speed: 1,
  rotationSpeed: 0.2,
  fadeDuration: 2,
  backgroundColor: "#000000",
  density: 1,
} as const;

/** Exact prop values passed by `city-3`, `raabta-2`, and `meenaya-2`. */
export const TEMPLATE_PETALS_PRESET = {
  particleCount: 60,
  phoneParticleCount: 30,
  particleSize: 4,
  speed: 0.5,
  rotationSpeed: 5,
  fadeDuration: 1,
  backgroundColor: "rgba(0, 0, 0, 0)",
  density: 3,
} as const;

export interface ParticleState {
  x: number;
  y: number;
  prevX: number;
  prevY: number;
  vx: number;
  vy: number;
  vyMax: number;
  size: number;
  rotation: number;
  prevRotation: number;
  rotationSpeed: number;
  fade: number;
  windPhase: number;
  windSpeed: number;
  rngState: number;
}
