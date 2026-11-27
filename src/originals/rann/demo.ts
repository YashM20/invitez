/**
 * Rann's demo couple: core's Kavya & Siddharth, moved from Udaipur to the white Rann of Kutch so
 * the demo matches the template's world. Everything stays fictional: the camp is invented, and
 * its coordinates are Dhordo village, the gateway to the White Rann.
 */
import { demoInvite, type FaqItem, type InviteConfig, type Venue } from "../core";

const CAMP_ADDRESS = {
  en: "Near Dhordo village, Kutch, Gujarat 370510 (fictional demo venue)",
  hi: "धोरडो गाँव के पास, कच्छ, गुजरात 370510 (काल्पनिक स्थान)",
};
const DHORDO = { lat: 23.8342, lng: 69.6525 };
const CAMP = "Shwet Abhla Camp";

const VENUE_NAMES: Record<string, { en: string; hi: string }> = {
  courtyard: { en: `The Bhunga Courtyard, ${CAMP}`, hi: "भुंगा आँगन, श्वेत आभला कैंप" },
  darbar: { en: `The Mirror Tent, ${CAMP}`, hi: "शीश तंबू, श्वेत आभला कैंप" },
  "lotus-pool": { en: `The Lippan Verandah, ${CAMP}`, hi: "लीपण बरामदा, श्वेत आभला कैंप" },
  mandap: { en: `The Salt-Flat Mandap, ${CAMP}`, hi: "सफ़ेद रण पर मंडप, श्वेत आभला कैंप" },
  verandah: { en: `The Dawn Lawns, ${CAMP}`, hi: "भोर का लॉन, श्वेत आभला कैंप" },
};

const venues: Venue[] = demoInvite.venues.map((v) => {
  const name = VENUE_NAMES[v.id];
  if (!name) throw new Error(`[rann/demo] no Kutch name for venue "${v.id}"`);
  return {
    ...v,
    name,
    address: CAMP_ADDRESS,
    geo: DHORDO,
    mapQuery: "Dhordo, Kutch, Gujarat",
  };
});

const EVENT_PATCH: Record<
  string,
  { subtitle?: { en: string; hi: string }; etiquetteNote?: { en: string; hi: string } }
> = {
  "welcome-mehendi": {
    subtitle: {
      en: "Henna artists, live folk percussion, chaat counters, and unhurried afternoon conversations in the shade of the bhungas.",
      hi: "भुंगों की छाँव में मेहंदी, लोक संगीत, चाट और अपनों के साथ खुशनुमा दोपहर।",
    },
  },
  "sangeet-cocktail": {
    etiquetteNote: {
      en: "Nights on the Rann get cold — a warm shawl or jacket is recommended. Childcare lounge available on-site.",
      hi: "रण की रातें ठंडी होती हैं — कृपया गर्म शॉल या जैकेट साथ रखें।",
    },
  },
  "baraat-pheras": {
    subtitle: {
      en: "A joyful sunset Baraat across the salt into the Mandap, blending Maharashtrian Antarpat blessings and Vedic Saptapadi pheras, followed by celebratory dinner under the moon.",
      hi: "सूर्यास्त में सफ़ेद रण पर बारात, अंतरपट एवं वैदिक सप्तपदी फेरे, फिर चाँदनी में प्रीतिभोज।",
    },
  },
};

const FAQ_PATCH: Record<string, Partial<FaqItem>> = {
  "weather-packing": {
    q: {
      en: "What is the weather like in Kutch in February?",
      hi: "फ़रवरी में कच्छ का मौसम कैसा रहेगा?",
    },
    a: {
      en: "Sunny, dry days around 27 °C and cold desert nights near 10 °C. Bring sunglasses for the glare off the salt and a warm layer after sunset.",
      hi: "दिन में धूप (लगभग 27°C) और रात में ठंड (लगभग 10°C)। धूप का चश्मा और शाम के लिए गर्म कपड़े रखें।",
    },
  },
  transfers: {
    q: {
      en: "How do I get from Bhuj to the camp?",
      hi: "भुज से कैंप तक कैसे पहुँचें?",
    },
    a: {
      en: "Share your flight or train number in the RSVP form by 15 January 2027 and our hospitality desk will slot you onto a complimentary coach from Bhuj Airport (BHJ) or Bhuj station.",
      hi: "कृपया 15 जनवरी 2027 तक RSVP में अपनी फ़्लाइट/ट्रेन का विवरण दें; भुज से निःशुल्क बस की व्यवस्था होगी।",
    },
  },
  "livestream-access": {
    a: {
      en: "Yes! The Saturday sunset ceremony on the salt will be livestreamed in HD from 6:15 PM IST. The private link and passcode will be shared on WhatsApp 24 hours before.",
      hi: "जी हाँ! शनिवार के विवाह समारोह का सीधा प्रसारण शाम 6:15 बजे (IST) से उपलब्ध होगा।",
    },
  },
};

