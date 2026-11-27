/**
 * Localisation helpers and core UI strings. Rules: never letter-space or split Indic text; put
 * `lang` on every node whose language differs from the page (use `langAttrs`).
 */
import type { Lang, Localized, MealChoice } from "./types";

/** Text for `lang`, falling back to English. */
export function t(text: Localized, lang: Lang): string {
  return text[lang as Exclude<Lang, "en">] ?? text.en;
}

/** Same as `t`, but also reports the language actually used (for `lang` attributes). */
export function tWithLang(text: Localized, lang: Lang): { text: string; lang: Lang } {
  const own = text[lang as Exclude<Lang, "en">];
  return own === undefined ? { text: text.en, lang: "en" } : { text: own, lang };
}

const INDIC_LANGS = new Set<Lang>(["hi", "gu", "mr", "pa"]);

/** True for scripts that must never get letter-spacing or per-letter animation. */
export function isIndic(lang: Lang): boolean {
  return INDIC_LANGS.has(lang);
}

/**
 * Attributes for a text node: `lang`, plus `data-script="indic"` which core CSS uses to force
 * `letter-spacing: 0` (see `core/core.css`). Spread onto the element: `<h1 {...langAttrs("hi")}>`.
 */
export function langAttrs(lang: Lang): { lang: Lang; "data-script"?: "indic" } {
  return isIndic(lang) ? { lang, "data-script": "indic" } : { lang };
}

/** Replaces `{key}` placeholders. Unknown keys throw (fail loud). */
export function fill(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => {
    if (!(key in vars)) throw new Error(`[originals/i18n] missing placeholder {${key}}`);
    return String(vars[key]);
  });
}

export const LANG_NAMES: Record<Lang, string> = {
  en: "English",
  hi: "हिन्दी",
  gu: "ગુજરાતી",
  mr: "मराठी",
  pa: "ਪੰਜਾਬੀ",
};

export const MEAL_LABELS: Record<MealChoice, Localized> = {
  veg: { en: "Vegetarian", hi: "शाकाहारी" },
  jain: { en: "Jain (no onion/garlic)", hi: "जैन (बिना प्याज़-लहसुन)" },
  halal: { en: "Halal", hi: "हलाल" },
  vegan: { en: "Vegan", hi: "वीगन" },
  none: { en: "No preference", hi: "कोई प्राथमिकता नहीं" },
};

/** Core UI strings. Templates may override any of them per section via props. */
export const UI = {
  addToCalendar: { en: "Add to calendar", hi: "कैलेंडर में जोड़ें" },
  googleCalendar: { en: "Google Calendar", hi: "गूगल कैलेंडर" },
  appleCalendar: { en: "Apple / Outlook (.ics)", hi: "एप्पल / आउटलुक (.ics)" },
  openMap: { en: "Open map", hi: "नक्शा खोलें" },
  googleMaps: { en: "Google Maps", hi: "गूगल मैप्स" },
  appleMaps: { en: "Apple Maps", hi: "एप्पल मैप्स" },
  dressCode: { en: "Dress code", hi: "परिधान" },
  rsvp: { en: "RSVP", hi: "आपकी उपस्थिति" },
  yourName: { en: "Your name", hi: "आपका नाम" },
  phone: { en: "Phone (optional)", hi: "फ़ोन (वैकल्पिक)" },
  attending: { en: "Joyfully attending", hi: "अवश्य आएँगे" },
  declining: { en: "Regretfully declining", hi: "नहीं आ पाएँगे" },
  guests: { en: "Guests", hi: "मेहमान" },
  meal: { en: "Meal", hi: "भोजन" },
  note: { en: "A note for the couple (optional)", hi: "दंपति के लिए संदेश (वैकल्पिक)" },
  submit: { en: "Send RSVP", hi: "RSVP भेजें" },
  sending: { en: "Sending…", hi: "भेजा जा रहा है…" },
  thanks: { en: "Thank you! Your RSVP is in.", hi: "धन्यवाद! आपका उत्तर मिल गया।" },
  confirmWhatsApp: { en: "Also confirm on WhatsApp", hi: "व्हाट्सऐप पर भी पुष्टि करें" },
  rsvpClosed: {
    en: "RSVPs are closed. Please message the family on WhatsApp.",
    hi: "RSVP बंद हो चुके हैं। कृपया परिवार को व्हाट्सऐप करें।",
  },
  errName: { en: "Please enter your name.", hi: "कृपया अपना नाम लिखें।" },
  errNoEvent: {
    en: "Please answer for at least one event.",
    hi: "कृपया कम से कम एक कार्यक्रम के लिए उत्तर दें।",
  },
  errCount: { en: "Please choose how many guests.", hi: "कृपया मेहमानों की संख्या चुनें।" },
  errMeal: { en: "Please choose a meal.", hi: "कृपया भोजन चुनें।" },
  errSend: {
    en: "We couldn't send your RSVP. Please try again, or confirm on WhatsApp.",
    hi: "RSVP नहीं भेजा जा सका। कृपया फिर से कोशिश करें या व्हाट्सऐप पर पुष्टि करें।",
  },
  days: { en: "days", hi: "दिन" },
  hours: { en: "hours", hi: "घंटे" },
  minutes: { en: "minutes", hi: "मिनट" },
  seconds: { en: "seconds", hi: "सेकंड" },
  today: { en: "Today's the day", hi: "आज शुभ दिन है" },
  married: {
    en: "Just married. Thank you for celebrating with us.",
    hi: "शुभ विवाह संपन्न। आपके आशीर्वाद के लिए धन्यवाद।",
  },
  open: { en: "Open the invitation", hi: "निमंत्रण खोलें" },
  mute: { en: "Mute music", hi: "संगीत बंद करें" },
  unmute: { en: "Play music", hi: "संगीत चलाएँ" },
  close: { en: "Close", hi: "बंद करें" },
  next: { en: "Next", hi: "अगला" },
  previous: { en: "Previous", hi: "पिछला" },
} satisfies Record<string, Localized>;

export type UiKey = keyof typeof UI;
