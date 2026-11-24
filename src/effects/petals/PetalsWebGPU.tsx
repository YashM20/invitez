/// <reference types="@webgpu/types" />
import { useEffect, useRef } from "react";
import tgpu from "typegpu";
import type {
  TgpuComputePipeline,
  TgpuFixedSampler,
  TgpuMutable,
  TgpuReadonly,
  TgpuRenderPipeline,
  TgpuRoot,
  TgpuTextureView,
  TgpuUniform,
} from "typegpu";
import * as d from "typegpu/data";
import { useEffectLifecycle } from "../useEffectLifecycle";
import {
  computeSizeScale,
  DT_ALPHA,
  FIXED_DT,
  initializeParticles,
  MAX_ACCUMULATOR,
  MAX_FRAME_DT,
  REINIT_DIM_THRESHOLD,
} from "./simulation";
import { DEFAULT_PETAL_IMAGE, PETALS_DEFAULTS } from "./types";
import type { PetalsProps } from "./types";

/**
 * 64-byte WGSL storage struct matching `ParticleState` exactly.
 * 16 x 4-byte fields = 64 bytes (naturally 16-byte aligned).
 */
export const ParticleSchema = d.struct({
  x: d.f32,
  y: d.f32,
  prevX: d.f32,
  prevY: d.f32,
  vx: d.f32,
  vy: d.f32,
  vyMax: d.f32,
  size: d.f32,
  rotation: d.f32,
  prevRotation: d.f32,
  rotationSpeed: d.f32,
  fade: d.f32,
  windPhase: d.f32,
  windSpeed: d.f32,
  rngState: d.u32,
  _pad: d.u32,
});

/**
 * 48-byte WGSL uniform struct updated once per frame (zero per-particle CPU work).
 */
export const SimUniformsSchema = d.struct({
  width: d.f32,
  height: d.f32,
  speed: d.f32,
  density: d.f32,
  dt: d.f32,
  interp: d.f32,
  fadeDuration: d.f32,
  sizeScale: d.f32,
  particleCount: d.u32,
  steps: d.u32,
  hasPetal: d.u32,
  _pad: d.u32,
});

const uniformsSlot = tgpu.slot<TgpuUniform<typeof SimUniformsSchema>>();
const particlesMutSlot = tgpu.slot<TgpuMutable<d.WgslArray<typeof ParticleSchema>>>();
const particlesRoSlot = tgpu.slot<TgpuReadonly<d.WgslArray<typeof ParticleSchema>>>();
const petalTexSlot = tgpu.slot<TgpuTextureView<d.WgslTexture2d<d.F32>>>();
const petalSamplerSlot = tgpu.slot<TgpuFixedSampler>();

const pcgStepFn = tgpu.fn([d.u32], d.u32)`(state: u32) -> u32 {
  return state * 747796405u + 2891336453u;
}`;

const pcgFloatFn = tgpu.fn([d.u32], d.f32)`(state: u32) -> f32 {
  let shifted = (state >> ((state >> 28u) + 4u)) ^ state;
  let word = shifted * 277803737u;
  let out = (word >> 22u) ^ word;
  return f32(out) / 4294967296.0;
}`;

/**
 * TypeGPU compute shader reproducing `ParticlesBackground_1.js` fixed-240Hz
 * wind + gravity + damping + rotation + wrap-around physics entirely on the GPU.
 */
