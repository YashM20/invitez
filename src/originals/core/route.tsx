/**
 * `/o/<slug>` route for the original templates. Lazy-loaded by src/router.tsx, rendered without the
 * recreations' TemplateFrame/TemplateChrome.
 *
 * A template is mounted when `src/originals/<slug>/index.tsx` exists. Its module contract:
 *   export default function Template(): ReactNode   // rendered inside <InviteProvider>
 *   export const config?: InviteConfig               // optional; default is the demo couple
 */
import { lazy, Suspense, useEffect, useMemo, type ComponentType } from "react";
import { InviteProvider } from "./context";
import { demoInvite } from "./demo";
import { firstPaintBackground, handOffFirstPaint, pinPageBackground } from "./first-paint";
import { InviteMeta } from "./meta";
import type { InviteConfig } from "./types";

interface TemplateModule {
  default: ComponentType;
  config?: InviteConfig;
}

const MODULES = import.meta.glob<TemplateModule>("../*/index.tsx");

/** Slugs the gallery links to; a slug without a folder yet shows the placeholder. */
export const ORIGINAL_TEMPLATES = [
  { slug: "rann", name: "Rann" },
  { slug: "opening-credits", name: "Opening Credits" },
  { slug: "tana-bana", name: "Tana Bana" },
  { slug: "vachan", name: "Vachan" },
  { slug: "stories", name: "Stories" },
  { slug: "monogram", name: "Monogram" },
  { slug: "weekend", name: "Weekend" },
  { slug: "issue", name: "Issue" },
  { slug: "atelier", name: "Atelier" },
] as const;

function loaderFor(slug: string): (() => Promise<TemplateModule>) | undefined {
  // `/o/core`: the unstyled reference page with every core section.
  if (slug === "core") return () => import("./DemoPage");
  return MODULES[`../${slug}/index.tsx`];
}

function Placeholder({ slug, known }: { slug: string; known: boolean }) {
  return (
    <main
      style={{
        minHeight: "100svh",
        display: "grid",
        placeItems: "center",
        padding: 24,
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <div style={{ maxWidth: 480, textAlign: "center" }}>
        <h1 style={{ fontSize: 24, marginBottom: 8 }}>{known ? `/o/${slug}` : "Not found"}</h1>
        <p style={{ opacity: 0.7 }}>
          {known
            ? `This original template is being built. It appears here once src/originals/${slug}/index.tsx exists.`
            : `No original template called "${slug}".`}
        </p>
        <p style={{ marginTop: 16 }}>
          <a href="/">Back to the gallery</a>
        </p>
      </div>
    </main>
  );
}

export default function OriginalsRoute({ slug }: { slug: string }) {
  const loader = loaderFor(slug);
  // Template background on <html>/<body> for as long as the route is mounted: no white flash
  // between chunks (also on client-side navigation from the gallery).
  useEffect(() => pinPageBackground(slug), [slug]);
  const Template = useMemo(
    () =>
      loader
        ? lazy(async () => {
            const mod = await loader();
            const Component = mod.default;
            const config = mod.config ?? demoInvite;
            return {
              default: function MountedTemplate() {
                // The template has committed: fade out the static first paint (if any).
                useEffect(() => handOffFirstPaint(), []);
                return (
                  <InviteProvider config={config}>
                    <InviteMeta />
                    <Component />
                  </InviteProvider>
                );
              },
            };
          })
        : null,
    [loader],
  );
  if (!Template) {
    handOffFirstPaint();
    return <Placeholder slug={slug} known={ORIGINAL_TEMPLATES.some((t) => t.slug === slug)} />;
  }
  return (
    <Suspense
      fallback={<div style={{ minHeight: "100svh", background: firstPaintBackground(slug) }} />}
    >
      <Template />
    </Suspense>
  );
}
