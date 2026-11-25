import {
  animate,
  frame,
  isMotionValue,
  motionValue,
  scroll,
  transform,
  useMotionValue,
  usePresence,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
  type Transition,
} from "motion/react";
import React, { forwardRef, useEffect, useMemo, useRef, type CSSProperties } from "react";
import { mergeRefs } from "./breakpoints";

type ChannelKey =
  | "opacity"
  | "scale"
  | "x"
  | "y"
  | "rotate"
  | "rotateX"
  | "rotateY"
  | "skewX"
  | "skewY"
  | "transformPerspective";

const CHANNEL_DEFAULTS: Record<ChannelKey, number> = {
  opacity: 1,
  scale: 1,
  x: 0,
  y: 0,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  skewX: 0,
  skewY: 0,
  transformPerspective: 0,
};

const CHANNEL_KEYS = Object.keys(CHANNEL_DEFAULTS) as ChannelKey[];

type ChannelValues = Record<ChannelKey, MotionValue<number>>;
type TargetObject = Partial<Record<ChannelKey, number>> & { transition?: Transition };

function useChannelValues(initial?: Partial<Record<ChannelKey, number>>): ChannelValues {
  const opacity = useMotionValue(initial?.opacity ?? 1);
  const scale = useMotionValue(initial?.scale ?? 1);
  const x = useMotionValue(initial?.x ?? 0);
  const y = useMotionValue(initial?.y ?? 0);
  const rotate = useMotionValue(initial?.rotate ?? 0);
  const rotateX = useMotionValue(initial?.rotateX ?? 0);
  const rotateY = useMotionValue(initial?.rotateY ?? 0);
  const skewX = useMotionValue(initial?.skewX ?? 0);
  const skewY = useMotionValue(initial?.skewY ?? 0);
  const transformPerspective = useMotionValue(initial?.transformPerspective ?? 0);

  return useMemo(
    () => ({
      opacity,
      scale,
      x,
      y,
      rotate,
      rotateX,
      rotateY,
      skewX,
      skewY,
      transformPerspective,
    }),
    [opacity, scale, x, y, rotate, rotateX, rotateY, skewX, skewY, transformPerspective],
  );
}

function mulNumbers(values: number[]): number {
  let acc = 1;
  for (let i = 0; i < values.length; i++) acc *= values[i];
  return acc;
}

function sumNumbers(values: number[]): number {
  let acc = 0;
  for (let i = 0; i < values.length; i++) acc += values[i];
  return acc;
}

function normalizeTarget(raw?: TargetObject): Record<ChannelKey, number> {
  const out = { ...CHANNEL_DEFAULTS };
  if (!raw || typeof raw !== "object") return out;
  for (const key of CHANNEL_KEYS) {
    const val = raw[key];
    if (typeof val === "number") {
      out[key] = val;
    }
  }
  return out;
}

function getDocumentOffsetTop(el: HTMLElement): number {
  let top = 0;
  let cur: HTMLElement | null = el;
  while (cur && cur !== document.documentElement) {
    top += cur.offsetTop;
    cur = cur.offsetParent as HTMLElement | null;
  }
  return top;
}

function animateChannels(
  values: ChannelValues,
  target: TargetObject | undefined,
  fallbackTransition: Transition | undefined,
  reducedMotion: boolean,
): Array<{ stop: () => void }> {
  const controls: Array<{ stop: () => void }> = [];
  const norm = normalizeTarget(target);
  const transition = target?.transition ?? fallbackTransition;

  for (const key of CHANNEL_KEYS) {
    if (reducedMotion && key !== "opacity") {
      values[key].set(CHANNEL_DEFAULTS[key]);
      continue;
    }
    const nextVal = norm[key];
    if (values[key].get() === nextVal) continue;
    const ctrl = animate(values[key], nextVal, {
      ...(transition as Record<string, unknown>),
      ...(key === "scale" ? { restDelta: 0.001 } : {}),
    });
    controls.push(ctrl);
  }
  return controls;
}

// --- Prop partitioning (`vu` in API.md) ---
interface ParallaxConfig {
  parallaxTransformEnabled?: boolean;
  speed?: number;
  offset?: number;
  adjustPosition?: boolean;
}