export const stepPetalsCompute = tgpu.computeFn({
  in: { gid: d.builtin.globalInvocationId },
  workgroupSize: [64],
})`{
    let idx = in.gid.x;
    let u = uniforms;
    if (idx >= u.particleCount || u.steps == 0u) {
      return;
    }

    var p = particles[idx];
    let twoPi: f32 = 6.283185307179586;
    let pad: f32 = 40.0;
    let speedPx: f32 = 42.0 * u.speed * u.density;
    let gravity: f32 = 21.6 * u.speed * u.density;
    let windStrength: f32 = 3.6 * u.speed * u.density;
    let damping: f32 = 0.995;
    let dt: f32 = u.dt;

    for (var s: u32 = 0u; s < u.steps; s = s + 1u) {
      p.prevX = p.x;
      p.prevY = p.y;
      p.prevRotation = p.rotation;

      let wind = sin(p.windPhase) * windStrength;
      p.windPhase = p.windPhase + p.windSpeed * dt;

      p.vx = (p.vx + wind * dt) * damping;
      p.vy = min(p.vy + gravity * dt, p.vyMax);

      p.x = p.x + (p.vx + wind * 0.08) * dt;
      p.y = p.y + p.vy * dt;
      p.rotation = p.rotation + p.rotationSpeed * dt;
      if (p.rotation > twoPi) {
        p.rotation = p.rotation - twoPi;
      }

      p.fade = p.fade + dt;

      if (p.x < -pad) {
        p.x = u.width + pad;
        p.fade = 0.0;
      }
      if (p.x > u.width + pad) {
        p.x = -pad;
        p.fade = 0.0;
      }
      if (p.y > u.height + pad) {
        p.y = -pad;
        var rng = pcgStep(p.rngState);
        p.x = pcgFloat(rng) * u.width;
        rng = pcgStep(rng);
        p.vy = (pcgFloat(rng) * 0.6 + 0.4) * speedPx;
        rng = pcgStep(rng);
        p.vyMax = (pcgFloat(rng) * 0.35 + 0.85) * speedPx;
        rng = pcgStep(rng);
        p.vx = (pcgFloat(rng) - 0.5) * speedPx * 0.08;
        rng = pcgStep(rng);
        p.windPhase = pcgFloat(rng) * twoPi;
        p.rngState = rng;
        p.fade = 0.0;
      }
    }

    particles[idx] = p;
  }`.$uses({
  uniforms: uniformsSlot,
  particles: particlesMutSlot,
  pcgStep: pcgStepFn,
  pcgFloat: pcgFloatFn,
});

/**
 * Instanced quad vertex shader: expands 6 vertices per particle in CSS-pixel space
 * with clockwise rotation matching Canvas2D `ctx.rotate(rotation)`, then maps to NDC.
 */
export const petalVertex = tgpu.vertexFn({
  in: {
    vertexIndex: d.builtin.vertexIndex,
    instanceIndex: d.builtin.instanceIndex,
  },
  out: {
    pos: d.builtin.position,
    uv: d.vec2f,
    alpha: d.f32,
  },
})`{
    var corners = array<vec2f, 6>(
      vec2f(-0.5, -0.5),
      vec2f( 0.5, -0.5),
      vec2f(-0.5,  0.5),
      vec2f(-0.5,  0.5),
      vec2f( 0.5, -0.5),
      vec2f( 0.5,  0.5),
    );
    var uvs = array<vec2f, 6>(
      vec2f(0.0, 0.0),
      vec2f(1.0, 0.0),
      vec2f(0.0, 1.0),
      vec2f(0.0, 1.0),
      vec2f(1.0, 0.0),
      vec2f(1.0, 1.0),
    );

    let u = uniforms;
    let p = particles[in.instanceIndex];
    let a = clamp(u.interp, 0.0, 1.0);

    let cx = mix(p.prevX, p.x, a);
    let cy = mix(p.prevY, p.y, a);
    let rot = mix(p.prevRotation, p.rotation, a);

    let quadSize = select(
      max(1.0, p.size * u.sizeScale) * 2.0,
      max(2.0, p.size * 10.0 * u.sizeScale),
      u.hasPetal != 0u
    );

    let local = corners[in.vertexIndex] * quadSize;
    let c = cos(rot);
    let s = sin(rot);
    // Matches Canvas2D ctx.translate(x, y); ctx.rotate(rot) with +Y downward
    let wx = cx + local.x * c - local.y * s;
    let wy = cy + local.x * s + local.y * c;

    let ndcX = (wx / max(1.0, u.width)) * 2.0 - 1.0;
    let ndcY = 1.0 - (wy / max(1.0, u.height)) * 2.0;

    var t: f32 = 1.0;
    if (u.fadeDuration > 0.0) {
      t = clamp(p.fade / u.fadeDuration, 0.0, 1.0);
    }
    let alpha = t * t * (3.0 - 2.0 * t);

    return Out(vec4f(ndcX, ndcY, 0.0, 1.0), uvs[in.vertexIndex], alpha);
  }`.$uses({
  uniforms: uniformsSlot,
  particles: particlesRoSlot,
});

/**
 * Fragment shader outputting premultiplied RGBA matching Canvas2D `drawImage`
 * with `globalAlpha = alpha`, or a smooth white circle fallback before texture load.
 */
