/**
 * Demo couple, Kavya & Siddharth: 100% fictional content from
 * `originals/research/content/demo-content.json`, typed as an `InviteConfig`.
 *
 * Deviations from the JSON, on purpose:
 * - Event times are structured `ZonedTime`s (taken from each event's `timeDisplay`).
 * - Each sub-venue has coordinates (Fateh Sagar Lake, Udaipur; the haveli itself is fictional).
 * - The anonymous visitor sees every event (`anonymous: "all"`) so the demo shows the full
 *   schedule; the research default ("reception only") is the `rohan-mumbai` link.
 * - The tone is `warmModern` (the JSON's default tone).
 */
import type { InviteConfig, Venue } from "./types";

const HAVELI_ADDRESS = {
  en: "Fateh Sagar Road, Udaipur, Rajasthan 313001 (fictional demo venue)",
  hi: "फ़तेह सागर रोड, उदयपुर, राजस्थान 313001 (काल्पनिक स्थान)",
};
const LAKE = { lat: 24.6015, lng: 73.6747 };
const MAP_QUERY = "Fateh Sagar Lake, Udaipur, Rajasthan";

function venue(id: string, en: string, hi: string): Venue {
  return {
    id,
    name: { en, hi },
    address: HAVELI_ADDRESS,
    geo: LAKE,
    mapQuery: MAP_QUERY,
    timeZone: "Asia/Kolkata",
  };
}