interface StyleAppearConfig {
  styleAppearEffectEnabled?: boolean;
  enter?: TargetObject;
  animate?: TargetObject;
  exit?: TargetObject;
  animateOnce?: boolean;
  threshold?: number;
  targets?: Array<{ ref?: React.RefObject<HTMLElement | null>; offset?: number }>;
  scrollDirection?: { direction: "up" | "down"; target: TargetObject };
}

interface StyleTransformConfig {
  styleTransformEffectEnabled?: boolean;
  transformTrigger?: "onScrollTarget" | "onInView" | "onScroll";
  transformTargets?: Array<{
    ref?: React.RefObject<HTMLElement | null>;
    offset?: number;
    target: TargetObject;
  }>;
  transformViewportThreshold?: number;
  spring?: Transition;
}

interface LoopConfig {
  loopEffectEnabled?: boolean;
  loop?: TargetObject;
  loopTransition?: Transition;
  loopRepeatType?: "loop" | "mirror";
  loopRepeatDelay?: number;
  loopPauseOffscreen?: boolean;
}

interface PresenceConfig {
  presenceInitial?: TargetObject;
  presenceAnimate?: TargetObject;
  presenceExit?: TargetObject;
}

function partitionFXProps(props: Record<string, unknown>) {
  const parallax: ParallaxConfig = {};
  const styleAppear: StyleAppearConfig = {};
  const styleTransform: StyleTransformConfig = {};
  const loop: LoopConfig = {};
  const presence: PresenceConfig = {};
  const forwardedProps: Record<string, unknown> = {};

  for (const [k, v] of Object.entries(props)) {
    if (k.startsWith("__framer__")) {
      const sub = k.slice(10);
      if (
        sub === "speed" ||
        sub === "parallaxTransformEnabled" ||
        sub === "offset" ||
        sub === "adjustPosition"
      ) {
        (parallax as Record<string, unknown>)[sub] = v;
      } else if (
        sub === "styleAppearEffectEnabled" ||
        sub === "enter" ||
        sub === "animate" ||
        sub === "exit" ||
        sub === "animateOnce" ||
        sub === "threshold" ||
        sub === "targets" ||
        sub === "scrollDirection"
      ) {
        (styleAppear as Record<string, unknown>)[sub] = v;
      } else if (
        sub === "styleTransformEffectEnabled" ||
        sub === "transformTrigger" ||
        sub === "transformTargets" ||
        sub === "transformViewportThreshold" ||
        sub === "spring"
      ) {
        (styleTransform as Record<string, unknown>)[sub] = v;
      } else if (
        sub === "loopEffectEnabled" ||
        sub === "loop" ||
        sub === "loopTransition" ||
        sub === "loopRepeatType" ||
        sub === "loopRepeatDelay" ||
        sub === "loopPauseOffscreen"
      ) {
        (loop as Record<string, unknown>)[sub] = v;
      } else if (sub === "presenceInitial" || sub === "presenceAnimate" || sub === "presenceExit") {
        (presence as Record<string, unknown>)[sub] = v;
      }
    } else if (
      k === "__targetOpacity" ||
      k === "__perspectiveFX" ||
      k === "__smartComponentFX" ||
      k === "__withFX"
    ) {
      // handled directly by withFX
    } else {
      forwardedProps[k] = v;
    }
  }

  // Implicit enable rules (API.md §2)
  if (!("parallaxTransformEnabled" in parallax) && "speed" in parallax) {
    parallax.parallaxTransformEnabled = true;
  }
  if (!("styleAppearEffectEnabled" in styleAppear) && "animateOnce" in styleAppear) {
    styleAppear.styleAppearEffectEnabled = true;
  }

  return { parallax, styleAppear, styleTransform, loop, presence, forwardedProps };
}

