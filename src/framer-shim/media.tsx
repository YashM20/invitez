import { animate, inView, motion, stagger, useReducedMotion } from "motion/react";
import React, {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react";
import { getMotionTag, mergeRefs } from "./breakpoints";
import { cx } from "./css";
import { HERO_PRELOADS } from "../shell/heroPreloads";
import { useAssetManifest, type AssetManifestEntry } from "./template-root";

// --- getLoadingLazyAtYPosition ---
export function getLoadingLazyAtYPosition(y: number): "lazy" | undefined {
  return y > 1000 ? "lazy" : undefined;
}

// --- Image ---
export interface BackgroundImage {
  src?: string;
  alt?: string;
  srcSet?: string;
  sizes?: string;
  pixelWidth?: number;
  pixelHeight?: number;
  intrinsicWidth?: number;
  intrinsicHeight?: number;
  positionX?: string;
  positionY?: string;
  fit?: "fill" | "fit" | "stretch" | "tile";
  backgroundSize?: number;
  loading?: "lazy" | "eager";
  fetchPriority?: "high" | "low" | "auto";
}

export interface FramerImageProps {
  as?: string;
  background?: BackgroundImage;
  fitImageDimension?: "width" | "height";
  alt?: string;
  draggable?: boolean;
  style?: CSSProperties;
  children?: ReactNode;
  lightbox?: unknown;
}

function mapFitToObjectFit(fit?: string): CSSProperties["objectFit"] {
  switch (fit) {
    case "fit":
      return "contain";
    case "stretch":
      return "fill";
    case "fill":
    default:
      return "cover";
  }
}

function formatObjectPosition(positionX?: string, positionY?: string): string {
  const px = positionX ?? "center";
  const py = positionY ?? "center";
  if (px === "center" && py === "center") return "center";
  return `${px} ${py}`;
}

function buildPictureSources(
  bg: BackgroundImage,
  entry: AssetManifestEntry | undefined,
): {
  webpSrc: string;
  webpSrcSet?: string;
  avifSrcSet?: string;
  sizes?: string;
} {
  if (!entry || entry.kind !== "image") {
    return {
      webpSrc: entry?.src ?? bg.src ?? "",
      webpSrcSet: entry ? undefined : bg.srcSet,
      sizes: !entry && bg.srcSet ? bg.sizes : undefined,
    };
  }

  if (entry.variants && entry.variants.length > 0) {
    const webpSrcSet = entry.variants.map((v) => `${v.webp} ${v.width}w`).join(", ");
    const avifSrcSet = entry.variants.map((v) => `${v.avif} ${v.width}w`).join(", ");
    return {
      webpSrc: entry.src,
      webpSrcSet,
      avifSrcSet,
      sizes: bg.sizes ?? "100vw",
    };
  }

  return {
    webpSrc: entry.src,
    avifSrcSet: entry.avif,
    sizes: bg.sizes,
  };
}

// PORT: faithful port of the runtime's image decoding hook (`Jo` in framer.CkRZfaDr.mjs):
// images start with decoding="async" (or "auto" when avoidAsyncDecoding) and switch to
// decoding="auto" once loaded, on load or on mount if already complete. The original's rendered
// markup is therefore almost all decoding="auto". Staying "async" forever let Chromium paint a
// frame before an already-loaded image's decode landed, intermittently leaving images blank.
function useFramerImageDecoding(avoidAsyncDecoding = false) {
  const decoding = useRef<"auto" | "async">(avoidAsyncDecoding ? "auto" : "async");
  const markAuto = useCallback((img: HTMLImageElement) => {
    decoding.current = "auto";
    img.decoding = "auto";
  }, []);
  const onImageLoad = useCallback(
    (e: React.SyntheticEvent<HTMLImageElement>) => markAuto(e.currentTarget),
    [markAuto],
  );
  const onImageMount = useCallback(
    (img: HTMLImageElement | null) => {
      if (img?.complete) markAuto(img);
    },
    [markAuto],
  );
  return { decoding: decoding.current, onImageLoad, onImageMount };
}

export const Image = forwardRef<unknown, FramerImageProps>(function FramerImage(props, ref) {
  const {
    as,
    background,
    fitImageDimension,
    alt,
    draggable,
    style,
    children,
    lightbox: _lightbox,
    ...rest
  } = props;

  const manifest = useAssetManifest();
  const MotionTag = getMotionTag(as);
  const { decoding, onImageLoad, onImageMount } = useFramerImageDecoding(); // PORT: see hook

  const outerStyle: CSSProperties = { ...style };
  if (background) {
    delete outerStyle.background;
  }
  if (fitImageDimension && background?.pixelWidth && background?.pixelHeight) {
    outerStyle[fitImageDimension] = "auto";
    outerStyle.aspectRatio = `${background.pixelWidth} / ${background.pixelHeight}`;
  }

  let bgNode: ReactNode = null;
  if (background?.src) {
    const baseSrc = background.src.split("?")[0];
    const entry = manifest?.byLocalSrc[baseSrc] ?? manifest?.byOriginalUrl[baseSrc];
    const objectPosition = formatObjectPosition(background.positionX, background.positionY);

    if (background.fit === "tile") {
      const bgSize = background.backgroundSize ?? 1;
      const pw = background.pixelWidth ?? entry?.width ?? 100;
      const tilePx = Math.round(bgSize * (pw / 2) * 2) / 2;
      bgNode = (
        <div
          data-framer-background-image-wrapper="true"
          style={{
            position: "absolute",
            borderRadius: "inherit",
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
            backgroundImage: `url(${entry?.src ?? background.src})`,
            backgroundRepeat: "repeat",
            backgroundPosition: objectPosition,
            backgroundSize: `${tilePx}px auto`,
          }}
        />
      );
    } else {
      const { webpSrc, webpSrcSet, avifSrcSet, sizes } = buildPictureSources(background, entry);
      // PORT: promote only the template's Section 1 hero image to fetchPriority="high"
      // (12/14 templates omit loading="lazy" on page-level below-the-fold images, so promoting
      // every non-lazy image would dilute priority).
      const heroSrc = manifest ? HERO_PRELOADS[manifest.slug]?.heroImageSrc : undefined;
      const isHeroImage =
        Boolean(heroSrc) &&
        background.loading !== "lazy" &&
        background.fetchPriority !== "low" &&
        (entry?.src === heroSrc || baseSrc === heroSrc);
      const imgEl = (
        <img
          ref={onImageMount}
          decoding={decoding}
          onLoad={onImageLoad}
          width={background.pixelWidth ?? entry?.width}
          height={background.pixelHeight ?? entry?.height}
          sizes={sizes}
          srcSet={webpSrcSet}
          src={webpSrc}
          alt={alt ?? background.alt ?? ""}
          loading={background.loading}
          fetchPriority={background.fetchPriority ?? (isHeroImage ? "high" : undefined)}
          draggable={draggable}
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            borderRadius: "inherit",
            objectPosition,
            objectFit: mapFitToObjectFit(background.fit),
          }}
        />
      );

      bgNode = (
        <div
          data-framer-background-image-wrapper="true"
          style={{
            position: "absolute",
            borderRadius: "inherit",
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
          }}
        >
          {avifSrcSet ? (
            // PORT: propagate borderRadius through display:contents <picture> so <img borderRadius="inherit"> clips to rounded/oval hosts
            <picture style={{ display: "contents", borderRadius: "inherit" }}>
              <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
              {imgEl}
            </picture>
          ) : (
            imgEl
          )}
        </div>
      );
    }
  }

  return (
    <MotionTag ref={ref} style={outerStyle} {...rest}>
      {bgNode}
      {children}
    </MotionTag>
  );
});

