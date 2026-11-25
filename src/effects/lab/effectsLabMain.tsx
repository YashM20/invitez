import { StrictMode, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import OriginalParticlesBackground from "../../framer-modules/MnfhkIzEcWbqzF6xebdT/KXrP59bbglegHutOqJNb/ParticlesBackground_1.js";
import { PetalsCanvas2D, PetalsWebGPU, TEMPLATE_PETALS_PRESET } from "../petals";
import type { PetalsFrameStats } from "../petals";

/**
 * Generates an inline rose-petal PNG data URL via an offscreen canvas so the
 * standalone harness works offline without committing copyrighted assets or
 * importing from `research/`.
 */
function createSyntheticPetalDataUrl(): string {
  const size = 256;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  if (!ctx) return "";

  ctx.clearRect(0, 0, size, size);
  ctx.save();
  ctx.translate(size / 2, size / 2);
  ctx.rotate(-0.35);

  const grad = ctx.createRadialGradient(-18, -24, 10, 0, 0, 110);
  grad.addColorStop(0, "rgba(255, 198, 210, 0.96)");
  grad.addColorStop(0.5, "rgba(218, 62, 92, 0.95)");
  grad.addColorStop(1, "rgba(128, 18, 42, 0.92)");

  ctx.beginPath();
  ctx.moveTo(0, -102);
  ctx.bezierCurveTo(78, -96, 106, -8, 68, 72);
  ctx.bezierCurveTo(38, 112, -32, 108, -68, 64);
  ctx.bezierCurveTo(-104, 16, -86, -84, 0, -102);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  // Subtle petal highlight vein
  ctx.strokeStyle = "rgba(255, 224, 232, 0.35)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 82);
  ctx.quadraticCurveTo(-8, -8, 4, -84);
  ctx.stroke();

  ctx.restore();
  return c.toDataURL("image/png");
}

interface ParityResult {
  meanAbsDiff: number;
  pctOver4: number;
  pctOver16: number;
  width: number;
  height: number;
}

interface LabBenchApi {
  getStats: () => {
    canvas2d: number[];
    webgpu: number[];
    gpuAvailable: boolean;
    gpuError: string | null;
  };
  measureParity: () => ParityResult | null;
}

declare global {
  interface Window {
    __effectsLab?: LabBenchApi;
  }
}

function parseQueryParams() {
  const q = new URLSearchParams(window.location.search);
  const mode = (q.get("mode") ?? "compare") as "compare" | "canvas2d" | "webgpu" | "orig-parity";
  const renderer = (q.get("renderer") ?? "original") as "original" | "canvas2d" | "webgpu";
  const count = Number(q.get("count") ?? TEMPLATE_PETALS_PRESET.particleCount);
  const seedRaw = q.get("seed");
  const seed = seedRaw !== null ? Number(seedRaw) : 42;
  const fixedDt = q.get("fixedDt") === "1" ? 1 / 60 : undefined;
  const paused = q.get("paused") === "1";
  const initialSteps = Number(q.get("steps") ?? 0);
  const width = Number(q.get("w") ?? 600);
  const height = Number(q.get("h") ?? 480);
  const petalUrl = q.get("petal") ?? "";
  return {
    mode,
    renderer,
    count: Number.isFinite(count) && count > 0 ? count : 60,
    seed: Number.isFinite(seed) ? seed : 42,
    fixedDt,
    paused,
    initialSteps: Number.isFinite(initialSteps) && initialSteps > 0 ? initialSteps : 0,
    width: Number.isFinite(width) && width > 64 ? width : 600,
    height: Number.isFinite(height) && height > 64 ? height : 480,
    petalUrl,
  };
}

/**
 * Isolated single-renderer parity harness used by Playwright fixed-clock tests:
 * renders ORIGINAL ParticlesBackground_1.js, PetalsCanvas2D, or PetalsWebGPU
 * with exact template props in an isolated full-size box (no lab chrome).
 */
function OrigParityStage({ initial }: { initial: ReturnType<typeof parseQueryParams> }) {
  const [gpuError, setGpuError] = useState<string | null>(null);
  const [backend, setBackend] = useState<string>(initial.renderer);
  const samplesRef = useRef<number[]>([]);

  // Reset the Mulberry32 init script right before mount so Vite/React bootstrap
  // Math.random() calls don't offset Original's stream relative to `initial.seed`.
  const didResetRef = useRef(false);
  if (!didResetRef.current) {
    didResetRef.current = true;
    const w = window as unknown as { __resetMulberry?: (s: number) => void };
    w.__resetMulberry?.(initial.seed);
  }

  const petalSrc = useMemo(
    () => initial.petalUrl || "/t/city-3/images/0TbeToJpZ0axXLhIwO9c4AInc8.webp",
    [initial.petalUrl],
  );
  const petalImage = useMemo(
    () => ({ src: petalSrc, alt: "", pixelWidth: 925, pixelHeight: 1005 }),
    [petalSrc],
  );

  const handleStats = useCallback((s: PetalsFrameStats) => {
    samplesRef.current.push(s.frameCpuMs);
    if (samplesRef.current.length > 500) samplesRef.current.shift();
  }, []);

  useEffect(() => {
    window.__effectsLab = {
      getStats: () => ({
        canvas2d: initial.renderer === "canvas2d" ? [...samplesRef.current] : [],
        webgpu: initial.renderer === "webgpu" ? [...samplesRef.current] : [],
        gpuAvailable: typeof navigator !== "undefined" && "gpu" in navigator,
        gpuError,
      }),
      measureParity: () => null,
    };
    return () => {
      delete window.__effectsLab;
    };
  }, [gpuError, initial.renderer]);

  const templateProps = {
    particleCount: initial.count,
    particleSize: TEMPLATE_PETALS_PRESET.particleSize,
    speed: TEMPLATE_PETALS_PRESET.speed,
    rotationSpeed: TEMPLATE_PETALS_PRESET.rotationSpeed,
    fadeDuration: TEMPLATE_PETALS_PRESET.fadeDuration,
    density: TEMPLATE_PETALS_PRESET.density,
    backgroundColor: TEMPLATE_PETALS_PRESET.backgroundColor,
    petalImage,
    style: { width: "100%", height: "100%" } as const,
  };

  return (
    <div
      id="parity-stage"
      data-renderer={backend}
      data-gpu-error={gpuError ?? ""}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: initial.width,
        height: initial.height,
        background: "linear-gradient(180deg, #274862 0%, #6d5247 100%)",
        overflow: "hidden",
      }}
    >
      {initial.renderer === "original" && <OriginalParticlesBackground {...templateProps} />}
      {initial.renderer === "canvas2d" && (
        <PetalsCanvas2D
          {...templateProps}
          seed={initial.seed}
          onBackendChange={(b) => setBackend(b)}
          onFrameStats={handleStats}
        />
      )}
      {initial.renderer === "webgpu" && (
        <PetalsWebGPU
          {...templateProps}
          seed={initial.seed}
          onBackendChange={(b) => setBackend(b)}
          onFrameStats={handleStats}
          onFallback={(r) => setGpuError(r)}
        />
      )}
    </div>
  );
}