// --- 2A. Parallax ---
function useParallaxFX(
  cfg: ParallaxConfig,
  elRef: React.RefObject<HTMLElement | null>,
  reducedMotion: boolean,
  baseVisibility?: CSSProperties["visibility"],
) {
  const enabled = Boolean(cfg.parallaxTransformEnabled) && !reducedMotion;
  const speed = cfg.speed ?? 100;
  const offset = cfg.offset ?? 0;
  const adjustPosition = Boolean(cfg.adjustPosition);

  const { scrollY } = useScroll();
  const initialTopRef = useRef<number | null>(null);
  const visibilityMV = useMotionValue<string>(
    enabled && adjustPosition ? "hidden" : (baseVisibility ?? "initial"),
  );
  const y = useMotionValue(0);

  useEffect(() => {
    if (!enabled) {
      y.set(0);
      visibilityMV.set(baseVisibility ?? "initial");
      return;
    }

    const factor = speed / 100 - 1;
    const update = (sy: number) => {
      const initTop = initialTopRef.current ?? 0;
      const val = (adjustPosition ? (initTop - offset) * factor : 0) + -sy * factor;
      y.set(val);
    };

    const el = elRef.current;
    let io: IntersectionObserver | null = null;

    if (adjustPosition && el && typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver((entries) => {
        const entry = entries[0];
        if (!entry) return;
        initialTopRef.current = entry.boundingClientRect.top + window.scrollY;
        update(scrollY.get());
        visibilityMV.set(baseVisibility ?? "initial");
        io?.disconnect();
      });
      io.observe(el);
    } else {
      initialTopRef.current = 0;
      update(scrollY.get());
      visibilityMV.set(baseVisibility ?? "initial");
    }

    const unsub = scrollY.on("change", update);
    return () => {
      unsub();
      io?.disconnect();
    };
  }, [enabled, speed, offset, adjustPosition, baseVisibility, elRef, scrollY, y, visibilityMV]);

  const style = enabled
    ? ({
        willChange: "transform",
        ...(adjustPosition ? { visibility: visibilityMV } : {}),
      } as CSSProperties)
    : undefined;

  return { y, style };
}

// --- 2B. Scroll-Linked Transforms ---
function useStyleTransformFX(
  cfg: StyleTransformConfig,
  elRef: React.RefObject<HTMLElement | null>,
  reducedMotion: boolean,
) {
  const values = useChannelValues();
  const enabled = Boolean(cfg.styleTransformEffectEnabled) && Boolean(cfg.transformTargets?.length);

  useEffect(() => {
    if (!enabled || !cfg.transformTargets?.length) return;
    const targets = cfg.transformTargets;
    const trigger = cfg.transformTrigger ?? "onScroll";
    const vpThreshold = cfg.transformViewportThreshold ?? 0;

    const applyTargetLerp = (
      progressOrY: number,
      inputRange: number[],
      perChannelOutputs: Record<ChannelKey, number[]>,
    ) => {
      for (const key of CHANNEL_KEYS) {
        if (reducedMotion && key !== "opacity") {
          values[key].set(CHANNEL_DEFAULTS[key]);
          continue;
        }
        const outRange = perChannelOutputs[key];
        const v = transform(progressOrY, inputRange, outRange);
        if (cfg.spring) {
          frame.postRender(() => {
            animate(values[key], v, {
              ...(cfg.spring as Record<string, unknown>),
              restDelta: 0.001,
            });
          });
        } else {
          values[key].set(v);
        }
      }
    };

    const buildChannelOutputs = (list: TargetObject[]): Record<ChannelKey, number[]> => {
      const out = {} as Record<ChannelKey, number[]>;
      for (const key of CHANNEL_KEYS) {
        out[key] = list.map((t) => (typeof t[key] === "number" ? t[key] : CHANNEL_DEFAULTS[key]));
      }
      return out;
    };

    if (trigger === "onScrollTarget") {
      // PORT: faithful port of the runtime's `mu`/`ou` (framer.CkRZfaDr.mjs). Walk targets
      // from last to first; each ref'd target i owns the span [top, min(top+height, nextStart-1)]
      // and lerps target[i-1] -> target[i]. A ref-less first target is the initial state.
      const stop = scroll((_progress: number, info: { y: { current: number } }) => {
        const first = targets[0];
        if (!first || (first.ref && !first.ref.current)) return;
        const thresholdPx = vpThreshold * window.innerHeight;
        const starts: number[] = [];
        const inputRange: number[] = [];
        const outputs = {} as Record<ChannelKey, number[]>;
        for (const key of CHANNEL_KEYS) outputs[key] = [];
        for (let i = targets.length; i >= 0; i--) {
          const item = targets[i];
          const el = item?.ref?.current;
          if (!el) continue;
          const start = getDocumentOffsetTop(el) - 1 - (item.offset ?? 0) - thresholdPx;
          const prevStart = starts[starts.length - 1];
          const end = Math.max(start + (el.clientHeight ?? 0), 0);
          starts.push(start);
          inputRange.unshift(
            Math.max(start, 0),
            prevStart === undefined ? end : Math.min(end, Math.max(prevStart - 1, 0)),
          );
          const from = targets[i - 1]?.target;
          const to = item.target;
          for (const key of CHANNEL_KEYS) {
            const a = from?.[key];
            const b = to?.[key];
            outputs[key].unshift(
              typeof a === "number" ? a : CHANNEL_DEFAULTS[key],
              typeof b === "number" ? b : CHANNEL_DEFAULTS[key],
            );
          }
        }
        if (inputRange.length === 0) return;
        applyTargetLerp(info.y.current, inputRange, outputs);
      });
      return () => stop();
    }

    const rawTargets = targets.map((t) => t.target);
    const outputs = buildChannelOutputs(rawTargets);
    const inputRange =
      rawTargets.length > 1 ? rawTargets.map((_, i) => i / (rawTargets.length - 1)) : [0, 1];
    if (rawTargets.length === 1) {
      for (const key of CHANNEL_KEYS) outputs[key] = [outputs[key][0], outputs[key][0]];
    }

    if (trigger === "onInView" && elRef.current) {
      const stop = scroll(
        (progress: number) => {
          applyTargetLerp(progress, inputRange, outputs);
        },
        { target: elRef.current, offset: ["start end", "end end"] },
      );
      return () => stop();
    }

    const stop = scroll((progress: number) => {
      applyTargetLerp(progress, inputRange, outputs);
    });
    return () => stop();
  }, [enabled, cfg, elRef, reducedMotion, values]);

  return {
    values,
    style: enabled ? ({ willChange: "transform" } as CSSProperties) : undefined,
  };
}

