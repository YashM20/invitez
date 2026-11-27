/**
 * Runtime `<head>` tags per couple and guest: title, description, Open Graph, Twitter card and
 * `robots: noindex, nofollow` (unless `sharing.indexable`). Tags are removed again on unmount.
 *
 * Note: WhatsApp's crawler does not run JS, so link previews need these tags in the static HTML
 * too (per-couple prerender / build step, stage 4). This component keeps the live page correct.
 */
import { useEffect } from "react";
import { useInvite } from "./context";
import { t } from "./i18n";
import type { InviteConfig, Lang, ResolvedGuest } from "./types";

export interface MetaTag {
  /** `name` or `property` attribute. */
  key: "name" | "property";
  id: string;
  content: string;
}

export function inviteMetaTags(
  config: InviteConfig,
  guest: ResolvedGuest | null,
  lang: Lang,
  pageUrl?: string,
): { title: string; tags: MetaTag[] } {
  const base = t(config.sharing.title, lang);
  const title = guest ? `${base} · ${t(guest.greeting, lang)}` : base;
  const description = t(config.sharing.description, lang);
  const tags: MetaTag[] = [
    { key: "name", id: "description", content: description },
    {
      key: "name",
      id: "robots",
      content: config.sharing.indexable ? "index, follow" : "noindex, nofollow",
    },
    { key: "property", id: "og:type", content: "website" },
    { key: "property", id: "og:title", content: title },
    { key: "property", id: "og:description", content: description },
    { key: "property", id: "og:locale", content: lang === "en" ? "en_IN" : `${lang}_IN` },
    {
      key: "name",
      id: "twitter:card",
      content: config.sharing.ogImage ? "summary_large_image" : "summary",
    },
  ];
  const url = config.sharing.canonicalUrl ?? pageUrl;
  if (url) tags.push({ key: "property", id: "og:url", content: url });
  const og = config.sharing.ogImage;
  if (og) {
    const abs =
      typeof window === "undefined" ? og.src : new URL(og.src, window.location.origin).toString();
    tags.push({ key: "property", id: "og:image", content: abs });
    tags.push({ key: "property", id: "og:image:alt", content: t(og.alt, lang) });
    if (og.width) tags.push({ key: "property", id: "og:image:width", content: String(og.width) });
    if (og.height)
      tags.push({ key: "property", id: "og:image:height", content: String(og.height) });
  }
  return { title, tags };
}

/** Writes the tags into `<head>`; render once inside `<InviteProvider>` (the /o/ route does). */
export function InviteMeta() {
  const { config, guest, lang } = useInvite();
  useEffect(() => {
    const pageUrl = window.location.href.split("?")[0];
    const { title, tags } = inviteMetaTags(config, guest, lang, pageUrl);
    const previousTitle = document.title;
    document.title = title;
    const restore: (() => void)[] = [];
    for (const tag of tags) {
      const selector = `meta[${tag.key}="${tag.id}"]`;
      let el = document.head.querySelector<HTMLMetaElement>(selector);
      if (el) {
        const prev = el.content;
        const existing = el;
        restore.push(() => {
          existing.content = prev;
        });
      } else {
        el = document.createElement("meta");
        el.setAttribute(tag.key, tag.id);
        document.head.append(el);
        const created = el;
        restore.push(() => created.remove());
      }
      el.content = tag.content;
    }
    return () => {
      document.title = previousTitle;
      restore.forEach((fn) => fn());
    };
  }, [config, guest, lang]);
  return null;
}
