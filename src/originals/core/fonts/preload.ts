import { useEffect } from "react";

/**
 * Preloads the woff2 files the first paint needs (hero names only; everything else stays lazy via
 * `unicode-range`). Call once at the top of a template: `usePreloadFonts(["/o/rann/fonts/x.woff2"])`.
 */
export function usePreloadFonts(hrefs: readonly string[]): void {
  const key = hrefs.join("|");
  useEffect(() => {
    const links = key
      .split("|")
      .filter(Boolean)
      .map((href) => {
        const existing = document.head.querySelector(`link[rel="preload"][href="${href}"]`);
        if (existing) return null;
        const link = document.createElement("link");
        link.rel = "preload";
        link.as = "font";
        link.type = "font/woff2";
        link.crossOrigin = "anonymous";
        link.href = href;
        document.head.append(link);
        return link;
      });
    return () => links.forEach((l) => l?.remove());
  }, [key]);
}
