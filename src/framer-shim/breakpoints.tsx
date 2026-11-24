import { LayoutGroup, motion, type Transition } from "motion/react";
import React, {
  Component,
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ErrorInfo,
  type ReactElement,
  type ReactNode,
} from "react";
import { cx } from "./css";

// --- Ref merging helper ---
export function mergeRefs<T>(
  ...refs: Array<React.Ref<T> | undefined | null>
): React.RefCallback<T> {
  return (node: T | null) => {
    for (const ref of refs) {
      if (!ref) continue;
      if (typeof ref === "function") {
        ref(node);
      } else {
        (ref as React.MutableRefObject<T | null>).current = node;
      }
    }
  };
}

function getElementRef(el: ReactElement): React.Ref<unknown> | undefined {
  const propsRef = (el.props as { ref?: React.Ref<unknown> } | undefined)?.ref;
  if (propsRef) return propsRef;
  return (el as unknown as { ref?: React.Ref<unknown> }).ref;
}

// --- GeneratedComponentContext ---
export interface GeneratedComponentContextValue {
  activeVariantId?: string;
  humanReadableVariantMap?: Record<string, string>;
  primaryVariantId?: string;
  variantClassNames?: Record<string, string>;
  isLayoutTemplate?: boolean;
}

export const GeneratedComponentContext = createContext<GeneratedComponentContextValue | undefined>(
  undefined,
);

// --- useHydratedBreakpointVariants ---
function matchBreakpoint(breakpoints: Record<string, string>, defaultVariant: string): string {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return defaultVariant;
  }
  for (const [variantId, mediaQuery] of Object.entries(breakpoints)) {
    if (window.matchMedia(mediaQuery).matches) {
      return variantId;
    }
  }
  return defaultVariant;
}

export function useHydratedBreakpointVariants(
  defaultVariant: string,
  breakpoints: Record<string, string>,
  _useHydrationMatch = false,
): [string, string] {
  const [active, setActive] = useState<string>(() => matchBreakpoint(breakpoints, defaultVariant));

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const update = () => {
      const next = matchBreakpoint(breakpoints, defaultVariant);
      setActive((prev) => (prev === next ? prev : next));
    };

    const mqls = Object.values(breakpoints).map((mq) => window.matchMedia(mq));
    for (const mql of mqls) {
      mql.addEventListener("change", update);
    }
    update();
    return () => {
      for (const mql of mqls) {
        mql.removeEventListener("change", update);
      }
    };
  }, [breakpoints, defaultVariant]);

  return [active, active];
}

// --- PropertyOverrides ---
export interface PropertyOverridesProps {
  breakpoint: string;
  overrides?: Record<string, Record<string, unknown>>;
  children: ReactElement;
}

export const PropertyOverrides = forwardRef<unknown, PropertyOverridesProps>(
  function PropertyOverrides(props, ref) {
    const { breakpoint, overrides, children, ...restProps } = props as PropertyOverridesProps &
      Record<string, unknown>;
    if (!React.isValidElement(children)) {
      return children ?? null;
    }
    const branchOverrides = overrides?.[breakpoint];
    const merged: Record<string, unknown> = { ...restProps };
    if (branchOverrides) {
      Object.assign(merged, branchOverrides);
    }
    const childRef = getElementRef(children);
    if (ref || childRef) {
      merged.ref = mergeRefs(childRef, ref);
    }
    return React.cloneElement(children, merged);
  },
);

// --- ComponentViewportProvider & useComponentViewport ---
export interface ComponentViewport {
  width?: number | string;
  height?: number | string;
  y?: number;
}

const ComponentViewportContext = createContext<ComponentViewport>({});

export function useComponentViewport(): ComponentViewport {
  return useContext(ComponentViewportContext);
}

export interface ComponentViewportProviderProps extends ComponentViewport {
  children: ReactElement;
}

export const ComponentViewportProvider = forwardRef<unknown, ComponentViewportProviderProps>(
  function ComponentViewportProvider(props, ref) {
    const { width, height, y, children, ...restProps } = props as ComponentViewportProviderProps &
      Record<string, unknown>;
    const value = useMemo<ComponentViewport>(() => ({ width, height, y }), [width, height, y]);

    let rendered: ReactNode = children;
    if (React.isValidElement(children)) {
      const hasExtra = Object.keys(restProps).length > 0;
      const childRef = getElementRef(children);
      if (hasExtra || ref) {
        rendered = React.cloneElement(children, {
          ...restProps,
          ...(ref ? { ref: mergeRefs(childRef, ref) } : {}),
        } as Record<string, unknown>);
      }
    }

    return (
      <ComponentViewportContext.Provider value={value}>
        {rendered}
      </ComponentViewportContext.Provider>
    );
  },
);

// --- Lightweight Error Boundary for code components & overrides ---
class ShimErrorBoundary extends Component<
  { fallback?: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (import.meta.env.DEV) {
      console.error("[framer-shim] Component error:", error, info);
    }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}

// --- Motion tag lookup helper ---
const motionRecord = motion as unknown as Record<
  string,
  React.ComponentType<Record<string, unknown>>
