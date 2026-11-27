/**
 * Public API of the originals core. Templates import ONLY from "src/originals/core" (this file)
 * and their own folder. See ./README.md for usage.
 */
import "./core.css";

export type * from "./types";
export { demoInvite } from "./demo";

// Context
export { InviteProvider, useInvite, describeEvent } from "./context";
export type { InviteContextValue, InviteProviderProps, EventView } from "./context";

// Formatting, i18n, time
export { t, tWithLang, isIndic, langAttrs, fill, LANG_NAMES, MEAL_LABELS, UI } from "./i18n";
export type { UiKey } from "./i18n";
export {
  zonedToEpoch,
  zonedTimeToEpoch,
  zonedDateKey,
  zoneOffsetMs,
  eventZone,
  eventTimes,
  localeFor,
  formatDay,
  formatShortDate,
  formatTime,
  formatTimeRange,
  formatZoneName,
  formatDateSpan,
  DEFAULT_EVENT_MS,
} from "./time";
export type { EventTimes } from "./time";

// Guests
export {
  encodeGuestToken,
  decodeGuestToken,
  resolveGuest,
  visibleEvents,
  guestLink,
} from "./guest";
export type { GuestResolution } from "./guest";

// Calendar, maps, countdown, RSVP (pure helpers)
export { buildIcs, calendarData, googleCalendarUrl, downloadIcs, icsDate } from "./calendar";
export type { CalendarEventData } from "./calendar";
export { mapLinks, prefersAppleMaps } from "./maps";
export type { MapLinks } from "./maps";
export { countdownState, countdownEvent, countdownFor } from "./countdown";
export type { CountdownState } from "./countdown";
export { whatsappUrl, whatsappText, isRsvpClosed, submitRsvp, MOCK_KEY } from "./rsvp/rsvp";
export type { RsvpAnswer, RsvpDraft, RsvpErrors } from "./rsvp/rsvp";

// Headless sections
export { EventList } from "./sections/EventList";
export type { EventListProps, EventListSlot } from "./sections/EventList";
export { RsvpForm, useRsvpForm } from "./sections/RsvpForm";
export type { RsvpFormApi, RsvpFormProps, RsvpSlot, RsvpStatus } from "./sections/RsvpForm";
export { Countdown } from "./sections/Countdown";
export type { CountdownProps, CountdownSlot } from "./sections/Countdown";
export { AddToCalendar } from "./sections/AddToCalendar";
export type { AddToCalendarApi, AddToCalendarProps } from "./sections/AddToCalendar";
export { MapLink } from "./sections/MapLink";
export type { MapLinkProps } from "./sections/MapLink";
export { AudioGate, useAudioGate } from "./sections/AudioGate";
export type { AudioGateApi, AudioGateProps } from "./sections/AudioGate";
export { LangToggle } from "./sections/LangToggle";
export type { LangToggleProps } from "./sections/LangToggle";
export { Gallery, focalStyle, imgProps } from "./sections/Gallery";
export type { GalleryProps, GallerySlot, GalleryImgProps } from "./sections/Gallery";

// Motion
export {
  observeInView,
  subscribeScroll,
  requestHubFrame,
  supportsScrollTimeline,
} from "./motion/hub";
export {
  useInView,
  useScrollProgress,
  useLoopPause,
  usePrefersReducedMotion,
} from "./motion/hooks";
export type { UseInViewOptions, UseScrollProgressOptions } from "./motion/hooks";
export { Reveal } from "./motion/Reveal";
export type { RevealProps, RevealEffect } from "./motion/Reveal";
export { LoopZone } from "./motion/LoopZone";
export type { LoopZoneProps } from "./motion/LoopZone";

// Meta and fonts
export { InviteMeta, inviteMetaTags } from "./meta";
export type { MetaTag } from "./meta";
export { usePreloadFonts } from "./fonts/preload";
export {
  useLangFonts,
  fontStacksFor,
  fontVarsFor,
  assertMarathiStacks,
  stackFamilies,
  NO_MARATHI_FORMS,
  MARATHI_FONTS,
} from "./fonts/langFonts";
export type { LangFontStacks, FontStacks } from "./fonts/langFonts";
