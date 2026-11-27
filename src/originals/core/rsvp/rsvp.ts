/**
 * RSVP logic (pure, testable): per-event answers, validation, the submission row, the WhatsApp
 * confirmation and the network call to the couple's Google Apps Script.
 */
import { t } from "../i18n";
import { zonedTimeToEpoch } from "../time";
import type {
  InviteConfig,
  InviteEvent,
  Lang,
  MealChoice,
  ResolvedGuest,
  RsvpSubmission,
} from "../types";

export interface RsvpAnswer {
  /** null = not answered yet. */
  attending: boolean | null;
  count: number;
  meal: MealChoice | null;
}

export interface RsvpDraft {
  name: string;
  phone: string;
  note: string;
  answers: Record<string, RsvpAnswer>;
  /** Honeypot value (must stay empty). */
  hp: string;
}

export type RsvpErrorKey = "name" | "events" | `count:${string}` | `meal:${string}`;
export type RsvpErrors = Partial<Record<RsvpErrorKey, string>>;

/** Events that collect an RSVP, among those the guest can see. */
export function rsvpEvents(events: InviteEvent[]): InviteEvent[] {
  return events.filter((e) => e.rsvp !== false);
}

/** Max headcount for this guest: their reserved seats, else the config default. */
export function maxPartyFor(config: InviteConfig, guest: ResolvedGuest | null): number {
  return guest?.seats ?? config.rsvp.maxParty;
}

/** A fresh draft, prefilled from the guest link (name, headcount = seats). */
export function initialDraft(
  config: InviteConfig,
  events: InviteEvent[],
  guest: ResolvedGuest | null,
): RsvpDraft {
  const seats = maxPartyFor(config, guest);
  const answers: Record<string, RsvpAnswer> = {};
  for (const e of rsvpEvents(events)) answers[e.id] = { attending: null, count: seats, meal: null };
  return { name: guest?.name ?? "", phone: "", note: "", answers, hp: "" };
}

export function validateRsvp(
  config: InviteConfig,
  draft: RsvpDraft,
  maxParty: number,
  ui: { errName: string; errNoEvent: string; errCount: string; errMeal: string },
): RsvpErrors {
  const errors: RsvpErrors = {};
  if (draft.name.trim().length < 2) errors.name = ui.errName;
  const entries = Object.entries(draft.answers);
  if (!entries.some(([, a]) => a.attending !== null)) errors.events = ui.errNoEvent;
  for (const [id, a] of entries) {
    if (!a.attending) continue;
    if (!Number.isInteger(a.count) || a.count < 1 || a.count > maxParty)
      errors[`count:${id}`] = ui.errCount;
    if (config.rsvp.meals.length > 0 && (a.meal === null || !config.rsvp.meals.includes(a.meal))) {
      errors[`meal:${id}`] = ui.errMeal;
    }
  }
  return errors;
}

export function buildSubmission(
  config: InviteConfig,
  draft: RsvpDraft,
  guest: ResolvedGuest | null,
  lang: Lang,
  elapsedMs: number,
  now = Date.now(),
): RsvpSubmission {
  return {
    slug: config.slug,
    guestId: guest?.id ?? null,
    name: draft.name.trim(),
    phone: draft.phone.trim() || undefined,
    responses: Object.entries(draft.answers)
      .filter(([, a]) => a.attending !== null)
      .map(([eventId, a]) => ({
        eventId,
        attending: a.attending === true,
        count: a.attending ? a.count : 0,
        meal: a.attending ? (a.meal ?? "none") : "none",
      })),
    note: draft.note.trim() || undefined,
    lang,
    submittedAtUtc: new Date(now).toISOString(),
    hp: draft.hp,
    elapsedMs,
  };
}

/** Plain-text WhatsApp confirmation, in the guest's language. */
export function whatsappText(config: InviteConfig, sub: RsvpSubmission, lang: Lang): string {
  const couple = `${t(config.partnerA.firstName, lang)} & ${t(config.partnerB.firstName, lang)}`;
  const lines = sub.responses.map((r) => {
    const event = config.events.find((e) => e.id === r.eventId);
    const title = event ? t(event.title, lang) : r.eventId;
    if (lang === "hi" || lang === "mr")
      return r.attending ? `✓ ${title}: ${r.count}` : `✗ ${title}`;
    return r.attending ? `✓ ${title}: ${r.count} attending` : `✗ ${title}: can't make it`;
  });
  const head =
    lang === "hi"
      ? `${couple} के विवाह के लिए RSVP — ${sub.name}`
      : lang === "mr"
        ? `${couple} यांच्या विवाहासाठी उत्तर — ${sub.name}`
        : `RSVP for ${couple}'s wedding — ${sub.name}`;
  return [head, ...lines, sub.note ? `\n${sub.note}` : ""].join("\n").trim();
}

/** `https://wa.me/<digits>?text=…`; without a number WhatsApp asks the guest to pick a chat. */
export function whatsappUrl(to: string | undefined, text: string): string {
  const digits = (to ?? "").replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function isRsvpClosed(config: InviteConfig, now: number): boolean {
  const deadline = config.rsvp.deadline;
  if (!deadline) return false;
  return now > zonedTimeToEpoch(deadline, config.timeZone);
}

export const MOCK_KEY = (slug: string) => `oc-rsvp:${slug}`;

export interface SubmitResult {
  mode: "endpoint" | "mock";
}

/**
 * Sends the row to `config.rsvp.endpoint` as a `text/plain` POST (a "simple" request, so no CORS
 * preflight; Apps Script reads `e.postData.contents`). The script answers `{ ok: true }` or
 * `{ ok: false, error }`. Without an endpoint: mock mode, appended to localStorage.
 */
export async function submitRsvp(
  config: InviteConfig,
  sub: RsvpSubmission,
  fetchImpl: typeof fetch = fetch,
): Promise<SubmitResult> {
  const endpoint = config.rsvp.endpoint;
  if (!endpoint) {
    const key = MOCK_KEY(config.slug);
    const rows = JSON.parse(localStorage.getItem(key) ?? "[]") as RsvpSubmission[];
    rows.push(sub);
    localStorage.setItem(key, JSON.stringify(rows));
    console.info(
      `[originals/rsvp] mock mode (no rsvp.endpoint): saved to localStorage["${key}"]`,
      sub,
    );
    return { mode: "mock" };
  }
  const res = await fetchImpl(endpoint, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(sub),
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`[originals/rsvp] endpoint answered HTTP ${res.status}`);
  const body = (await res.json()) as { ok?: boolean; error?: string };
  if (!body.ok)
    throw new Error(
      `[originals/rsvp] endpoint rejected the RSVP: ${body.error ?? "unknown error"}`,
    );
  return { mode: "endpoint" };
}
