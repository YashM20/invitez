/**
 * Tana Bana demo couple configuration (Kavya Kulkarni & Siddharth Bhatia) plus template-specific
 * visual casting: regional silk skin, ceremony palette swatches, and photo slots.
 */
import { demoInvite, type InviteConfig } from "../core";
import { SCORE_URL } from "./assets";

export type SilkSkin = "garnet" | "emerald" | "kasavu" | "plum";

export interface CeremonyStyle {
  /** Manifest photo key for this ceremony card. */
  photo: string;
  /** Subtle mood accent stripe for the top zari trim. */
  zariAccent: string;
  /** Three fabric dress-code colour swatches shown on the ceremony card. */
  swatches: [string, string, string];
  /** Roman numeral chapter badge. */
  numeral: string;
}

export interface TanaBanaConfig {
  invite: InviteConfig;
  defaultSkin: SilkSkin;
  hero: string;
  partners: { partnerA: string; partnerB: string };
  storyPhotos: string[];
  ceremonies: Record<string, CeremonyStyle>;
  venuePhoto: string;
  gallery: string[];
}

export const demo: TanaBanaConfig = {
  invite: {
    ...demoInvite,
    theme: {
      palette: {
        paper: "#F4EDE0",
        ink: "#1E1315",
        accent: "#5A1721",
        accent2: "#CFA55B",
      },
      variant: "garnet",
    },
    music: {
      src: SCORE_URL,
      title: "Vadodora Chill Mix",
      artist: "Kevin MacLeod (incompetech.com)",
      licence: "CC BY 4.0",
      volume: 0.45,
      fadeMs: 2000,
    },
  },
  defaultSkin: "garnet",
  hero: "story-2",
  partners: { partnerA: "partner-a", partnerB: "partner-b" },
  storyPhotos: ["story-1", "hero", "story-3"],
  ceremonies: {
    "welcome-mehendi": {
      photo: "event-mehendi",
      zariAccent: "#4E7A5B",
      swatches: ["#D9E4D4", "#E9D4B5", "#8FA88B"],
      numeral: "I",
    },
    "sangeet-cocktail": {
      photo: "event-sangeet",
      zariAccent: "#8B3B5E",
      swatches: ["#3B1D38", "#183B35", "#C79A4B"],
      numeral: "II",
    },
    "haldi-chooda": {
      photo: "event-haldi",
      zariAccent: "#D49B2A",
      swatches: ["#E8B93C", "#F3D98B", "#F6EFE2"],
      numeral: "III",
    },
    "baraat-pheras": {
      photo: "event-wedding",
      zariAccent: "#8C2232",
      swatches: ["#6E1826", "#CFA55B", "#F2E6D0"],
      numeral: "IV",
    },
    "farewell-reception": {
      photo: "event-reception",
      zariAccent: "#B88E4A",
      swatches: ["#EAE0CE", "#CBB38C", "#A86C5C"],
      numeral: "V",
    },
  },
  venuePhoto: "venue",
  gallery: [
    "hero",
    "story-2",
    "gallery-1",
    "event-haldi",
    "gallery-2",
    "gallery-3",
    "event-wedding",
    "gallery-4",
  ],
};