// --- RichText ---
const HTML_TAG_RE = /^[a-z][a-z0-9]*$/;

function getMotionOrHtmlTagName(type: unknown): string | null {
  if (typeof type === "string") return type;
  if (type && (typeof type === "object" || typeof type === "function")) {
    const t = type as {
      displayName?: string;
      render?: { displayName?: string; name?: string };
      $$typeof?: symbol;
    };
    const dn = t.displayName ?? t.render?.displayName;
    if (dn && dn.startsWith("motion.")) {
      return dn.slice(7);
    }
    // Check framer-motion's internal render function or Symbol tag
    for (const sym of Object.getOwnPropertySymbols(type)) {
      const val = (type as Record<symbol, unknown>)[sym];
      if (typeof val === "string" && HTML_TAG_RE.test(val)) {
        return val;
      }
    }
    // Fallback: match against motion[tag] identity for common text tags
    const mRec = motion as unknown as Record<string, unknown>;
    for (const tag of [
      "p",
      "span",
      "a",
      "h1",
      "h2",
      "h3",
      "h4",
      "h5",
      "h6",
      "strong",
      "em",
      "u",
      "s",
      "ul",
      "ol",
      "li",
      "blockquote",
      "code",
      "pre",
      "br",
    ]) {
      if (mRec[tag] === type) return tag;
    }
  }
  return null;
}

