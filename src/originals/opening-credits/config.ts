/**
 * The Opening Credits demo: core's demo couple plus what only this template needs (which photo
 * plays which part, and how each event reads as a screenplay scene). A real couple gets a copy of
 * this file; nothing else changes.
 */
import { demoInvite, type InviteConfig } from "../core";
import { SCORE_URL } from "./assets";

export type SceneSetting = "INT." | "EXT." | "INT./EXT.";

export interface SceneMeta {
  /** Screenplay slug: interior or exterior. */
  setting: SceneSetting;
  /** Manifest key of the scene's still. */
  photo: string;
}

export interface OpeningCreditsConfig {
  invite: InviteConfig;
  /** Manifest keys. */
  hero: string;
  starring: { partnerA: string; partnerB: string };
  /** 6–12 frames for the scroll-scrubbed story; beats are spread across them in order. */
  story: string[];
  scenes: Record<string, SceneMeta>;
  location: string;
  /** Contact sheet frames; `pick` gets a grease-pencil circle. */
  gallery: { photo: string; pick?: boolean }[];
}

export const demo: OpeningCreditsConfig = {
  invite: {
    ...demoInvite,
    music: {
      src: SCORE_URL,
      title: "Infinite Perspective",
      artist: "Kevin MacLeod (incompetech.com)",
      licence: "CC-BY-4.0",
      volume: 0.55,
      fadeMs: 2000,
    },
  },
  hero: "hero",
  starring: { partnerA: "star-a", partnerB: "star-b" },
  story: ["story-1", "story-2", "story-3", "story-4", "story-5", "story-6", "story-7", "story-8"],
  scenes: {
    "welcome-mehendi": { setting: "EXT.", photo: "scene-mehendi" },
    "sangeet-cocktail": { setting: "INT./EXT.", photo: "scene-sangeet" },
    "haldi-chooda": { setting: "EXT.", photo: "scene-haldi" },
    "baraat-pheras": { setting: "EXT.", photo: "scene-wedding" },
    "farewell-reception": { setting: "EXT.", photo: "scene-reception" },
  },
  location: "location",
  gallery: [
    { photo: "story-2", pick: true },
    { photo: "scene-haldi" },
    { photo: "story-1" },
    { photo: "story-7", pick: true },
    { photo: "scene-mehendi" },
    { photo: "story-3" },
    { photo: "scene-wedding", pick: true },
    { photo: "story-5" },
    { photo: "scene-sangeet" },
    { photo: "story-4" },
    { photo: "scene-reception" },
    { photo: "story-8", pick: true },
  ],
};