// --- 2C. Appear-on-Scroll ---
function useStyleAppearFX(
  cfg: StyleAppearConfig,
  elRef: React.RefObject<HTMLElement | null>,
  reducedMotion: boolean,
) {
  const enabled = Boolean(cfg.styleAppearEffectEnabled);
  const initialNorm = useMemo(
    () => (enabled && cfg.enter ? normalizeTarget(cfg.enter) : undefined),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );
  const values = useChannelValues(initialNorm);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!enabled) return;
    const el = elRef.current;
    if (!el) return;

    const enterNorm = normalizeTarget(cfg.enter);
    const animateTarget: TargetObject = {
      ...CHANNEL_DEFAULTS,
      ...cfg.animate,
    };
    const exitTarget: TargetObject | undefined = cfg.exit
      ? { ...enterNorm, ...cfg.exit }
      : undefined;
    const animateOnce = cfg.animateOnce !== false;
    const threshold = cfg.threshold ?? 0;

    let activeControls: Array<{ stop: () => void }> = [];
    const stopAll = () => {
      activeControls.forEach((c) => c.stop());
      activeControls = [];
    };

    // Set initial enter state if not yet animated
    if (!hasAnimatedRef.current) {
      for (const key of CHANNEL_KEYS) {
        if (reducedMotion && key !== "opacity") {
          values[key].set(CHANNEL_DEFAULTS[key]);
        } else {
          values[key].set(enterNorm[key]);
        }
      }
    }

    // Mode 1: element in-view via IntersectionObserver
    if (!cfg.targets && !cfg.scrollDirection && typeof IntersectionObserver !== "undefined") {
      let inView = false;
      const io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          const denom = Math.min(entry.boundingClientRect.height || 1, window.innerHeight || 1);
          const ratio = entry.isIntersecting ? entry.intersectionRect.height / denom : 0;
          const nowInView = entry.isIntersecting && ratio >= threshold;

          if (nowInView && !inView) {
            inView = true;
            if (!animateOnce && hasAnimatedRef.current) {
              for (const key of CHANNEL_KEYS) {
                if (!reducedMotion || key === "opacity") values[key].set(enterNorm[key]);
              }
            }
            hasAnimatedRef.current = true;
            stopAll();
            activeControls = animateChannels(
              values,
              animateTarget,
              cfg.animate?.transition,
              reducedMotion,
            );
          } else if (!nowInView && inView && !animateOnce) {
            inView = false;
            stopAll();
            activeControls = animateChannels(
              values,
              exitTarget ?? enterNorm,
              cfg.exit?.transition ?? cfg.animate?.transition,
              reducedMotion,
            );
          }
        },
        { threshold: [0, 0.01, 0.1, 0.25, 0.5, 0.75, 1] },
      );
      io.observe(el);
      return () => {
        io.disconnect();
        stopAll();
      };
    }

    // Mode 2: scroll targets
    if (cfg.targets?.length) {
      let state: "initial" | "animate" | "exit" = "initial";
      const stop = scroll((_p: number, info: { y: { current: number } }) => {
        const y = info.y.current + threshold * window.innerHeight;
        let nextState: "initial" | "animate" | "exit" = "initial";
        for (const t of cfg.targets ?? []) {
          const tEl = t.ref?.current;
          if (!tEl) continue;
          const top = getDocumentOffsetTop(tEl) - (t.offset ?? 0);
          const bottom = top + tEl.clientHeight;
          if (y >= top && y <= bottom) {
            nextState = "animate";
            break;
          } else if (y > bottom) {
            nextState = exitTarget ? "exit" : "animate";
          }
        }
        if (nextState !== state) {
          if (animateOnce && state === "animate") return;
          state = nextState;
          stopAll();
          if (state === "animate") {
            activeControls = animateChannels(
              values,
              animateTarget,
              cfg.animate?.transition,
              reducedMotion,
            );
          } else if (state === "exit" && exitTarget) {
            activeControls = animateChannels(
              values,
              exitTarget,
              cfg.exit?.transition,
              reducedMotion,
            );
          } else {
            activeControls = animateChannels(
              values,
              enterNorm,
              cfg.animate?.transition,
              reducedMotion,
            );
          }
        }
      });
      return () => {
        stop();
        stopAll();
      };
    }

    return () => stopAll();
  }, [enabled, cfg, elRef, reducedMotion, values]);

  return {
    values,
    style: enabled ? ({ willChange: "transform" } as CSSProperties) : undefined,
  };
}

