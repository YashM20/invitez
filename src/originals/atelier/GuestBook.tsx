/**
 * The Guest Book — Archival linen-bound museum guest book RSVP powered by core <RsvpForm>.
 * Scoped strictly to the ?g= guest's invited rooms, capped at guest.seats, with post-submit
 * stamped Private Viewing Pass and bundled .ics download.
 */
import { useState } from "react";
import {
  Reveal,
  RsvpForm,
  buildIcs,
  calendarData,
  downloadIcs,
  fill,
  formatShortDate,
  langAttrs,
  useInvite,
  zonedToEpoch,
  type RsvpFormApi,
} from "../core";
import { AT } from "./copy";

function GuestBookContent({ api }: { api: RsvpFormApi }) {
  const { config, t, lang } = useInvite();
  const [editing, setEditing] = useState(false);
  const { draft, errors, status } = api;

  const showPass = status === "success" && !editing;

  if (status === "closed") {
    return (
      <div className="at-book">
        <p className="at-lead" style={{ marginTop: 0 }} {...langAttrs(lang)}>
          {t(AT.guestBookLead)}
        </p>
        <div className="at-book__actions">
          <a
            className="at-btn at-btn--primary"
            href={api.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            {...langAttrs(lang)}
          >
            {t(AT.whatsappFallback)}
          </a>
        </div>
      </div>
    );
  }

  if (showPass) {
    const attendingViews = api.events.filter((v) => draft.answers[v.event.id]?.attending);
    const handleDownloadAll = () => {
      if (attendingViews.length === 0) return;
      const ics = buildIcs(attendingViews.map((v) => calendarData(config, v.event, lang)));
      downloadIcs(`${config.slug}-private-viewing.ics`, ics);
    };

    return (
      <div className="at-book at-pass" role="status">
        <p className="at-eyebrow" style={{ marginBottom: 0 }} {...langAttrs(lang)}>
          {t(AT.confirmedEyebrow)}
        </p>
        <h3 className="at-h2" {...langAttrs(lang)}>
          {fill(t(AT.confirmedHeading), { name: draft.name })}
        </h3>
        <p className="at-lead" style={{ marginTop: 0 }} {...langAttrs(lang)}>
          {t(AT.confirmedBody)}
        </p>

        <ul className="at-pass__list">
          {api.events.map((view) => {
            const ans = draft.answers[view.event.id];
            return (
              <li key={view.event.id} className="at-pass__row">
                <span {...langAttrs(lang)}>
                  <strong>{view.title}</strong> · {view.dayLabel}
                </span>
                <span {...langAttrs(lang)}>
                  {ans?.attending ? `${t(AT.attendingYes)} (${ans.count})` : t(AT.attendingNo)}
                </span>
              </li>
            );
          })}
        </ul>

        <div className="at-book__actions" style={{ marginTop: 4 }}>
          {attendingViews.length > 0 && (
            <button
              type="button"
              className="at-btn at-btn--primary"
              onClick={handleDownloadAll}
              {...langAttrs(lang)}
            >
              {t(AT.addCalendar)} (.ics)
            </button>
          )}
          <a
            className="at-btn"
            href={api.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            {...langAttrs(lang)}
          >
            {t(AT.whatsappFallback)}
          </a>
          <button
            type="button"
            className="at-btn at-btn--ghost"
            onClick={() => setEditing(true)}
            {...langAttrs(lang)}
          >
            {t(AT.editRsvp)}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      className="at-book"
      onSubmit={(e) => {
        setEditing(false);
        void api.submit(e);
      }}
      noValidate
    >
      <input type="text" {...api.honeypot} />

      <div className="at-book__fields">
        <label className="at-field">
          <span className="at-field__label" {...langAttrs(lang)}>
            {t(AT.guestNameLabel)}
          </span>
          <input
            className="at-input"
            value={draft.name}
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            onChange={(e) => api.setField("name", e.currentTarget.value)}
          />
          {errors.name && <span className="at-error">{errors.name}</span>}
        </label>

        <label className="at-field">
          <span className="at-field__label" {...langAttrs(lang)}>
            {t(AT.guestPhoneLabel)}
          </span>
          <input
            className="at-input"
            type="tel"
            autoComplete="tel"
            value={draft.phone}
            onChange={(e) => api.setField("phone", e.currentTarget.value)}
          />
        </label>
      </div>

      <div className="at-book__rooms">
        {api.events.map((view) => {
          const id = view.event.id;
          const ans = draft.answers[id];
          return (
            <fieldset key={id} className="at-book-room" style={{ margin: 0 }}>
              <div className="at-book-room__top">
                <div>
                  <legend className="at-book-room__title" {...langAttrs(lang)}>
                    {view.title}
                  </legend>
                  <p className="at-book-room__when" {...langAttrs(lang)}>
                    {view.dayLabel} · {view.timeLabel}
                  </p>
                </div>

                <div className="at-toggle-pair" role="group" aria-label={view.title}>
                  <button
                    type="button"
                    className={ans.attending === true ? "at-toggle-btn is-active" : "at-toggle-btn"}
                    aria-pressed={ans.attending === true}
                    onClick={() => api.setAnswer(id, { attending: true })}
                    {...langAttrs(lang)}
                  >
                    {t(AT.attendingYes)}
                  </button>
                  <button
                    type="button"
                    className={
                      ans.attending === false ? "at-toggle-btn is-active" : "at-toggle-btn"
                    }
                    aria-pressed={ans.attending === false}
                    onClick={() => api.setAnswer(id, { attending: false })}
                    {...langAttrs(lang)}
                  >
                    {t(AT.attendingNo)}
                  </button>
                </div>
              </div>

              {ans.attending && (
                <div className="at-book-room__details">
                  <div>
                    <span
                      className="at-field__label"
                      style={{ display: "block", marginBottom: 6 }}
                      {...langAttrs(lang)}
                    >
                      {t(AT.guestsCount)} (max {api.maxParty})
                    </span>
                    <div className="at-stepper">
                      <button
                        type="button"
                        className="at-stepper__btn"
                        aria-label="Decrease guest count"
                        disabled={ans.count <= 1}
                        onClick={() => api.setAnswer(id, { count: Math.max(1, ans.count - 1) })}
                      >
                        −
                      </button>
                      <span className="at-stepper__val">{ans.count}</span>
                      <button
                        type="button"
                        className="at-stepper__btn"
                        aria-label="Increase guest count"
                        disabled={ans.count >= api.maxParty}
                        onClick={() =>
                          api.setAnswer(id, { count: Math.min(api.maxParty, ans.count + 1) })
                        }
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {api.meals.length > 0 && (
                    <div>
                      <span
                        className="at-field__label"
                        style={{ display: "block", marginBottom: 6 }}
                        {...langAttrs(lang)}
                      >
                        {t(AT.mealLabel)}
                      </span>
                      <div className="at-meals">
                        {api.meals.map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            className={
                              ans.meal === m.id ? "at-meal-pill is-active" : "at-meal-pill"
                            }
                            aria-pressed={ans.meal === m.id}
                            onClick={() => api.setAnswer(id, { meal: m.id })}
                            {...langAttrs(lang)}
                          >
                            {m.label}
                          </button>
                        ))}
                      </div>
                      {errors[`meal:${id}`] && <p className="at-error">{errors[`meal:${id}`]}</p>}
                    </div>
                  )}
                </div>
              )}
            </fieldset>
          );
        })}
      </div>

      {errors.events && <p className="at-error">{errors.events}</p>}

      {config.rsvp.collectNote && (
        <label className="at-field">
          <span className="at-field__label" {...langAttrs(lang)}>
            {t(AT.noteLabel)}
          </span>
          <textarea
            className="at-input at-textarea"
            value={draft.note}
            placeholder={t(AT.notePlaceholder)}
            onChange={(e) => api.setField("note", e.currentTarget.value)}
          />
        </label>
      )}

      {status === "error" && (
        <p className="at-error" role="alert">
          {api.errorMessage}
        </p>
      )}

      <div className="at-book__actions">
        <button
          type="submit"
          className="at-btn at-btn--primary"
          disabled={status === "submitting"}
          {...langAttrs(lang)}
        >
          {t(status === "submitting" ? AT.submitting : AT.submitGuestBook)}
        </button>

        <a
          className="at-btn at-btn--ghost"
          href={api.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          {...langAttrs(lang)}
        >
          {t(AT.whatsappFallback)}
        </a>
      </div>
    </form>
  );
}

export function GuestBook() {
  const { config, t, lang } = useInvite();
  const deadlineText = config.rsvp.deadline
    ? formatShortDate(
        zonedToEpoch(config.rsvp.deadline.local, config.rsvp.deadline.zone ?? config.timeZone),
        config.rsvp.deadline.zone ?? config.timeZone,
        lang,
      )
    : "";

  return (
    <section
      className="at-section at-section--lazy"
      id="guest-book"
      aria-labelledby="at-guestbook-heading"
    >
      <div className="at-container">
        <Reveal effect="rise" mode="once">
          <div className="at-guestbook__wrap">
            <div className="at-guestbook__head">
              <p className="at-eyebrow" {...langAttrs(lang)}>
                {t(AT.guestBookEyebrow)}
              </p>
              <h2 className="at-h2" id="at-guestbook-heading" {...langAttrs(lang)}>
                {t(AT.guestBookHeading)}
              </h2>
              <p className="at-lead" {...langAttrs(lang)}>
                {t(AT.guestBookLead)}
              </p>
              {deadlineText && (
                <p className="at-guestbook__deadline" {...langAttrs(lang)}>
                  {fill(t(AT.guestBookDeadline), { date: deadlineText })}
                </p>
              )}
            </div>

            <RsvpForm>{(api) => <GuestBookContent api={api} />}</RsvpForm>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