>;

export function getMotionTag(as?: string): React.ComponentType<Record<string, unknown>> {
  if (as && as !== "search" && as !== "slot" && as !== "template" && motionRecord[as]) {
    return motionRecord[as];
  }
  return motionRecord.div;
}

// --- Container & SmartComponentScopedContainer ---
export interface ContainerProps {
  as?: string;
  layoutId?: string;
  layout?: unknown;
  scopeId?: string;
  nodeId?: string;
  isAuthoredByUser?: boolean;
  isModuleExternal?: boolean;
  inComponentSlot?: boolean;
  rendersWithMotion?: boolean;
  __withFX?: boolean;
  children?: ReactNode;
}

export const Container = forwardRef<unknown, ContainerProps>(function Container(props, ref) {
  const {
    as,
    layoutId,
    scopeId: _scopeId,
    nodeId: _nodeId,
    isAuthoredByUser: _isAuthored,
    isModuleExternal: _isExternal,
    inComponentSlot: _inSlot,
    rendersWithMotion: _rendersWithMotion,
    __withFX: _withFX,
    children,
    ...rest
  } = props as ContainerProps & Record<string, unknown>;

  const containerLayoutId = layoutId ? `${layoutId}-container` : undefined;
  const MotionTag = getMotionTag(as);

  let renderedChildren = children;
  if (layoutId && React.isValidElement(children)) {
    const childProps = children.props as { layoutId?: string };
    if (!childProps.layoutId) {
      renderedChildren = React.cloneElement(children, { layoutId } as Record<string, unknown>);
    }
  }

  return (
    <ShimErrorBoundary>
      <LayoutGroup id={layoutId ?? ""} inherit={rest.layout ? true : "id"}>
        <MotionTag ref={ref} layoutId={containerLayoutId} {...rest}>
          {renderedChildren}
        </MotionTag>
      </LayoutGroup>
    </ShimErrorBoundary>
  );
});

export interface SmartComponentScopedContainerProps {
  as?: string;
  layoutId?: string;
  layoutDependency?: unknown;
  scopeId?: string;
  nodeId?: string;
  isAuthoredByUser?: boolean;
  isModuleExternal?: boolean;
  inComponentSlot?: boolean;
  rendersWithMotion?: boolean;
  children?: ReactNode;
}

export const SmartComponentScopedContainer = forwardRef<
  unknown,
  SmartComponentScopedContainerProps
>(function SmartComponentScopedContainer(props, ref) {
  const {
    as = "div",
    layoutId,
    layoutDependency,
    scopeId: _scopeId,
    nodeId: _nodeId,
    isAuthoredByUser: _isAuthored,
    isModuleExternal: _isExternal,
    inComponentSlot: _inSlot,
    rendersWithMotion,
    children,
    ...rest
  } = props as SmartComponentScopedContainerProps & Record<string, unknown>;

  if (rendersWithMotion) {
    const MotionTag = getMotionTag(as);
    return (
      <ShimErrorBoundary>
        <MotionTag ref={ref} layoutId={layoutId} layoutDependency={layoutDependency} {...rest}>
          {children}
        </MotionTag>
      </ShimErrorBoundary>
    );
  }

  return (
    <ShimErrorBoundary>{React.createElement(as, { ...rest, ref }, children)}</ShimErrorBoundary>
  );
});

// --- withCodeBoundaryForOverrides ---
const overrideCache = new WeakMap<
  Function,
  WeakMap<
    React.ComponentType<Record<string, unknown>>,
    React.ComponentType<Record<string, unknown>>
  >
>();

export function withCodeBoundaryForOverrides<T extends object>(
  Comp: React.ComponentType<T>,
  opts: {
    scopeId?: string;
    nodeId?: string;
    override?: (c: React.ComponentType<T>) => React.ComponentType<T>;
  },
) {
  const overrideFn = opts?.override;
  let Resolved: React.ComponentType<Record<string, unknown>> = Comp as React.ComponentType<
    Record<string, unknown>
  >;

  if (typeof overrideFn === "function") {
    let compMap = overrideCache.get(overrideFn);
    if (!compMap) {
      compMap = new WeakMap();
      overrideCache.set(overrideFn, compMap);
    }
    const cached = compMap.get(Comp as React.ComponentType<Record<string, unknown>>);
    if (cached) {
      Resolved = cached;
    } else {
      Resolved = overrideFn(Comp) as React.ComponentType<Record<string, unknown>>;
      compMap.set(Comp as React.ComponentType<Record<string, unknown>>, Resolved);
    }
  }

  const Wrapped = forwardRef<unknown, T>((props, ref) => (
    <ShimErrorBoundary
      fallback={React.createElement(Comp as React.ComponentType<Record<string, unknown>>, {
        ...(props as Record<string, unknown>),
        ref,
      })}
    >
      {React.createElement(Resolved, { ...(props as Record<string, unknown>), ref })}
    </ShimErrorBoundary>
  ));
  Wrapped.displayName = `WithCodeBoundary(${Comp.displayName || Comp.name || "Component"})`;
  return Wrapped;
}