export const petalFragment = tgpu.fragmentFn({
  in: {
    uv: d.vec2f,
    alpha: d.f32,
  },
  out: d.vec4f,
})`{
    let u = uniforms;
    let texel = textureSample(petalTex, petalSampler, in.uv);
    if (u.hasPetal != 0u) {
      // Texture is uploaded with premultipliedAlpha: true
      return vec4f(texel.rgb * in.alpha, texel.a * in.alpha);
    }
    // Fallback white circle matching Canvas2D arc()
    let dist = length(in.uv - vec2f(0.5, 0.5)) * 2.0;
    let mask = 1.0 - smoothstep(0.85, 1.0, dist);
    let a = in.alpha * mask;
    return vec4f(a, a, a, a);
  }`.$uses({
  uniforms: uniformsSlot,
  petalTex: petalTexSlot,
  petalSampler: petalSamplerSlot,
});

function createParticlesBuffer(root: TgpuRoot, capacity: number) {
  return root.createBuffer(d.arrayOf(ParticleSchema, capacity)).$usage("storage");
}

function createPetalTexture(root: TgpuRoot, width: number, height: number, mipLevelCount: number) {
  return root
    .createTexture({
      size: [width, height] as const,
      format: "rgba8unorm",
      mipLevelCount,
    })
    .$usage("sampled", "render");
}

type ParticleBuffer = ReturnType<typeof createParticlesBuffer>;
type PetalTexture = ReturnType<typeof createPetalTexture>;

interface WebGpuState {
  root: TgpuRoot;
  format: GPUTextureFormat;
  context: GPUCanvasContext;
  uniforms: TgpuUniform<typeof SimUniformsSchema>;
  uniformRaw: ArrayBuffer;
  uniformF32: Float32Array;
  uniformU32: Uint32Array;
  particlesBuffer: ParticleBuffer;
  particlesMut: TgpuMutable<d.WgslArray<typeof ParticleSchema>>;
  particlesRo: TgpuReadonly<d.WgslArray<typeof ParticleSchema>>;
  placeholderTex: PetalTexture;
  petalTex: PetalTexture | null;
  sampler: TgpuFixedSampler;
  computePipeline: TgpuComputePipeline;
  renderPipeline: TgpuRenderPipeline<d.Vec4f>;
  capacity: number;
  hasPetal: boolean;
}

function buildComputePipeline(
  root: TgpuRoot,
  uniforms: TgpuUniform<typeof SimUniformsSchema>,
  particlesMut: TgpuMutable<d.WgslArray<typeof ParticleSchema>>,
): TgpuComputePipeline {
  return root
    .with(uniformsSlot, uniforms)
    .with(particlesMutSlot, particlesMut)
    .createComputePipeline({
      compute: stepPetalsCompute,
    });
}

function buildRenderPipeline(
  root: TgpuRoot,
  format: GPUTextureFormat,
  uniforms: TgpuUniform<typeof SimUniformsSchema>,
  particlesRo: TgpuReadonly<d.WgslArray<typeof ParticleSchema>>,
  texView: TgpuTextureView<d.WgslTexture2d<d.F32>>,
  sampler: TgpuFixedSampler,
): TgpuRenderPipeline<d.Vec4f> {
  return root
    .with(uniformsSlot, uniforms)
    .with(particlesRoSlot, particlesRo)
    .with(petalTexSlot, texView)
    .with(petalSamplerSlot, sampler)
    .createRenderPipeline({
      vertex: petalVertex,
      fragment: petalFragment,
      targets: {
        format,
        blend: {
          color: {
            srcFactor: "one",
            dstFactor: "one-minus-src-alpha",
            operation: "add",
          },
          alpha: {
            srcFactor: "one",
            dstFactor: "one-minus-src-alpha",
            operation: "add",
          },
        },
      },
      primitive: {
        topology: "triangle-list",
      },
    });
}

export interface PetalsWebGPUProps extends PetalsProps {
  /** Invoked if WebGPU adapter/device initialization fails so parent can fall back to Canvas2D. */
  onFallback?: (reason: string) => void;
}

/**
 * TypeGPU/WebGPU implementation of Framer's `ParticlesBackground_1.js`.
 *
 * Uses a single TypeGPU compute pipeline for fixed-240Hz particle physics
 * and a single instanced TypeGPU render pipeline for premultiplied sprite drawing.
 * No Vite/Babel plugin required: TypeGPU resolves the typed schemas, slots,
 * and WGSL shaders directly at runtime.
 */