function EffectsLabApp() {
  const initial = useMemo(parseQueryParams, []);
  if (initial.mode === "orig-parity") {
    return <OrigParityStage initial={initial} />;
  }
  return <EffectsLabInteractive initial={initial} />;
}

function EffectsLabInteractive({ initial }: { initial: ReturnType<typeof parseQueryParams> }) {
  const [mode, setMode] = useState<"compare" | "canvas2d" | "webgpu">(
    initial.mode === "orig-parity" ? "compare" : initial.mode,
  );
  const [particleCount, setParticleCount] = useState(initial.count);
  const [seed, setSeed] = useState(initial.seed);
  const [paused, setPaused] = useState(initial.paused);
  const [lockStep, setLockStep] = useState(initial.fixedDt !== undefined);
  const [gpuError, setGpuError] = useState<string | null>(null);
  const [c2dStats, setC2dStats] = useState<PetalsFrameStats | null>(null);
  const [gpuStats, setGpuStats] = useState<PetalsFrameStats | null>(null);
  const [parity, setParity] = useState<ParityResult | null>(null);

  const c2dBoxRef = useRef<HTMLDivElement>(null);
  const gpuBoxRef = useRef<HTMLDivElement>(null);
  const c2dSamplesRef = useRef<number[]>([]);
  const gpuSamplesRef = useRef<number[]>([]);

  const petalSrc = useMemo(
    () => initial.petalUrl || createSyntheticPetalDataUrl(),
    [initial.petalUrl],
  );
  const petalImage = useMemo(() => ({ src: petalSrc, alt: "Rose petal" }), [petalSrc]);

  const handleC2dStats = useCallback((s: PetalsFrameStats) => {
    c2dSamplesRef.current.push(s.frameCpuMs);
    if (c2dSamplesRef.current.length > 300) c2dSamplesRef.current.shift();
    if (c2dSamplesRef.current.length % 10 === 0) setC2dStats(s);
  }, []);

  const handleGpuStats = useCallback((s: PetalsFrameStats) => {
    gpuSamplesRef.current.push(s.frameCpuMs);
    if (gpuSamplesRef.current.length > 300) gpuSamplesRef.current.shift();
    if (gpuSamplesRef.current.length % 10 === 0) setGpuStats(s);
  }, []);

  const measureParity = useCallback((): ParityResult | null => {
    const c1 = c2dBoxRef.current?.querySelector("canvas");
    const c2 = gpuBoxRef.current?.querySelector("canvas");
    if (!c1 || !c2 || c1.width === 0 || c2.width === 0) return null;

    const w = Math.min(c1.width, c2.width);
    const h = Math.min(c1.height, c2.height);
    const tmp1 = document.createElement("canvas");
    const tmp2 = document.createElement("canvas");
    tmp1.width = tmp2.width = w;
    tmp1.height = tmp2.height = h;
    const ctx1 = tmp1.getContext("2d", { willReadFrequently: true });
    const ctx2 = tmp2.getContext("2d", { willReadFrequently: true });
    if (!ctx1 || !ctx2) return null;

    ctx1.drawImage(c1, 0, 0, w, h);
    ctx2.drawImage(c2, 0, 0, w, h);

    const d1 = ctx1.getImageData(0, 0, w, h).data;
    const d2 = ctx2.getImageData(0, 0, w, h).data;
    const pixels = w * h;
    let sumAbs = 0;
    let over4 = 0;
    let over16 = 0;

    for (let i = 0; i < d1.length; i += 4) {
      const dr = Math.abs(d1[i]! - d2[i]!);
      const dg = Math.abs(d1[i + 1]! - d2[i + 1]!);
      const db = Math.abs(d1[i + 2]! - d2[i + 2]!);
      const da = Math.abs(d1[i + 3]! - d2[i + 3]!);
      const maxCh = Math.max(dr, dg, db, da);
      sumAbs += (dr + dg + db + da) / 4;
      if (maxCh > 4) over4++;
      if (maxCh > 16) over16++;
    }

    const res: ParityResult = {
      meanAbsDiff: sumAbs / pixels,
      pctOver4: (over4 / pixels) * 100,
      pctOver16: (over16 / pixels) * 100,
      width: w,
      height: h,
    };
    setParity(res);
    return res;
  }, []);

  useEffect(() => {
    window.__effectsLab = {
      getStats: () => ({
        canvas2d: [...c2dSamplesRef.current],
        webgpu: [...gpuSamplesRef.current],
        gpuAvailable: typeof navigator !== "undefined" && "gpu" in navigator,
        gpuError,
      }),
      measureParity,
    };
    return () => {
      delete window.__effectsLab;
    };
  }, [gpuError, measureParity]);

  const sharedProps = {
    particleCount,
    particleSize: TEMPLATE_PETALS_PRESET.particleSize,
    speed: TEMPLATE_PETALS_PRESET.speed,
    rotationSpeed: TEMPLATE_PETALS_PRESET.rotationSpeed,
    fadeDuration: TEMPLATE_PETALS_PRESET.fadeDuration,
    density: TEMPLATE_PETALS_PRESET.density,
    backgroundColor: "rgba(0, 0, 0, 0)",
    petalImage,
    seed,
    paused,
    initialSteps: initial.initialSteps,
    fixedStepSeconds: lockStep ? 1 / 60 : undefined,
  };

  const resetSamples = () => {
    c2dSamplesRef.current = [];
    gpuSamplesRef.current = [];
    setParity(null);
  };

  return (
    <div style={{ maxWidth: 1280, margin: "0 auto" }}>
      <header
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 12,
          alignItems: "center",
          marginBottom: 16,
          paddingBottom: 12,
          borderBottom: "1px solid #2b2a27",
        }}
      >
        <strong style={{ fontSize: 16, marginRight: 8 }}>
          Effects Lab — Petals (ParticlesBackground_1)
        </strong>

        <label>
          Mode:{" "}
          <select
            value={mode}
            onChange={(e) => {
              resetSamples();
              setMode(e.target.value as "compare" | "canvas2d" | "webgpu");
            }}
          >
            <option value="compare">Side-by-side</option>
            <option value="canvas2d">Canvas2D only</option>
            <option value="webgpu">TypeGPU/WebGPU only</option>
          </select>
        </label>

        <label>
          Petals:{" "}
          <select
            value={particleCount}
            onChange={(e) => {
              resetSamples();
              setParticleCount(Number(e.target.value));
            }}
          >
            <option value={30}>30 (Phone preset)</option>
            <option value={60}>60 (Desktop preset)</option>
            <option value={250}>250</option>
            <option value={1000}>1000 (Stress)</option>
            <option value={2500}>2500 (Heavy stress)</option>
          </select>
        </label>

        <label>
          <input
            type="checkbox"
            checked={lockStep}
            onChange={(e) => {
              resetSamples();
              setLockStep(e.target.checked);
            }}
          />{" "}
          Lock 1/60s dt (parity)
        </label>

        <button type="button" onClick={() => setPaused((p) => !p)}>
          {paused ? "Resume" : "Pause"}
        </button>

        <button
          type="button"
          onClick={() => {
            resetSamples();
            setSeed((s) => s + 1);
          }}
        >
          Reseed ({seed})
        </button>

        {mode === "compare" && (
          <button type="button" onClick={measureParity}>
            Measure pixel parity
          </button>
        )}
      </header>

      {parity && (
        <div
          style={{
            marginBottom: 12,
            padding: "8px 12px",
            background: "#1f1e1b",
            border: "1px solid #35332d",
            borderRadius: 8,
            fontSize: 13,
          }}
        >
          Parity ({parity.width}×{parity.height}): meanAbsDiff ={" "}
          <strong>{parity.meanAbsDiff.toFixed(3)}/255</strong> · pixels &gt;4/255 ={" "}
          <strong>{parity.pctOver4.toFixed(2)}%</strong> · pixels &gt;16/255 ={" "}
          <strong>{parity.pctOver16.toFixed(2)}%</strong>
        </div>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: mode === "compare" ? "1fr 1fr" : "1fr",
          gap: 16,
        }}
      >
        {(mode === "compare" || mode === "canvas2d") && (
          <section>
            <div style={{ marginBottom: 6, fontSize: 13, color: "#c9c4b8" }}>
              <strong>Canvas2D</strong>{" "}
              {c2dStats &&
                `· avg CPU ${c2dStats.avgCpuMs.toFixed(3)} ms · last ${c2dStats.frameCpuMs.toFixed(3)} ms · ${c2dStats.width}×${c2dStats.height}@${c2dStats.dpr}x`}
            </div>
            <div
              ref={c2dBoxRef}
              style={{
                width: initial.width,
                height: initial.height,
                maxWidth: "100%",
                background: "linear-gradient(180deg, #274862 0%, #6d5247 100%)",
                border: "1px solid #35332d",
                borderRadius: 8,
                overflow: "hidden",
              }}
            >
              <PetalsCanvas2D {...sharedProps} onFrameStats={handleC2dStats} />
            </div>
          </section>
        )}

        {(mode === "compare" || mode === "webgpu") && (
          <section>
            <div style={{ marginBottom: 6, fontSize: 13, color: "#c9c4b8" }}>
              <strong>TypeGPU / WebGPU</strong>{" "}
              {gpuError ? (
                <span style={{ color: "#ff8c7a" }}>· fallback: {gpuError}</span>
              ) : (
                gpuStats &&
                `· avg CPU ${gpuStats.avgCpuMs.toFixed(3)} ms · last ${gpuStats.frameCpuMs.toFixed(3)} ms · ${gpuStats.width}×${gpuStats.height}@${gpuStats.dpr}x`
              )}
            </div>
            <div
              ref={gpuBoxRef}
              style={{
                width: initial.width,
                height: initial.height,
                maxWidth: "100%",
                background: "linear-gradient(180deg, #274862 0%, #6d5247 100%)",
                border: "1px solid #35332d",
                borderRadius: 8,
                overflow: "hidden",
              }}
            >
              <PetalsWebGPU
                {...sharedProps}
                onFrameStats={handleGpuStats}
                onFallback={(reason) => setGpuError(reason)}
              />
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

const rootEl = document.getElementById("root");
if (rootEl) {
  const isOrigParity = new URLSearchParams(window.location.search).get("mode") === "orig-parity";
  createRoot(rootEl).render(
    isOrigParity ? (
      <EffectsLabApp />
    ) : (
      <StrictMode>
        <EffectsLabApp />
      </StrictMode>
    ),
  );
}