export const demoInvite: InviteConfig = {
  schema: 1,
  slug: "kavya-siddharth",
  languages: { available: ["en", "hi"], default: "en" },
  timeZone: "Asia/Kolkata",

  partnerA: {
    firstName: { en: "Kavya", hi: "काव्या" },
    lastName: { en: "Kulkarni", hi: "कुलकर्णी" },
    displayName: { en: "Kavya Kulkarni", hi: "काव्या कुलकर्णी" },
    hometown: { en: "Pune", hi: "पुणे" },
    bio: {
      en: "Conservation architect based in Mumbai; happiest sketching old courtyards, hunting down filter coffee, and curating dangerously long road-trip playlists.",
      hi: "मुंबई में कार्यरत आर्किटेक्ट; ऐतिहासिक हवेलियों के स्केच बनाना, फ़िल्टर कॉफ़ी और लंबी यात्राओं के गीत उनकी पसंद हैं।",
    },
    parents: { en: "Dr. Sunita & Mr. Mahesh Kulkarni", hi: "डॉ. सुनीता एवं श्री महेश कुलकर्णी" },
    siblings: ["Rhea Kulkarni"],
  },
  partnerB: {
    firstName: { en: "Siddharth", hi: "सिद्धार्थ" },
    lastName: { en: "Bhatia", hi: "भाटिया" },
    displayName: { en: "Siddharth Bhatia", hi: "सिद्धार्थ भाटिया" },
    hometown: { en: "Chandigarh", hi: "चंडीगढ़" },
    bio: {
      en: "Product designer based in Mumbai; amateur sourdough baker, unapologetic old-Hindi-cinema enthusiast, and firm believer in showing up early for chai.",
      hi: "मुंबई में प्रोडक्ट डिज़ाइनर; बेकिंग, पुराने हिंदी सिनेमा और समय से पहले चाय पर पहुँचने के शौक़ीन।",
    },
    parents: { en: "Mrs. Harpreet & Mr. Rajeev Bhatia", hi: "श्रीमती हरप्रीत एवं श्री राजीव भाटिया" },
    siblings: ["Kabir Bhatia"],
  },
  monogram: "K & S",
  families: [
    {
      id: "kulkarni",
      side: "partnerA",
      name: { en: "The Kulkarni family", hi: "कुलकर्णी परिवार" },
    },
    { id: "bhatia", side: "partnerB", name: { en: "The Bhatia family", hi: "भाटिया परिवार" } },
  ],
  invocation: {
    symbol: "ganesha_minimal",
    text: { en: "|| Shri Ganeshaya Namah ||", hi: "॥ श्री गणेशाय नमः ॥" },
    eldersBlessing: {
      en: "With the eternal blessings of Late Smt. Vasudha & Late Shri Prabhakar Kulkarni and the affectionate blessings of Smt. Gurmeet & Shri Baldev Singh Bhatia",
      hi: "स्व. श्रीमती वसुधा एवं स्व. श्री प्रभाकर कुलकर्णी के पावन आशीर्वाद तथा श्रीमती गुरमीत एवं श्री बलदेव सिंह भाटिया के स्नेहाशीष के साथ",
    },
  },
  copy: {
    hostLine: {
      en: "Together with our parents and families",
      hi: "अपनों के स्नेह और बड़ों के आशीर्वाद के साथ",
    },
    requestLine: {
      en: "we warmly invite you to join us by the lakes of Udaipur for three days of rituals, music, unhurried meals, and celebration as we begin our life together.",
      hi: "काव्या और सिद्धार्थ अपने परिवारों संग आपको उदयपुर में तीन दिनों के उत्सव, संगीत और खुशियों में शामिल होने के लिए दिल से आमंत्रित करते हैं।",
    },
    closingLine: {
      en: "We cannot wait to celebrate with the people who mean the most to us.",
      hi: "आपके साथ इस नए सफ़र की शुरुआत का हमें बेसब्री से इंतज़ार रहेगा।",
    },
    signOff: {
      en: "With love, Kavya, Siddharth & our families",
      hi: "सप्रेम, काव्या, सिद्धार्थ एवं समस्त परिवार",
    },
  },
  city: { en: "Udaipur, Rajasthan", hi: "उदयपुर, राजस्थान" },
  dateLine: { en: "19 – 21 February 2027", hi: "19 – 21 फ़रवरी 2027" },

  venues: [
    venue(
      "courtyard",
      "The Courtyard Gardens, Surya Vilas Haveli",
      "कोर्टयार्ड गार्डन्स, सूर्य विलास हवेली",
    ),
    venue(
      "darbar",
      "Darbar Hall & Terrace, Surya Vilas Haveli",
      "दरबार हॉल एवं टैरेस, सूर्य विलास हवेली",
    ),
    venue("lotus-pool", "Lotus Pool Deck, Surya Vilas Haveli", "लोटस पूल डेक, सूर्य विलास हवेली"),
    venue(
      "mandap",
      "Lakeside Mandap Pavilion, Surya Vilas Haveli",
      "झील किनारे मंडप, सूर्य विलास हवेली",
    ),
    venue("verandah", "The Verandah Lawns, Surya Vilas Haveli", "वरांडा लॉन्स, सूर्य विलास हवेली"),
  ],

  events: [
    {
      id: "welcome-mehendi",
      kind: "mehendi",
      title: { en: "Welcome Lunch & Mehendi", hi: "स्वागत भोज एवं मेहंदी" },
      subtitle: {
        en: "Henna artists, live folk percussion, chaat counters, and unhurried afternoon conversations under the courtyard neem trees.",
        hi: "आँगन की छाँव में मेहंदी, लोक संगीत, चाट और अपनों के साथ खुशनुमा दोपहर।",
      },
      starts: { local: "2027-02-19T13:00" },
      ends: { local: "2027-02-19T17:00" },
      venueId: "courtyard",
      dressCode: {
        en: "Sunlit Pastels & Easy Prints (linen kurtas, cotton sarees, breezy dresses)",
        hi: "हल्के पेस्टल एवं आरामदायक प्रिंट्स",
      },
      kidsWelcome: true,
      audience: ["tier1_inner_circle"],
    },
    {
      id: "sangeet-cocktail",
      kind: "sangeet",
      title: { en: "Sangeet & Cocktail Evening", hi: "संगीत एवं कॉकटेल संध्या" },
      subtitle: {
        en: "Family dance performances, Punjabi dhol meets Marathi lavani beats, craft cocktails, and a late-night dance floor.",
        hi: "दोनों परिवारों की नृत्य प्रस्तुतियाँ, पंजाबी ढोल, मराठी धुनें और सुरमई शाम।",
      },
      starts: { local: "2027-02-19T19:30" },
      ends: { local: "2027-02-19T23:30" },
      venueId: "darbar",
      dressCode: {
        en: "Indo-Western Glam & Jewel Tones (bring comfortable dancing shoes!)",
        hi: "इंडो-वेस्टर्न ग्लैम एवं गहरे उत्सवी रंग",
      },
      etiquetteNote: {
        en: "Evening temperatures dip near the lake — a light shawl or jacket is recommended. Childcare lounge available on-site.",
        hi: "झील के पास शाम को हल्की ठंडक रहती है — कृपया हल्का शॉल या जैकेट साथ रखें।",
      },
      kidsWelcome: true,
      audience: ["tier1_inner_circle", "tier2_extended_and_friends"],
    },
    {
      id: "haldi-chooda",
      kind: "haldi",
      title: { en: "Haldi & Chooda Ceremony", hi: "हल्दी एवं चूड़ा रस्म" },
      subtitle: {
        en: "Turmeric blessings, marigold showers, traditional folk songs, and the bridal Chooda ritual followed by a relaxed poolside lunch.",
        hi: "हल्दी की शुभ रस्म, गेंदे के फूलों की वर्षा, लोकगीत और चूड़ा संस्कार।",
      },
      starts: { local: "2027-02-20T10:00" },
      ends: { local: "2027-02-20T13:00" },
      venueId: "lotus-pool",
      dressCode: {
        en: "Marigold, Mustard & Ivory (outfits you don't mind getting turmeric-kissed!)",
        hi: "पीला, गेंदा एवं आइवरी (आरामदायक पारंपरिक परिधान)",
      },
      etiquetteNote: {
        en: "Organic turmeric and floral petals only — gentle on skin and fabrics.",
        hi: "केवल प्राकृतिक हल्दी और फूलों की पंखुड़ियों का उपयोग किया जाएगा।",
      },
      kidsWelcome: true,
      audience: ["tier1_inner_circle"],
    },
    {
      id: "baraat-pheras",
      kind: "wedding",
      title: { en: "Baraat & Wedding Ceremony", hi: "बारात एवं शुभ विवाह (फेरे)" },
      subtitle: {
        en: "A joyful sunset Baraat leading into the lakeside Mandap, blending Maharashtrian Antarpat blessings and Vedic Saptapadi pheras, followed by celebratory dinner.",
        hi: "सूर्यास्त के समय बारात स्वागत, अंतरपट एवं वैदिक सप्तपदी फेरों के उपरांत प्रीतिभोज।",
      },
      starts: { local: "2027-02-20T17:00" },
      ends: { local: "2027-02-20T21:30" },
      venueId: "mandap",
      muhurat: {
        en: "Baraat 5:00 PM · Varmala 6:30 PM · Shubh Muhurat (Pheras) 7:15 PM",
        hi: "बारात 5:00 बजे · वरमाला 6:30 बजे · शुभ मुहूर्त (फेरे) 7:15 बजे",
      },
      dressCode: {
        en: "Traditional Indian Heritage (Paithani/silk sarees, lehengas, bandhgalas, sherwanis)",
        hi: "पारंपरिक भारतीय परिधान (सिल्क साड़ी, लहंगा, शेरवानी, बंदगला)",
      },
      etiquetteNote: {
        en: "Brief printed & digital ritual cards will explain each ceremony step for guests new to Indian weddings.",
        hi: "विवाह की प्रत्येक रस्म का संक्षिप्त परिचय मंडप में उपलब्ध रहेगा।",
      },
      kidsWelcome: true,
      audience: ["tier1_inner_circle", "tier2_extended_and_friends"],
    },
    {
      id: "farewell-reception",
      kind: "reception",
      title: { en: "Reception & Farewell Brunch", hi: "स्वागत समारोह एवं विदाई ब्रंच" },
      subtitle: {
        en: "Acoustic jazz and ghazals on the sunlit verandah, warm toasts, and a leisurely multi-regional feast before departures.",
        hi: "धूप से सजे लॉन में मधुर संगीत, आत्मीय शुभकामनाएँ और भव्य स्वागत भोज।",
      },
      starts: { local: "2027-02-21T11:30" },
      ends: { local: "2027-02-21T15:00" },
      venueId: "verandah",
      dressCode: {
        en: "Breezy Formal / Festive Daywear (light silks, summer suits, floral dresses)",
        hi: "औपचारिक एवं सुगम उत्सवी परिधान",
      },
      kidsWelcome: true,
      audience: ["tier1_inner_circle", "tier2_extended_and_friends", "tier3_reception_only"],
    },
  ],
  countdownTo: "baraat-pheras",

  guestGroups: {
    tiers: [
      { id: "tier1_inner_circle", label: "Inner circle" },
      { id: "tier2_extended_and_friends", label: "Extended family & friends" },
      { id: "tier3_reception_only", label: "Reception only" },
    ],
    anonymous: "all",
    groups: [
      {
        token: "sharma-family",
        tiers: ["tier1_inner_circle"],
        greeting: { en: "Dear Sharma Family", hi: "प्रिय शर्मा परिवार (सपरिवार)" },
        seats: 4,
        saparivar: true,
        members: ["Anil Sharma", "Neeta Sharma", "Ishaan Sharma", "Tara Sharma"],
        lang: "hi",
      },
      {
        token: "ananya-dev",
        tiers: ["tier2_extended_and_friends"],
        greeting: { en: "Dear Ananya & Dev", hi: "प्रिय अनन्या एवं देव" },
        seats: 2,
        members: ["Ananya", "Dev"],
      },
      {
        token: "rohan-mumbai",
        tiers: ["tier3_reception_only"],
        greeting: { en: "Dear Rohan", hi: "प्रिय रोहन" },
        seats: 1,
        members: ["Rohan"],
      },
    ],
  },
  greetings: { anonymous: { en: "Dear friends and family", hi: "प्रिय मित्रों एवं परिजनों" } },

  story: {
    heading: { en: "How We Got Here", hi: "हमारी कहानी" },
    beats: [
      {
        id: "bandra",
        when: { en: "2022", hi: "2022" },
        title: { en: "A Monsoon Detour in Bandra", hi: "बांद्रा की एक बारिश भरी शाम" },
        body: {
          en: "Introduced by a mutual friend at a bookshop talk neither of us reached on time. We shared an umbrella, debated old cinema over terrible cafe coffee, and forgot to leave for four hours.",
          hi: "एक साझा मित्र के ज़रिए मुंबई की एक शाम में मुलाक़ात हुई — बारिश, पुरानी फ़िल्मों की बातें और चार घंटे कब बीत गए, पता ही नहीं चला।",
        },
      },
      {
        id: "families",
        when: { en: "2024", hi: "2024" },
        title: { en: "Pune Meets Chandigarh", hi: "पुणे और चंडीगढ़ का मिलन" },
        body: {
          en: "One Sunday lunch of puran poli and rajma chawal turned into a six-hour debate over wedding music — long before either of us had officially proposed.",
          hi: "पूरन पोली और राजमा-चावल के एक साथ वाले भोज ने दोनों परिवारों को एक ही दोपहर में अपना बना दिया।",
        },
      },
      {
        id: "fateh-sagar",
        when: { en: "2026", hi: "2026" },
        title: { en: "A Quiet Morning by Fateh Sagar", hi: "फ़तेह सागर के किनारे एक सुबह" },
        body: {
          en: "On a winter walk in Udaipur at 6:30 AM (Siddharth's idea; Kavya forgave him only because of the ring), we decided to bring everyone we love back to this exact lake.",
          hi: "उदयपुर की सर्द सुबह झील के किनारे हमने तय किया कि अपने सभी अपनों को यहीं बुलाकर इस नए अध्याय की शुरुआत करेंगे।",
        },
      },
    ],
  },
  rsvp: {
    mode: "both",
    deadline: { local: "2027-01-15T23:59" },
    // Fictional demo number (demo-content.json: "+91 98000 00000").
    whatsappTo: "+919800000000",
    maxParty: 4,
    meals: ["veg", "jain", "halal", "none"],
    collectNote: true,
  },
  sharing: {
    title: { en: "Kavya & Siddharth — 19–21 February 2027, Udaipur" },
    description: {
      en: "Join Kavya Kulkarni & Siddharth Bhatia and their families for three days of celebrations at Surya Vilas Haveli, Udaipur.",
    },
  },
  theme: {
    palette: { paper: "#f7f1e6", ink: "#1d1a24", accent: "#b8323a", accent2: "#e3a020" },
  },

  travel: {
    airport: {
      name: { en: "Maharana Pratap Airport, Udaipur (UDR)" },
      note: {
        en: "Approx. 45 minutes (26 km) to Surya Vilas Haveli. Complimentary wedding shuttles run every 90 minutes on 19 Feb (9 AM–5 PM) and 21 Feb (2 PM–6 PM).",
      },
    },
    stays: [
      {
        name: { en: "Surya Vilas Haveli (main venue — fictional)" },
        code: "KAVYASID27",
        note: {
          en: "Primary wedding hotel; discounted family room block held until 10 January 2027.",
        },
      },
      {
        name: { en: "Aravalli Lakeview Suites (partner hotel — fictional)" },
        code: "KSWEDDING",
        note: {
          en: "8 minutes from the Haveli with continuous 15-minute tuk-tuk and car shuttles.",
        },
      },
    ],
    weather: {
      en: "Udaipur in late February is sunny and pleasant: 25–27 °C by day, dipping to 11–13 °C after sunset. Pack sunglasses for afternoons and a warm shawl or jacket for evening lawns.",
      hi: "फ़रवरी के अंत में उदयपुर का मौसम सुहावना रहता है: दिन में हल्की धूप (26°C) और रात में ठंडक (12°C)। शाम के लिए शॉल या जैकेट अवश्य रखें।",
    },
    desk: {
      name: { en: "Meera & Vikram (fictional wedding concierge)" },
      phone: "+919800000000",
      email: "concierge@demo-example.invalid",
    },
  },
  faq: [
    {
      id: "attire-help",
      q: {
        en: "What should I wear if this is my first Indian wedding?",
        hi: "यदि यह किसी मेहमान का पहला भारतीय विवाह है तो क्या पहनें?",
      },
      a: {
        en: "Wear whatever makes you feel festive and comfortable! Bright colours, jewel tones, or formal Western attire are all warmly welcomed. For the Wedding Ceremony, we kindly ask guests to avoid solid black.",
        hi: "जो भी उत्सवी और आरामदायक लगे, वही पहनें! चमकीले या पारंपरिक रंग बहुत अच्छे लगेंगे। विवाह फेरों में कृपया केवल पूरे काले रंग से बचें।",
      },
    },
    {
      id: "kids-policy",
      q: {
        en: "Are children invited to the celebrations?",
        hi: "क्या बच्चे भी सभी कार्यक्रमों में आमंत्रित हैं?",
      },
      a: {
        en: "Yes! Children are warmly welcome at every event. During the Friday evening Sangeet & Cocktail, a supervised kids' craft and movie lounge will also be open right next to Darbar Hall.",
        hi: "जी हाँ! बच्चे सभी कार्यक्रमों में सादर आमंत्रित हैं। शुक्रवार के संगीत के दौरान बच्चों के लिए अलग प्ले-लाउंज की व्यवस्था भी रहेगी।",
      },
    },
    {
      id: "dietary",
      q: {
        en: "Will Jain, vegan, and allergy-friendly meals be available?",
        hi: "क्या जैन, वीगन और विशेष आहार की व्यवस्था उपलब्ध होगी?",
      },
      a: {
        en: "Absolutely. Every meal features dedicated pure-vegetarian and Jain (no onion/garlic/root vegetables) counters, plus vegan and nut-free options. Simply note your preferences in the RSVP form.",
        hi: "बिल्कुल। हर भोज में शुद्ध शाकाहारी और जैन भोजन के अलग काउंटर होंगे। कृपया RSVP फ़ॉर्म में अपनी प्राथमिकता ज़रूर दर्ज करें।",
      },
    },
    {
      id: "weather-packing",
      q: {
        en: "What is Udaipur's weather like in February?",
        hi: "फ़रवरी में उदयपुर का मौसम कैसा रहेगा?",
      },
      a: {
        en: "Sunny, crisp days around 26 °C and cool lakeside evenings around 12 °C. Sunglasses and block heels/juttis are ideal for courtyard lawns, plus a shawl or light jacket after sunset.",
        hi: "दिन में सुहावनी धूप (लगभग 26°C) और रात में हल्की सर्दी (लगभग 12°C) रहती है। शाम के कार्यक्रमों के लिए शॉल या हल्का जैकेट साथ रखें।",
      },
    },
    {
      id: "gifts",
      q: { en: "Do you have a wedding registry?", hi: "क्या उपहारों के लिए कोई रजिस्ट्री है?" },
      a: {
        en: "No registry needed — celebrating with you is genuinely enough. Because we are flying home to Mumbai right after, we kindly request no boxed gifts.",
        hi: "आपकी उपस्थिति ही सबसे बड़ा उपहार है। यात्रा की सुविधा हेतु कृपया बॉक्स उपहार न लाएँ।",
      },
    },
    {
      id: "transfers",
      q: {
        en: "How do I get from Udaipur Airport to the Haveli?",
        hi: "उदयपुर एयरपोर्ट से हवेली तक कैसे पहुँचें?",
      },
      a: {
        en: "Share your flight or train number in the RSVP form by 15 January 2027 and our hospitality desk will slot you onto a complimentary shuttle from Maharana Pratap Airport (UDR).",
        hi: "कृपया 15 जनवरी 2027 तक RSVP में अपनी फ़्लाइट/ट्रेन का विवरण दें; हमारी टीम एयरपोर्ट से निःशुल्क पिकअप की व्यवस्था करेगी।",
      },
    },
    {
      id: "livestream-access",
      q: {
        en: "Can elders or overseas relatives watch the ceremony online?",
        hi: "क्या बुजुर्ग या विदेश में रहने वाले रिश्तेदार ऑनलाइन जुड़ सकते हैं?",
      },
      a: {
        en: "Yes! The Saturday lakeside wedding ceremony will be livestreamed in HD starting at 6:15 PM IST. The private link and passcode will be shared via WhatsApp 24 hours prior.",
        hi: "जी हाँ! शनिवार के विवाह समारोह का सीधा प्रसारण शाम 6:15 बजे (IST) से उपलब्ध होगा।",
      },
    },
    {
      id: "rsvp-changes",
      q: {
        en: "What if my travel plans change after I RSVP?",
        hi: "यदि RSVP के बाद मेरी यात्रा योजना बदल जाए तो क्या करें?",
      },
      a: {
        en: "No problem at all — just revisit your personalised invite link to update your response, or message our family hospitality desk directly on WhatsApp.",
        hi: "कोई बात नहीं — आप अपने लिंक पर जाकर विवरण बदल सकते हैं या हमारे हॉस्पिटैलिटी डेस्क को व्हाट्सऐप कर सकते हैं।",
      },
    },
  ],
  gifting: {
    en: "Your presence in Udaipur — and your warm blessings from near or far — is genuinely the only gift we ask for. As we will be travelling back to Mumbai right after the wedding, we kindly request no boxed gifts.",
    hi: "उदयपुर में आपकी उपस्थिति और आपका आशीर्वाद ही हमारे लिए सबसे अनमोल उपहार है। यात्रा की सुविधा को ध्यान में रखते हुए, आपसे विनम्र निवेदन है कि कृपया बॉक्स पैक उपहार न लाएँ।",
  },
  livestream: {
    eventId: "baraat-pheras",
    url: "https://stream.demo-example.invalid/kavya-siddharth",
    starts: { local: "2027-02-20T18:15" },
    note: {
      en: "Unable to travel to Udaipur? Join our lakeside ceremony live from anywhere in the world — we will feel your blessings across every time zone.",
      hi: "यदि आप उदयपुर नहीं आ पा रहे हैं, तो हमारे विवाह समारोह का सीधा प्रसारण ऑनलाइन देखें और दूर से ही हमें अपना आशीर्वाद दें।",
    },
  },
};
