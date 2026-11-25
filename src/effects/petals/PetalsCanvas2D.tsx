import { useEffect, useRef } from "react";
import { useEffectLifecycle } from "../useEffectLifecycle";
import {
  computeFadeAlpha,
  computeSizeScale,
  DT_ALPHA,
  FIXED_DT,
  initializeParticles,
  MAX_ACCUMULATOR,
  MAX_FRAME_DT,
  REINIT_DIM_THRESHOLD,
  stepParticles,
  TWO_PI,
} from "./simulation";
import type { RngCursor } from "./simulation";
import { DEFAULT_PETAL_IMAGE, PETALS_DEFAULTS } from "./types";
import type { ParticleState, PetalsProps } from "./types";

/**
 * Faithful Canvas2D port of Framer's `ParticlesBackground_1.js`
 * (`city-3`, `raabta-2`, `meenaya-2`).
 *
 * Reproduces the exact sprite count, sizes, speeds, rotation, fixed 240Hz
 * simulation step, smoothing, fade curve, and DPR scaling, while adding
 * off-screen pause (IntersectionObserver), tab-hidden pause, and reduced motion.
 */
export function PetalsCanvas2D(props: PetalsProps) {
  const {
    particleCount = PETALS_DEFAULTS.particleCount,
    particleSize = PETALS_DEFAULTS.particleSize,
    speed = PETALS_DEFAULTS.speed,
    rotationSpeed = PETALS_DEFAULTS.rotationSpeed,
    fadeDuration = PETALS_DEFAULTS.fadeDuration,
    backgroundColor = PETALS_DEFAULTS.backgroundColor,
    density = PETALS_DEFAULTS.density,
    petalImage = DEFAULT_PETAL_IMAGE,
    style,
    className,
    seed,
    paused = false,
    initialSteps = 0,
    fixedStepSeconds,
    onBackendChange,
    onFrameStats,
  } = props;

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const lifecycle = useEffectLifecycle(containerRef, { paused });
  const { width, height, dpr, isActive } = lifecycle;

  const particlesRef = useRef<ParticleState[]>([]);
  const rngCursorRef = useRef<RngCursor>({ state: 0 });
  const initDimsRef = useRef({ width: 0, height: 0 });
  const initSeedRef = useRef<number | undefined>(undefined);
  const petalImgRef = useRef<HTMLImageElement | null>(null);
  const lastTimeRef = useRef(0);
  const accumulatorRef = useRef(0);
  const smoothedDtRef = useRef(1 / 60);
  const avgCpuRef = useRef(0);

  const onFrameStatsRef = useRef(onFrameStats);
  onFrameStatsRef.current = onFrameStats;
  const onBackendChangeRef = useRef(onBackendChange);
  onBackendChangeRef.current = onBackendChange;
  const drawNowRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    onBackendChangeRef.current?.("canvas2d");
  }, []);

  // Load petal sprite image
  useEffect(() => {
    if (typeof window === "undefined") return;
    const src = petalImage?.src || "";
    if (!src) {
      petalImgRef.current = null;
      return;
    }
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = src;
    img.onload = () => {
      petalImgRef.current = img;
      drawNowRef.current?.();
    };
    img.onerror = () => {
      petalImgRef.current = null;
    };
    if (img.complete && img.naturalWidth > 0) {
      petalImgRef.current = img;
    }
    return () => {
      if (petalImgRef.current === img) {
        petalImgRef.current = null;
      }
    };
  }, [petalImage?.src]);

  // Initialize particles (preserving original 24px jitter threshold) and drive rAF
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const targetW = Math.max(1, Math.round(width * dpr));
    const targetH = Math.max(1, Math.round(height * dpr));
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    const prevInit = initDimsRef.current;
    const dw = Math.abs(prevInit.width - width);
    const dh = Math.abs(prevInit.height - height);
    const shouldReinit =
      particlesRef.current.length !== particleCount ||
      dw > REINIT_DIM_THRESHOLD ||
      dh > REINIT_DIM_THRESHOLD ||
      initSeedRef.current !== seed;

    if (shouldReinit) {
      const init = initializeParticles(
        width,
        height,
        {
          particleCount,
          particleSize,
          speed,
          rotationSpeed,
          fadeDuration,
          density,
        },
        seed,
      );
      particlesRef.current = init.particles;
      rngCursorRef.current.state = init.rngState;
      if (initialSteps > 0) {
        const cursor = seed !== undefined ? rngCursorRef.current : null;
        for (let s = 0; s < initialSteps; s++) {
          stepParticles(particlesRef.current, width, height, FIXED_DT, speed, density, cursor);
        }
      }
      initDimsRef.current = { width, height };
      initSeedRef.current = seed;
      lastTimeRef.current = 0;
      accumulatorRef.current = 0;
    }

    const rngCursor = seed !== undefined ? rngCursorRef.current : null;

    const drawFrame = (interp: number) => {
      if (ctx.imageSmoothingEnabled !== true) ctx.imageSmoothingEnabled = true;
      if (ctx.imageSmoothingQuality !== "high") ctx.imageSmoothingQuality = "high";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const petalImg = petalImgRef.current;
      const hasPetal = !!petalImg && petalImg.complete && petalImg.naturalWidth > 0;
      const sizeScale = computeSizeScale(width);
      const a = Math.max(0, Math.min(1, interp));
      const list = particlesRef.current;

      for (let i = 0; i < list.length; i++) {
        const p = list[i]!;
        const drawSize = Math.max(2, p.size * 10 * sizeScale);
        const x = p.prevX + (p.x - p.prevX) * a;
        const y = p.prevY + (p.y - p.prevY) * a;
        const rotation = p.prevRotation + (p.rotation - p.prevRotation) * a;
        const alpha = computeFadeAlpha(p.fade, fadeDuration);

        if (hasPetal) {
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.translate(x, y);
          ctx.rotate(rotation);
          ctx.drawImage(petalImg, -drawSize / 2, -drawSize / 2, drawSize, drawSize);
          ctx.restore();
        } else {
          ctx.globalAlpha = alpha;
          ctx.beginPath();
          ctx.arc(x, y, Math.max(1, p.size * sizeScale), 0, TWO_PI);
          ctx.fillStyle = "rgba(255, 255, 255, 1)";
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }
    };

    drawNowRef.current = () => {
      if (!isActive) drawFrame(accumulatorRef.current / FIXED_DT);
    };

    // Always paint at least one frame so reduced-motion / paused views aren't blank
    if (!isActive) {
      lastTimeRef.current = 0;
      drawFrame(accumulatorRef.current / FIXED_DT);
      return;
    }

    let rafId = 0;
    const tick = (time: number) => {
      const cpuStart = performance.now();

      let frameDt: number;
      if (fixedStepSeconds !== undefined) {
        frameDt = fixedStepSeconds;
      } else {
        const last = lastTimeRef.current || time;
        const rawDt = Math.max(0, (time - last) / 1000);
        lastTimeRef.current = time;
        smoothedDtRef.current = smoothedDtRef.current * (1 - DT_ALPHA) + rawDt * DT_ALPHA;
        frameDt = Math.min(MAX_FRAME_DT, smoothedDtRef.current);
      }

      accumulatorRef.current = Math.min(MAX_ACCUMULATOR, accumulatorRef.current + frameDt);
      let steps = 0;
      while (accumulatorRef.current >= FIXED_DT) {
        stepParticles(particlesRef.current, width, height, FIXED_DT, speed, density, rngCursor);
        accumulatorRef.current -= FIXED_DT;
        steps++;
      }

      const interp = accumulatorRef.current / FIXED_DT;
      drawFrame(interp);

      const frameCpuMs = performance.now() - cpuStart;
      avgCpuRef.current =
        avgCpuRef.current === 0 ? frameCpuMs : avgCpuRef.current * 0.92 + frameCpuMs * 0.08;

      onFrameStatsRef.current?.({
        backend: "canvas2d",
        frameCpuMs,
        avgCpuMs: avgCpuRef.current,
        particleCount: particlesRef.current.length,
        stepsThisFrame: steps,
        width,
        height,
        dpr,
      });

      rafId = requestAnimationFrame(tick);
    };

    lastTimeRef.current = 0;
    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [
    width,
    height,
    dpr,
    isActive,
    particleCount,
    particleSize,
    speed,
    rotationSpeed,
    fadeDuration,
    density,
    seed,
    initialSteps,
    fixedStepSeconds,
  ]);

  return (
    <div
      ref={containerRef}
      className={className}
      data-petals-backend="canvas2d"
      style={{
        width: "100%",
        height: "100%",
        backgroundColor,
        position: "relative",
        overflow: "hidden",
        ...style,
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          imageRendering: "auto",
          willChange: "transform",
        }}
      />
    </div>
  );
}