export const rannDemo: InviteConfig = {
  ...demoInvite,
  city: { en: "Dhordo, Kutch, Gujarat", hi: "धोरडो, कच्छ, गुजरात" },
  copy: {
    ...demoInvite.copy,
    requestLine: {
      en: "we warmly invite you to join us on the white salt of Kutch for three days of rituals, music, unhurried meals, and celebration as we begin our life together.",
      hi: "काव्या और सिद्धार्थ अपने परिवारों संग आपको कच्छ के सफ़ेद रण पर तीन दिनों के उत्सव, संगीत और खुशियों में शामिल होने के लिए दिल से आमंत्रित करते हैं।",
    },
  },
  venues,
  events: demoInvite.events.map((e) => ({ ...e, ...EVENT_PATCH[e.id] })),
  story: demoInvite.story && {
    ...demoInvite.story,
    beats: demoInvite.story.beats.map((b) =>
      b.id === "fateh-sagar"
        ? {
            ...b,
            title: { en: "A Full Moon over the Rann", hi: "रण पर पूनम का चाँद" },
            body: {
              en: "On a winter trip to Kutch, at midnight on the salt (Kavya's idea; Siddharth forgave the cold only because of the ring), we decided to bring everyone we love back to this exact moonlight.",
              hi: "कच्छ की एक सर्द रात, सफ़ेद रण पर चाँदनी में हमने तय किया कि अपने सभी अपनों को यहीं बुलाकर नए अध्याय की शुरुआत करेंगे।",
            },
          }
        : b,
    ),
  },
  sharing: {
    ...demoInvite.sharing,
    title: { en: "Kavya & Siddharth — 19–21 February 2027, the Rann of Kutch" },
    description: {
      en: "Join Kavya Kulkarni & Siddharth Bhatia and their families for three days of celebrations on the white salt of Kutch.",
    },
  },
  travel: demoInvite.travel && {
    ...demoInvite.travel,
    airport: {
      name: { en: "Bhuj Airport (BHJ)", hi: "भुज हवाई अड्डा (BHJ)" },
      note: {
        en: "Approx. 1 h 45 min (86 km) to the camp. Complimentary coaches run every 90 minutes on 19 Feb (9 AM–5 PM) and 21 Feb (2 PM–6 PM), also from Bhuj railway station.",
        hi: "कैंप तक लगभग 1 घंटा 45 मिनट (86 किमी)। 19 और 21 फ़रवरी को भुज से निःशुल्क बसें।",
      },
    },
    stays: [
      {
        name: { en: `${CAMP} (main venue — fictional)` },
        code: "KAVYASID27",
        note: {
          en: "Bhunga cottages and tents on the edge of the White Rann; family block held until 10 January 2027.",
        },
      },
      {
        name: { en: "Bhuj Heritage Haveli (partner hotel — fictional)" },
        code: "KSWEDDING",
        note: { en: "In Bhuj town, for guests arriving late; coaches to the camp every morning." },
      },
    ],
    weather: {
      en: "Kutch in late February is sunny and dry: about 27 °C by day, dropping to about 10 °C on the open salt at night. Pack sunglasses for the glare and a warm shawl or jacket for the evenings.",
      hi: "फ़रवरी के अंत में कच्छ में दिन धूप भरे (लगभग 27°C) और रातें ठंडी (लगभग 10°C) होती हैं। धूप का चश्मा और गर्म शॉल साथ रखें।",
    },
  },
  faq: demoInvite.faq?.map((f) => ({ ...f, ...FAQ_PATCH[f.id] })),
  gifting: {
    en: "Your presence in Kutch — and your warm blessings from near or far — is genuinely the only gift we ask for. As we will be travelling back to Mumbai right after the wedding, we kindly request no boxed gifts.",
    hi: "कच्छ में आपकी उपस्थिति और आपका आशीर्वाद ही हमारे लिए सबसे अनमोल उपहार है। यात्रा के कारण कृपया बॉक्स उपहार न लाएँ।",
  },
  livestream: demoInvite.livestream && {
    ...demoInvite.livestream,
    note: {
      en: "Unable to travel to Kutch? Join our sunset ceremony on the salt live from anywhere in the world — we will feel your blessings across every time zone.",
      hi: "यदि आप कच्छ नहीं आ पा रहे हैं, तो हमारे विवाह समारोह का सीधा प्रसारण ऑनलाइन देखें और दूर से ही हमें अपना आशीर्वाद दें।",
    },
  },
};
