import {
  lazy,
  useCallback,
  useEffect,
  useState,
  type ComponentType,
  type LazyExoticComponent,
} from "react";
import { Gallery } from "./shell/Gallery";
import { TemplateFrame } from "./shell/TemplateFrame";

const TEMPLATE_LOADERS: Record<string, LazyExoticComponent<ComponentType>> = {
  city: lazy(() => import("./templates/city")),
};

function parseRoute(pathname: string): { kind: "gallery" } | { kind: "template"; slug: string } {
  const clean = pathname.replace(/\/+$/, "") || "/";
  const match = /^\/t\/([a-z0-9-]+)$/i.exec(clean);
  if (match) {
    return { kind: "template", slug: match[1] };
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

  const route = parseRoute(pathname);

  if (route.kind === "template") {
    return (
      <TemplateFrame
        slug={route.slug}
        loader={TEMPLATE_LOADERS[route.slug]}
        onNavigate={navigate}
      />
    );
  }

  return <Gallery onNavigate={navigate} />;
}