// --- useVariantState ---
export const CycleVariantState = Symbol("CycleVariantState");

export interface UseVariantStateOptions {
  defaultVariant: string;
  cycleOrder: string[];
  variant?: string;
  transitions?: Record<string, Partial<Transition>>;
  enabledGestures?: Record<
    string,
    { hover?: boolean; pressed?: boolean; loading?: boolean; error?: boolean }
  >;
  variantProps?: Record<string, Record<string, Record<string, unknown>>>;
  variantClassNames?: Record<string, string>;
  ref?: React.RefObject<HTMLElement | null>;
}

export function useVariantState(options: UseVariantStateOptions) {
  const {
    defaultVariant,
    cycleOrder,
    variant,
    transitions,
    enabledGestures,
    variantProps,
    variantClassNames,
  } = options;

  const validSet = useMemo(() => new Set(cycleOrder), [cycleOrder]);
  const resolveVariant = useCallback(
    (v?: string) => (v && validSet.has(v) ? v : defaultVariant),
    [validSet, defaultVariant],
  );

  const initialVariant = resolveVariant(variant);
  const [baseVariant, setBaseVariantState] = useState<string>(initialVariant);
  const lastPropVariantRef = useRef(variant);

  // Sync external `variant` prop changes immediately during render (matches Framer lg)
  let currentBase = baseVariant;
  if (variant !== lastPropVariantRef.current) {
    lastPropVariantRef.current = variant;
    const resolved = resolveVariant(variant);
    if (resolved !== baseVariant) {
      currentBase = resolved;
      setBaseVariantState(resolved);
    }
  }

  const [gestureState, setGestureStateRaw] = useState({
    isHovered: false,
    isPressed: false,
    isLoading: false,
    isError: false,
  });

  const setGestureState = useCallback(
    (
      patch: Partial<{
        isHovered: boolean;
        isPressed: boolean;
        isLoading: boolean;
        isError: boolean;
      }>,
    ) => {
      setGestureStateRaw((prev) => ({ ...prev, ...patch }));
    },
    [],
  );

  const clearLoadingGesture = useCallback(() => {
    setGestureStateRaw((prev) => (prev.isLoading ? { ...prev, isLoading: false } : prev));
  }, []);

  const setVariant = useCallback(
    (next: string | symbol) => {
      setBaseVariantState((prev) => {
        if (next === CycleVariantState) {
          const idx = cycleOrder.indexOf(prev);
          return cycleOrder[(idx + 1) % cycleOrder.length] ?? defaultVariant;
        }
        if (typeof next === "string" && validSet.has(next)) {
          return next;
        }
        return prev;
      });
    },
    [cycleOrder, defaultVariant, validSet],
  );

  const activeGesturesForVariant = enabledGestures?.[currentBase];
  let activeGesture: "error" | "loading" | "pressed" | "hover" | undefined;
  if (gestureState.isError && activeGesturesForVariant?.error) activeGesture = "error";
  else if (gestureState.isLoading && activeGesturesForVariant?.loading) activeGesture = "loading";
  else if (gestureState.isPressed && activeGesturesForVariant?.pressed) activeGesture = "pressed";
  else if (gestureState.isHovered && activeGesturesForVariant?.hover) activeGesture = "hover";

  const gestureVariant = activeGesture ? `${currentBase}-${activeGesture}` : undefined;

  const variants = useMemo(() => {
    const out: string[] = [];
    if (currentBase !== defaultVariant) out.push(currentBase);
    if (gestureVariant) out.push(gestureVariant);
    return out;
  }, [currentBase, defaultVariant, gestureVariant]);

  const classNames = cx(
    variantClassNames?.[currentBase] ?? `framer-v-${currentBase}`,
    activeGesture,
  );

  const transition = transitions?.[currentBase] ?? transitions?.default;

  const gestureHandlers = useMemo(() => {
    const handlers: Record<string, () => void> = {
      onMouseEnter: () => setGestureState({ isHovered: true }),
      onMouseLeave: () => setGestureState({ isHovered: false, isPressed: false }),
    };
    if (activeGesturesForVariant?.pressed) {
      handlers.onTapStart = () => setGestureState({ isPressed: true });
      handlers.onTapCancel = () => setGestureState({ isPressed: false });
      handlers.onTap = () => setGestureState({ isPressed: false });
    }
    return handlers;
  }, [activeGesturesForVariant?.pressed, setGestureState]);

  const addVariantProps = useCallback(
    (nodeId: string) => {
      return Object.assign(
        {},
        variantProps?.[currentBase]?.[nodeId],
        gestureVariant ? variantProps?.[gestureVariant]?.[nodeId] : undefined,
      );
    },
    [variantProps, currentBase, gestureVariant],
  );

  return {
    variants,
    baseVariant: currentBase,
    gestureVariant,
    isLoading: gestureState.isLoading,
    classNames,
    transition,
    gestureHandlers,
    setVariant,
    setGestureState,
    clearLoadingGesture,
    addVariantProps,
  };
}
