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
  dpr: d.f32,
});

export const RngStateSchema = d.struct({
  state: d.u32,
});

const uniformsSlot = tgpu.slot<TgpuUniform<typeof SimUniformsSchema>>();
const particlesMutSlot = tgpu.slot<TgpuMutable<d.WgslArray<typeof ParticleSchema>>>();
const particlesRoSlot = tgpu.slot<TgpuReadonly<d.WgslArray<typeof ParticleSchema>>>();
const rngMutSlot = tgpu.slot<TgpuMutable<typeof RngStateSchema>>();
const petalTexSlot = tgpu.slot<TgpuTextureView<d.WgslTexture2d<d.F32>>>();
const petalSamplerSlot = tgpu.slot<TgpuFixedSampler>();

const mulberryStepFn = tgpu.fn([d.u32], d.u32)`(state: u32) -> u32 {
  return state + 0x6d2b79f5u;
}`;

const mulberryFloatFn = tgpu.fn([d.u32], d.f32)`(state: u32) -> f32 {
  var t = (state ^ (state >> 15u)) * (1u | state);
  t = (t + ((t ^ (t >> 7u)) * (61u | t))) ^ t;
  return f32(t ^ (t >> 14u)) / 4294967296.0;
}`;

/**
 * TypeGPU compute shader reproducing `ParticlesBackground_1.js` fixed-240Hz
 * wind + gravity + damping + rotation + wrap-around physics entirely on the GPU.
 *
 * Uses a single sequential workgroup looping `(step, particleIndex)` with a shared
 * Mulberry32 `rng.state` so wrap-around respawns consume the exact same random
 * sequence in the exact same order as `ParticlesBackground_1.js` while keeping
 * CPU frame time O(1).
 */
