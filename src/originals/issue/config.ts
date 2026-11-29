/**
 * Issue template configuration: core's demo couple + editorial magazine casting
 * (cover lead portrait, event features, dress-code fabric swatches, family interviews,
 * and curated photo-essay plates).
 */
import { demoInvite, type InviteConfig, type Localized } from "../core";
import { SCORE_URL } from "./assets";

export interface EventFeatureMeta {
  /** Key in assets.manifest.json. Optional for weak-photo fallback (renders typographic specimen). */
  photo?: string;
  /** Editorial department eyebrow (e.g. "Friday Afternoon"). */
  slot: Localized;
  /** Magazine plate caption beneath the photograph. */
  plateCaption: Localized;
  /** Three curated fabric-tone swatches for the dress code strip. */
  swatches: [string, string, string];
  /** Editorial section accent tint. */
  accent: string;
}

export interface FamilyInterview {
  id: string;
  speaker: Localized;
  relation: Localized;
  city: Localized;
  question: Localized;
  answer: Localized;
  pullQuote: Localized;
}

export interface PhotoEssayPlate {
  id: string;
  photo: string;
  plateNo: string;
  caption: Localized;
  location: Localized;
  layout: "lead" | "portrait" | "wide" | "square";
}

export interface IssueConfig {
  invite: InviteConfig;
  issueNumber: string;
  coverPhoto: string;
  tocPhoto: string;
  partnerPhotos: {
    partnerA: string;
    partnerB: string;
  };
  storyPhotos: [string, string, string];
  events: Record<string, EventFeatureMeta>;
  venuePhoto: string;
  interviews: FamilyInterview[];
  essay: PhotoEssayPlate[];
}

