import type { Localized } from "../core";

/**
 * Template-owned bilingual copy for T4 · Constellation.
 * Every couple-specific name, venue, date and story beat comes from InviteConfig via useInvite().
 */
export const COPY = {
  // Gate
  gateEyebrow: {
    en: "Two lights, one sky",
    hi: "दो तारे, एक आकाश",
  },
  gateButton: {
    en: "Tap to look up",
    hi: "आकाश की ओर देखें",
  },
  gateSubtle: {
    en: "Sound accompanies the night sky",
    hi: "रात्रि आकाश के साथ मधुर संगीत",
  },
  gateSeedNote: {
    en: "Unique sky seeded from {a} & {b}",
    hi: "{a} और {b} के नामों से रचित आकाश",
  },

  // Controls
  language: { en: "Language", hi: "भाषा" },
  mute: { en: "Mute music", hi: "संगीत बंद करें" },
  unmute: { en: "Play music", hi: "संगीत चलाएँ" },

  // Hero
  heroScroll: {
    en: "Scroll to bring the two lights together",
    hi: "दोनों तारों के मिलन के लिए नीचे स्क्रॉल करें",
  },
  heroConjunction: {
    en: "Conjunction",
    hi: "शुभ मिलन",
  },
  heroAnd: {
    en: "and",
    hi: "और",
  },
  heroStarLabel: {
    en: "Star of {name}",
    hi: "{name} का तारा",
  },

  // Story
  storyEyebrow: {
    en: "Constellation I · Our Story",
    hi: "नक्षत्र I · हमारी कहानी",
  },
  storyLead: {
    en: "Every chapter became a star; together they draw the path that brought us here.",
    hi: "हर पड़ाव एक तारा बना और मिलकर वह राह बनी जो हमें यहाँ तक ले आई।",
  },

  // Events (Sky Chart)
  eventsEyebrow: {
    en: "Constellation II · Sky Chart",
    hi: "नक्षत्र II · कार्यक्रम मानचित्र",
  },
  eventsHeading: {
    en: "Gatherings Under This Sky",
    hi: "इस आकाश तले उत्सव",
  },
  eventsHint: {
    en: "Select a star on the chart to inspect its rising time, venue and attire.",
    hi: "समय, स्थान और परिधान जानने के लिए मानचित्र पर किसी तारे को चुनें।",
  },
  risesAt: {
    en: "Rises at {time}",
    hi: "{time} पर आरंभ",
  },
  addCalendar: { en: "Add to calendar", hi: "कैलेंडर में जोड़ें" },
  googleCal: { en: "Google Calendar", hi: "गूगल कैलेंडर" },
  downloadIcs: { en: "Download .ics", hi: ".ics डाउनलोड करें" },
  directions: { en: "Open in Maps", hi: "मानचित्र में देखें" },
  rsvpJump: { en: "Claim your star", hi: "उपस्थिति दर्ज करें" },
  attire: { en: "Attire", hi: "परिधान" },
  muhurat: { en: "Ritual timings", hi: "शुभ मुहूर्त" },
  venue: { en: "Observatory", hi: "स्थान" },

  // Countdown (Orbit)
  countdownEyebrow: {
    en: "Constellation III · Orbital Alignment",
    hi: "नक्षत्र III · मिलन की घड़ी",
  },
  countdownBefore: {
    en: "Until the two lights align",
    hi: "शुभ मिलन में शेष समय",
  },
  countdownToday: {
    en: "Tonight",
    hi: "आज की रात",
  },
  countdownTodaySub: {
    en: "The sky we waited for has arrived.",
    hi: "जिस रात की प्रतीक्षा थी, वह आ गई है।",
  },
  countdownAfter: {
    en: "{days} days of starlight",
    hi: "तारों की रोशनी के {days} दिन",
  },
  countdownAfterSub: {
    en: "One sky, forever charted.",
    hi: "एक आकाश, सदा के लिए साथ।",
  },

  // Gallery (Observations)
  galleryEyebrow: {
    en: "Constellation IV · Observations",
    hi: "नक्षत्र IV · दूरबीन से झलकियाँ",
  },
  galleryHeading: {
    en: "Through the Eyepiece",
    hi: "यादों के झरोखे से",
  },
  gallerySub: {
    en: "Select any observation to view it in full aperture.",
    hi: "बड़े रूप में देखने के लिए किसी भी झलक को चुनें।",
  },
  plateLabel: {
    en: "Plate",
    hi: "दृश्य",
  },

  // Travel & FAQ
  travelEyebrow: {
    en: "Constellation V · Navigation Notes",
    hi: "नक्षत्र V · यात्रा एवं जानकारी",
  },
  travelHeading: {
    en: "Finding Your Way to Udaipur",
    hi: "उदयपुर पहुँचने का मार्गदर्शन",
  },
  airport: { en: "Nearest Airport", hi: "निकटतम हवाई अड्डा" },
  stays: { en: "Recommended Stays", hi: "ठहरने की व्यवस्था" },
  weather: { en: "Night Sky & Weather", hi: "मौसम की जानकारी" },
  concierge: { en: "Hospitality Desk", hi: "सहायता केंद्र" },
  giftingTitle: { en: "A Note on Gifts", hi: "उपहारों के विषय में" },
  faqTitle: { en: "Questions", hi: "सामान्य प्रश्न" },

  // RSVP (Add a Star)
  rsvpEyebrow: {
    en: "Constellation VI · Chart Your Presence",
    hi: "नक्षत्र VI · अपना तारा जोड़ें",
  },
  rsvpHeading: {
    en: "Add Your Star to Our Sky",
    hi: "हमारे आकाश में अपना तारा जोड़ें",
  },
  rsvpLead: {
    en: "Every guest who responds lights a named star in the sky below.",
    hi: "आपकी स्वीकृति के साथ ही नीचे के आकाश में आपके नाम का एक नया तारा जुड़ जाएगा।",
  },
  rsvpStarAdded: {
    en: "Your star now shines in our sky",
    hi: "आपके नाम का तारा अब हमारे आकाश में चमक रहा है",
  },
  rsvpDesignation: {
    en: "Charted as {code}",
    hi: "नक्षत्र सूची: {code}",
  },
  rsvpLocalNote: {
    en: "Saved locally in preview mode — visible immediately in the full sky below.",
    hi: "प्रीव्यू मोड में सुरक्षित — नीचे पूरे आकाश में तुरंत दिखाई दे रहा है।",
  },
  rsvpSubmit: {
    en: "Light my star & confirm",
    hi: "तारा जोड़ें और पुष्टि करें",
  },
  rsvpReset: {
    en: "Add another guest's star",
    hi: "एक और अतिथि का तारा जोड़ें",
  },

  // Footer
  footerEyebrow: {
    en: "The Complete Sky",
    hi: "संपूर्ण आकाश",
  },
  footerHeading: {
    en: "Every Star That Gathered for Us",
    hi: "वे सभी तारे जो हमारे लिए एकत्रित हुए",
  },
  footerStarCount: {
    en: "{count} named stars charted",
    hi: "{count} अतिथियों के तारे अंकित",
  },
  footerCreditsTitle: {
    en: "Credits & Licences",
    hi: "श्रेय एवं लाइसेंस",
  },
} satisfies Record<string, Localized>;
