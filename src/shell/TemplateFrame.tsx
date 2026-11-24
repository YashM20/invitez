import { Button } from "@ui-sdk/react/button";
import { Toggle, ToggleIcon } from "@ui-sdk/react/toggle";
import { Toolbar, ToolbarLink, ToolbarSeparator } from "@ui-sdk/react/toolbar";
import { LazyMotion, MotionConfig, domAnimation, m } from "motion/react";
import {
  Suspense,
  useEffect,
  useMemo,
  useState,
  type ComponentType,
  type LazyExoticComponent,
} from "react";
import { ArrowLeftIcon, VolumeMutedIcon, VolumeOnIcon } from "./icons";
import { useEffectiveReducedMotion, useMotionConfigMode, useShellStore } from "./store";
import { COVER_DIMENSIONS, findTemplate, getCoverSources } from "./templates";
import { SHELL_EASE_OUT_EXPO, consumeGalleryNavigation } from "./transition";

export interface TemplateFrameProps {
  slug: string;
  loader?: LazyExoticComponent<ComponentType>;
  onNavigate: (path: string) => void;
}

function isChromeHiddenByQuery(): boolean {
  if (typeof window === "undefined") return false;
  const params = new URLSearchParams(window.location.search);
  return params.get("chrome") === "0" || params.get("bare") === "1";
}

export function TemplateFrame({ slug, loader: TemplateComponent, onNavigate }: TemplateFrameProps) {
  const muted = useShellStore((s) => s.muted);
  const setMuted = useShellStore((s) => s.setMuted);
  const setLastViewed = useShellStore((s) => s.setLastViewed);

  const reducedMotion = useEffectiveReducedMotion();
  const motionConfigMode = useMotionConfigMode();

  const meta = useMemo(() => findTemplate(slug), [slug]);

  // Capture once on mount per slug so gallery -> template gets a fast fade,
  // while cold loads (including visual verification) render at opacity 1 from frame 0.
  const [fromGallery] = useState<boolean>(() => consumeGalleryNavigation(slug));
  const hideChrome = isChromeHiddenByQuery();

  useEffect(() => {
    if (meta) {
      setLastViewed(meta.slug);
    }
  }, [meta, setLastViewed]);

  const handleBack = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate("/");
  };

  if (!meta) {
    return (
      <div
        className="shell-root flex flex-col items-center justify-center px-6 py-16 text-center"
        data-shell-reduced-motion={reducedMotion ? "true" : undefined}
      >
        <p className="font-mono text-xs text-shell-muted">404</p>
        <h1 className="shell-heading mt-2 text-xl text-shell-ink">Template not found</h1>
        <p className="mt-2 text-sm text-shell-muted">
          Unknown template slug: <code className="font-mono">{slug}</code>
        </p>
        <Button
          render={<a href="/" onClick={handleBack} />}
          className="shell-control-pill shell-focus mt-6 px-4"
        >
          <ArrowLeftIcon />
          <span>Back to gallery</span>
        </Button>
      </div>
    );
  }

  if (!TemplateComponent) {
    const cover = getCoverSources(meta.slug);
    return (
      <div
        className="shell-root flex flex-col items-center justify-center px-6 py-16 text-center"
        data-shell-reduced-motion={reducedMotion ? "true" : undefined}
      >
        <div className="w-full max-w-md overflow-hidden rounded-[12px] border border-shell-border bg-shell-surface">
          <div className="shell-card-media aspect-[960/624] w-full">
            <picture>
              <source type="image/avif" srcSet={cover.avifSrcSet} sizes="448px" />
              <source type="image/webp" srcSet={cover.webpSrcSet} sizes="448px" />
              <img
                src={cover.fallbackSrc}
                alt={`${meta.name} cover preview`}
                width={COVER_DIMENSIONS.width}
                height={COVER_DIMENSIONS.height}
                className="shell-card-img"
              />
            </picture>
          </div>
          <div className="px-6 py-5">
            <p className="text-xs text-shell-muted">{meta.category}</p>
            <h1 className="shell-heading mt-1 text-xl text-shell-ink">{meta.name}</h1>
            <p className="mt-2 text-sm text-shell-muted">
              Template <code className="font-mono text-xs">/t/{meta.slug}</code> is not ported yet.
            </p>
            <Button
              render={<a href="/" onClick={handleBack} />}
              className="shell-control-pill shell-focus mt-5 px-4"
            >
              <ArrowLeftIcon />
              <span>Back to gallery</span>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const templateContent = (
    <Suspense fallback={<div className="min-h-screen bg-shell-bg" />}>
      <TemplateComponent />
    </Suspense>
  );

  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion={motionConfigMode}>
        {fromGallery && !reducedMotion ? (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2, ease: SHELL_EASE_OUT_EXPO }}
          >
            {templateContent}
          </m.div>
        ) : (
          templateContent
        )}

        {!hideChrome && (
          <div
            className="shell-floating"
            data-shell-chrome="floating"
            data-shell-reduced-motion={reducedMotion ? "true" : undefined}
          >
            <Toolbar aria-label={`${meta.name} template controls`}>
              <ToolbarLink
                href="/"
                onClick={handleBack}
                aria-label="Back to gallery"
                className="shell-focus"
              >
                <ArrowLeftIcon />
                <span>Gallery</span>
              </ToolbarLink>

              <ToolbarSeparator />

              <Toggle
                pressed={muted}
                onPressedChange={setMuted}
                aria-label="Mute invitation audio"
                className="shell-focus"
              >
                <ToggleIcon>{muted ? <VolumeMutedIcon /> : <VolumeOnIcon />}</ToggleIcon>
                <span>{muted ? "Muted" : "Mute"}</span>
              </Toggle>
            </Toolbar>
          </div>
        )}
      </MotionConfig>
    </LazyMotion>
  );
}