export const stepPetalsCompute = tgpu.computeFn({
  in: { gid: d.builtin.globalInvocationId },
  workgroupSize: [1],
})`{
    if (in.gid.x != 0u) {
      return;
    }
    let u = uniforms;
    if (u.particleCount == 0u || u.steps == 0u) {
      return;
    }

    let twoPi: f32 = 6.283185307179586;
    let pad: f32 = 40.0;
    let speedPx: f32 = 42.0 * u.speed * u.density;
    let gravity: f32 = 21.6 * u.speed * u.density;
    let windStrength: f32 = 3.6 * u.speed * u.density;
    let damping: f32 = 0.995;
    let dt: f32 = u.dt;
    var rng: u32 = rngBuf.state;

    for (var s: u32 = 0u; s < u.steps; s = s + 1u) {
      for (var idx: u32 = 0u; idx < u.particleCount; idx = idx + 1u) {
        var p = particles[idx];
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
          rng = mulberryStep(rng);
          p.x = mulberryFloat(rng) * u.width;
          rng = mulberryStep(rng);
          p.vy = (mulberryFloat(rng) * 0.6 + 0.4) * speedPx;
          rng = mulberryStep(rng);
          p.vyMax = (mulberryFloat(rng) * 0.35 + 0.85) * speedPx;
          rng = mulberryStep(rng);
          p.vx = (mulberryFloat(rng) - 0.5) * speedPx * 0.08;
          rng = mulberryStep(rng);
          p.windPhase = mulberryFloat(rng) * twoPi;
          p.fade = 0.0;
        }

        particles[idx] = p;
      }
    }

    rngBuf.state = rng;
  }`.$uses({
  uniforms: uniformsSlot,
  particles: particlesMutSlot,
  rngBuf: rngMutSlot,
  mulberryStep: mulberryStepFn,
  mulberryFloat: mulberryFloatFn,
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
    lod: d.f32,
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

    // Exact isotropic mip level for the rotated square (avoids +0.5 LOD blur from
    // screen-space dFdx/dFdy on rotated quads). Paired with 2x2 subpixel sampling
    // in the fragment shader to match Skia's high-quality downscale filter.
    let pixelSize = max(1.0, quadSize * u.dpr);
    let lod = max(0.0, log2(512.0 / (pixelSize * 2.0)));

    return Out(vec4f(ndcX, ndcY, 0.0, 1.0), uvs[in.vertexIndex], alpha, lod);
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
    lod: d.f32,
  },
  out: d.vec4f,
})`{
    let u = uniforms;
    let dx = dpdx(in.uv) * 0.25;
    let dy = dpdy(in.uv) * 0.25;
    let texel = 0.25 * (
      textureSampleLevel(petalTex, petalSampler, in.uv - dx - dy, in.lod) +
      textureSampleLevel(petalTex, petalSampler, in.uv + dx - dy, in.lod) +
      textureSampleLevel(petalTex, petalSampler, in.uv - dx + dy, in.lod) +
      textureSampleLevel(petalTex, petalSampler, in.uv + dx + dy, in.lod)
    );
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

function createRngBuffer(root: TgpuRoot) {
  return root.createBuffer(RngStateSchema).$usage("storage");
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
type RngBuffer = ReturnType<typeof createRngBuffer>;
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
  rngBuffer: RngBuffer;
  rngMut: TgpuMutable<typeof RngStateSchema>;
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
  rngMut: TgpuMutable<typeof RngStateSchema>,
): TgpuComputePipeline {
  return root
    .with(uniformsSlot, uniforms)
    .with(particlesMutSlot, particlesMut)
    .with(rngMutSlot, rngMut)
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
  const pendingImgRef = useRef<HTMLImageElement | null>(null);
  const attachImgRef = useRef<((state: WebGpuState, img: HTMLImageElement) => void) | null>(null);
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
      state.computePipeline = buildComputePipeline(
        state.root,
        state.uniforms,
        nextMut,
        state.rngMut,
      );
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

    const { particles: list, rngState } = initializeParticles(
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
    state.root.device.queue.writeBuffer(
      state.root.unwrap(state.rngBuffer),
      0,
      new Uint32Array([rngState >>> 0]),
    );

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
    f32[11] = p.dpr;

    state.root.device.queue.writeBuffer(
      state.root.unwrap(state.uniforms.buffer),
      0,
      state.uniformRaw,
    );

    const encoder = state.root.createCommandEncoder();
    if (steps > 0 && count > 0) {
      state.computePipeline.with(encoder).dispatchWorkgroups(1);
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
        const rngBuffer = createRngBuffer(root);
        const rngMut = rngBuffer.as("mutable");

        const placeholderTex = createPetalTexture(root, 1, 1, 1);
        placeholderTex.write(new Uint8Array([255, 255, 255, 255]));

        const sampler = root.createSampler({
          magFilter: "linear",
          minFilter: "linear",
          mipmapFilter: "linear",
          addressModeU: "clamp-to-edge",
          addressModeV: "clamp-to-edge",
        });

        const computePipeline = buildComputePipeline(root, uniforms, particlesMut, rngMut);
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
          rngBuffer,
          rngMut,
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

        if (pendingImgRef.current && attachImgRef.current) {
          const pending = pendingImgRef.current;
          pendingImgRef.current = null;
          attachImgRef.current(state, pending);
        }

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
        localState.rngBuffer.destroy();
        localState.uniforms.buffer.destroy();
        localState.root.destroy();
      }
    };
  }, []);

  // Load & upload petal texture as a power-of-two mipmap chain downscaled with
  // Canvas2D imageSmoothingQuality="high" so WebGPU sprite filtering matches
  // Canvas2D drawImage() without NPOT box-filter drift.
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

    const attachImage = (state: WebGpuState, loadedImg: HTMLImageElement) => {
      const mipSize = 512;
      const mipLevelCount = 10; // 512 -> 1
      const nextTex = createPetalTexture(state.root, mipSize, mipSize, mipLevelCount);
      const gpuTex = state.root.unwrap(nextTex);
      const off = document.createElement("canvas");
      for (let level = 0; level < mipLevelCount; level++) {
        const s = Math.max(1, mipSize >> level);
        off.width = s;
        off.height = s;
        const ctx2d = off.getContext("2d");
        if (ctx2d) {
          ctx2d.imageSmoothingEnabled = true;
          ctx2d.imageSmoothingQuality = "high";
          ctx2d.clearRect(0, 0, s, s);
          ctx2d.drawImage(loadedImg, 0, 0, s, s);
          state.root.device.queue.copyExternalImageToTexture(
            { source: off },
            { texture: gpuTex, mipLevel: level, premultipliedAlpha: true },
            [s, s],
          );
        }
      }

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

      renderOnce(state, 0, accumulatorRef.current / FIXED_DT);
      containerRef.current?.setAttribute("data-petals-ready", "true");
    };
    attachImgRef.current = attachImage;

    const img = new Image();
    img.crossOrigin = "anonymous";
    let started = false;
    const handleLoaded = () => {
      if (cancelled || started) return;
      started = true;
      const state = gpuRef.current;
      if (!state) {
        pendingImgRef.current = img;
        return;
      }
      attachImage(state, img);
    };
    img.onload = handleLoaded;
    img.onerror = () => {
      if (gpuRef.current) gpuRef.current.hasPetal = false;
    };
    img.src = src;
    if (img.complete && img.naturalWidth > 0) {
      handleLoaded();
    }

    return () => {
      cancelled = true;
      if (pendingImgRef.current === img) {
        pendingImgRef.current = null;
      }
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
