/**
 * Bilingual (English / Hindi) UI copy for Weekend.
 * All couple-specific copy (names, events, venues, travel, FAQ) comes from `useInvite().config`.
 */
import type { Localized } from "../core";

export const WK = {
  guideLabel: { en: "The Wedding Weekend Guide", hi: "विवाह उत्सव गाइड" },
  daysAway: { en: "{n} days to go", hi: "{n} दिन शेष" },
  todayBanner: { en: "Today in Udaipur", hi: "आज उदयपुर में" },
  marriedBanner: { en: "Married · Thank You", hi: "शुभ विवाह संपन्न" },
  sound: { en: "Sound", hi: "संगीत" },
  soundPlay: { en: "Play music", hi: "संगीत चलाएँ" },
  soundPause: { en: "Mute music", hi: "संगीत बंद करें" },
  auto: { en: "Auto", hi: "स्वतः" },
  language: { en: "Language", hi: "भाषा" },
  horizonLabel: { en: "The light of the weekend", hi: "उत्सव का प्रकाश" },
  morning: { en: "Morning", hi: "प्रातः" },
  golden: { en: "Golden Hour", hi: "सूर्यास्त" },
  evening: { en: "Evening", hi: "संध्या" },
  morningSub: { en: "Sunlit Linen", hi: "सुबह की धूप" },
  goldenSub: { en: "Sandstone Glow", hi: "सुनहरी आभा" },
  eveningSub: { en: "Lantern Light", hi: "दीप संध्या" },
  dayPrefix: { en: "Day", hi: "दिन" },
  followEvents: { en: "Follow the schedule", hi: "कार्यक्रम के साथ बदले" },
  exploreSchedule: { en: "See the weekend", hi: "कार्यक्रम देखें" },
  jumpRsvp: { en: "RSVP", hi: "स्वीकृति दें" },
  scrollCue: { en: "Scroll to explore", hi: "नीचे देखें" },

  // Welcome & Families
  welcomeKicker: { en: "A Warm Welcome", hi: "हार्दिक स्वागत" },
  welcomeHeading: { en: "Three unhurried days by the lake", hi: "झील किनारे तीन आत्मीय दिन" },
  familiesHeading: {
    en: "Hosted with the blessings of our families",
    hi: "दोनों परिवारों के आशीर्वाद सहित",
  },
  fromParents: { en: "Parents", hi: "माता-पिता" },

  // Weekend at a Glance
  glanceKicker: { en: "Weekend at a Glance", hi: "तीन दिनों की रूपरेखा" },
  glanceHeading: { en: "Your personal itinerary", hi: "आपका व्यक्तिगत कार्यक्रम" },
  glanceNote: {
    en: "Tailored to your household — tap any gathering to view attire, venue details, and calendar links.",
    hi: "आपके परिवार हेतु आमंत्रित कार्यक्रम — विवरण व कैलेंडर के लिए किसी भी उत्सव पर टैप करें।",
  },
  glanceAllDays: { en: "All Days", hi: "सभी दिन" },
  eventsCount: { en: "{n} gatherings", hi: "{n} कार्यक्रम" },
  eventCountOne: { en: "1 gathering", hi: "1 कार्यक्रम" },

  // Events / Gatherings
  eventsKicker: { en: "The Gatherings", hi: "उत्सव विवरण" },
  eventsHeading: { en: "Hour by hour, in full detail", hi: "प्रत्येक समारोह का संपूर्ण विवरण" },
  attireLabel: { en: "Dress Code", hi: "परिधान सुझाव" },
  muhuratLabel: { en: "Ceremony timings", hi: "शुभ मुहूर्त" },
  venueLabel: { en: "Venue", hi: "स्थान" },
  whenLabel: { en: "When", hi: "समय" },
  conciergeNoteLabel: { en: "Good to know", hi: "ध्यान दें" },
  addCalendar: { en: "Add to Calendar (.ics)", hi: "कैलेंडर में जोड़ें (.ics)" },
  googleCalendar: { en: "Google Calendar", hi: "गूगल कैलेंडर" },
  openMaps: { en: "Map & directions", hi: "मानचित्र" },
  rsvpThisEvent: { en: "RSVP for this event", hi: "इस कार्यक्रम हेतु RSVP" },
  kidsWelcome: { en: "Children warmly welcome", hi: "बच्चे सादर आमंत्रित हैं" },

  // Countdown
  countdownKicker: { en: "Counting Down", hi: "उल्टी गिनती" },
  countdownBefore: { en: "Until we gather by Fateh Sagar", hi: "फ़तेह सागर किनारे मिलने में शेष समय" },
  countdownToday: { en: "Today, the celebration begins", hi: "आज से शुभारंभ" },
  countdownAfter: {
    en: "Married · Thank you for filling Udaipur with love",
    hi: "विवाह संपन्न · आपके स्नेह और आशीर्वाद के लिए हृदय से धन्यवाद",
  },

  // Stay & Travel Concierge
  conciergeKicker: { en: "Stay & Travel Concierge", hi: "आवास एवं यात्रा सहायता" },
  conciergeHeading: { en: "Everything is taken care of", hi: "आपकी सुगम यात्रा के लिए" },
  tabStays: { en: "Stays & Room Blocks", hi: "होटल एवं कमरे" },
  tabTransfers: { en: "Airport & Shuttles", hi: "एयरपोर्ट व शटल" },
  tabWeather: { en: "Weather & Packing", hi: "मौसम एवं पैकिंग" },
  tabDesk: { en: "Concierge Desk", hi: "सहायता डेस्क" },
  roomCodeLabel: { en: "Booking Code", hi: "बुकिंग कोड" },
  copyCode: { en: "Copy", hi: "कॉपी" },
  copiedCode: { en: "Copied", hi: "कॉपी हुआ" },
  copyFailed: { en: "Copy failed: select the code", hi: "कॉपी नहीं हुआ" },
  transferNote: {
    en: "Share your flight or train in the RSVP and the desk will seat you on a shuttle.",
    hi: "RSVP में अपनी फ़्लाइट या ट्रेन बताएँ, हमारी टीम शटल की व्यवस्था करेगी।",
  },
  deskNote: {
    en: "For rooms, transfers, dietary needs or a wheelchair at any venue, one message is enough.",
    hi: "कमरे, यात्रा, भोजन या व्हीलचेयर, किसी भी सहायता के लिए एक संदेश काफ़ी है।",
  },
  deskHello: {
    en: "Hello! A question about the wedding weekend:",
    hi: "नमस्ते! विवाह के बारे में एक प्रश्न:",
  },
  emailDesk: { en: "Email the desk", hi: "ईमेल करें" },
  dayHigh: { en: "By day", hi: "दिन में" },
  nightLow: { en: "After sunset", hi: "सूर्यास्त के बाद" },
  messageConcierge: { en: "Message Hospitality Desk", hi: "व्हाट्सऐप पर संपर्क करें" },
  livestreamKicker: { en: "Joining from afar", hi: "विदेश व दूरस्थ परिजनों हेतु" },
  livestreamTitle: { en: "Ceremony Livestream", hi: "विवाह का सीधा प्रसारण" },
  livestreamBtn: { en: "Open Stream Link", hi: "लाइव लिंक खोलें" },

  // Story
  storyKicker: { en: "The Story So Far", hi: "हमारी कहानी" },

  // Gallery
  galleryKicker: { en: "A Quiet Lookbook", hi: "झलकियाँ" },
  galleryHeading: { en: "Moments & light", hi: "यादगार पल" },
  galleryHint: {
    en: "Tap any photograph to view full screen",
    hi: "बड़ा देखने के लिए किसी भी फ़ोटो पर टैप करें",
  },

  // FAQ
  faqKicker: { en: "Good to Know", hi: "अक्सर पूछे जाने वाले प्रश्न" },
  faqHeading: { en: "Questions & hospitality notes", hi: "आपके प्रश्नों के उत्तर" },

  // RSVP
  rsvpKicker: { en: "Respond Kindly", hi: "कृपया सूचित करें" },
  rsvpHeading: { en: "Confirm your weekend", hi: "अपने आगमन की पुष्टि करें" },
  rsvpLead: {
    en: "Let us know which gatherings you will join so our team can arrange your airport pickup, seating, and dining.",
    hi: "कृपया बताएँ कि आप किन कार्यक्रमों में शामिल होंगे, ताकि हम आपकी यात्रा व भोजन की उत्तम व्यवस्था कर सकें।",
  },
  rsvpDeadline: { en: "Kindly reply by", hi: "कृपया इस तिथि तक सूचित करें" },
  rsvpReserved: {
    en: "Reserved for your household: up to {n} guests",
    hi: "आपके परिवार हेतु आरक्षित स्थान: अधिकतम {n} मेहमान",
  },
  rsvpReservedOne: { en: "Reserved for you: 1 guest", hi: "आपके लिए आरक्षित: 1 मेहमान" },
  rsvpYourName: { en: "Guest or family name", hi: "आपका या परिवार का नाम" },
  rsvpPhone: { en: "Phone / WhatsApp", hi: "फ़ोन / व्हाट्सऐप नंबर" },
  rsvpYes: { en: "Attending", hi: "उपस्थित" },
  rsvpNo: { en: "Unable", hi: "असमर्थ" },
  rsvpNotePlaceholder: {
    en: "Flight or train arrival details, allergies, or a warm note for the couple…",
    hi: "फ़्लाइट/ट्रेन का समय, विशेष आहार या शुभकामना संदेश लिखें…",
  },
  rsvpSubmit: { en: "Confirm Attendance", hi: "पुष्टि भेजें" },
  rsvpConfirmedKicker: { en: "Weekend Reserved", hi: "स्वीकृति दर्ज" },
  rsvpConfirmedLead: {
    en: "We are delighted to welcome you to Udaipur. Here is your personal schedule summary:",
    hi: "उदयपुर में आपका स्वागत करने के लिए हम उत्साहित हैं। आपका व्यक्तिगत कार्यक्रम:",
  },
  rsvpDeclinedLead: {
    en: "Thank you for letting us know — we will miss you in Udaipur and carry your warm blessings with us.",
    hi: "सूचित करने के लिए धन्यवाद — उदयपुर में आपकी कमी खलेगी और आपका आशीर्वाद सदैव हमारे साथ रहेगा।",
  },
  rsvpBundleIcs: { en: "Save My Weekend (.ics)", hi: "मेरा कार्यक्रम सेव करें (.ics)" },
  rsvpMockNote: {
    en: "Demo preview mode — response saved locally in your browser.",
    hi: "डेमो मोड — आपकी पुष्टि केवल इस ब्राउज़र में सहेजी गई है।",
  },

  // Footer
  giftingLabel: { en: "A Note on Gifts", hi: "उपहारों हेतु निवेदन" },
  creditsLabel: { en: "Credits", hi: "श्रेय" },
  creditsText: {
    en: "Couple portraits generated for this demo. Udaipur photographs from Unsplash, Pexels (incl. The Visionary Vows) and Wikimedia Commons (Clément Bardot, CC BY-SA 4.0). Music: “Evening Fall (Harp)”, Kevin MacLeod, CC BY 4.0. Type: Newsreader, Plus Jakarta Sans, Tiro Devanagari Marathi, Mukta, IBM Plex Mono (SIL OFL).",
    hi: "युगल चित्र इस डेमो के लिए निर्मित। उदयपुर के फ़ोटो Unsplash, Pexels (The Visionary Vows सहित) एवं Wikimedia Commons (Clément Bardot, CC BY-SA 4.0) से। संगीत: “Evening Fall (Harp)”, केविन मैकलियोड, CC BY 4.0। फ़ॉन्ट: Newsreader, Plus Jakarta Sans, Tiro Devanagari Marathi, Mukta, IBM Plex Mono (SIL OFL)।",
  },
  backToTop: { en: "Back to top", hi: "ऊपर जाएँ" },
  copyrightNote: {
    en: "COPYRIGHTED: third-party stock photos and music, replace before selling.",
    hi: "COPYRIGHTED: तृतीय-पक्ष फ़ोटो एवं संगीत, बिक्री से पहले बदलें।",
  },
  faqHint: {
    en: "Anything else? The hospitality desk is one message away.",
    hi: "कोई और प्रश्न? सहायता डेस्क बस एक संदेश दूर है।",
  },
  rsvpEventCount: { en: "Guests", hi: "मेहमान" },
  rsvpMeal: { en: "Meal", hi: "भोजन" },
  rsvpSending: { en: "Sending…", hi: "भेजा जा रहा है…" },
} satisfies Record<string, Localized>;