// PORT: RichText text-effect tokenizer & appear animation matching Framer runtime Wg/Bg/Ug/Kg/Zg (framer.CkRZfaDr.mjs L11340-11710, L20595-20606).
interface TextEffectValues {
  opacity?: number;
  x?: number;
  y?: number;
  scale?: number;
  rotate?: number;
  rotateX?: number;
  rotateY?: number;
  skewX?: number;
  skewY?: number;
  filter?: string;
}

interface RichTextEffect {
  type?: "appear";
  trigger?: "onMount" | "onInView" | "onScrollTarget";
  tokenization?: "character" | "word" | "line" | "element";
  effect?: TextEffectValues;
  transition?: Record<string, unknown> & { delay?: number };
  startDelay?: number;
  repeat?: boolean;
  threshold?: number;
  target?: { ref?: React.RefObject<HTMLElement | null>; offset?: number };
}

interface TextTokenizer {
  text: (str: string) => ReactNode;
  props: (
    baseStyle?: CSSProperties,
  ) => { ref: React.RefObject<HTMLElement | null>; style: CSSProperties } | undefined;
}

const TEXT_EFFECT_DEFAULTS: Record<string, number | string> = {
  opacity: 1,
  y: 0,
  x: 0,
  scale: 1,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  skewX: 0,
  skewY: 0,
  filter: "none",
};

const GRAPHEME_RE =
  /\p{Regional_Indicator}{2}|\p{Emoji}\p{Emoji_Modifier}?\p{Variation_Selector}?(?:\u{200d}\p{Emoji}\p{Emoji_Modifier}?\p{Variation_Selector}?)*|./gu;

function buildTextEffectTransform(eff: TextEffectValues): string {
  const parts: string[] = [];
  if (typeof eff.x === "number") parts.push(`translateX(${eff.x}px)`);
  if (typeof eff.y === "number") parts.push(`translateY(${eff.y}px)`);
  if (typeof eff.scale === "number") parts.push(`scale(${eff.scale})`);
  if (typeof eff.rotate === "number") parts.push(`rotate(${eff.rotate}deg)`);
  if (typeof eff.rotateX === "number") parts.push(`rotateX(${eff.rotateX}deg)`);
  if (typeof eff.rotateY === "number") parts.push(`rotateY(${eff.rotateY}deg)`);
  if (typeof eff.skewX === "number") parts.push(`skewX(${eff.skewX}deg)`);
  if (typeof eff.skewY === "number") parts.push(`skewY(${eff.skewY}deg)`);
  return parts.join(" ");
}

function getTextEffectInitialStyle(
  applyInitial: boolean,
  eff: RichTextEffect | undefined,
  reducedMotion: boolean,
): CSSProperties | undefined {
  if (!eff?.effect) return undefined;
  const isElement = eff.tokenization === "element";
  if (!applyInitial) {
    return isElement ? undefined : { display: "inline-block" };
  }
  return {
    ...(isElement ? {} : { display: "inline-block" }),
    opacity: eff.effect.opacity,
    filter: reducedMotion ? undefined : eff.effect.filter,
    transform: reducedMotion ? undefined : buildTextEffectTransform(eff.effect),
  };
}

function buildTextEffectKeyframes(
  eff: TextEffectValues,
  reducedMotion: boolean,
): Record<string, [number | string, number | string]> {
  const kf: Record<string, [number | string, number | string]> = {};
  for (const key of Object.keys(eff) as Array<keyof TextEffectValues>) {
    if (!(key in TEXT_EFFECT_DEFAULTS)) continue;
    const initVal = eff[key];
    const targetVal = TEXT_EFFECT_DEFAULTS[key];
    if (initVal === undefined || targetVal === undefined) continue;
    if (reducedMotion && key !== "opacity") continue;
    kf[key] = [initVal, targetVal];
  }
  return kf;
}

