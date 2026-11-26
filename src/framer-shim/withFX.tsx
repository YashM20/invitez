import {
  animate,
  cancelFrame,
  frame,
  isMotionValue,
  motionValue,
  scroll,
  transform,
  useMotionValue,
  usePresence,
  useReducedMotion,
  type MotionValue,
  type Transition,
} from "motion/react";
import React, {
  forwardRef,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  type CSSProperties,
} from "react";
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

function createChannelValues(initial?: Partial<Record<ChannelKey, number>>): ChannelValues {
  return {
    opacity: motionValue(initial?.opacity ?? 1),
    scale: motionValue(initial?.scale ?? 1),
    x: motionValue(initial?.x ?? 0),
    y: motionValue(initial?.y ?? 0),
    rotate: motionValue(initial?.rotate ?? 0),
    rotateX: motionValue(initial?.rotateX ?? 0),
    rotateY: motionValue(initial?.rotateY ?? 0),
    skewX: motionValue(initial?.skewX ?? 0),
    skewY: motionValue(initial?.skewY ?? 0),
    transformPerspective: motionValue(initial?.transformPerspective ?? 0),
  };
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
      if (values[key].get() !== CHANNEL_DEFAULTS[key]) {
        values[key].set(CHANNEL_DEFAULTS[key]);
      }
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

// --- Shared batched document scroll coordinator & one-shot IntersectionObserver ---
// PORT: Framer runtime `eu` shares one document `scrollY` and one `IntersectionObserver` (`Yx`)
// across all parallax nodes, whereas calling `useScroll()` per `withFX` node registered 74+
// separate scroll listeners on `city`. In addition, batching all `onScrollTarget` (`mu`/`ou`)
// and Mode-2 `targets` (`fu`/`lu`) `offsetTop`/`clientHeight` reads into a single deduplicated
// read phase before any MotionValue/style write eliminates interleaved forced synchronous layout
// while computing identical per-frame offsets and transform values.
interface ElementMetrics {
  top: number;
  height: number;
}

interface BatchedScrollSubscriber {
  getTargetElements: () => HTMLElement[];
  onFrame: (
    scrollY: number,
    viewportHeight: number,
    metrics: Map<HTMLElement, ElementMetrics>,
  ) => void;
}

const documentScrollY: MotionValue<number> = motionValue(0);
const parallaxScrollSubscribers = new Set<(sy: number) => void>();
const batchedScrollSubscribers = new Set<BatchedScrollSubscriber>();
let stopSharedScroll: (() => void) | null = null;
let lastKnownScrollY = 0;
let pendingSyncFrame = false;

function runBatchedScrollFrame(sy: number, vh: number) {
  lastKnownScrollY = sy;

  // Phase 1 (READ ALL): deduplicate target DOM elements and read offsetTop + clientHeight
  // before any subscriber writes a MotionValue or triggers an animation.
  const metrics = new Map<HTMLElement, ElementMetrics>();
  for (const sub of batchedScrollSubscribers) {
    const els = sub.getTargetElements();
    for (let i = 0; i < els.length; i++) {
      const el = els[i];
      if (!metrics.has(el)) {
        metrics.set(el, {
          top: getDocumentOffsetTop(el),
          height: el.clientHeight ?? 0,
        });
      }
    }
  }

  // Phase 2 (WRITE ALL): update shared scrollY and notify all parallax + scroll-target writers.
  if (documentScrollY.get() !== sy) {
    documentScrollY.set(sy);
  }
  for (const cb of parallaxScrollSubscribers) {
    cb(sy);
  }
  for (const sub of batchedScrollSubscribers) {
    sub.onFrame(sy, vh, metrics);
  }
}

function scheduleImmediateSync() {
  if (pendingSyncFrame || typeof window === "undefined") return;
  pendingSyncFrame = true;
  frame.read(() => {
    pendingSyncFrame = false;
    if (parallaxScrollSubscribers.size === 0 && batchedScrollSubscribers.size === 0) return;
    const sy = window.scrollY || document.documentElement.scrollTop || 0;
    const vh = window.innerHeight || document.documentElement.clientHeight || 0;
    runBatchedScrollFrame(sy, vh);
  });
}

function ensureSharedScrollStarted() {
  if (stopSharedScroll || typeof window === "undefined") return;
  stopSharedScroll = scroll(
    (_progress: number, info: { y: { current: number; containerLength: number } }) => {
      const sy = info.y.current;
      const vh = info.y.containerLength || window.innerHeight || 0;
      runBatchedScrollFrame(sy, vh);
    },
  );
}

function maybeStopSharedScroll() {
  if (
    stopSharedScroll &&
    parallaxScrollSubscribers.size === 0 &&
    batchedScrollSubscribers.size === 0
  ) {
    stopSharedScroll();
    stopSharedScroll = null;
  }
}

function subscribeParallaxScroll(cb: (sy: number) => void): () => void {
  const wasRunning = Boolean(stopSharedScroll);
  parallaxScrollSubscribers.add(cb);
  ensureSharedScrollStarted();
  if (wasRunning) {
    cb(lastKnownScrollY);
  }
  return () => {
    parallaxScrollSubscribers.delete(cb);
    maybeStopSharedScroll();
  };
}

function subscribeBatchedScroll(sub: BatchedScrollSubscriber): () => void {
  const wasRunning = Boolean(stopSharedScroll);
  batchedScrollSubscribers.add(sub);
  ensureSharedScrollStarted();
  if (wasRunning) {
    scheduleImmediateSync();
  }
  return () => {
    batchedScrollSubscribers.delete(sub);
    maybeStopSharedScroll();
  };
}

// Shared one-shot IntersectionObserver for parallax `adjustPosition` (matches Framer runtime `Yx`).
let sharedParallaxIO: IntersectionObserver | null = null;
const parallaxIOCallbacks = new Map<Element, (entry: IntersectionObserverEntry) => void>();

function observeParallaxInitialTop(
  el: HTMLElement,
  cb: (entry: IntersectionObserverEntry) => void,
): () => void {
  if (typeof IntersectionObserver === "undefined") return () => {};
  if (!sharedParallaxIO) {
    sharedParallaxIO = new IntersectionObserver((entries) => {
      for (let i = 0; i < entries.length; i++) {
        const entry = entries[i];
        const fn = parallaxIOCallbacks.get(entry.target);
        if (fn) {
          parallaxIOCallbacks.delete(entry.target);
          sharedParallaxIO?.unobserve(entry.target);
          fn(entry);
        }
      }
      if (parallaxIOCallbacks.size === 0 && sharedParallaxIO) {
        sharedParallaxIO.disconnect();
        sharedParallaxIO = null;
      }
    });
  }
  parallaxIOCallbacks.set(el, cb);
  sharedParallaxIO.observe(el);
  return () => {
    if (parallaxIOCallbacks.delete(el)) {
      sharedParallaxIO?.unobserve(el);
      if (parallaxIOCallbacks.size === 0 && sharedParallaxIO) {
        sharedParallaxIO.disconnect();
        sharedParallaxIO = null;
      }
    }
  };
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

  const initialTopRef = useRef<number | null>(null);
  const yRef = useRef<MotionValue<number> | null>(null);
  const visibilityRef = useRef<MotionValue<string> | null>(null);

  if (enabled) {
    if (!yRef.current) yRef.current = motionValue(0);
    if (adjustPosition && !visibilityRef.current) {
      visibilityRef.current = motionValue<string>("hidden");
    }
  }

  useEffect(() => {
    const y = yRef.current;
    const visibilityMV = visibilityRef.current;
    if (!enabled || !y) {
      if (y && y.get() !== 0) y.set(0);
      if (visibilityMV) visibilityMV.set(baseVisibility ?? "initial");
      return;
    }

    const factor = speed / 100 - 1;
    const update = (sy: number) => {
      const initTop = initialTopRef.current ?? 0;
      const val = (adjustPosition ? (initTop - offset) * factor : 0) + -sy * factor;
      if (y.get() !== val) y.set(val);
    };

    const el = elRef.current;
    let unobserveIO: (() => void) | null = null;

    if (adjustPosition && el && typeof IntersectionObserver !== "undefined") {
      unobserveIO = observeParallaxInitialTop(el, (entry) => {
        initialTopRef.current = entry.boundingClientRect.top + window.scrollY;
        update(documentScrollY.get());
        visibilityMV?.set(baseVisibility ?? "initial");
      });
    } else {
      initialTopRef.current = 0;
      update(documentScrollY.get());
      visibilityMV?.set(baseVisibility ?? "initial");
    }

    const unsub = subscribeParallaxScroll(update);
    return () => {
      unsub();
      unobserveIO?.();
    };
  }, [enabled, speed, offset, adjustPosition, baseVisibility, elRef]);

  const style = enabled
    ? ({
        willChange: "transform",
        ...(adjustPosition && visibilityRef.current ? { visibility: visibilityRef.current } : {}),
      } as CSSProperties)
    : undefined;

  return { y: enabled ? (yRef.current ?? undefined) : undefined, style };
}

// --- 2B. Scroll-Linked Transforms ---
function useStyleTransformFX(
  cfg: StyleTransformConfig,
  elRef: React.RefObject<HTMLElement | null>,
  reducedMotion: boolean,
) {
  const targets = cfg.transformTargets;
  const enabled = Boolean(cfg.styleTransformEffectEnabled) && Boolean(targets?.length);
  const trigger = cfg.transformTrigger ?? "onScroll";
  const vpThreshold = cfg.transformViewportThreshold ?? 0;
  const spring = cfg.spring;
  const springKey = spring ? JSON.stringify(spring) : "";

  const valuesRef = useRef<ChannelValues | null>(null);
  if (enabled && !valuesRef.current) {
    valuesRef.current = createChannelValues();
  }

  // Keep latest spring ref without adding unstable object identity to deps.
  const springRef = useRef(spring);
  springRef.current = spring;

  useEffect(() => {
    const values = valuesRef.current;
    if (!enabled || !targets?.length || !values) return;

    const springCtrls: Partial<Record<ChannelKey, { stop: () => void }>> = {};
    const lastTargets: Partial<Record<ChannelKey, number>> = {};

    const stopSprings = () => {
      for (const key of CHANNEL_KEYS) {
        springCtrls[key]?.stop();
        delete springCtrls[key];
        delete lastTargets[key];
      }
    };

    const applyTargetLerp = (
      progressOrY: number,
      inputRange: number[],
      perChannelOutputs: Record<ChannelKey, number[]>,
    ) => {
      const activeSpring = springRef.current;
      for (const key of CHANNEL_KEYS) {
        if (reducedMotion && key !== "opacity") {
          if (values[key].get() !== CHANNEL_DEFAULTS[key]) {
            values[key].set(CHANNEL_DEFAULTS[key]);
          }
          continue;
        }
        const outRange = perChannelOutputs[key];
        const v = transform(progressOrY, inputRange, outRange);
        if (activeSpring) {
          if (lastTargets[key] === v) continue;
          lastTargets[key] = v;
          frame.postRender(() => {
            // PORT: cancel prior spring per channel before starting the next, matching runtime `pu`.
            springCtrls[key]?.stop();
            springCtrls[key] = animate(values[key], v, {
              ...(activeSpring as Record<string, unknown>),
              restDelta: 0.001,
            });
          });
        } else if (values[key].get() !== v) {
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
      // PORT: faithful port of runtime `mu`/`ou` (framer.CkRZfaDr.mjs), fed by the batched
      // scroll coordinator so all `offsetTop`/`clientHeight` reads run before any write.
      const unsub = subscribeBatchedScroll({
        getTargetElements: () => {
          const first = targets[0];
          if (!first || (first.ref && !first.ref.current)) return [];
          const els: HTMLElement[] = [];
          for (let i = targets.length - 1; i >= 0; i--) {
            const el = targets[i]?.ref?.current;
            if (el) els.push(el);
          }
          return els;
        },
        onFrame: (sy, vh, metrics) => {
          const first = targets[0];
          if (!first || (first.ref && !first.ref.current)) return;
          const thresholdPx = vpThreshold * vh;
          const starts: number[] = [];
          const inputRange: number[] = [];
          const outputs = {} as Record<ChannelKey, number[]>;
          for (const key of CHANNEL_KEYS) outputs[key] = [];
          for (let i = targets.length; i >= 0; i--) {
            const item = targets[i];
            const el = item?.ref?.current;
            if (!el) continue;
            const m = metrics.get(el);
            if (!m) continue;
            const start = m.top - 1 - (item.offset ?? 0) - thresholdPx;
            const prevStart = starts[starts.length - 1];
            const end = Math.max(start + m.height, 0);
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
          applyTargetLerp(sy, inputRange, outputs);
        },
      });
      return () => {
        unsub();
        stopSprings();
      };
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
      return () => {
        stop();
        stopSprings();
      };
    }

    const stop = scroll((progress: number) => {
      applyTargetLerp(progress, inputRange, outputs);
    });
    return () => {
      stop();
      stopSprings();
    };
  }, [enabled, trigger, targets, vpThreshold, springKey, elRef, reducedMotion]);

  return {
    values: enabled ? valuesRef.current : null,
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
  const targets = cfg.targets;
  const hasTargets = Boolean(targets?.length);
  const hasScrollDirection = Boolean(cfg.scrollDirection);
  const animateOnce = cfg.animateOnce !== false;
  const threshold = cfg.threshold ?? 0;

  const cfgRef = useRef(cfg);
  cfgRef.current = cfg;

  const valuesRef = useRef<ChannelValues | null>(null);
  if (enabled && !valuesRef.current) {
    valuesRef.current = createChannelValues(cfg.enter ? normalizeTarget(cfg.enter) : undefined);
  }
  const hasAnimatedRef = useRef(false);
  const pendingRef = useRef<Promise<unknown> | undefined>(undefined);

  useEffect(() => {
    const values = valuesRef.current;
    if (!enabled || !values) return;
    const el = elRef.current;
    if (!el) return;

    const curCfg = cfgRef.current;
    const enterNorm = normalizeTarget(curCfg.enter);
    const animateTarget: TargetObject = {
      ...CHANNEL_DEFAULTS,
      ...curCfg.animate,
    };
    const exitTarget: TargetObject | undefined = curCfg.exit
      ? { ...enterNorm, ...curCfg.exit }
      : undefined;

    let activeControls: Array<{ stop: () => void }> = [];
    const stopAll = () => {
      activeControls.forEach((c) => c.stop());
      activeControls = [];
    };

    // Set initial enter state if not yet animated
    if (!hasAnimatedRef.current) {
      for (const key of CHANNEL_KEYS) {
        const nextVal = reducedMotion && key !== "opacity" ? CHANNEL_DEFAULTS[key] : enterNorm[key];
        if (values[key].get() !== nextVal) {
          values[key].set(nextVal);
        }
      }
    }

    // Mode 1: element in-view via IntersectionObserver
    if (!hasTargets && !hasScrollDirection && typeof IntersectionObserver !== "undefined") {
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
              curCfg.animate?.transition,
              reducedMotion,
            );
          } else if (!nowInView && inView && !animateOnce) {
            inView = false;
            stopAll();
            activeControls = animateChannels(
              values,
              exitTarget ?? enterNorm,
              curCfg.exit?.transition ?? curCfg.animate?.transition,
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

    // Mode 2: scroll targets (batched read-before-write via shared scroll coordinator)
    // PORT: Framer runtime `fu` (`framer.CkRZfaDr.mjs`) serializes Mode 2 scroll-target
    // state transitions through a pending-promise ref (`await c.current`) rather than
    // stopping the in-flight animation immediately, and maps scrollY via `lu`/`ou` +
    // `transform`. This keeps slow springs (e.g. city-2 / savethedate-city2 footer CAR:
    // mass 14.1, stiffness 34, damping 103) completing before any queued reverse/exit runs.
    if (targets?.length) {
      let cancelled = false;
      const stateTargets: Record<"initial" | "animate" | "exit", TargetObject | undefined> = {
        initial: curCfg.enter ?? enterNorm,
        animate: animateTarget,
        exit: curCfg.exit ? { ...CHANNEL_DEFAULTS, ...curCfg.exit } : undefined,
      };
      const playQueued = async (targetObj: TargetObject) => {
        const transition = targetObj.transition ?? curCfg.animate?.transition;
        await pendingRef.current;
        if (cancelled) return;
        const norm = normalizeTarget(targetObj);
        const runControls: Array<{ stop: () => void }> = [];
        const done = Promise.all(
          CHANNEL_KEYS.map(
            (key) =>
              new Promise<void>((resolve) => {
                const nextVal = norm[key];
                if (reducedMotion && key !== "opacity") {
                  if (values[key].get() !== nextVal) {
                    values[key].set(nextVal);
                  }
                  resolve();
                } else {
                  const ctrl = animate(values[key], nextVal, {
                    ...(key === "scale" ? { restDelta: 0.001 } : {}),
                    ...(transition as Record<string, unknown>),
                    onComplete: () => resolve(),
                  });
                  runControls.push(ctrl);
                }
              }),
          ),
        );
        pendingRef.current = done;
        activeControls = runControls;
      };

      const playedStates: Partial<Record<"initial" | "animate" | "exit", boolean>> = {
        initial: true,
      };
      let state: "initial" | "animate" | "exit" = "initial";
      const unsub = subscribeBatchedScroll({
        getTargetElements: () => {
          const els: HTMLElement[] = [];
          for (let i = 0; i < targets.length; i++) {
            const tEl = targets[i]?.ref?.current;
            if (tEl) els.push(tEl);
          }
          return els;
        },
        onFrame: (sy, vh, metrics) => {
          if (!targets[0] || (targets[0].ref && !targets[0].ref.current)) return;
          const thresholdPx = threshold * vh;
          const starts: number[] = [];
          const inputRange: number[] = [];
          for (let i = targets.length - 1; i >= 0; i--) {
            const item = targets[i];
            const tEl = item?.ref?.current;
            if (!tEl) continue;
            const m = metrics.get(tEl);
            if (!m) continue;
            const start = m.top - 1 - (item.offset ?? 0) - thresholdPx;
            const prevStart = starts[starts.length - 1];
            const end = Math.max(start + m.height, 0);
            starts.push(start);
            inputRange.unshift(
              Math.max(start, 0),
              prevStart === undefined ? end : Math.min(end, Math.max(prevStart - 1, 0)),
            );
          }
          const first = inputRange[0];
          if (typeof first !== "number") return;
          const outputRange: Array<"initial" | "animate" | "exit"> = ["animate", "animate"];
          if (first > 1) {
            inputRange.unshift(0, first - 1);
            outputRange.unshift("initial", "initial");
          }
          if (stateTargets.exit) {
            const last = inputRange[inputRange.length - 1];
            if (typeof last !== "number") return;
            inputRange.push(last + 1);
            outputRange.push("exit");
          }
          if (inputRange.length === 0 || inputRange.length !== outputRange.length) return;
          const nextState = transform(sy, inputRange, outputRange);
          if (animateOnce && playedStates[nextState]) return;
          playedStates[nextState] = true;
          if (nextState === state) return;
          state = nextState;
          const targetObj = stateTargets[state];
          if (targetObj) void playQueued(targetObj);
        },
      });
      return () => {
        cancelled = true;
        unsub();
        stopAll();
        pendingRef.current = undefined;
      };
    }

    return () => stopAll();
  }, [
    enabled,
    hasTargets,
    targets,
    hasScrollDirection,
    animateOnce,
    threshold,
    elRef,
    reducedMotion,
  ]);

  return {
    values: enabled ? valuesRef.current : null,
    style: enabled ? ({ willChange: "transform" } as CSSProperties) : undefined,
  };
}

// --- 2D. Loop FX ---
function useLoopFX(
  cfg: LoopConfig,
  elRef: React.RefObject<HTMLElement | null>,
  reducedMotion: boolean,
) {
  const enabled = Boolean(cfg.loopEffectEnabled) && Boolean(cfg.loop);
  const repeatType = cfg.loopRepeatType;
  const repeatDelay = cfg.loopRepeatDelay ?? 0;
  const pauseOffscreen = Boolean(cfg.loopPauseOffscreen);

  const cfgRef = useRef(cfg);
  cfgRef.current = cfg;

  const valuesRef = useRef<ChannelValues | null>(null);
  if (enabled && !valuesRef.current) {
    valuesRef.current = createChannelValues();
  }

  useEffect(() => {
    const values = valuesRef.current;
    const curLoop = cfgRef.current.loop;
    if (!enabled || !curLoop || !values) return;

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
      for (const key of CHANNEL_KEYS) {
        if (values[key].get() !== CHANNEL_DEFAULTS[key]) {
          values[key].set(CHANNEL_DEFAULTS[key]);
        }
      }
      isReversed = false;
    };

    const runCycle = () => {
      const activeLoop = cfgRef.current.loop;
      if (cancelled || !isVisible || isHiddenTab || !activeLoop) return;

      const mirror = repeatType === "mirror";
      const target = mirror && isReversed ? CHANNEL_DEFAULTS : normalizeTarget(activeLoop);
      if (!mirror) {
        resetToDefaults();
      }

      const controls: Array<{ stop: () => void; finished?: Promise<unknown> }> = [];
      for (const key of CHANNEL_KEYS) {
        if (reducedMotion && key !== "opacity") {
          if (values[key].get() !== CHANNEL_DEFAULTS[key]) {
            values[key].set(CHANNEL_DEFAULTS[key]);
          }
          continue;
        }
        if (values[key].get() === target[key]) continue;
        const ctrl = animate(values[key], target[key], {
          ...(cfgRef.current.loopTransition as Record<string, unknown>),
          ...(key === "scale" ? { restDelta: 0.001 } : {}),
        });
        controls.push(ctrl as unknown as { stop: () => void; finished?: Promise<unknown> });
      }
      activeControls = controls;
      if (controls.length === 0) return;

      const donePromises = controls.map((c) => c.finished ?? Promise.resolve());
      Promise.all(donePromises)
        .then(() => {
          if (cancelled || !isVisible || isHiddenTab) return;
          if (mirror) isReversed = !isReversed;
          const delayMs = repeatDelay * 1000;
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
    if (pauseOffscreen && elRef.current && typeof IntersectionObserver !== "undefined") {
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
  }, [enabled, cfg, repeatType, repeatDelay, pauseOffscreen, elRef, reducedMotion]);

  return {
    values: enabled ? valuesRef.current : null,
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

  // When smartComponentFX OR when page-level initial/animate object is provided:
  // Drive `values` directly via `animate()` so it composes cleanly with parallax/loop/scroll
  // without relying on internal motion `values` prop behavior differences!
  const hasPageAppear =
    !smartComponentFX &&
    Boolean(animateProp) &&
    typeof animateProp === "object" &&
    !Array.isArray(animateProp);

  const needsPresenceValues = smartComponentFX || hasPageAppear;

  const valuesRef = useRef<ChannelValues | null>(null);
  if (needsPresenceValues && !valuesRef.current) {
    const styleNums = extractStyleChannels(style);
    let initObj: Partial<Record<ChannelKey, number>> = styleNums;
    if (cfg.presenceInitial && typeof cfg.presenceInitial === "object") {
      initObj = { ...styleNums, ...cfg.presenceInitial };
    } else if (initialProp && typeof initialProp === "object" && !Array.isArray(initialProp)) {
      initObj = { ...styleNums, ...(initialProp as TargetObject) };
    }
    valuesRef.current = createChannelValues(initObj);
  }

  // Only expose channels that actually differ from CHANNEL_DEFAULTS across initial/animate/exit/style
  // so unchanged default channels do not create extra MotionValue subscriptions on motion.div.
  const activeChannels = useMemo(() => {
    if (!needsPresenceValues) return null;
    const active = new Set<ChannelKey>();
    const scan = (obj: unknown) => {
      if (!obj || typeof obj !== "object" || Array.isArray(obj)) return;
      const rec = obj as Record<string, unknown>;
      for (const key of CHANNEL_KEYS) {
        const v = rec[key];
        if (typeof v === "number" && v !== CHANNEL_DEFAULTS[key]) {
          active.add(key);
        }
      }
    };
    scan(cfg.presenceInitial);
    scan(cfg.presenceAnimate);
    scan(cfg.presenceExit);
    scan(initialProp);
    scan(animateProp);
    scan(style);
    return active;
  }, [
    needsPresenceValues,
    cfg.presenceInitial,
    cfg.presenceAnimate,
    cfg.presenceExit,
    initialProp,
    animateProp,
    style,
  ]);

  useEffect(() => {
    const values = valuesRef.current;
    if (!needsPresenceValues || !values) return;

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
  }, [
    needsPresenceValues,
    smartComponentFX,
    isPresent,
    cfg.presenceAnimate,
    cfg.presenceExit,
    hasPageAppear,
    animateProp,
    reducedMotion,
    safeToRemove,
  ]);

  // PORT: runtime `iu` returns `style: inSmartComponent && (presenceAnimate ?? animate) ? YS : XS`
  // where YS = { willChange: "transform" } (framer.CkRZfaDr.mjs). It is merged last in withFX.
  const presenceAnimate = cfg.presenceAnimate ?? animateProp;
  const presenceStyle: CSSProperties | undefined =
    smartComponentFX && presenceAnimate ? { willChange: "transform" } : undefined;

  return {
    values: needsPresenceValues ? valuesRef.current : null,
    activeChannels,
    hasPageAppear,
    style: presenceStyle,
  };
}

// --- Channel composer (zero intermediate MotionValue/useTransform when 0 sources or direct-only parallax) ---
// PORT: channels driven by `animate(mv, ...)` (loop/presence/appear/spring-transform) stay behind a
// derived MotionValue (matching the original `useTransform` composition) so motion.dev keeps identical
// JS-vs-WAAPI scheduling, while unused channels (activeCount === 0) allocate nothing and pure-parallax
// `y` (which only calls `.set()`) passes through directly with zero extra subscriber.
function useComposedChannel(
  combiner: (vals: number[]) => number,
  allowDirectPassThrough: boolean,
  s0?: MotionValue<number>,
  s1?: MotionValue<number>,
  s2?: MotionValue<number>,
  s3?: MotionValue<number>,
  s4?: MotionValue<number>,
  s5?: MotionValue<number>,
): MotionValue<number> | undefined {
  const activeCount =
    (s0 ? 1 : 0) + (s1 ? 1 : 0) + (s2 ? 1 : 0) + (s3 ? 1 : 0) + (s4 ? 1 : 0) + (s5 ? 1 : 0);
  const direct = allowDirectPassThrough && activeCount === 1;

  const combinedRef = useRef<MotionValue<number> | null>(null);
  if (activeCount >= 1 && !direct && !combinedRef.current) {
    const vals: number[] = [];
    if (s0) vals.push(s0.get());
    if (s1) vals.push(s1.get());
    if (s2) vals.push(s2.get());
    if (s3) vals.push(s3.get());
    if (s4) vals.push(s4.get());
    if (s5) vals.push(s5.get());
    combinedRef.current = motionValue(combiner(vals));
  }

  useLayoutEffect(() => {
    if (activeCount === 0 || direct || !combinedRef.current) return;
    const sources: Array<MotionValue<number>> = [];
    if (s0) sources.push(s0);
    if (s1) sources.push(s1);
    if (s2) sources.push(s2);
    if (s3) sources.push(s3);
    if (s4) sources.push(s4);
    if (s5) sources.push(s5);
    const out = combinedRef.current;
    const recompute = () => {
      const vals = sources.map((mv) => mv.get());
      const next = combiner(vals);
      if (out.get() !== next) out.set(next);
    };
    const scheduleRecompute = () => frame.preRender(recompute, false, true);
    recompute();
    const unsubs = sources.map((mv) => mv.on("change", scheduleRecompute));
    return () => {
      for (let i = 0; i < unsubs.length; i++) unsubs[i]();
      cancelFrame(recompute);
    };
  }, [activeCount, direct, combiner, s0, s1, s2, s3, s4, s5]);

  if (activeCount === 0) return undefined;
  if (direct) return s0 ?? s1 ?? s2 ?? s3 ?? s4 ?? s5;
  return combinedRef.current ?? undefined;
}

function pickChannel(
  values: ChannelValues | null,
  key: ChannelKey,
  filter?: Set<ChannelKey> | null,
): MotionValue<number> | undefined {
  if (!values) return undefined;
  if (filter && !filter.has(key)) return undefined;
  return values[key];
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
      if (targetOpacityMV.get() !== targetOpacity) {
        targetOpacityMV.set(targetOpacity);
      }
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

    const opacityTargetSlot = targetOpacity !== 1 ? targetOpacityMV : undefined;
    const scale = useComposedChannel(
      mulNumbers,
      false,
      pickChannel(styleAppearFX.values, "scale"),
      pickChannel(loopFX.values, "scale"),
      pickChannel(presenceFX.values, "scale", presenceFX.activeChannels),
      pickChannel(styleTransformFX.values, "scale"),
      styleMVs.scale,
    );
    const opacity = useComposedChannel(
      mulNumbers,
      false,
      pickChannel(styleAppearFX.values, "opacity"),
      pickChannel(loopFX.values, "opacity"),
      pickChannel(presenceFX.values, "opacity", presenceFX.activeChannels),
      opacityTargetSlot,
      pickChannel(styleTransformFX.values, "opacity"),
      styleMVs.opacity,
    );
    const x = useComposedChannel(
      sumNumbers,
      false,
      pickChannel(styleAppearFX.values, "x"),
      pickChannel(loopFX.values, "x"),
      pickChannel(presenceFX.values, "x", presenceFX.activeChannels),
      pickChannel(styleTransformFX.values, "x"),
      styleMVs.x,
    );
    const y = useComposedChannel(
      sumNumbers,
      Boolean(parallaxFX.y),
      pickChannel(styleAppearFX.values, "y"),
      pickChannel(loopFX.values, "y"),
      parallaxFX.y,
      pickChannel(presenceFX.values, "y", presenceFX.activeChannels),
      pickChannel(styleTransformFX.values, "y"),
      styleMVs.y,
    );
    const rotate = useComposedChannel(
      sumNumbers,
      false,
      pickChannel(styleAppearFX.values, "rotate"),
      pickChannel(loopFX.values, "rotate"),
      pickChannel(presenceFX.values, "rotate", presenceFX.activeChannels),
      pickChannel(styleTransformFX.values, "rotate"),
      styleMVs.rotate,
    );
    const rotateX = useComposedChannel(
      sumNumbers,
      false,
      pickChannel(styleAppearFX.values, "rotateX"),
      pickChannel(loopFX.values, "rotateX"),
      pickChannel(presenceFX.values, "rotateX", presenceFX.activeChannels),
      pickChannel(styleTransformFX.values, "rotateX"),
      styleMVs.rotateX,
    );
    const rotateY = useComposedChannel(
      sumNumbers,
      false,
      pickChannel(styleAppearFX.values, "rotateY"),
      pickChannel(loopFX.values, "rotateY"),
      pickChannel(presenceFX.values, "rotateY", presenceFX.activeChannels),
      pickChannel(styleTransformFX.values, "rotateY"),
      styleMVs.rotateY,
    );
    const skewX = useComposedChannel(
      sumNumbers,
      false,
      pickChannel(styleAppearFX.values, "skewX"),
      pickChannel(loopFX.values, "skewX"),
      pickChannel(presenceFX.values, "skewX", presenceFX.activeChannels),
      pickChannel(styleTransformFX.values, "skewX"),
      styleMVs.skewX,
    );
    const skewY = useComposedChannel(
      sumNumbers,
      false,
      pickChannel(styleAppearFX.values, "skewY"),
      pickChannel(loopFX.values, "skewY"),
      pickChannel(presenceFX.values, "skewY", presenceFX.activeChannels),
      pickChannel(styleTransformFX.values, "skewY"),
      styleMVs.skewY,
    );
    const transformPerspective = useComposedChannel(
      sumNumbers,
      false,
      pickChannel(styleTransformFX.values, "transformPerspective"),
      pickChannel(styleAppearFX.values, "transformPerspective"),
    );

    const composedChannels: Record<string, unknown> = {};
    if (opacity !== undefined) composedChannels.opacity = opacity;
    if (scale !== undefined) composedChannels.scale = scale;
    if (x !== undefined) composedChannels.x = x;
    if (y !== undefined) composedChannels.y = y;
    if (rotate !== undefined) composedChannels.rotate = rotate;
    if (rotateX !== undefined) composedChannels.rotateX = rotateX;
    if (rotateY !== undefined) composedChannels.rotateY = rotateY;
    if (skewX !== undefined) composedChannels.skewX = skewX;
    if (skewY !== undefined) composedChannels.skewY = skewY;
    if (perspectiveFX === undefined && transformPerspective !== undefined) {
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
