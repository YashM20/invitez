/**
 * Per-couple configuration for Monogram.
 * Wraps core's `demoInvite` with Monogram's editorial casting, colour-blocked event tones,
 * fabric swatch palettes, and Marathi-safe multilingual support (en / hi / mr).
 */
import { demoInvite, type InviteConfig, type Localized } from "../core";
import type { PhotoKey } from "./assets";
import type { MonogramModePreference } from "./monogramEngine";

export type MonogramPalette = "bone" | "terracotta" | "noir";

export interface EventEditionSpec {
  photo: PhotoKey;
  /** Semantic tone mapped per palette so sacred ceremonies stay light even in Noir. */
  tone: "olive" | "espresso" | "saffron" | "ceremony" | "sand";
  /** Three curated fabric-tone dress code swatches (hex). */
  swatches: [string, string, string];
  /** Short edition number ("01" .. "05"). */
  edition: string;
}

export interface LookbookFrame {
  photo: PhotoKey;
  plate: string;
  layout: "hero" | "diptych" | "wide";
  caption: { en: string; hi: string; mr?: string };
}

export interface MonogramConfig {
  invite: InviteConfig;
  defaultPalette: MonogramPalette;
  monogramMode: MonogramModePreference;
  year: string;
  hero: PhotoKey;
  couple: { partnerA: PhotoKey; partnerB: PhotoKey };
  storyPhotos: Record<string, PhotoKey>;
  events: Record<string, EventEditionSpec>;
  venuePhoto: PhotoKey;
  venueTitle: Localized;
  /** Where each story beat happened, for the date stamp ("2022 · Mumbai"). */
  storyPlaces: Record<string, Localized>;
  lookbook: LookbookFrame[];
}

const inviteWithAudioAndMarathi: InviteConfig = {
  ...demoInvite,
  slug: "kavya-siddharth-monogram",
  // en/hi: the demo's events, story and FAQ exist in both. Marathi is fully supported by the
  // template (Marathi-safe font stack, `lang="mr"` locl, MG copy); a Marathi couple adds "mr"
  // here together with Marathi content.
  languages: { available: ["en", "hi"], default: "en" },
  partnerA: {
    ...demoInvite.partnerA,
    firstName: { en: "Kavya", hi: "काव्या", mr: "काव्या" },
    lastName: { en: "Kulkarni", hi: "कुलकर्णी", mr: "कुलकर्णी" },
    displayName: { en: "Kavya Kulkarni", hi: "काव्या कुलकर्णी", mr: "काव्या कुलकर्णी" },
    hometown: { en: "Pune", hi: "पुणे", mr: "पुणे" },
    parents: {
      en: "Dr. Sunita & Mr. Mahesh Kulkarni",
      hi: "डॉ. सुनीता एवं श्री महेश कुलकर्णी",
      mr: "डॉ. सुनीता व श्री महेश कुलकर्णी",
    },
  },
  partnerB: {
    ...demoInvite.partnerB,
    firstName: { en: "Siddharth", hi: "सिद्धार्थ", mr: "सिद्धार्थ" },
    lastName: { en: "Bhatia", hi: "भाटिया", mr: "भाटिया" },
    displayName: { en: "Siddharth Bhatia", hi: "सिद्धार्थ भाटिया", mr: "सिद्धार्थ भाटिया" },
    hometown: { en: "Chandigarh", hi: "चंडीगढ़", mr: "चंदीगड" },
    parents: {
      en: "Mrs. Harpreet & Mr. Rajeev Bhatia",
      hi: "श्रीमती हरप्रीत एवं श्री राजीव भाटिया",
      mr: "श्रीमती हरप्रीत व श्री राजीव भाटिया",
    },
  },
  families: [
    {
      id: "kulkarni",
      side: "partnerA",
      name: { en: "The Kulkarni House", hi: "कुलकर्णी परिवार", mr: "कुलकर्णी परिवार" },
    },
    {
      id: "bhatia",
      side: "partnerB",
      name: { en: "The Bhatia House", hi: "भाटिया परिवार", mr: "भाटिया परिवार" },
    },
  ],
  city: { en: "Udaipur, Rajasthan", hi: "उदयपुर, राजस्थान", mr: "उदयपूर, राजस्थान" },
  dateLine: {
    en: "19 – 21 February 2027",
    hi: "19 – 21 फ़रवरी 2027",
    mr: "१९ – २१ फेब्रुवारी २०२७",
  },
  music: {
    src: "/o/monogram/audio/atelier-score.m4a",
    title: "Infinite Perspective",
    artist: "Kevin MacLeod",
    licence: "CC BY 4.0",
    volume: 0.42,
    fadeMs: 1800,
  },
};