function tokenizeTextString(
  str: string,
  tokenization: NonNullable<RichTextEffect["tokenization"]>,
  tokenRefs: Set<React.RefObject<HTMLElement | null>>,
  reducedMotion: boolean,
  spanStyle: CSSProperties | undefined,
): ReactNode {
  if (reducedMotion) {
    const r = React.createRef<HTMLElement | null>();
    tokenRefs.add(r);
    return (
      <span ref={r} style={spanStyle}>
        {str}
      </span>
    );
  }
  switch (tokenization) {
    case "character":
    case "line": {
      const words = str.split(" ");
      const last = words.length - 1;
      return words.map((word, wi) => {
        const isLast = wi === last;
        const nowrap = word.length <= 12;
        const chars = word.match(GRAPHEME_RE) ?? [];
        return (
          <React.Fragment key={`${word}${wi}${isLast}`}>
            <span style={{ whiteSpace: nowrap ? "nowrap" : "unset" }}>
              {chars.map((ch, ci) => {
                const r = React.createRef<HTMLElement | null>();
                tokenRefs.add(r);
                return (
                  <span key={`${ch}${ci}`} ref={r} style={spanStyle}>
                    {ch}
                  </span>
                );
              })}
            </span>
            {isLast ? null : " "}
          </React.Fragment>
        );
      });
    }
    case "word": {
      const words = str.split(" ");
      const last = words.length - 1;
      return words.map((word, wi) => {
        const isLast = wi === last;
        const r = React.createRef<HTMLElement | null>();
        tokenRefs.add(r);
        return (
          <React.Fragment key={`${word}${wi}${isLast}`}>
            <span ref={r} style={spanStyle}>
              {word}
            </span>
            {isLast ? null : " "}
          </React.Fragment>
        );
      });
    }
    default:
      return str;
  }
}