export function PetalsWebGPU(props: PetalsWebGPUProps) {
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
    onFallback,
  } = props;

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const lifecycle = useEffectLifecycle(containerRef, { paused });
  const { width, height, dpr, isActive } = lifecycle;

  const gpuRef = useRef<WebGpuState | null>(null);
  const initMetaRef = useRef({
    width: 0,
    height: 0,
    count: -1,
    seed: undefined as number | undefined,
    particleSize: -1,
    speed: -1,
    rotationSpeed: -1,
    fadeDuration: -1,
    density: -1,
  });
  const lastTimeRef = useRef(0);
  const accumulatorRef = useRef(0);
  const smoothedDtRef = useRef(1 / 60);
  const avgCpuRef = useRef(0);

  const onFrameStatsRef = useRef(onFrameStats);
  onFrameStatsRef.current = onFrameStats;
  const onBackendChangeRef = useRef(onBackendChange);
  onBackendChangeRef.current = onBackendChange;
  const onFallbackRef = useRef(onFallback);
  onFallbackRef.current = onFallback;

  const propsRef = useRef({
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
  });
  propsRef.current = {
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
  };

  // Upload/re-seed particle buffer when count or dimensions cross 24px threshold.
  // Returns true if particles were freshly re-initialized.
  const syncParticlesBuffer = (state: WebGpuState): boolean => {
    const p = propsRef.current;
    const count = Math.max(1, Math.floor(p.particleCount));
    const prev = initMetaRef.current;
    const dw = Math.abs(prev.width - p.width);
    const dh = Math.abs(prev.height - p.height);
    const needsReinit =
      prev.count !== count ||
      dw > REINIT_DIM_THRESHOLD ||
      dh > REINIT_DIM_THRESHOLD ||
      prev.seed !== p.seed ||
      prev.particleSize !== p.particleSize ||
      prev.speed !== p.speed ||
      prev.rotationSpeed !== p.rotationSpeed ||
      prev.density !== p.density;

    if (!needsReinit) return false;

    if (count > state.capacity) {
      state.particlesBuffer.destroy();
      const nextCap = Math.max(count, 64);
      const nextBuf = createParticlesBuffer(state.root, nextCap);
      const nextMut = nextBuf.as("mutable");
      const nextRo = nextBuf.as("readonly");
      state.particlesBuffer = nextBuf;
      state.particlesMut = nextMut;
      state.particlesRo = nextRo;
      state.capacity = nextCap;
      state.computePipeline = buildComputePipeline(state.root, state.uniforms, nextMut);
      const activeTex = state.petalTex ?? state.placeholderTex;
      state.renderPipeline = buildRenderPipeline(
        state.root,
        state.format,
        state.uniforms,
        nextRo,
        activeTex.createView(d.texture2d(d.f32)),
        state.sampler,
      );
    }

    const list = initializeParticles(
      p.width,
      p.height,
      {
        particleCount: count,
        particleSize: p.particleSize,
        speed: p.speed,
        rotationSpeed: p.rotationSpeed,
        fadeDuration: p.fadeDuration,
        density: p.density,
      },
      p.seed,
    );

    const raw = new ArrayBuffer(state.capacity * 64);
    const f32 = new Float32Array(raw);
    const u32 = new Uint32Array(raw);
    for (let i = 0; i < list.length; i++) {
      const item = list[i]!;
      const o = i * 16;
      f32[o + 0] = item.x;
      f32[o + 1] = item.y;
      f32[o + 2] = item.prevX;
      f32[o + 3] = item.prevY;
      f32[o + 4] = item.vx;
      f32[o + 5] = item.vy;
      f32[o + 6] = item.vyMax;
      f32[o + 7] = item.size;
      f32[o + 8] = item.rotation;
      f32[o + 9] = item.prevRotation;
      f32[o + 10] = item.rotationSpeed;
      f32[o + 11] = item.fade;
      f32[o + 12] = item.windPhase;
      f32[o + 13] = item.windSpeed;
      u32[o + 14] = item.rngState >>> 0;
      u32[o + 15] = 0;
    }

    state.root.device.queue.writeBuffer(state.root.unwrap(state.particlesBuffer), 0, raw);

    initMetaRef.current = {
      width: p.width,
      height: p.height,
      count,
      seed: p.seed,
      particleSize: p.particleSize,
      speed: p.speed,
      rotationSpeed: p.rotationSpeed,
      fadeDuration: p.fadeDuration,
      density: p.density,
    };
    lastTimeRef.current = 0;
    accumulatorRef.current = 0;
    smoothedDtRef.current = 1 / 60;
    return true;
  };

  // Record + submit one compute + render pass
  const renderOnce = (state: WebGpuState, steps: number, interp: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const p = propsRef.current;
    const targetW = Math.max(1, Math.round(p.width * p.dpr));
    const targetH = Math.max(1, Math.round(p.height * p.dpr));
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    const count = Math.max(0, Math.floor(p.particleCount));
    const f32 = state.uniformF32;
    const u32 = state.uniformU32;
    f32[0] = p.width;
    f32[1] = p.height;
    f32[2] = p.speed;
    f32[3] = p.density;
    f32[4] = FIXED_DT;
    f32[5] = Math.max(0, Math.min(1, interp));
    f32[6] = p.fadeDuration;
    f32[7] = computeSizeScale(p.width);
    u32[8] = count;
    u32[9] = steps;
    u32[10] = state.hasPetal ? 1 : 0;
    u32[11] = 0;

    state.root.device.queue.writeBuffer(
      state.root.unwrap(state.uniforms.buffer),
      0,
      state.uniformRaw,
    );

    const encoder = state.root.createCommandEncoder();
    if (steps > 0 && count > 0) {
      const workgroups = Math.ceil(count / 64);
      state.computePipeline.with(encoder).dispatchWorkgroups(workgroups);
    }

    const pass = encoder.beginRenderPass({
      colorAttachments: [
        {
          view: state.context,
          clearValue: [0, 0, 0, 0],
          loadOp: "clear",
          storeOp: "store",
        },
      ],
    });
    if (count > 0) {
      state.renderPipeline.with(pass).draw(6, count);
    }
    pass.end();
    encoder.submit();
  };

  // Initialize TypeGPU root & pipelines once on mount
  useEffect(() => {
    let cancelled = false;
    let localState: WebGpuState | null = null;

    const init = async () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      if (typeof navigator === "undefined" || !("gpu" in navigator) || !navigator.gpu) {
        onFallbackRef.current?.("navigator.gpu unavailable");
        return;
      }

      try {
        const root = await tgpu.init();
        if (cancelled) {
          root.destroy();
          return;
        }

        const format = navigator.gpu.getPreferredCanvasFormat();
        const context = root.configureContext({
          canvas,
          format,
          alphaMode: "premultiplied",
        });

        const initialCap = Math.max(64, Math.floor(propsRef.current.particleCount));
        const uniforms = root.createUniform(SimUniformsSchema);
        const particlesBuffer = createParticlesBuffer(root, initialCap);
        const particlesMut = particlesBuffer.as("mutable");
        const particlesRo = particlesBuffer.as("readonly");

        const placeholderTex = createPetalTexture(root, 1, 1, 1);
        placeholderTex.write(new Uint8Array([255, 255, 255, 255]));

        const sampler = root.createSampler({
          magFilter: "linear",
          minFilter: "linear",
          mipmapFilter: "linear",
          addressModeU: "clamp-to-edge",
          addressModeV: "clamp-to-edge",
        });

        const computePipeline = buildComputePipeline(root, uniforms, particlesMut);
        const renderPipeline = buildRenderPipeline(
          root,
          format,
          uniforms,
          particlesRo,
          placeholderTex.createView(d.texture2d(d.f32)),
          sampler,
        );

        const uniformRaw = new ArrayBuffer(48);
        const state: WebGpuState = {
          root,
          format,
          context,
          uniforms,
          uniformRaw,
          uniformF32: new Float32Array(uniformRaw),
          uniformU32: new Uint32Array(uniformRaw),
          particlesBuffer,
          particlesMut,
          particlesRo,
          placeholderTex,
          petalTex: null,
          sampler,
          computePipeline,
          renderPipeline,
          capacity: initialCap,
          hasPetal: false,
        };

        if (import.meta.env.DEV) {
          root.device.addEventListener("uncapturederror", (ev) => {
            console.error("[effects/petals] WebGPU uncaptured error:", ev.error.message);
          });
        }

        localState = state;
        gpuRef.current = state;

        const didInit = syncParticlesBuffer(state);
        renderOnce(state, didInit ? propsRef.current.initialSteps : 0, 0);
        onBackendChangeRef.current?.("webgpu");

        void root.device.lost.then((info) => {
          if (!cancelled && info.reason !== "destroyed") {
            onFallbackRef.current?.(`WebGPU device lost: ${info.message}`);
          }
        });
      } catch (err) {
        if (!cancelled) {
          const message = err instanceof Error ? err.message : String(err);
          onFallbackRef.current?.(message);
        }
      }
    };

    void init();

    return () => {
      cancelled = true;
      gpuRef.current = null;
      if (localState) {
        localState.petalTex?.destroy();
        localState.placeholderTex.destroy();
        localState.particlesBuffer.destroy();
        localState.uniforms.buffer.destroy();
        localState.root.destroy();
      }
    };
  }, []);

  // Load & upload petal texture with premultiplied alpha + mipmaps
  useEffect(() => {
    const src = petalImage?.src || "";
    if (!src) {
      const state = gpuRef.current;
      if (state) {
        state.hasPetal = false;
      }
      return;
    }

    let cancelled = false;
    let pollId = 0;

    const uploadBitmap = (bitmap: ImageBitmap) => {
      const tryAttach = () => {
        if (cancelled) {
          bitmap.close();
          return;
        }
        const state = gpuRef.current;
        if (!state) {
          pollId = requestAnimationFrame(tryAttach);
          return;
        }

        const mipLevelCount = Math.floor(Math.log2(Math.max(bitmap.width, bitmap.height))) + 1;
        const nextTex = createPetalTexture(state.root, bitmap.width, bitmap.height, mipLevelCount);
        nextTex.write(bitmap, { premultipliedAlpha: true });
        if (mipLevelCount > 1) {
          nextTex.generateMipmaps();
        }
        bitmap.close();

        state.petalTex?.destroy();
        state.petalTex = nextTex;
        state.hasPetal = true;
        state.renderPipeline = buildRenderPipeline(
          state.root,
          state.format,
          state.uniforms,
          state.particlesRo,
          nextTex.createView(d.texture2d(d.f32)),
          state.sampler,
        );

        if (!propsRef.current.isActive) {
          renderOnce(state, 0, accumulatorRef.current / FIXED_DT);
        }
      };

      tryAttach();
    };

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = src;
    img.onload = () => {
      if (cancelled) return;
      void createImageBitmap(img)
        .then(uploadBitmap)
        .catch(() => {
          if (gpuRef.current) gpuRef.current.hasPetal = false;
        });
    };
    img.onerror = () => {
      if (gpuRef.current) gpuRef.current.hasPetal = false;
    };

    return () => {
      cancelled = true;
      if (pollId) cancelAnimationFrame(pollId);
    };
  }, [petalImage?.src]);

  // Animation loop + reactive re-sync on prop/size/lifecycle changes
  useEffect(() => {
    let rafId = 0;
    let cancelled = false;

    const tick = (time: number) => {
      if (cancelled) return;
      const state = gpuRef.current;
      if (!state) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      const cpuStart = performance.now();
      const didInit = syncParticlesBuffer(state);

      if (!propsRef.current.isActive) {
        lastTimeRef.current = 0;
        renderOnce(
          state,
          didInit ? propsRef.current.initialSteps : 0,
          accumulatorRef.current / FIXED_DT,
        );
        return;
      }

      let frameDt: number;
      if (propsRef.current.fixedStepSeconds !== undefined) {
        frameDt = propsRef.current.fixedStepSeconds;
      } else {
        const last = lastTimeRef.current || time;
        const rawDt = Math.max(0, (time - last) / 1000);
        lastTimeRef.current = time;
        smoothedDtRef.current = smoothedDtRef.current * (1 - DT_ALPHA) + rawDt * DT_ALPHA;
        frameDt = Math.min(MAX_FRAME_DT, smoothedDtRef.current);
      }

      accumulatorRef.current = Math.min(MAX_ACCUMULATOR, accumulatorRef.current + frameDt);
      const steps = Math.floor(accumulatorRef.current / FIXED_DT);
      accumulatorRef.current -= steps * FIXED_DT;
      const interp = accumulatorRef.current / FIXED_DT;

      renderOnce(state, steps, interp);

      const frameCpuMs = performance.now() - cpuStart;
      avgCpuRef.current =
        avgCpuRef.current === 0 ? frameCpuMs : avgCpuRef.current * 0.92 + frameCpuMs * 0.08;

      onFrameStatsRef.current?.({
        backend: "webgpu",
        frameCpuMs,
        avgCpuMs: avgCpuRef.current,
        particleCount: Math.max(0, Math.floor(propsRef.current.particleCount)),
        stepsThisFrame: steps,
        width: propsRef.current.width,
        height: propsRef.current.height,
        dpr: propsRef.current.dpr,
      });

      rafId = requestAnimationFrame(tick);
    };

    lastTimeRef.current = 0;
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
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
    fixedStepSeconds,
  ]);

  return (
    <div
      ref={containerRef}
      className={className}
      data-petals-backend="webgpu"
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
