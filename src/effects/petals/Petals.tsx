import { lazy, Suspense, useCallback, useState } from "react";
import { PetalsCanvas2D } from "./PetalsCanvas2D";
import { PETALS_DEFAULTS } from "./types";
import type { PetalsProps } from "./types";

const LazyPetalsWebGPU = lazy(() =>
  import("./PetalsWebGPU").then((m) => ({ default: m.PetalsWebGPU })),
);

function hasWebGpuApi(): boolean {
  return (
    typeof navigator !== "undefined" &&
    "gpu" in navigator &&
    Boolean((navigator as Navigator & { gpu?: unknown }).gpu)
  );
}

/**
 * Drop-in replacement for Framer's `ParticlesBackground_1.js`
 * (used by `city-3`, `raabta-2`, and `meenaya-2`).
 *
 * Automatically lazy-loads the TypeGPU/WebGPU implementation when `navigator.gpu`
 * is available (so non-WebGPU browsers and non-petal routes never pay for TypeGPU)
 * and falls back cleanly to `PetalsCanvas2D` (verified 0.0000/255 bit-identical to
 * `ParticlesBackground_1.js`, plus reduced-motion, off-screen and hidden-tab pause).
 */
export function Petals(props: PetalsProps) {
  const { renderer = "auto", onBackendChange, ...rest } = props;
  const [fallbackReason, setFallbackReason] = useState<string | null>(null);

  const handleFallback = useCallback(
    (reason: string) => {
      if (import.meta.env.DEV) {
        console.warn(`[effects/petals] Falling back to Canvas2D: ${reason}`);
      }
      setFallbackReason(reason);
      onBackendChange?.("canvas2d", reason);
    },
    [onBackendChange],
  );

  const useWebGpu =
    renderer === "webgpu" || (renderer === "auto" && hasWebGpuApi() && fallbackReason === null);

  if (useWebGpu) {
    return (
      <Suspense
        fallback={
          <div
            className={rest.className}
            style={{
              width: "100%",
              height: "100%",
              backgroundColor: rest.backgroundColor ?? PETALS_DEFAULTS.backgroundColor,
              position: "relative",
              overflow: "hidden",
              ...rest.style,
            }}
          />
        }
      >
        <LazyPetalsWebGPU
          {...rest}
          renderer="webgpu"
          onBackendChange={onBackendChange}
          onFallback={handleFallback}
        />
      </Suspense>
    );
  }

  return <PetalsCanvas2D {...rest} renderer="canvas2d" onBackendChange={onBackendChange} />;
}

export default Petals;
