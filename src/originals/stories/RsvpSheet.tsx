/**
 * Household-scoped per-event RSVP form & Personal Weekend Card confirmation.
 * Shared between the Stories bottom sheet and the One-Page Elder Mode so state persists seamlessly.
 */
import { useState } from "react";
import {
  buildIcs,
  calendarData,
  fill,
  formatDay,
  langAttrs,
  UI,
  useInvite,
  zonedToEpoch,
  type InviteConfig,
  type InviteEvent,
  type Lang,
  type MealChoice,
  type RsvpFormApi,
} from "../core";
import { ST } from "./copy";

/** Bundles multiple confirmed events into a single multi-VEVENT `.ics` download. */
function downloadBundledIcs(config: InviteConfig, events: InviteEvent[], lang: Lang) {
  if (events.length === 0) return;
  const ics = buildIcs(events.map((ev) => calendarData(config, ev, lang)));
  const filename =
    events.length === 1 ? `${config.slug}-${events[0].id}.ics` : `${config.slug}-weekend.ics`;
  triggerDownload(filename, ics);
}

function triggerDownload(filename: string, content: string) {
  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export interface RsvpPanelProps {
  api: RsvpFormApi;
  /** Light elder-mode styling vs obsidian sheet styling. */
  variant?: "sheet" | "page";
}

export function RsvpPanel({ api, variant = "sheet" }: RsvpPanelProps) {
  const { config, lang, t } = useInvite();
  const [editing, setEditing] = useState(false);
  const { draft, errors, status } = api;

  const deadlineZone = config.rsvp.deadline?.zone ?? config.timeZone;
  const deadlineLabel = config.rsvp.deadline
    ? formatDay(zonedToEpoch(config.rsvp.deadline.local, deadlineZone), deadlineZone, lang)
    : null;

  if (status === "closed") {
    return (
      <div className={`st-rsvp st-rsvp--${variant}`} {...langAttrs(lang)}>
        <p className="st-rsvp__note">{t(UI.rsvpClosed)}</p>
        <a
          className="st-btn st-btn--primary st-btn--full"
          href={api.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t(ST.whatsappFallback)}
        </a>
      </div>
    );
  }

  if (status === "success" && !editing) {
    const confirmedViews = api.events.filter((v) => draft.answers[v.event.id]?.attending);
    const attendingAny = confirmedViews.length > 0;
    return (
      <div className={`st-rsvp st-rsvp--${variant}`} role="status" {...langAttrs(lang)}>
        <div className="st-weekend-card">
          <p className="st-weekend-card__eyebrow">{t(ST.weekendCardEyebrow)}</p>
          <h3 className="st-weekend-card__title">
            {attendingAny ? t(ST.weekendCardTitle) : t(ST.weekendCardDeclined)}
          </h3>
          <p className="st-weekend-card__guest">{draft.name}</p>

          {attendingAny && (
            <ul className="st-weekend-card__list">
              {confirmedViews.map((v) => {
                const ans = draft.answers[v.event.id];
                const meal = api.meals.find((m) => m.id === ans.meal)?.label;
                return (
                  <li key={v.event.id} className="st-weekend-card__item">
                    <div className="st-weekend-card__row">
                      <strong>{v.title}</strong>
                      <span className="st-mono-chip">
                        {ans.count} {t(ST.guestsCount)}
                      </span>
                    </div>
                    <p className="st-weekend-card__meta">
                      {v.dayLabel} · {v.timeLabel}
                    </p>
                    <p className="st-weekend-card__meta">{v.venueName}</p>
                    {v.dressCode && (
                      <p className="st-weekend-card__dress">
                        {t(ST.dressCode)}: {v.dressCode}
                      </p>
                    )}
                    {meal && (
                      <p className="st-weekend-card__dress">
                        {t(ST.mealPref)}: {meal}
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
          )}

          <div className="st-weekend-card__actions">
            {attendingAny && (
              <button
                type="button"
                className="st-btn st-btn--primary st-btn--full"
                onClick={() =>
                  downloadBundledIcs(
                    config,
                    confirmedViews.map((v) => v.event),
                    lang,
                  )
                }
              >
                {t(ST.downloadWeekendIcs)}
              </button>
            )}
            <a
              className="st-btn st-btn--ghost st-btn--full"
              href={api.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t(UI.confirmWhatsApp)}
            </a>
            <button type="button" className="st-text-link" onClick={() => setEditing(true)}>
              {t(ST.editResponse)}
            </button>
          </div>
          {api.mock && <p className="st-rsvp__mock">{t(ST.mockNote)}</p>}
        </div>
      </div>
    );
  }

  return (
    <form
      className={`st-rsvp st-rsvp--${variant}`}
      onSubmit={async (e) => {
        setEditing(false);
        await api.submit(e);
      }}
      noValidate
      {...langAttrs(lang)}
    >
      <input type="text" {...api.honeypot} />

      {deadlineLabel && (
        <p className="st-rsvp__deadline">
          {t(ST.rsvpDeadlinePrefix)} <strong>{deadlineLabel}</strong> ·{" "}
          {fill(t(ST.seatsCap), { n: api.maxParty })}
        </p>
      )}

      <label className="st-field">
        <span className="st-field__label">{t(UI.yourName)}</span>
        <input
          className="st-input"
          value={draft.name}
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
          onChange={(e) => api.setField("name", e.currentTarget.value)}
        />
        {errors.name && <span className="st-field__error">{errors.name}</span>}
      </label>

      <div className="st-rsvp__events">
        {api.events.map((view) => {
          const id = view.event.id;
          const answer = draft.answers[id];
          const attending = answer?.attending === true;
          const declining = answer?.attending === false;
          return (
            <fieldset key={id} className="st-event-rsvp">
              <legend className="st-event-rsvp__title">{view.title}</legend>
              <p className="st-event-rsvp__when">
                {view.dayLabel} · {view.timeLabel}
              </p>

              <div className="st-seg-row" role="radiogroup" aria-label={view.title}>
                <button
                  type="button"
                  role="radio"
                  aria-checked={attending}
                  className={attending ? "st-seg-btn is-selected" : "st-seg-btn"}
                  onClick={() => api.setAnswer(id, { attending: true })}
                >
                  {t(ST.attendingYes)}
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={declining}
                  className={declining ? "st-seg-btn is-selected-no" : "st-seg-btn"}
                  onClick={() => api.setAnswer(id, { attending: false })}
                >
                  {t(ST.attendingNo)}
                </button>
              </div>

              {attending && (
                <div className="st-event-rsvp__details">
                  <div className="st-stepper-row">
                    <span className="st-field__label">{t(ST.guestsCount)}</span>
                    <div className="st-stepper">
                      <button
                        type="button"
                        className="st-stepper__btn"
                        aria-label="-"
                        disabled={answer.count <= 1}
                        onClick={() => api.setAnswer(id, { count: Math.max(1, answer.count - 1) })}
                      >
                        −
                      </button>
                      <span className="st-stepper__val">{answer.count}</span>
                      <button
                        type="button"
                        className="st-stepper__btn"
                        aria-label="+"
                        disabled={answer.count >= api.maxParty}
                        onClick={() =>
                          api.setAnswer(id, { count: Math.min(api.maxParty, answer.count + 1) })
                        }
                      >
                        +
                      </button>
                    </div>
                  </div>
                  {errors[`count:${id}`] && (
                    <span className="st-field__error">{errors[`count:${id}`]}</span>
                  )}

                  {api.meals.length > 0 && (
                    <div className="st-meal-row">
                      <span className="st-field__label">{t(ST.mealPref)}</span>
                      <div className="st-chip-wrap">
                        {api.meals.map((m) => {
                          const active = answer.meal === m.id;
                          return (
                            <button
                              key={m.id}
                              type="button"
                              aria-pressed={active}
                              className={active ? "st-chip is-selected" : "st-chip"}
                              onClick={() => api.setAnswer(id, { meal: m.id as MealChoice })}
                            >
                              {m.label}
                            </button>
                          );
                        })}
                      </div>
                      {errors[`meal:${id}`] && (
                        <span className="st-field__error">{errors[`meal:${id}`]}</span>
                      )}
                    </div>
                  )}
                </div>
              )}
            </fieldset>
          );
        })}
      </div>

      {errors.events && <p className="st-field__error">{errors.events}</p>}

      <label className="st-field">
        <span className="st-field__label">{t(UI.phone)}</span>
        <input
          className="st-input"
          type="tel"
          autoComplete="tel"
          value={draft.phone}
          onChange={(e) => api.setField("phone", e.currentTarget.value)}
        />
      </label>

      {config.rsvp.collectNote && (
        <label className="st-field">
          <span className="st-field__label">{t(UI.note)}</span>
          <textarea
            className="st-input st-textarea"
            rows={2}
            placeholder={t(ST.blessingPlaceholder)}
            value={draft.note}
            onChange={(e) => api.setField("note", e.currentTarget.value)}
          />
        </label>
      )}

      {status === "error" && (
        <p className="st-field__error" role="alert">
          {api.errorMessage}{" "}
          <a href={api.whatsappUrl} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
        </p>
      )}

      <div className="st-rsvp__actions">
        <button
          type="submit"
          className="st-btn st-btn--primary st-btn--full"
          disabled={status === "submitting"}
        >
          {t(status === "submitting" ? UI.sending : ST.confirmRsvp)}
        </button>
        <a
          className="st-btn st-btn--ghost st-btn--full"
          href={api.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t(ST.whatsappFallback)}
        </a>
      </div>
    </form>
  );
}
