import { Suspense, useEffect, type ComponentType, type LazyExoticComponent } from "react";
import { useShellStore } from "./store";
import { findTemplate } from "./templates";

interface TemplateFrameProps {
  slug: string;
  loader?: LazyExoticComponent<ComponentType>;
  onNavigate: (path: string) => void;
}

export function TemplateFrame({ slug, loader: TemplateComponent, onNavigate }: TemplateFrameProps) {
  const setLastViewedSlug = useShellStore((s) => s.setLastViewedSlug);
  const meta = findTemplate(slug);

  useEffect(() => {
    if (meta) {
      setLastViewedSlug(meta.slug);
    }
  }, [meta, setLastViewedSlug]);

  if (!meta) {
    return (
      <div className="shell-root flex flex-col items-center justify-center p-10 text-center">
        <h1 className="shell-heading text-xl text-shell-ink">Template not found</h1>
        <p className="mt-2 text-sm text-shell-muted">Unknown template slug: {slug}</p>
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("/");
          }}
          className="mt-6 rounded-full border border-shell-border px-4 py-2 text-sm text-shell-ink hover:border-shell-ink"
        >
          Back to gallery
        </a>
      </div>
    );
  }

  if (!TemplateComponent) {
    return (
      <div className="shell-root flex flex-col items-center justify-center p-10 text-center">
        <h1 className="shell-heading text-xl text-shell-ink">{meta.name}</h1>
        <p className="mt-2 text-sm text-shell-muted">
          Template <code className="font-mono">/t/{meta.slug}</code> is not ported yet.
        </p>
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("/");
          }}
          className="mt-6 rounded-full border border-shell-border px-4 py-2 text-sm text-shell-ink hover:border-shell-ink"
        >
          Back to gallery
        </a>
      </div>
    );
  }

  return (
    <Suspense fallback={<div style={{ minHeight: "100vh" }} />}>
      <TemplateComponent />
    </Suspense>
  );
}
