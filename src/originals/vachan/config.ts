/**
 * Vachan demo config: wraps core's demo couple (Kavya & Siddharth) with Vachan's specific photo
 * manifest mapping, elders' witness blessings, and gallery sequence.
 */
import { demoInvite, type InviteConfig, type Localized } from "../core";

export interface ElderBlessingEntry {
  id: string;
  tag: Localized;
  names: Localized;
  relation: Localized;
  blessing: Localized;
  inMemory?: boolean;
}

export interface VachanConfig {
  invite: InviteConfig;
  hero: string;
  couple: { partnerA: string; partnerB: string };
  storyPhotos: Record<string, string>;
  eventPhotos: Record<string, string>;
  venuePhoto: string;
  gallery: { photo: string; caption: Localized }[];
  elders: ElderBlessingEntry[];
}

export const demo: VachanConfig = {
  invite: {
    ...demoInvite,
    theme: {
      palette: {
        paper: "#0C1816",
        ink: "#F4EDE1",
        accent: "#D9B262",
        accent2: "#A63437",
      },
    },
  },
  hero: "hero",
  couple: { partnerA: "partner-a", partnerB: "partner-b" },
  storyPhotos: {
    bandra: "story-1",
    families: "story-2",
    "fateh-sagar": "story-3",
  },
  eventPhotos: {
    "welcome-mehendi": "event-mehendi",
    "sangeet-cocktail": "event-sangeet",
    "haldi-chooda": "event-haldi",
    "baraat-pheras": "event-wedding",
    "farewell-reception": "event-reception",
  },
  venuePhoto: "venue",
  gallery: [
    {
      photo: "gallery-1",
      caption: { en: "Quiet before the evening bells", hi: "संध्या के दीपों से पहले एक शांत पल" },
    },
    {
      photo: "gallery-2",
      caption: { en: "Gold thread and fresh mehendi", hi: "स्वर्ण आभूषण और ताज़ी मेहंदी" },
    },
    {
      photo: "gallery-3",
      caption: { en: "Hands joined in promise", hi: "वचन में थामे हाथ" },
    },
    {
      photo: "gallery-4",
      caption: { en: "Beneath the courtyard lights", hi: "आँगन के उजास तले" },
    },
    {
      photo: "gallery-5",
      caption: { en: "Patterns of grace", hi: "मेहंदी के शुभ रूपांकन" },
    },
    {
      photo: "gallery-6",
      caption: { en: "Unscripted laughter", hi: "सहज मुस्कान और अपनापन" },
    },
  ],
  elders: [
    {
      id: "kulkarni-grandparents",
      tag: { en: "In Eternal Memory", hi: "पावन स्मृति में" },
      names: {
        en: "Late Smt. Vasudha & Late Shri Prabhakar Kulkarni",
        hi: "स्व. श्रीमती वसुधा एवं स्व. श्री प्रभाकर कुलकर्णी",
      },
      relation: { en: "Kavya’s Grandparents · Pune", hi: "काव्या के दादा–दादी · पुणे" },
      blessing: {
        en: "Whose grace, quiet strength, and love for hospitality still anchor every threshold of our home.",
        hi: "जिनकी शालीनता, स्नेह और आतिथ्य-भाव आज भी हमारे घर की सबसे बड़ी धरोहर हैं।",
      },
      inMemory: true,
    },
    {
      id: "bhatia-grandparents",
      tag: { en: "With Affectionate Blessings", hi: "स्नेहाशीष सहित" },
      names: {
        en: "Smt. Gurmeet & Shri Baldev Singh Bhatia",
        hi: "श्रीमती गुरमीत एवं श्री बलदेव सिंह भाटिया",
      },
      relation: { en: "Siddharth’s Grandparents · Chandigarh", hi: "सिद्धार्थ के दादा–दादी · चंडीगढ़" },
      blessing: {
        en: "“May your home always hold warmth, grace, and unhurried laughter. Walk gently with one another.”",
        hi: "“तुम्हारा घर सदा प्रेम, समृद्धि और मधुर मुस्कान से आलोकित रहे। सदैव एक-दूसरे का हाथ थामे रहो।”",
      },
    },
    {
      id: "kulkarni-parents",
      tag: { en: "Parents of Kavya", hi: "काव्या के माता–पिता" },
      names: {
        en: "Dr. Sunita & Mr. Mahesh Kulkarni",
        hi: "डॉ. सुनीता एवं श्री महेश कुलकर्णी",
      },
      relation: { en: "Pune", hi: "पुणे" },
      blessing: {
        en: "“May your conversation never run out, and may your door always stand open to the people you love.”",
        hi: "“आपकी बातें कभी ख़त्म न हों और आपके घर का द्वार सदैव अपनों के लिए खुला रहे।”",
      },
    },
    {
      id: "bhatia-parents",
      tag: { en: "Parents of Siddharth", hi: "सिद्धार्थ के माता–पिता" },
      names: {
        en: "Mrs. Harpreet & Mr. Rajeev Bhatia",
        hi: "श्रीमती हरप्रीत एवं श्री राजीव भाटिया",
      },
      relation: { en: "Chandigarh", hi: "चंडीगढ़" },
      blessing: {
        en: "“Two cities, two kitchens, one joyous family — welcome to our hearts, Kavya.”",
        hi: "“दो शहर, दो परंपराएँ और एक स्नेहमय परिवार — काव्या, हमारे हृदय में तुम्हारा स्वागत है।”",
      },
    },
  ],
};
