import { useCallback, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { describeEvent, useInvite, type EventView } from "../context";
import { MEAL_LABELS, t, UI } from "../i18n";
import {
  buildSubmission,
  initialDraft,
  isRsvpClosed,
  maxPartyFor,
  rsvpEvents,
  submitRsvp,
  validateRsvp,
  whatsappText,
  whatsappUrl,
  type RsvpAnswer,
  type RsvpDraft,
  type RsvpErrors,
} from "../rsvp/rsvp";
import type { MealChoice } from "../types";

export type RsvpStatus = "idle" | "submitting" | "success" | "error" | "closed";

export interface RsvpFormApi {
  /** RSVP-able events visible to this guest, localised. */
  events: EventView[];
  draft: RsvpDraft;
  setField: (field: "name" | "phone" | "note" | "hp", value: string) => void;
  setAnswer: (eventId: string, patch: Partial<RsvpAnswer>) => void;
  /** Headcount options 1..maxParty. */
  maxParty: number;
  meals: { id: MealChoice; label: string }[];
  errors: RsvpErrors;
  status: RsvpStatus;
  /** Message for `status === "error"`. */
  errorMessage?: string;
  /** True when no endpoint is configured (submissions go to localStorage). */
  mock: boolean;
  submit: (e?: FormEvent) => Promise<void>;
  /** WhatsApp confirmation for the current answers (primary UX after success, and the fallback). */
  whatsappUrl: string;
  /** Spread onto a hidden text input (spam honeypot). */
  honeypot: {
    name: string;
    tabIndex: -1;
    autoComplete: "off";
    "aria-hidden": true;
    value: string;
    onChange: (e: { currentTarget: { value: string } }) => void;
    style: { position: "absolute"; left: string; width: string; height: string; opacity: 0 };
  };
}

/** Headless RSVP state for templates that want their own markup. */
export function useRsvpForm(): RsvpFormApi {
  const { config, events, guest, lang } = useInvite();
  const views = useMemo(
    () => rsvpEvents(events).map((e) => describeEvent(config, e, lang)),
    [config, events, lang],
  );
  const [draft, setDraft] = useState<RsvpDraft>(() => initialDraft(config, events, guest));
  const [errors, setErrors] = useState<RsvpErrors>({});
  const [status, setStatus] = useState<RsvpStatus>(() =>
    isRsvpClosed(config, Date.now()) || config.rsvp.mode === "off" ? "closed" : "idle",
  );
  const [errorMessage, setErrorMessage] = useState<string>();
  const renderedAt = useRef(Date.now());
  const maxParty = maxPartyFor(config, guest);

  const setField = useCallback<RsvpFormApi["setField"]>(
    (field, value) => setDraft((d) => ({ ...d, [field]: value })),
    [],
  );
  const setAnswer = useCallback<RsvpFormApi["setAnswer"]>((eventId, patch) => {
    setDraft((d) => {
      const prev = d.answers[eventId];
      if (!prev) throw new Error(`[originals/rsvp] unknown RSVP event ${eventId}`);
      return { ...d, answers: { ...d.answers, [eventId]: { ...prev, ...patch } } };
    });
  }, []);

  const submission = useMemo(
    () => buildSubmission(config, draft, guest, lang, Date.now() - renderedAt.current),
    [config, draft, guest, lang],
  );
  const waUrl = useMemo(
    () => whatsappUrl(config.rsvp.whatsappTo, whatsappText(config, submission, lang)),
    [config, submission, lang],
  );

  const submit = useCallback(
    async (e?: FormEvent) => {
      e?.preventDefault();
      if (status === "submitting" || status === "closed") return;
      const found = validateRsvp(config, draft, maxParty, {
        errName: t(UI.errName, lang),
        errNoEvent: t(UI.errNoEvent, lang),
        errCount: t(UI.errCount, lang),
        errMeal: t(UI.errMeal, lang),
      });
      setErrors(found);
      if (Object.keys(found).length > 0) return;
      setStatus("submitting");
      try {
        await submitRsvp(
          config,
          buildSubmission(config, draft, guest, lang, Date.now() - renderedAt.current),
        );
        setStatus("success");
      } catch (err) {
        console.error(err);
        setErrorMessage(t(UI.errSend, lang));
        setStatus("error");
      }
    },
    [status, config, draft, maxParty, guest, lang],
  );

  return {
    events: views,
    draft,
    setField,
    setAnswer,
    maxParty,
    meals: config.rsvp.meals.map((id) => ({ id, label: t(MEAL_LABELS[id], lang) })),
    errors,
    status,
    errorMessage,
    mock: !config.rsvp.endpoint,
    submit,
    whatsappUrl: waUrl,
    honeypot: {
      name: "website",
      tabIndex: -1,
      autoComplete: "off",
      "aria-hidden": true,
      value: draft.hp,
      onChange: (e) => setField("hp", e.currentTarget.value),
      style: { position: "absolute", left: "-9999px", width: "1px", height: "1px", opacity: 0 },
    },
  };
}

export type RsvpSlot =
  | "form"
  | "field"
  | "label"
  | "input"
  | "event"
  | "eventTitle"
  | "choice"
  | "select"
  | "error"
  | "submit"
  | "success"
  | "whatsapp";

export interface RsvpFormProps {
  /** Full control: render your own form from the headless API. */
  children?: (api: RsvpFormApi) => ReactNode;
  className?: string;
  classNames?: Partial<Record<RsvpSlot, string>>;
}

/**
 * Per-event RSVP: attend yes/no, headcount (≤ the guest's seats) and meal per event, prefilled from
 * `?g=`. Posts to the couple's Apps Script, or mock mode without an endpoint. On success shows a
 * WhatsApp confirmation link.
 */
export function RsvpForm({ children, className, classNames: c = {} }: RsvpFormProps) {
  const api = useRsvpForm();
  const { lang, config } = useInvite();
  if (children) return <>{children(api)}</>;
  const { draft, errors, status } = api;

  if (status === "closed") {
    return (
      <div className={className}>
        <p>{t(UI.rsvpClosed, lang)}</p>
        <a className={c.whatsapp} href={api.whatsappUrl} target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
      </div>
    );
  }
  if (status === "success") {
    return (
      <div className={[className, c.success].filter(Boolean).join(" ")} role="status">
        <p>{t(UI.thanks, lang)}</p>
        <a className={c.whatsapp} href={api.whatsappUrl} target="_blank" rel="noopener noreferrer">
          {t(UI.confirmWhatsApp, lang)}
        </a>
      </div>
    );
  }

  return (
    <form
      className={[className, c.form].filter(Boolean).join(" ") || undefined}
      onSubmit={api.submit}
      noValidate
    >
      <input type="text" {...api.honeypot} />
      <label className={c.field}>
        <span className={c.label}>{t(UI.yourName, lang)}</span>
        <input
          className={c.input}
          value={draft.name}
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
          onChange={(e) => api.setField("name", e.currentTarget.value)}
        />
        {errors.name && <span className={c.error}>{errors.name}</span>}
      </label>
      {api.events.map((view) => {
        const answer = draft.answers[view.event.id];
        const id = view.event.id;
        return (
          <fieldset key={id} className={c.event}>
            <legend className={c.eventTitle}>
              {view.title} · {view.dayLabel}
            </legend>
            <label className={c.choice}>
              <input
                type="radio"
                name={`attend-${id}`}
                checked={answer.attending === true}
                onChange={() => api.setAnswer(id, { attending: true })}
              />
              {t(UI.attending, lang)}
            </label>
            <label className={c.choice}>
              <input
                type="radio"
                name={`attend-${id}`}
                checked={answer.attending === false}
                onChange={() => api.setAnswer(id, { attending: false })}
              />
              {t(UI.declining, lang)}
            </label>
            {answer.attending && (
              <>
                <label className={c.field}>
                  <span className={c.label}>{t(UI.guests, lang)}</span>
                  <select
                    className={c.select}
                    value={answer.count}
                    onChange={(e) => api.setAnswer(id, { count: Number(e.currentTarget.value) })}
                  >
                    {Array.from({ length: api.maxParty }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                  {errors[`count:${id}`] && (
                    <span className={c.error}>{errors[`count:${id}`]}</span>
                  )}
                </label>
                {api.meals.length > 0 && (
                  <label className={c.field}>
                    <span className={c.label}>{t(UI.meal, lang)}</span>
                    <select
                      className={c.select}
                      value={answer.meal ?? ""}
                      aria-invalid={Boolean(errors[`meal:${id}`])}
                      onChange={(e) =>
                        api.setAnswer(id, { meal: e.currentTarget.value as MealChoice })
                      }
                    >
                      <option value="" disabled>
                        —
                      </option>
                      {api.meals.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.label}
                        </option>
                      ))}
                    </select>
                    {errors[`meal:${id}`] && (
                      <span className={c.error}>{errors[`meal:${id}`]}</span>
                    )}
                  </label>
                )}
              </>
            )}
          </fieldset>
        );
      })}
      {errors.events && <p className={c.error}>{errors.events}</p>}
      <label className={c.field}>
        <span className={c.label}>{t(UI.phone, lang)}</span>
        <input
          className={c.input}
          type="tel"
          autoComplete="tel"
          value={draft.phone}
          onChange={(e) => api.setField("phone", e.currentTarget.value)}
        />
      </label>
      {config.rsvp.collectNote && (
        <label className={c.field}>
          <span className={c.label}>{t(UI.note, lang)}</span>
          <textarea
            className={c.input}
            value={draft.note}
            rows={3}
            onChange={(e) => api.setField("note", e.currentTarget.value)}
          />
        </label>
      )}
      {status === "error" && (
        <p className={c.error} role="alert">
          {api.errorMessage}{" "}
          <a href={api.whatsappUrl} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
        </p>
      )}
      <button className={c.submit} type="submit" disabled={status === "submitting"}>
        {t(status === "submitting" ? UI.sending : UI.submit, lang)}
      </button>
    </form>
  );
}
