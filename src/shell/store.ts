import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { createJSONStorage, persist, type StateStorage } from "zustand/middleware";

export type ReducedMotionOverride = "system" | "reduce" | "no-preference";

export interface ShellState {
  /** Global music mute preference read by the shell controls and template Audio modules. */
  muted: boolean;
  /** Motion preference override: follows OS setting by default. */
  reducedMotionOverride: ReducedMotionOverride;
  /** Most recently opened template slug, or null if none yet. */
  lastViewed: string | null;
  /** Back-compat alias kept in sync with `lastViewed`. */
  lastViewedSlug: string | null;
  setMuted: (muted: boolean) => void;
  toggleMuted: () => void;
  setReducedMotionOverride: (mode: ReducedMotionOverride) => void;
  setLastViewed: (slug: string | null) => void;
  setLastViewedSlug: (slug: string | null) => void;
}

const STORAGE_KEY = "invitez-shell-v1";

const safeLocalStorage: StateStorage = {
  getItem: (name) => {
    try {
      return typeof window !== "undefined" ? window.localStorage.getItem(name) : null;
    } catch {
      return null;
    }
  },
  setItem: (name, value) => {
    try {
      if (typeof window !== "undefined") {
        window.localStorage.setItem(name, value);
      }
    } catch {
      // Ignore storage quota or private-browsing errors.
    }
  },
  removeItem: (name) => {
    try {
      if (typeof window !== "undefined") {
        window.localStorage.removeItem(name);
      }
    } catch {
      // Ignore storage errors.
    }
  },
};

export const useShellStore = create<ShellState>()(
  persist(
    (set) => ({
      muted: false,
      reducedMotionOverride: "system",
      lastViewed: null,
      lastViewedSlug: null,
      setMuted: (muted) => set({ muted }),
      toggleMuted: () => set((s) => ({ muted: !s.muted })),
      setReducedMotionOverride: (reducedMotionOverride) => set({ reducedMotionOverride }),
      setLastViewed: (slug) => set({ lastViewed: slug, lastViewedSlug: slug }),
      setLastViewedSlug: (slug) => set({ lastViewed: slug, lastViewedSlug: slug }),
    }),
    {
      name: STORAGE_KEY,
      version: 1,
      storage: createJSONStorage(() => safeLocalStorage),
      partialize: (state) => ({
        muted: state.muted,
        reducedMotionOverride: state.reducedMotionOverride,
        lastViewed: state.lastViewed,
      }),
      merge: (persisted, current) => {
        const saved = (persisted ?? {}) as Partial<
          Pick<ShellState, "muted" | "reducedMotionOverride" | "lastViewed">
        >;
        const lastViewed = typeof saved.lastViewed === "string" ? saved.lastViewed : null;
        const reducedMotionOverride: ReducedMotionOverride =
          saved.reducedMotionOverride === "reduce" ||
          saved.reducedMotionOverride === "no-preference"
            ? saved.reducedMotionOverride
            : "system";
        return {
          ...current,
          muted: Boolean(saved.muted),
          reducedMotionOverride,
          lastViewed,
          lastViewedSlug: lastViewed,
        };
      },
    },
  ),
);

/** Imperative getter for non-React consumers (e.g., ported Framer Audio module). */
export function getShellMuted(): boolean {
  return useShellStore.getState().muted;
}

/**
 * Subscribe to changes in the global `muted` flag.
 * Returns an unsubscribe function. Only invokes `listener` when `muted` changes.
 */
export function subscribeShellMuted(listener: (muted: boolean) => void): () => void {
  let prev = useShellStore.getState().muted;
  return useShellStore.subscribe((state) => {
    if (state.muted !== prev) {
      prev = state.muted;
      listener(state.muted);
    }
  });
}

function subscribeSystemReducedMotion(onChange: () => void): () => void {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return () => {};
  }
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getSystemReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Resolves the effective reduced-motion boolean from the shell override + OS preference. */
export function useEffectiveReducedMotion(): boolean {
  const override = useShellStore((s) => s.reducedMotionOverride);
  const systemReduced = useSyncExternalStore(
    subscribeSystemReducedMotion,
    getSystemReducedMotion,
    () => false,
  );

  if (override === "reduce") return true;
  if (override === "no-preference") return false;
  return systemReduced;
}

/** Maps `reducedMotionOverride` to motion.dev `<MotionConfig reducedMotion>` values. */
export function useMotionConfigMode(): "user" | "always" | "never" {
  const override = useShellStore((s) => s.reducedMotionOverride);
  if (override === "reduce") return "always";
  if (override === "no-preference") return "never";
  return "user";
}