function useRichTextEffect(
  effect: RichTextEffect | undefined,
  containerRef: React.RefObject<HTMLElement | null>,
) {
  const tokenRefs = useRef<Set<React.RefObject<HTMLElement | null>>>(new Set()).current;
  const reducedMotion = Boolean(useReducedMotion());
  const stateRef = useRef({
    hasMounted: false,
    hasAnimatedOnce: false,
    isAnimating: false,
    effect,
  });
  stateRef.current.effect = effect;

  const trigger = effect?.trigger ?? "onMount";
  const targetRef = effect?.target?.ref;
  const targetOffset = effect?.target?.offset;
  const threshold = effect?.threshold;

  useEffect(() => {
    if (!effect) return;
    stateRef.current.hasMounted = true;
    const cleanups: Array<() => void> = [];

    const play = () => {
      const cur = stateRef.current.effect;
      if (!cur || !cur.effect) return;
      if (cur.repeat !== true && stateRef.current.hasAnimatedOnce) return;
      if (cur.type === "appear" && stateRef.current.isAnimating) return;

      const els: HTMLElement[] = [];
      for (const r of tokenRefs) {
        if (r.current) els.push(r.current);
      }
      if (els.length === 0) return;

      stateRef.current.hasAnimatedOnce = true;
      stateRef.current.isAnimating = true;

      const kf = buildTextEffectKeyframes(cur.effect, reducedMotion);
      const tr = cur.transition ?? {};
      const startDelay = cur.startDelay ?? 0;
      const tok = cur.tokenization ?? "character";

      if (tok === "line") {
        const lines: HTMLElement[][] = [];
        let curLine: HTMLElement[] = [];
        let lastTop: number | null = null;
        for (const el of els) {
          const top = el.offsetTop;
          const h = el.offsetHeight;
          if (!h || lastTop === null || top === lastTop) {
            curLine.push(el);
          } else {
            lines.push(curLine);
            curLine = [el];
          }
          if (h) lastTop = top;
        }
        if (curLine.length > 0) lines.push(curLine);
        const ctrls = lines.map((lineEls, idx) =>
          animate(
            lineEls,
            kf as Record<string, unknown>,
            {
              ...tr,
              restDelta: 0.001,
              delay: startDelay + idx * (typeof tr.delay === "number" ? tr.delay : 0),
            } as Parameters<typeof animate>[2],
          ),
        );
        Promise.all(ctrls.map((c) => c.finished)).then(() => {
          stateRef.current.isAnimating = false;
        });
        cleanups.push(() => {
          for (const c of ctrls) c.stop();
        });
      } else {
        const ctrl = animate(
          els,
          kf as Record<string, unknown>,
          {
            ...tr,
            restDelta: 0.001,
            delay: stagger(typeof tr.delay === "number" ? tr.delay : 0, { startDelay }),
          } as Parameters<typeof animate>[2],
        );
        ctrl.finished.then(() => {
          stateRef.current.isAnimating = false;
        });
        cleanups.push(() => {
          ctrl.stop();
          if (stateRef.current.isAnimating) {
            stateRef.current.isAnimating = false;
            stateRef.current.hasAnimatedOnce = false;
          }
        });
      }
    };

    let stopObserver: (() => void) | undefined;
    if (trigger === "onMount") {
      play();
    } else if (trigger === "onInView" && containerRef.current) {
      stopObserver = inView(
        containerRef.current,
        () => {
          play();
        },
        { amount: threshold ?? 0 },
      );
    } else if (trigger === "onScrollTarget" && targetRef?.current) {
      stopObserver = inView(
        targetRef.current,
        () => {
          play();
        },
        {
          amount: threshold ?? 0,
          margin: targetOffset ? (`${targetOffset}px 0px 0px 0px` as never) : undefined,
        },
      );
    }

    return () => {
      stopObserver?.();
      for (const fn of cleanups) fn();
    };
  }, [effect, trigger, targetRef, targetOffset, threshold, tokenRefs, reducedMotion, containerRef]);

  const hasEffect = Boolean(effect);
  const tokenization = effect?.tokenization ?? "character";

  return useMemo(
    () => ({
      getTokenizer: (): TextTokenizer | undefined => {
        tokenRefs.clear();
        if (!hasEffect) return undefined;
        const { hasMounted, hasAnimatedOnce, effect: cur } = stateRef.current;
        const needsInitial = !(
          (hasMounted && (cur?.trigger ?? "onMount") === "onMount") ||
          (hasAnimatedOnce &&
            !cur?.repeat &&
            (cur?.trigger === "onInView" || cur?.trigger === "onScrollTarget"))
        );
        const spanStyle = getTextEffectInitialStyle(needsInitial, cur, reducedMotion);
        return {
          text: (str: string) =>
            tokenizeTextString(str, tokenization, tokenRefs, reducedMotion, spanStyle),
          props: (baseStyle?: CSSProperties) => {
            if (cur?.tokenization !== "element") return undefined;
            const r = React.createRef<HTMLElement | null>();
            tokenRefs.add(r);
            return { ref: r, style: { ...baseStyle, ...spanStyle } };
          },
        };
      },
    }),
    [hasEffect, tokenization, tokenRefs, reducedMotion],
  );
}

function processRichTextNode(
  node: ReactNode,
  presets: Record<string, string> | undefined,
  textOverride: string | undefined,
  tokenizer: TextTokenizer | undefined,
  depth = 0,
): ReactNode {
  if (!React.isValidElement(node)) {
    const val = textOverride !== undefined ? textOverride : node;
    return typeof val === "string" && tokenizer ? tokenizer.text(val) : val;
  }

  const isFrag = node.type === React.Fragment;
  const curDepth = depth === 0 && isFrag ? -1 : depth;

  const elProps = node.props as Record<string, unknown> & {
    children?: ReactNode;
    className?: string;
    style?: CSSProperties;
    start?: number;
    "data-preset-tag"?: string;
  };

  let rawChildren = React.Children.toArray(elProps.children);
  if (textOverride !== undefined) {
    rawChildren = rawChildren.slice(0, 1);
  }

  let allBr = true;
  const processedChildren = rawChildren.map((child) => {
    if (!React.isValidElement(child) || child.type !== "br") {
      allBr = false;
    }
    if (React.isValidElement(child)) {
      return processRichTextNode(child, presets, textOverride, tokenizer, curDepth + 1);
    }
    const val = textOverride !== undefined ? textOverride : child;
    return typeof val === "string" && tokenizer ? tokenizer.text(val) : val;
  });

  const { "data-preset-tag": presetTag, ...nextProps } = elProps;
  const tagName = getMotionOrHtmlTagName(node.type);

  if (tagName) {
    const key = presetTag || tagName;
    const presetClass = presets?.[key];
    nextProps.className = cx("framer-text", elProps.className, presetClass);
    if (tokenizer && curDepth === 0 && !allBr) {
      const extra = tokenizer.props(nextProps.style);
      if (extra) Object.assign(nextProps, extra);
    }
    if (key === "ol") {
      const start = Number(elProps.start) || 1;
      const count = React.Children.count(elProps.children);
      const maxDigits = String(start + Math.max(0, count - 1)).length;
      nextProps.style = {
        ...elProps.style,
        "--max-list-digits": maxDigits,
      } as CSSProperties;
    }
  }

  return React.cloneElement(node, nextProps, ...processedChildren);
}

