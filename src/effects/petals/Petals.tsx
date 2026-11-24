import { useCallback, useState } from "react";
import { PetalsCanvas2D } from "./PetalsCanvas2D";
import { PetalsWebGPU } from "./PetalsWebGPU";
import type { PetalsProps } from "./types";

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
 * Automatically selects the TypeGPU/WebGPU implementation when `navigator.gpu`
 * is available and falls back cleanly to the faithful Canvas2D port otherwise
 * (or if adapter/device creation fails).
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
      <PetalsWebGPU
        {...rest}
        renderer="webgpu"
        onBackendChange={onBackendChange}
        onFallback={handleFallback}
      />
    );
  }

  return <PetalsCanvas2D {...rest} renderer="canvas2d" onBackendChange={onBackendChange} />;
}

export default Petals;
