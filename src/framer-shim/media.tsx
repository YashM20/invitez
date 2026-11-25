import { motion } from "motion/react";
import React, {
  createContext,
  forwardRef,
  useContext,
  useMemo,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react";
import { getMotionTag, mergeRefs } from "./breakpoints";
import { cx } from "./css";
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
      const isHero = background.loading !== "lazy" && background.fetchPriority !== "low";
      const imgEl = (
        <img
          decoding="async"
          width={background.pixelWidth ?? entry?.width}
          height={background.pixelHeight ?? entry?.height}
          sizes={sizes}
          srcSet={webpSrcSet}
          src={webpSrc}
          alt={alt ?? background.alt ?? ""}
          loading={background.loading}
          fetchPriority={background.fetchPriority ?? (isHero ? undefined : undefined)}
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

function processRichTextNode(
  node: ReactNode,
  presets: Record<string, string> | undefined,
  textOverride: string | undefined,
): ReactNode {
  if (!React.isValidElement(node)) {
    return textOverride !== undefined ? textOverride : node;
  }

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

  const processedChildren = rawChildren.map((child) => {
    if (React.isValidElement(child)) {
      return processRichTextNode(child, presets, textOverride);
    }
    return textOverride !== undefined ? textOverride : child;
  });

  const { "data-preset-tag": presetTag, ...nextProps } = elProps;
  const tagName = getMotionOrHtmlTagName(node.type);

  if (tagName) {
    const key = presetTag || tagName;
    const presetClass = presets?.[key];
    nextProps.className = cx("framer-text", elProps.className, presetClass);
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
  effect?: unknown;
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
    effect: _effect,
    ...rest
  } = props;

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
        ref={ref}
        data-framer-component-type="RichTextContainer"
        data-framer-name={props["data-framer-name"] ?? name}
        className={className}
        style={mergedStyle}
        dangerouslySetInnerHTML={{ __html: rawHtml }}
        {...rest}
      />
    );
  }

  const processed = useMemo(
    () =>
      React.Children.map(children, (child) =>
        processRichTextNode(child, stylesPresetsClassNames, text),
      ),
    [children, stylesPresetsClassNames, text],
  );

  if (typeof viewBox === "string") {
    const svgEl = (
      <motion.svg
        ref={as ? undefined : (ref as React.Ref<SVGSVGElement>)}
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
          ref={ref}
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
      ref={ref}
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
