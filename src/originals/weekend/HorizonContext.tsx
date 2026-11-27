/**
 * Live Horizon state for Weekend: coordinates the ambient day-to-night light ("morning" | "golden"
 * | "evening") across the hero, floating dock, and scroll-tracked events.
 *
 * - Manual selection locks the horizon so scroll never fights the guest's choice.
 * - Clicking "Reset" (or choosing Auto) re-enables gentle scroll-follow across gatherings.
 */
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { HorizonPhase } from "./config";
import { PHASES } from "./horizon";

function initialPhase(): HorizonPhase {
  if (typeof window === "undefined") return "morning";
  const q = new URLSearchParams(window.location.search).get("horizon");
  if (q && (PHASES as readonly string[]).includes(q)) return q as HorizonPhase;
  return "morning";
}

export interface HorizonContextValue {
  phase: HorizonPhase;
  /** True when the guest manually selected a light mode; disables scroll-follow until reset. */
  locked: boolean;
  /** Manual user tap: sets the horizon and locks out scroll-follow. */
  selectPhase: (next: HorizonPhase) => void;
  /** Called by scroll-tracked sections; ignored while manually locked. */
  followPhase: (next: HorizonPhase) => void;
  /** Re-enables scroll-follow mode. */
  unlockFollow: () => void;
}

const HorizonContext = createContext<HorizonContextValue | null>(null);

export function HorizonProvider({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<HorizonPhase>(initialPhase);
  const [locked, setLocked] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return new URLSearchParams(window.location.search).has("horizon");
  });

  const selectPhase = useCallback((next: HorizonPhase) => {
    setPhase(next);
    setLocked(true);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("horizon", next);
      window.history.replaceState(null, "", url);
    }
  }, []);

  const lockedRef = useRef(locked);
  lockedRef.current = locked;

  const followPhase = useCallback((next: HorizonPhase) => {
    if (!lockedRef.current) setPhase(next);
  }, []);

  const unlockFollow = useCallback(() => {
    setLocked(false);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.delete("horizon");
      window.history.replaceState(null, "", url);
    }
  }, []);

  const value = useMemo<HorizonContextValue>(
    () => ({ phase, locked, selectPhase, followPhase, unlockFollow }),
    [phase, locked, selectPhase, followPhase, unlockFollow],
  );

  return <HorizonContext.Provider value={value}>{children}</HorizonContext.Provider>;
}

export function useHorizon(): HorizonContextValue {
  const ctx = useContext(HorizonContext);
  if (!ctx) throw new Error("[weekend] useHorizon() must be used inside <HorizonProvider>");
  return ctx;
}