// --- 2D. Loop FX ---
function useLoopFX(
  cfg: LoopConfig,
  elRef: React.RefObject<HTMLElement | null>,
  reducedMotion: boolean,
) {
  const values = useChannelValues();
  const enabled = Boolean(cfg.loopEffectEnabled) && Boolean(cfg.loop);

  useEffect(() => {
    if (!enabled || !cfg.loop) return;

    let cancelled = false;
    let isVisible = true;
    let isHiddenTab = typeof document !== "undefined" ? document.hidden : false;
    let isReversed = false;
    let timer: ReturnType<typeof setTimeout> | null = null;
    let activeControls: Array<{ stop: () => void }> = [];

    const stopCurrent = () => {
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      activeControls.forEach((c) => c.stop());
      activeControls = [];
    };

    const resetToDefaults = () => {
      for (const key of CHANNEL_KEYS) values[key].set(CHANNEL_DEFAULTS[key]);
      isReversed = false;
    };

    const runCycle = () => {
      if (cancelled || !isVisible || isHiddenTab || !cfg.loop) return;

      const mirror = cfg.loopRepeatType === "mirror";
      const target = mirror && isReversed ? CHANNEL_DEFAULTS : normalizeTarget(cfg.loop);
      if (!mirror) {
        resetToDefaults();
      }

      const controls: Array<{ stop: () => void; finished?: Promise<unknown> }> = [];
      for (const key of CHANNEL_KEYS) {
        if (reducedMotion && key !== "opacity") {
          values[key].set(CHANNEL_DEFAULTS[key]);
          continue;
        }
        if (values[key].get() === target[key]) continue;
        const ctrl = animate(values[key], target[key], {
          ...(cfg.loopTransition as Record<string, unknown>),
          ...(key === "scale" ? { restDelta: 0.001 } : {}),
        });
        controls.push(ctrl as unknown as { stop: () => void; finished?: Promise<unknown> });
      }
      activeControls = controls;

      const donePromises = controls.map((c) => c.finished ?? Promise.resolve());
      Promise.all(donePromises)
        .then(() => {
          if (cancelled || !isVisible || isHiddenTab) return;
          if (mirror) isReversed = !isReversed;
          const delayMs = (cfg.loopRepeatDelay ?? 0) * 1000;
          if (delayMs > 0) {
            timer = setTimeout(runCycle, delayMs);
          } else {
            runCycle();
          }
        })
        .catch(() => {});
    };

    const onVisibility = () => {
      isHiddenTab = document.hidden;
      if (isHiddenTab) {
        stopCurrent();
        resetToDefaults();
      } else if (isVisible) {
        runCycle();
      }
    };

    document.addEventListener("visibilitychange", onVisibility);

    let io: IntersectionObserver | null = null;
    if (cfg.loopPauseOffscreen && elRef.current && typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver((entries) => {
        const entry = entries[0];
        if (!entry) return;
        isVisible = entry.isIntersecting;
        if (!isVisible) {
          stopCurrent();
          resetToDefaults();
        } else if (!isHiddenTab) {
          runCycle();
        }
      });
      io.observe(elRef.current);
    } else {
      runCycle();
    }

    return () => {
      cancelled = true;
      stopCurrent();
      io?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [enabled, cfg, elRef, reducedMotion, values]);

  return {
    values,
    style: enabled ? ({ willChange: "transform" } as CSSProperties) : undefined,
  };
}

// --- 2E. Presence / Appear composition ---
function extractStyleChannels(style?: CSSProperties): Partial<Record<ChannelKey, number>> {
  if (!style) return {};
  const rec = style as Record<string, unknown>;
  const out: Partial<Record<ChannelKey, number>> = {};
  for (const key of CHANNEL_KEYS) {
    const val = rec[key];
    if (typeof val === "number") {
      out[key] = val;
    }
  }
  return out;
}

function usePresenceFX(
  cfg: PresenceConfig,
  smartComponentFX: boolean,
  initialProp: unknown,
  animateProp: unknown,
  style: CSSProperties | undefined,
  reducedMotion: boolean,
) {
  const [isPresent, safeToRemove] = usePresence();

  // Compute initial channel values: presenceInitial ?? object initial ?? numeric style values
  const initObj = useMemo(() => {
    const styleNums = extractStyleChannels(style);
    if (cfg.presenceInitial && typeof cfg.presenceInitial === "object") {
      return { ...styleNums, ...cfg.presenceInitial };
    }
    if (initialProp && typeof initialProp === "object" && !Array.isArray(initialProp)) {
      return { ...styleNums, ...(initialProp as TargetObject) };
    }
    return styleNums;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const values = useChannelValues(initObj);

  // When smartComponentFX OR when page-level initial/animate object is provided:
  // Drive `values` directly via `animate()` so it composes cleanly with parallax/loop/scroll
  // without relying on internal motion `values` prop behavior differences!
  const hasPageAppear =
    !smartComponentFX &&
    animateProp &&
    typeof animateProp === "object" &&
    !Array.isArray(animateProp);

  // Sync plain style channel updates (e.g. breakpoint changes rotating a lantern) when not animating
  useEffect(() => {
    if (smartComponentFX) {
      if (!isPresent && cfg.presenceExit) {
        const controls = animateChannels(
          values,
          cfg.presenceExit,
          cfg.presenceExit.transition,
          reducedMotion,
        );
        Promise.all(
          controls.map(
            (c) => (c as unknown as { finished?: Promise<unknown> }).finished ?? Promise.resolve(),
          ),
        )
          .then(() => safeToRemove?.())
          .catch(() => safeToRemove?.());
        return () => controls.forEach((c) => c.stop());
      }
      if (isPresent && cfg.presenceAnimate) {
        const controls = animateChannels(
          values,
          cfg.presenceAnimate,
          cfg.presenceAnimate.transition,
          reducedMotion,
        );
        return () => controls.forEach((c) => c.stop());
      }
      if (!isPresent) safeToRemove?.();
      return;
    }

    if (hasPageAppear) {
      const target = animateProp as TargetObject;
      const controls = animateChannels(values, target, target.transition, reducedMotion);
      return () => controls.forEach((c) => c.stop());
    }

    // No presence/appear animation: keep numeric style channels (e.g. style={{ rotate: 7 }}) in sync
    const styleNums = extractStyleChannels(style);
    for (const key of CHANNEL_KEYS) {
      if (key in styleNums && typeof styleNums[key] === "number") {
        values[key].set(styleNums[key]);
      }
    }
  }, [
    smartComponentFX,
    isPresent,
    cfg.presenceAnimate,
    cfg.presenceExit,
    hasPageAppear,
    animateProp,
    reducedMotion,
    safeToRemove,
    style,
    values,
  ]);

  // PORT: runtime `iu` returns `style: inSmartComponent && (presenceAnimate ?? animate) ? YS : XS`
  // where YS = { willChange: "transform" } (framer.CkRZfaDr.mjs). It is merged last in withFX.
  const presenceAnimate = cfg.presenceAnimate ?? animateProp;
  const presenceStyle: CSSProperties | undefined =
    smartComponentFX && presenceAnimate ? { willChange: "transform" } : undefined;

  return { values, hasPageAppear, style: presenceStyle };
}

// --- withFX HOC ---
export function withFX<T extends object>(Component: React.ComponentType<T>) {
  const Wrapped = forwardRef<HTMLElement, T & Record<string, unknown>>(function WithFX(props, ref) {
    // Nested-FX guard (API.md §2)
    if (props.__withFX) {
      const { __withFX: _f, initial: _i, animate: _a, exit: _e, ...rest } = props;
      return React.createElement(Component as React.ComponentType<Record<string, unknown>>, {
        ...rest,
        ref,
      });
    }

    const innerRef = useRef<HTMLElement | null>(null);
    const mergedRef = useMemo(() => mergeRefs(innerRef, ref), [ref]);
    const reducedMotion = Boolean(useReducedMotion());

    const { parallax, styleAppear, styleTransform, loop, presence, forwardedProps } =
      partitionFXProps(props);

    const targetOpacity = typeof props.__targetOpacity === "number" ? props.__targetOpacity : 1;
    const perspectiveFX = props.__perspectiveFX;
    const smartComponentFX = Boolean(props.__smartComponentFX);
    const baseStyle = props.style as CSSProperties | undefined;

    const parallaxFX = useParallaxFX(parallax, innerRef, reducedMotion, baseStyle?.visibility);
    const styleTransformFX = useStyleTransformFX(styleTransform, innerRef, reducedMotion);
    const styleAppearFX = useStyleAppearFX(styleAppear, innerRef, reducedMotion);
    const loopFX = useLoopFX(loop, innerRef, reducedMotion);
    const presenceFX = usePresenceFX(
      presence,
      smartComponentFX,
      props.initial,
      props.animate,
      baseStyle,
      reducedMotion,
    );

    const targetOpacityMV = useMotionValue(targetOpacity);
    useEffect(() => {
      targetOpacityMV.set(targetOpacity);
    }, [targetOpacity, targetOpacityMV]);

    // Collect any existing MotionValue<number> inside props.style
    const styleMVs = useMemo(() => {
      const out: Partial<Record<ChannelKey, MotionValue<number>>> = {};
      if (baseStyle) {
        const rec = baseStyle as Record<string, unknown>;
        for (const key of CHANNEL_KEYS) {
          if (isMotionValue(rec[key])) {
            out[key] = rec[key] as MotionValue<number>;
          }
        }
      }
      return out;
    }, [baseStyle]);

    const scale = useTransform(
      [
        styleAppearFX.values.scale,
        loopFX.values.scale,
        presenceFX.values.scale,
        styleTransformFX.values.scale,
        ...(styleMVs.scale ? [styleMVs.scale] : []),
      ],
      mulNumbers,
    );
    const opacity = useTransform(
      [
        styleAppearFX.values.opacity,
        loopFX.values.opacity,
        presenceFX.values.opacity,
        targetOpacityMV,
        styleTransformFX.values.opacity,
        ...(styleMVs.opacity ? [styleMVs.opacity] : []),
      ],
      mulNumbers,
    );
    const x = useTransform(
      [
        styleAppearFX.values.x,
        loopFX.values.x,
        presenceFX.values.x,
        styleTransformFX.values.x,
        ...(styleMVs.x ? [styleMVs.x] : []),
      ],
      sumNumbers,
    );
    const y = useTransform(
      [
        styleAppearFX.values.y,
        loopFX.values.y,
        parallaxFX.y,
        presenceFX.values.y,
        styleTransformFX.values.y,
        ...(styleMVs.y ? [styleMVs.y] : []),
      ],
      sumNumbers,
    );
    const rotate = useTransform(
      [
        styleAppearFX.values.rotate,
        loopFX.values.rotate,
        presenceFX.values.rotate,
        styleTransformFX.values.rotate,
        ...(styleMVs.rotate ? [styleMVs.rotate] : []),
      ],
      sumNumbers,
    );
    const rotateX = useTransform(
      [
        styleAppearFX.values.rotateX,
        loopFX.values.rotateX,
        presenceFX.values.rotateX,
        styleTransformFX.values.rotateX,
        ...(styleMVs.rotateX ? [styleMVs.rotateX] : []),
      ],
      sumNumbers,
    );
    const rotateY = useTransform(
      [
        styleAppearFX.values.rotateY,
        loopFX.values.rotateY,
        presenceFX.values.rotateY,
        styleTransformFX.values.rotateY,
        ...(styleMVs.rotateY ? [styleMVs.rotateY] : []),
      ],
      sumNumbers,
    );
    const skewX = useTransform(
      [
        styleAppearFX.values.skewX,
        loopFX.values.skewX,
        presenceFX.values.skewX,
        styleTransformFX.values.skewX,
        ...(styleMVs.skewX ? [styleMVs.skewX] : []),
      ],
      sumNumbers,
    );
    const skewY = useTransform(
      [
        styleAppearFX.values.skewY,
        loopFX.values.skewY,
        presenceFX.values.skewY,
        styleTransformFX.values.skewY,
        ...(styleMVs.skewY ? [styleMVs.skewY] : []),
      ],
      sumNumbers,
    );
    const transformPerspective = useTransform(
      [styleTransformFX.values.transformPerspective, styleAppearFX.values.transformPerspective],
      sumNumbers,
    );

    const composedChannels: Record<string, unknown> = {
      opacity,
      scale,
      x,
      y,
      rotate,
      rotateX,
      rotateY,
      skewX,
      skewY,
    };
    if (perspectiveFX === undefined) {
      composedChannels.transformPerspective = transformPerspective;
    }

    // If we drove page-level appear object ourselves on presenceFX.values, strip object initial/animate
    // so motion.div doesn't overwrite our composed derived MotionValues in `style`!
    const nextForwarded = { ...forwardedProps };
    if (presenceFX.hasPageAppear) {
      if (typeof nextForwarded.initial === "object") delete nextForwarded.initial;
      if (typeof nextForwarded.animate === "object") delete nextForwarded.animate;
      if (typeof nextForwarded.exit === "object") delete nextForwarded.exit;
    }

    return React.createElement(Component as React.ComponentType<Record<string, unknown>>, {
      ...nextForwarded,
      style: {
        ...baseStyle,
        ...parallaxFX.style,
        ...styleTransformFX.style,
        ...loopFX.style,
        ...styleAppearFX.style,
        ...presenceFX.style, // PORT: presence style merged last, as in the runtime
        ...composedChannels,
      },
      ref: mergedRef,
    });
  });

  Wrapped.displayName = `WithFX(${Component.displayName || Component.name || "Component"})`;
  return Wrapped;
}

// --- withOptimizedAppearEffect ---
// In CSR-only Vite, framer-motion (and withFX's presenceFX) drives initial -> animate immediately on mount.
// Strip `optimized` so React never warns about unknown DOM prop `optimized="true"`.
export function withOptimizedAppearEffect<T extends object>(Component: React.ComponentType<T>) {
  const Wrapped = forwardRef<unknown, T & { optimized?: boolean }>(
    function WithOptimizedAppearEffect({ optimized: _optimized, ...props }, ref) {
      return React.createElement(Component as React.ComponentType<Record<string, unknown>>, {
        ...(props as Record<string, unknown>),
        ref,
      });
    },
  );
  Wrapped.displayName = `WithOptimizedAppearEffect(${Component.displayName || Component.name || "Component"})`;
  return Wrapped;
}

export { motionValue };