export interface RichTextProps {
  as?: string;
  children?: ReactNode;
  text?: string;
  html?: string;
  htmlFromDesign?: string;
  fonts?: string[];
  verticalAlignment?: "top" | "center" | "bottom";
  stylesPresetsClassNames?: Record<string, string>;
  stylesPresetsClassName?: string;
  withExternalLayout?: boolean;
  viewBox?: string;
  viewBoxScale?: number;
  visible?: boolean;
  name?: string;
  style?: CSSProperties;
  className?: string;
  __fromCanvasComponent?: boolean;
  anchorLinkOffsetY?: number;
  effect?: RichTextEffect;
  "data-framer-name"?: string;
}

export const RichText = forwardRef<unknown, RichTextProps>(function FramerRichText(props, ref) {
  const {
    as,
    children,
    text,
    html,
    htmlFromDesign,
    fonts: _fonts,
    verticalAlignment,
    stylesPresetsClassNames,
    stylesPresetsClassName: _presetCls,
    withExternalLayout: _withExt,
    viewBox,
    viewBoxScale = 1,
    visible,
    name,
    style,
    className,
    __fromCanvasComponent: _fromCanvas,
    anchorLinkOffsetY: _anchorOffset,
    effect,
    ...rest
  } = props;

  const fallbackRef = useRef<HTMLElement | null>(null);
  const mergedRef = mergeRefs(ref, fallbackRef);
  const textEffectCtrl = useRichTextEffect(effect, fallbackRef);

  if (visible === false) return null;

  const justifyContent =
    verticalAlignment === "center"
      ? "center"
      : verticalAlignment === "bottom"
        ? "flex-end"
        : undefined;

  const mergedStyle: CSSProperties = justifyContent ? { justifyContent, ...style } : { ...style };

  const rawHtml =
    typeof html === "string"
      ? html
      : typeof children === "string"
        ? children
        : typeof htmlFromDesign === "string"
          ? htmlFromDesign
          : null;

  if (rawHtml !== null) {
    const MotionTag = getMotionTag(as);
    return (
      <MotionTag
        ref={mergedRef}
        data-framer-component-type="RichTextContainer"
        data-framer-name={props["data-framer-name"] ?? name}
        className={className}
        style={mergedStyle}
        dangerouslySetInnerHTML={{ __html: rawHtml }}
        {...rest}
      />
    );
  }

  const processed = useMemo(() => {
    const tokenizer = textEffectCtrl.getTokenizer();
    return React.Children.map(children, (child) =>
      processRichTextNode(child, stylesPresetsClassNames, text, tokenizer),
    );
  }, [children, stylesPresetsClassNames, text, textEffectCtrl]);

  if (typeof viewBox === "string") {
    const svgEl = (
      <motion.svg
        ref={as ? undefined : (mergedRef as React.Ref<SVGSVGElement>)}
        viewBox={viewBox}
        className={as ? undefined : className}
        style={as ? { width: "100%", height: "100%", overflow: "visible" } : mergedStyle}
        data-framer-component-type={as ? undefined : "RichTextContainer"}
        data-framer-name={as ? undefined : (props["data-framer-name"] ?? name)}
        {...(as ? {} : rest)}
      >
        <motion.foreignObject
          width="100%"
          height="100%"
          className="framer-fit-text"
          transform={`scale(${viewBoxScale})`}
          style={{ overflow: "visible", transformOrigin: "center center" }}
        >
          {processed}
        </motion.foreignObject>
      </motion.svg>
    );

    if (as) {
      const MotionTag = getMotionTag(as);
      return (
        <MotionTag
          ref={mergedRef}
          data-framer-component-type="RichTextContainer"
          data-framer-name={props["data-framer-name"] ?? name}
          className={className}
          style={mergedStyle}
          {...rest}
        >
          {svgEl}
        </MotionTag>
      );
    }
    return svgEl;
  }

  const MotionTag = getMotionTag(as);
  return (
    <MotionTag
      ref={mergedRef}
      data-framer-component-type="RichTextContainer"
      data-framer-name={props["data-framer-name"] ?? name}
      className={className}
      style={mergedStyle}
      {...rest}
    >
      {processed}
    </MotionTag>
  );
});

