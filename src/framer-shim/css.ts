import React, { useEffect, useInsertionEffect } from "react";

// --- cx ---
export function cx(...classNames: Array<string | false | void | null | 0 | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

// --- RenderTarget ---
export const RenderTarget = {
  canvas: "CANVAS",
  export: "EXPORT",
  thumbnail: "THUMBNAIL",
  preview: "PREVIEW",
  current: () => "PREVIEW" as const,
  hasRestrictions: () => false,
};

// --- withCSS ---
const injectedRules = new Set<string>();
let sharedStyleEl: HTMLStyleElement | null = null;

function ensureSharedStyleEl(): HTMLStyleElement | null {
  if (typeof document === "undefined") return null;
  if (sharedStyleEl && sharedStyleEl.isConnected) return sharedStyleEl;
  const existing = document.querySelector<HTMLStyleElement>('style[data-framer-css="true"]');
  if (existing) {
    sharedStyleEl = existing;
    return existing;
  }
  const el = document.createElement("style");
  el.type = "text/css";
  el.setAttribute("data-framer-css", "true");
  document.head.appendChild(el);
  sharedStyleEl = el;
  return el;
}

function injectCSSRules(rules: string[]): void {
  const styleEl = ensureSharedStyleEl();
  if (!styleEl) return;
  let batch = "";
  for (const raw of rules) {
    if (!raw) continue;
    const rule = raw.trim();
    if (!rule || injectedRules.has(rule)) continue;
    injectedRules.add(rule);
    batch += rule + "\n";
  }
  if (batch) {
    styleEl.appendChild(document.createTextNode(batch));
  }
}

type CSSInput<T> = ((target: string, props?: T) => string[]) | string[] | string;

export function withCSS<T extends object>(
  Component: React.ComponentType<T>,
  escapedCSS: CSSInput<T>,
  _componentSerializationId?: string,
) {
  const Wrapped = React.forwardRef<unknown, T>((props, ref) => {
    useInsertionEffect(() => {
      let rules: string[];
      if (typeof escapedCSS === "function") {
        rules = escapedCSS(RenderTarget.current(), props as T);
      } else if (Array.isArray(escapedCSS)) {
        rules = escapedCSS;
      } else if (typeof escapedCSS === "string") {
        rules = escapedCSS.split("\n");
      } else {
        rules = [];
      }
      injectCSSRules(rules);
    });

    return React.createElement(Component as React.ComponentType<Record<string, unknown>>, {
      ...(props as Record<string, unknown>),
      ref,
    });
  });

  Wrapped.displayName = Component.displayName || Component.name || "WithCSS";
  return Wrapped;
}

// --- Fonts ---
type ComponentWithFonts = React.ComponentType<never> & { fonts?: unknown[] };

export function addFonts(
  component: unknown,
  fontsOrBundles: unknown[],
  _flags?: { supportsExplicitInterCodegen?: boolean },
): void {
  if (component && (typeof component === "function" || typeof component === "object")) {
    (component as ComponentWithFonts).fonts = fontsOrBundles;
  }
}

export function getFonts(component: unknown): unknown[] {
  if (component && (typeof component === "function" || typeof component === "object")) {
    return (component as ComponentWithFonts).fonts ?? [];
  }
  return [];
}

export function getFontsFromSharedStyle(fonts: unknown[] | undefined): unknown[] {
  if (!fonts || fonts.length === 0) {
    return [{ explicitInter: false, fonts: [] }];
  }
  return fonts;
}

export const fontStore = {
  isSelectorLoaded: (_selector: string) => true,
  loadFonts: async (_selectors: string[]) => ({ newlyLoadedFontCount: 0 }),
  loadWebFontsFromSelectors: async (_selectors: string[]) => [] as unknown[],
  loadMissingFonts: async () => {},
};

// --- ControlType & addPropertyControls ---
export const ControlType = {
  Boolean: "boolean",
  Number: "number",
  String: "string",
  Color: "color",
  Enum: "enum",
  SegmentedEnum: "segmentedenum",
  File: "file",
  Image: "image",
  ResponsiveImage: "responsiveimage",
  ComponentInstance: "componentinstance",
  Slot: "slot",
  Array: "array",
  Object: "object",
  Transition: "transition",
  Link: "link",
  Date: "date",
  Font: "font",
  Padding: "padding",
  BorderRadius: "borderradius",
  FusedNumber: "fusednumber",
  EventHandler: "eventhandler",
  ChangeHandler: "changehandler",
  MotionValue: "motionvalue",
  Border: "border",
  BoxShadow: "boxshadow",
  Cursor: "cursor",
  TrackingId: "trackingid",
  RichText: "richtext",
  VectorSetItem: "vectorsetitem",
  DataSource: "datasource",
  CollectionReference: "collectionreference",
  MultiCollectionReference: "multicollectionreference",
  Theme: "theme",
  Instance: "instance",
} as const;

export function addPropertyControls(_component: unknown, _controls: unknown): void {
  // Editor-only metadata; intentional no-op at runtime.
}

// --- Locale, metadata, environment & misc stubs ---
const DEFAULT_LOCALE_INFO = {
  activeLocale: undefined as string | undefined,
  contentLocale: undefined as string | undefined,
  locales: [] as string[],
  setLocale: (_locale: unknown) => {},
};

export function useLocaleInfo() {
  return DEFAULT_LOCALE_INFO;
}

export function useMetadata(metadata?: { title?: string; description?: string }) {
  useEffect(() => {
    if (metadata?.title && typeof document !== "undefined") {
      document.title = metadata.title;
    }
  }, [metadata?.title]);
}

export function useCustomCursors(_cursors?: Record<string, unknown>): void {
  // No custom cursors in templates.
}

export function useIsOnFramerCanvas(): boolean {
  return false;
}

export function useIsStaticRenderer(): boolean {
  return false;
}

export function useIsInCurrentNavigationTarget(): boolean {
  return true;
}

export async function forwardLoader(): Promise<undefined> {
  return undefined;
}

export async function runTasksWithYield(
  tasks: Array<() => unknown>,
): Promise<PromiseSettledResult<unknown>[]> {
  return Promise.allSettled(tasks.map((fn) => fn()));
}

export function Color(input: unknown): { toValue: () => string } {
  return {
    toValue: () => String(input ?? ""),
  };
}
