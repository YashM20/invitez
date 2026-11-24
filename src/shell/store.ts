import { create } from "zustand";

export interface ShellState {
  muted: boolean;
  reducedMotionOverride: "system" | "reduce" | "no-preference";
  lastViewedSlug: string | null;
  setMuted: (muted: boolean) => void;
  toggleMuted: () => void;
  setReducedMotionOverride: (mode: "system" | "reduce" | "no-preference") => void;
  setLastViewedSlug: (slug: string | null) => void;
}

export const useShellStore = create<ShellState>((set) => ({
  muted: false,
  reducedMotionOverride: "system",
  lastViewedSlug: null,
  setMuted: (muted) => set({ muted }),
  toggleMuted: () => set((s) => ({ muted: !s.muted })),
  setReducedMotionOverride: (reducedMotionOverride) => set({ reducedMotionOverride }),
  setLastViewedSlug: (lastViewedSlug) => set({ lastViewedSlug }),
}));