// --- Link ---
const LinkContext = createContext(false);

export interface FramerLinkProps {
  href?: string | { webPageId?: string; hash?: string };
  openInNewTab?: boolean;
  smoothScroll?: boolean;
  relValues?: readonly string[];
  motionChild?: boolean;
  style?: CSSProperties;
  children: ReactElement;
  clickTrackingId?: string;
  preserveParams?: boolean;
  nodeId?: string;
  scopeId?: string;
}

export const Link = forwardRef<unknown, FramerLinkProps>(function FramerLink(props, ref) {
  const {
    href,
    openInNewTab,
    smoothScroll,
    relValues,
    motionChild: _motionChild,
    style,
    children,
  } = props;
  const isNested = useContext(LinkContext);

  if (!React.isValidElement(children)) {
    return children ?? null;
  }

  const resolvedHref =
    typeof href === "string"
      ? href
      : href && typeof href === "object" && href.hash
        ? `#${href.hash.replace(/^#/, "")}`
        : undefined;

  if (!resolvedHref) {
    return children;
  }

  const target = openInNewTab ? "_blank" : undefined;
  const rel =
    relValues && relValues.length > 0
      ? relValues.join(" ")
      : openInNewTab
        ? "noopener noreferrer"
        : undefined;

  const childProps = children.props as Record<string, unknown> & {
    style?: CSSProperties;
    onClick?: (e: React.MouseEvent) => void;
  };

  const handleHashClick = (e: React.MouseEvent) => {
    childProps.onClick?.(e);
    if (e.defaultPrevented) return;
    if (resolvedHref.startsWith("#")) {
      const id = resolvedHref.slice(1);
      const targetEl = id ? document.getElementById(id) : null;
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: smoothScroll ? "smooth" : "auto" });
      }
    }
  };

  if (isNested) {
    const triggerNavigation = () => {
      const a = document.createElement("a");
      a.href = resolvedHref;
      if (target) a.target = target;
      if (rel) a.rel = rel;
      a.click();
    };
    const isMotion =
      getMotionOrHtmlTagName(children.type) !== null && typeof children.type !== "string";
    const SpanTag = isMotion ? motion.span : "span";
    return React.createElement(
      SpanTag as React.ElementType,
      {
        ...childProps,
        ref,
        "data-nested-link": "true",
        role: "link",
        tabIndex: 0,
        style: { ...childProps.style, ...style },
        onClick: (e: React.MouseEvent) => {
          e.stopPropagation();
          triggerNavigation();
        },
        onKeyDown: (e: React.KeyboardEvent) => {
          if (e.key === "Enter") {
            e.preventDefault();
            triggerNavigation();
          }
        },
      },
      childProps.children as ReactNode,
    );
  }

  const childRef = (children.props as { ref?: React.Ref<unknown> })?.ref;
  return (
    <LinkContext.Provider value={true}>
      {React.cloneElement(children, {
        href: resolvedHref,
        target,
        rel,
        onClick: resolvedHref.startsWith("#") ? handleHashClick : childProps.onClick,
        style: style ? { ...childProps.style, ...style } : childProps.style,
        ...(ref ? { ref: mergeRefs(childRef, ref) } : {}),
      } as Record<string, unknown>)}
    </LinkContext.Provider>
  );
});
