import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useState,
  type ComponentType,
  type LazyExoticComponent,
} from "react";
import { firstPaintBackground } from "./originals/core/first-paint";
import { TemplateFrame } from "./shell/TemplateFrame";

const Gallery = lazy(() => import("./shell/Gallery").then((m) => ({ default: m.Gallery })));
// Original templates (src/originals/): their own lazy chunk, no TemplateFrame/TemplateChrome.
const OriginalsRoute = lazy(() => import("./originals/core/route"));

const TEMPLATE_IMPORTERS: Record<string, () => Promise<{ default: ComponentType }>> = {
  ayodhya: () => import("./templates/ayodhya"),
  beach: () => import("./templates/beach"),
  city: () => import("./templates/city"),
  "city-2": () => import("./templates/city-2"),
  "city-3": () => import("./templates/city-3"),
  laavan: () => import("./templates/laavan"),
  meenaya: () => import("./templates/meenaya"),
  "meenaya-2": () => import("./templates/meenaya-2"),
  mountain: () => import("./templates/mountain"),
  raabta: () => import("./templates/raabta"),
  "raabta-2": () => import("./templates/raabta-2"),
  "savethedate-city2": () => import("./templates/savethedate-city2"),
  thalassa: () => import("./templates/thalassa"),
  whimsical: () => import("./templates/whimsical"),
};

const TEMPLATE_LOADERS: Record<string, LazyExoticComponent<ComponentType>> = Object.fromEntries(
  Object.entries(TEMPLATE_IMPORTERS).map(([slug, loader]) => [slug, lazy(loader)]),
);

type Route =
  | { kind: "gallery" }
  | { kind: "template"; slug: string }
  | { kind: "original"; slug: string };

function parseRoute(pathname: string): Route {
  const clean = pathname.replace(/\/+$/, "") || "/";
  const match = /^\/t\/([a-z0-9-]+)$/i.exec(clean);
  if (match) {
    return { kind: "template", slug: match[1] };
  }
  const original = /^\/o\/([a-z0-9-]+)$/i.exec(clean);
  if (original) {
    return { kind: "original", slug: original[1].toLowerCase() };
  }
  return { kind: "gallery" };
}

export function AppRouter() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    if (to === window.location.pathname) return;
    window.history.pushState(null, "", to);
    setPathname(to);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  const prefetchTemplate = useCallback((slug: string) => {
    void TEMPLATE_IMPORTERS[slug]?.();
  }, []);

  const route = parseRoute(pathname);

  if (route.kind === "original") {
    return (
      <Suspense
        fallback={
          <div style={{ minHeight: "100svh", background: firstPaintBackground(route.slug) }} />
        }
      >
        <OriginalsRoute key={route.slug} slug={route.slug} />
      </Suspense>
    );
  }

  if (route.kind === "template") {
    return (
      <TemplateFrame
        slug={route.slug}
        loader={TEMPLATE_LOADERS[route.slug]}
        onNavigate={navigate}
      />
    );
  }

  return (
    <Suspense fallback={<div className="shell-root" />}>
      <Gallery onNavigate={navigate} onPrefetch={prefetchTemplate} />
    </Suspense>
  );
}
