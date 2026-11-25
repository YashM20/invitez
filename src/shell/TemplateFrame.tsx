import {
  lazy,
  Suspense,
  useEffect,
  useMemo,
  useState,
  type ComponentType,
  type LazyExoticComponent,
} from "react";
import { attachHeroPreloads } from "./heroPreloads";
import { useEffectiveReducedMotion, useShellStore } from "./store";
import { findTemplate } from "./templates";
import { consumeGalleryNavigation } from "./transition";

const FloatingTemplateToolbar = lazy(() =>
  import("./TemplateChrome").then((m) => ({ default: m.FloatingTemplateToolbar })),
);
const TemplateFallbackView = lazy(() =>
  import("./TemplateChrome").then((m) => ({ default: m.TemplateFallbackView })),
);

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

  // Preload the active template's hero font + Section 1 hero image in parallel with its lazy JS chunk.
  useEffect(() => {
    if (!meta || !TemplateComponent) return;
    return attachHeroPreloads(meta.slug);
  }, [meta, TemplateComponent]);

  const handleBack = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate("/");
  };

  if (!meta || !TemplateComponent) {
    return (
      <Suspense fallback={<div className="shell-root" />}>
        <TemplateFallbackView
          slug={slug}
          meta={meta}
          reducedMotion={reducedMotion}
          onBack={handleBack}
        />
      </Suspense>
    );
  }

  const templateContent = (
    <Suspense fallback={<div className="min-h-screen bg-shell-bg" />}>
      <TemplateComponent />
    </Suspense>
  );

  return (
    <>
      {fromGallery && !reducedMotion ? (
        <div className="shell-template-enter">{templateContent}</div>
      ) : (
        templateContent
      )}

      {!hideChrome && (
        <Suspense fallback={null}>
          <FloatingTemplateToolbar
            templateName={meta.name}
            muted={muted}
            reducedMotion={reducedMotion}
            onMutedChange={setMuted}
            onBack={handleBack}
          />
        </Suspense>
      )}
    </>
  );
}