export const issueDemo: IssueConfig = {
  invite: {
    ...demoInvite,
    music: {
      src: SCORE_URL,
      title: "Heartwarming",
      artist: "Kevin MacLeod (incompetech.com)",
      licence: "CC-BY-4.0",
      volume: 0.42,
      fadeMs: 1800,
    },
    theme: {
      palette: {
        paper: "#f6f3ed",
        ink: "#171412",
        accent: "#9e3e2b",
        accent2: "#8a6532",
      },
      variant: "archival",
      motionIntensity: 1,
    },
  },
  issueNumber: "01",
  coverPhoto: "cover",
  tocPhoto: "toc-feature",
  partnerPhotos: {
    partnerA: "partner-a",
    partnerB: "partner-b",
  },
  storyPhotos: ["story-1", "story-2", "story-3"],
  events: {
    "welcome-mehendi": {
      photo: "event-mehendi",
      slot: { en: "Day 01 · Afternoon", hi: "पहला दिन · दोपहर" },
      plateCaption: {
        en: "Courtyard shade, terracotta chai & fresh henna.",
        hi: "आँगन की छाँव, कुल्हड़ चाय और ताज़ा मेहंदी।",
      },
      swatches: ["#E6D5B8", "#C88E68", "#7E947B"],
      accent: "#9E6342",
    },
    "sangeet-cocktail": {
      photo: "event-sangeet",
      slot: { en: "Day 01 · Evening", hi: "पहला दिन · संध्या" },
      plateCaption: {
        en: "Darbar Terrace under warm tungsten lights.",
        hi: "रोशनी से सजा दरबार टैरेस और संगीत की शाम।",
      },
      swatches: ["#1F2D27", "#7D2D36", "#CFA863"],
      accent: "#8A343B",
    },
    "haldi-chooda": {
      photo: "event-haldi",
      slot: { en: "Day 02 · Morning", hi: "दूसरा दिन · प्रातः" },
      plateCaption: {
        en: "Marigold petals by the Lotus Pool Deck.",
        hi: "लोटस पूल डेक पर गेंदे के फूल और हल्दी की रस्म।",
      },
      swatches: ["#E4A938", "#D17E2B", "#F3ECE0"],
      accent: "#B8741E",
    },
    "baraat-pheras": {
      photo: "event-wedding",
      slot: { en: "Day 02 · Sunset", hi: "दूसरा दिन · सूर्यास्त" },
      plateCaption: {
        en: "Antarpat & Vedic Saptapadi beside Fateh Sagar.",
        hi: "फ़तेह सागर के किनारे अंतरपट और वैदिक फेरे।",
      },
      swatches: ["#9E3E2B", "#D2AE68", "#F1E6D6"],
      accent: "#9E3E2B",
    },
    "farewell-reception": {
      photo: "event-reception",
      slot: { en: "Day 03 · Brunch", hi: "तीसरा दिन · ब्रंच" },
      plateCaption: {
        en: "Acoustic jazz, warm toasts & leisurely farewells.",
        hi: "धूप से सजे लॉन में मधुर संगीत और विदाई भोज।",
      },
      swatches: ["#EAE2D5", "#C4A78B", "#80948B"],
      accent: "#6B7C73",
    },
  },
  venuePhoto: "venue-udaipur",
  interviews: [
    {
      id: "kulkarni-parents",
      speaker: {
        en: "Dr. Sunita & Mr. Mahesh Kulkarni",
        hi: "डॉ. सुनीता एवं श्री महेश कुलकर्णी",
      },
      relation: {
        en: "Kavya's Parents",
        hi: "काव्या के माता-पिता",
      },
      city: { en: "Pune", hi: "पुणे" },
      question: {
        en: "When did you know Siddharth was already family?",
        hi: "आपको कब लगा कि सिद्धार्थ हमारे ही परिवार का हिस्सा बन चुके हैं?",
      },
      answer: {
        en: "The very first Sunday he visited Pune. He arrived ten minutes early, asked Aai for her filter coffee decoction recipe, and sat on the verandah listening to Mahesh's cricket stories without checking his phone once. By the time puran poli reached the table, we were no longer hosting a guest.",
        hi: "पुणे के पहले ही रविवार को। वे समय से दस मिनट पहले पहुँचे, आई से फ़िल्टर कॉफ़ी की विधि पूछी और बिना फ़ोन देखे घंटों बरामदे में बैठकर बातें करते रहे। पूरन पोली परोसे जाने तक हमें लगा ही नहीं कि हम किसी मेहमान की मेज़बानी कर रहे हैं।",
      },
      pullQuote: {
        en: "“By the time puran poli reached the table, we were no longer hosting a guest.”",
        hi: "“पूरन पोली परोसे जाने तक वे मेहमान नहीं, अपने बन चुके थे।”",
      },
    },
    {
      id: "bhatia-parents",
      speaker: {
        en: "Mrs. Harpreet & Mr. Rajeev Bhatia",
        hi: "श्रीमती हरप्रीत एवं श्री राजीव भाटिया",
      },
      relation: {
        en: "Siddharth's Parents",
        hi: "सिद्धार्थ के माता-पिता",
      },
      city: { en: "Chandigarh", hi: "चंडीगढ़" },
      question: {
        en: "What do you wish for them in the decades ahead?",
        hi: "आने वाले वर्षों के लिए आप दोनों को क्या शुभकामनाएँ देते हैं?",
      },
      answer: {
        en: "That their home always smells of fresh coffee and warm parathas, that they keep laughing in the middle of ordinary Tuesdays, and that they never lose the gentleness with which they listen to each other. Kavya brought calm, grace, and the finest sense of humour into our house.",
        hi: "उनका घर हमेशा ताज़ी कॉफ़ी और गरम पराठों की खुशबू से महकता रहे, वे साधारण दिनों में भी ऐसे ही मुस्कुराते रहें, और एक-दूसरे को सुनने की यह कोमलता कभी न खोएँ। काव्या ने हमारे घर में सौम्यता और अनूठी रौनक भर दी है।",
      },
      pullQuote: {
        en: "“Keep laughing in the middle of ordinary Tuesdays.”",
        hi: "“साधारण दिनों में भी ऐसे ही मुस्कुराते रहें।”",
      },
    },
    {
      id: "bhatia-grandparents",
      speaker: {
        en: "Smt. Gurmeet & Shri Baldev Singh Bhatia",
        hi: "श्रीमती गुरमीत एवं श्री बलदेव सिंह भाटिया",
      },
      relation: {
        en: "Siddharth's Grandparents",
        hi: "दादी एवं दादाजी",
      },
      city: { en: "Chandigarh", hi: "चंडीगढ़" },
      question: {
        en: "What is your blessing for the home they are building?",
        hi: "उनके नए घर और जीवन के लिए आपका आशीर्वाद क्या है?",
      },
      answer: {
        en: "Fifty-six years ago we began with two suitcases and a brass tea kettle. Everything that lasted came from patience, an open dining table, and forgiving before sunset. May your threshold always welcome friends, elders, and unhurried evenings.",
        hi: "छप्पन वर्ष पहले हमने दो संदूकों और एक पीतल की केतली से शुरुआत की थी। जो कुछ टिकता है वह धैर्य, अपनों के लिए खुली मेज़ और सूर्यास्त से पहले क्षमा करने से आता है। आपका घर सदा प्रेम और अतिथियों से भरा रहे।",
      },
      pullQuote: {
        en: "“Everything that lasted came from patience and an open dining table.”",
        hi: "“जो कुछ टिकता है वह धैर्य और अपनों के लिए खुली मेज़ से आता है।”",
      },
    },
    {
      id: "siblings",
      speaker: {
        en: "Rhea Kulkarni & Kabir Bhatia",
        hi: "रिया कुलकर्णी एवं कबीर भाटिया",
      },
      relation: {
        en: "Siblings & Unofficial Editors",
        hi: "बहन एवं भाई",
      },
      city: { en: "Mumbai", hi: "मुंबई" },
      question: {
        en: "One honest piece of advice for guests arriving in Udaipur?",
        hi: "उदयपुर आने वाले मेहमानों के लिए आपकी एक ईमानदार सलाह?",
      },
      answer: {
        en: "Bring flat shoes for Friday night. Both families have been secretly rehearsing a Marathi-meets-Punjabi medley since October, and neither side intends to leave the dance floor before midnight. Also: do not miss the morning masala chai by the courtyard.",
        hi: "शुक्रवार की रात के लिए आरामदायक जूते साथ लाएँ। दोनों परिवार अक्टूबर से मराठी और पंजाबी गीतों की गुप्त तैयारी कर रहे हैं, और कोई भी आधी रात से पहले मंच छोड़ने वाला नहीं है।",
      },
      pullQuote: {
        en: "“Neither side intends to leave the dance floor before midnight.”",
        hi: "“कोई भी आधी रात से पहले मंच छोड़ने वाला नहीं है।”",
      },
    },
  ],
  essay: [
    {
      id: "plate-01",
      photo: "cover",
      plateNo: "01",
      caption: {
        en: "Lantern-lit sandstone lane at blue hour — where this issue begins.",
        hi: "संध्या के प्रकाश में पुरानी गलियों की सैर।",
      },
      location: { en: "Old City, Dusk", hi: "पुराना शहर, गोधूलि" },
      layout: "lead",
    },
    {
      id: "plate-02",
      photo: "story-1",
      plateNo: "02",
      caption: {
        en: "The laugh that started over terrible Bandra coffee in 2022.",
        hi: "वही हँसी, जिसकी शुरुआत बांद्रा की एक बारिश भरी शाम में हुई।",
      },
      location: { en: "Mumbai", hi: "मुंबई" },
      layout: "portrait",
    },
    {
      id: "plate-03",
      photo: "partner-a",
      plateNo: "03",
      caption: {
        en: "Clay-cup masala chai and freshly drawn courtyard mehendi.",
        hi: "कुल्हड़ की गरम चाय और ताज़ा मेहंदी।",
      },
      location: { en: "Courtyard", hi: "आँगन" },
      layout: "portrait",
    },
    {
      id: "plate-04",
      photo: "story-3",
      plateNo: "04",
      caption: {
        en: "Five minutes of quiet beneath the garden string lights.",
        hi: "झालरों की धीमी रोशनी तले सुकून के पल।",
      },
      location: { en: "Garden Lawn", hi: "बगीचा लॉन" },
      layout: "wide",
    },
    {
      id: "plate-05",
      photo: "toc-feature",
      plateNo: "05",
      caption: {
        en: "Terrace twilight, looking out across the city rooftops.",
        hi: "छत से शहर की शाम का नज़ारा।",
      },
      location: { en: "Rooftop, Mumbai", hi: "मुंबई की छत" },
      layout: "square",
    },
    {
      id: "plate-06",
      photo: "story-2",
      plateNo: "06",
      caption: {
        en: "Mid-twirl during sangeet rehearsals as both families cheer.",
        hi: "संगीत की धुन पर थिरकते क़दम और परिवार की तालियाँ।",
      },
      location: { en: "Darbar Terrace", hi: "दरबार टैरेस" },
      layout: "square",
    },
    {
      id: "plate-07",
      photo: "event-haldi",
      plateNo: "07",
      caption: {
        en: "Sunlit marigold petals and turmeric blessings by the pool.",
        hi: "सुबह की धूप में गेंदे के फूलों और हल्दी की रस्म।",
      },
      location: { en: "Lotus Pool", hi: "लोटस पूल" },
      layout: "portrait",
    },
    {
      id: "plate-08",
      photo: "essay-bangles",
      plateNo: "08",
      caption: {
        en: "Heirloom gold bangles and handwoven silk zari.",
        hi: "पुश्तैनी कंगन और रेशमी ज़री का सौंदर्य।",
      },
      location: { en: "Bridal Details", hi: "विवाह विवरण" },
      layout: "portrait",
    },
  ],
};
