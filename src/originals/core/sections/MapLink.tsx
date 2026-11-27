import type { ReactNode } from "react";
import { useInvite } from "../context";
import { t, UI } from "../i18n";
import { mapLinks, prefersAppleMaps, type MapLinks } from "../maps";
import type { Venue } from "../types";

export interface MapLinkProps {
  venue: Venue;
  /** Full control: receives Google/Apple/directions URLs and the platform default. */
  children?: (links: MapLinks & { preferred: string }) => ReactNode;
  className?: string;
  /** Link text; default "Open map". */
  label?: ReactNode;
}

/** A deep link to the venue (Apple Maps on Apple devices, Google Maps elsewhere). No iframe. */
export function MapLink({ venue, children, className, label }: MapLinkProps) {
  const { lang } = useInvite();
  const links = mapLinks(venue);
  const preferred = prefersAppleMaps() ? links.apple : links.google;
  if (children) return <>{children({ ...links, preferred })}</>;
  return (
    <a className={className} href={preferred} target="_blank" rel="noopener noreferrer">
      {label ?? t(UI.openMap, lang)}
    </a>
  );
}
