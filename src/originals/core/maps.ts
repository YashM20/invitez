/** Maps deep links (no iframe, no API key). */
import type { Venue } from "./types";

export interface MapLinks {
  google: string;
  apple: string;
  /** Google Maps turn-by-turn directions to the venue. */
  directions: string;
}

export function mapLinks(venue: Venue): MapLinks {
  const { lat, lng } = venue.geo;
  const ll = `${lat},${lng}`;
  const google = new URL("https://www.google.com/maps/search/");
  google.searchParams.set("api", "1");
  google.searchParams.set("query", venue.googlePlaceId ? venue.name.en : (venue.mapQuery ?? ll));
  if (venue.googlePlaceId) google.searchParams.set("query_place_id", venue.googlePlaceId);
  const apple = new URL("https://maps.apple.com/");
  apple.searchParams.set("ll", ll);
  apple.searchParams.set("q", venue.name.en);
  const directions = new URL("https://www.google.com/maps/dir/");
  directions.searchParams.set("api", "1");
  directions.searchParams.set("destination", ll);
  return {
    google: venue.mapUrl ?? google.toString(),
    apple: apple.toString(),
    directions: directions.toString(),
  };
}

/** True on iOS/iPadOS/macOS Safari, where Apple Maps is the better default. */
export function prefersAppleMaps(
  userAgent = typeof navigator === "undefined" ? "" : navigator.userAgent,
): boolean {
  return /iPhone|iPad|iPod|Macintosh/.test(userAgent) && !/Android/.test(userAgent);
}