export const demo: MonogramConfig = {
  invite: inviteWithAudioAndMarathi,
  defaultPalette: "bone",
  monogramMode: "auto",
  year: "2027",
  hero: "hero",
  couple: {
    partnerA: "couple-a",
    partnerB: "couple-b",
  },
  storyPhotos: {
    bandra: "story-1",
    families: "story-2",
    "fateh-sagar": "story-3",
  },
  events: {
    "welcome-mehendi": {
      photo: "event-mehendi",
      tone: "olive",
      swatches: ["#DCE4D6", "#B6A88A", "#556857"],
      edition: "01",
    },
    "sangeet-cocktail": {
      photo: "event-sangeet",
      tone: "espresso",
      swatches: ["#1F1C1A", "#8B432F", "#D4B37B"],
      edition: "02",
    },
    "haldi-chooda": {
      photo: "event-haldi",
      tone: "saffron",
      swatches: ["#E6B84C", "#F4ECE0", "#C57A34"],
      edition: "03",
    },
    "baraat-pheras": {
      photo: "event-wedding",
      tone: "ceremony",
      swatches: ["#9C342B", "#D8B979", "#F5EFE6"],
      edition: "04",
    },
    "farewell-reception": {
      photo: "event-reception",
      tone: "sand",
      swatches: ["#EAE2D6", "#9AA59B", "#B85D3B"],
      edition: "05",
    },
  },
  venuePhoto: "venue",
  venueTitle: {
    en: "Surya Vilas Haveli, Fateh Sagar",
    hi: "सूर्य विलास हवेली, फ़तेह सागर",
    mr: "सूर्य विलास हवेली, फतेह सागर",
  },
  storyPlaces: {
    bandra: { en: "Mumbai", hi: "मुंबई", mr: "मुंबई" },
    families: { en: "Pune", hi: "पुणे", mr: "पुणे" },
    "fateh-sagar": { en: "Udaipur", hi: "उदयपुर", mr: "उदयपूर" },
  },
  lookbook: [
    {
      photo: "story-1",
      plate: "FIG. 01",
      layout: "hero",
      caption: {
        en: "Blue hour above Mumbai — where the first conversation ran past midnight.",
        hi: "मुंबई की नीली शाम — जहाँ पहली बातचीत आधी रात पार कर गई।",
        mr: "मुंबईची निळी संध्याकाळ — जिथे पहिली गप्पा मध्यरात्रीपर्यंत रंगली.",
      },
    },
    {
      photo: "couple-a",
      plate: "FIG. 02",
      layout: "diptych",
      caption: {
        en: "Terracotta kulhad chai and fresh mehendi in warm tungsten light.",
        hi: "कुल्हड़ की चाय और ताज़ा मेहंदी।",
        mr: "कुल्हडमधील चहा आणि ताजी मेहंदी.",
      },
    },
    {
      photo: "gallery-detail",
      plate: "FIG. 03",
      layout: "diptych",
      caption: {
        en: "Antique gold bangles and raw woven silk.",
        hi: "कंगन और बुने हुए रेशम की बारीक़ी।",
        mr: "सोन्याच्या बांगड्या आणि रेशमाची वीण.",
      },
    },
    {
      photo: "story-3",
      plate: "FIG. 04",
      layout: "wide",
      caption: {
        en: "Old sandstone lanes at dusk, hand in hand.",
        hi: "शाम ढलते ही पुरानी गलियों की सैर।",
        mr: "संध्याकाळी जुन्या गल्ल्यांमधून चालताना.",
      },
    },
    {
      photo: "event-sangeet",
      plate: "FIG. 05",
      layout: "diptych",
      caption: {
        en: "Mid-twirl under courtyard string lights.",
        hi: "आँगन की रोशनी में संगीत की थिरकन।",
        mr: "अंगणातील दिव्यांखाली संगीताचा फेर.",
      },
    },
    {
      photo: "gallery-garlands",
      plate: "FIG. 06",
      layout: "diptych",
      caption: {
        en: "Garlands, laughter, and both houses gathered close.",
        hi: "वरमाला और दोनों परिवारों की खुशियाँ।",
        mr: "वरमाला आणि दोन्ही परिवारांचा आनंद.",
      },
    },
    {
      photo: "story-2",
      plate: "FIG. 07",
      layout: "wide",
      caption: {
        en: "A quiet pause on the lawn before the music begins.",
        hi: "संगीत से पहले लॉन पर एक शांत पल।",
        mr: "सोहळ्यापूर्वी हिरवळीवरचा एक शांत क्षण.",
      },
    },
  ],
};
