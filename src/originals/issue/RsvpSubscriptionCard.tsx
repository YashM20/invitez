/**
 * Feature 07 (P. 14) — Subscription & Reply Card (Per-Event RSVP).
 * Styled as a tactile perforated magazine blow-in subscription card, powered by core `<RsvpForm>`.
 * Scoped strictly to the `?g=` guest's invited events and capped at `guest.seats`.
 */
import {
  LoopZone,
  Reveal,
  RsvpForm,
  UI,
  buildIcs,
  calendarData,
  downloadIcs,
  fill,
  formatDay,
  langAttrs,
  useInvite,
  zonedTimeToEpoch,
  type MealChoice,
  type RsvpFormApi,
} from "../core";
import { IS } from "./copy";

export interface RsvpSubscriptionCardProps {
  issueNumber: string;
}

function downloadConfirmedIcs(
  slug: string,
  events: RsvpFormApi["events"],
  answers: RsvpFormApi["draft"]["answers"],
  config: ReturnType<typeof useInvite>["config"],
  lang: ReturnType<typeof useInvite>["lang"],
) {
  const attending = events.filter((v) => answers[v.event.id]?.attending === true);
  if (attending.length === 0) return;
  const items = attending.map((v) => calendarData(config, v.event, lang));
  downloadIcs(`${slug}-rsvp-schedule.ics`, buildIcs(items));
}

export function RsvpSubscriptionCard({ issueNumber }: RsvpSubscriptionCardProps) {
  const { config, greeting, lang, t } = useInvite();

  const deadlineText = config.rsvp.deadline
    ? formatDay(zonedTimeToEpoch(config.rsvp.deadline, config.timeZone), config.timeZone, lang)
    : null;

  return (
    <section
      id="rsvp"
      className="is-section is-section--deferred is-rsvp"
      aria-labelledby="rsvp-heading"
    >
      <div className="is-wrap">
        <Reveal effect="rise">
          <div className="is-spread-head">
            <div className="is-spread-head__meta">
              <span className="is-mono is-eyebrow" {...langAttrs(lang)}>
                {t(IS.featureLabel)} 07
              </span>
              <span className="is-mono is-folio-tag">{t(IS.pagePrefix)} 14</span>
            </div>
            <h2 id="rsvp-heading" className="is-display-lg" {...langAttrs(lang)}>
              {t(IS.secRsvp)}
            </h2>
            <p className="is-standfirst is-spread-head__sub" {...langAttrs(lang)}>
              {t(IS.rsvpStandfirst)}
            </p>
          </div>
        </Reveal>

        <Reveal effect="rise">
          <div className="is-subcard">
            {/* Perforation tear-line micro header */}
            <div className="is-subcard__perf" aria-hidden="true">
              <span className="is-mono">
                ✂ {t(IS.rsvpCardTag).toUpperCase()} · {t(IS.issueLabel).toUpperCase()} {issueNumber}
              </span>
              {deadlineText && (
                <span className="is-mono" {...langAttrs(lang)}>
                  {t(IS.rsvpDeadlineLabel)}: {deadlineText}
                </span>
              )}
            </div>

            <div className="is-subcard__body">
              {/* Top Card Masthead + Corner Postage Stamp */}
              <div className="is-subcard__top">
                <div>
                  <span className="is-mono is-eyebrow" {...langAttrs(lang)}>
                    {t(IS.personalEdition)}
                  </span>
                  <h3 className="is-subcard__greeting" {...langAttrs(lang)}>
                    {greeting}
                  </h3>
                </div>

                <LoopZone className="is-postage-stamp" aria-hidden="true">
                  <span className="is-mono is-postage-stamp__top" {...langAttrs(lang)}>
                    {t(IS.rsvpStampTop)}
                  </span>
                  <span className="is-postage-stamp__monogram">{config.monogram}</span>
                  <span className="is-mono is-postage-stamp__bot" {...langAttrs(lang)}>
                    {t(IS.rsvpStampBottom)}
                  </span>
                </LoopZone>
              </div>

              <RsvpForm>
                {(api) => {
                  if (api.status === "closed") {
                    return (
                      <div className="is-subcard__state">
                        <p className="is-body" {...langAttrs(lang)}>
                          {t(UI.rsvpClosed)}
                        </p>
                        <a
                          className="is-btn is-btn--accent"
                          href={api.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          WhatsApp ↗
                        </a>
                      </div>
                    );
                  }

                  if (api.status === "success") {
                    const confirmed = api.events.filter(
                      (v) => api.draft.answers[v.event.id]?.attending === true,
                    );
                    return (
                      <div className="is-subcard__confirmed" role="status">
                        <span className="is-mono is-confirmed-stamp" {...langAttrs(lang)}>
                          {t(IS.rsvpConfirmedStamp)}
                        </span>
                        <h4 className="is-display-md" {...langAttrs(lang)}>
                          {t(IS.rsvpConfirmedTitle)}
                        </h4>
                        <p className="is-body" {...langAttrs(lang)}>
                          {t(UI.thanks)}
                        </p>

                        {confirmed.length > 0 && (
                          <ul className="is-confirmed-list">
                            {confirmed.map((v) => {
                              const ans = api.draft.answers[v.event.id];
                              return (
                                <li key={v.event.id} className="is-confirmed-item">
                                  <div>
                                    <strong {...langAttrs(lang)}>{v.title}</strong>
                                    <span className="is-mono" {...langAttrs(lang)}>
                                      {v.dayLabel} · {v.timeLabel}
                                    </span>
                                  </div>
                                  <span className="is-mono is-confirmed-seats">
                                    {ans.count} {t(IS.rsvpGuestsCount)}
                                  </span>
                                </li>
                              );
                            })}
                          </ul>
                        )}

                        <div className="is-subcard__confirm-actions">
                          {confirmed.length > 0 && (
                            <button
                              type="button"
                              className="is-btn is-btn--outline"
                              onClick={() =>
                                downloadConfirmedIcs(
                                  config.slug,
                                  api.events,
                                  api.draft.answers,
                                  config,
                                  lang,
                                )
                              }
                              {...langAttrs(lang)}
                            >
                              {t(IS.rsvpDownloadAll)}
                            </button>
                          )}
                          <a
                            className="is-btn is-btn--accent"
                            href={api.whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            {...langAttrs(lang)}
                          >
                            {t(IS.rsvpEditAgain)} ↗
                          </a>
                        </div>

                        {api.mock && (
                          <p className="is-mono is-folio-tag" {...langAttrs(lang)}>
                            {t(IS.rsvpMockNote)}
                          </p>
                        )}
                      </div>
                    );
                  }

                  return (
                    <form className="is-subform" onSubmit={api.submit} noValidate>
                      <input type="text" {...api.honeypot} />

                      {/* Subscriber / Household Name & Seat Cap */}
                      <div className="is-subform__identity">
                        <label className="is-field">
                          <span className="is-mono is-field__label" {...langAttrs(lang)}>
                            {t(UI.yourName)}
                          </span>
                          <input
                            className="is-input"
                            value={api.draft.name}
                            autoComplete="name"
                            aria-invalid={Boolean(api.errors.name)}
                            onChange={(e) => api.setField("name", e.currentTarget.value)}
                          />
                          {api.errors.name && (
                            <span className="is-field__err" {...langAttrs(lang)}>
                              {api.errors.name}
                            </span>
                          )}
                        </label>

                        <p className="is-mono is-subform__seats-cap" {...langAttrs(lang)}>
                          {fill(t(IS.rsvpSeatsNote), { n: api.maxParty })}
                        </p>
                      </div>

                      {/* Per-Event Ledger Rows */}
                      <div className="is-subform__events">
                        {api.events.map((view, idx) => {
                          const id = view.event.id;
                          const ans = api.draft.answers[id];
                          return (
                            <fieldset key={id} className="is-rsvp-row">
                              <legend className="is-sr-only">{view.title}</legend>
                              <div className="is-rsvp-row__main">
                                <div className="is-rsvp-row__info">
                                  <span className="is-mono is-rsvp-row__no">
                                    {String(idx + 1).padStart(2, "0")}
                                  </span>
                                  <div>
                                    <span className="is-rsvp-row__title" {...langAttrs(lang)}>
                                      {view.title}
                                    </span>
                                    <span
                                      className="is-mono is-rsvp-row__when"
                                      {...langAttrs(lang)}
                                    >
                                      {view.dayLabel} · {view.timeLabel}
                                    </span>
                                  </div>
                                </div>

                                <div
                                  className="is-rsvp-toggle"
                                  role="group"
                                  aria-label={view.title}
                                >
                                  <button
                                    type="button"
                                    className={
                                      ans.attending === true
                                        ? "is-toggle-btn is-selected"
                                        : "is-toggle-btn"
                                    }
                                    aria-pressed={ans.attending === true}
                                    onClick={() => api.setAnswer(id, { attending: true })}
                                    {...langAttrs(lang)}
                                  >
                                    {t(IS.rsvpYes)}
                                  </button>
                                  <button
                                    type="button"
                                    className={
                                      ans.attending === false
                                        ? "is-toggle-btn is-declined"
                                        : "is-toggle-btn"
                                    }
                                    aria-pressed={ans.attending === false}
                                    onClick={() => api.setAnswer(id, { attending: false })}
                                    {...langAttrs(lang)}
                                  >
                                    {t(IS.rsvpNo)}
                                  </button>
                                </div>
                              </div>

                              {ans.attending === true && (
                                <div className="is-rsvp-row__details">
                                  <div className="is-stepper">
                                    <span className="is-mono is-field__label" {...langAttrs(lang)}>
                                      {t(IS.rsvpGuestsCount)}
                                    </span>
                                    <div className="is-stepper__ctrl">
                                      <button
                                        type="button"
                                        className="is-stepper__btn"
                                        disabled={ans.count <= 1}
                                        aria-label="Decrease seats"
                                        onClick={() =>
                                          api.setAnswer(id, { count: Math.max(1, ans.count - 1) })
                                        }
                                      >
                                        −
                                      </button>
                                      <span className="is-mono is-stepper__val">{ans.count}</span>
                                      <button
                                        type="button"
                                        className="is-stepper__btn"
                                        disabled={ans.count >= api.maxParty}
                                        aria-label="Increase seats"
                                        onClick={() =>
                                          api.setAnswer(id, {
                                            count: Math.min(api.maxParty, ans.count + 1),
                                          })
                                        }
                                      >
                                        +
                                      </button>
                                    </div>
                                  </div>

                                  {api.meals.length > 0 && (
                                    <div className="is-meals">
                                      <span
                                        className="is-mono is-field__label"
                                        {...langAttrs(lang)}
                                      >
                                        {t(IS.rsvpMealLabel)}
                                      </span>
                                      <div className="is-meal-pills" role="group">
                                        {api.meals.map((m) => (
                                          <button
                                            key={m.id}
                                            type="button"
                                            className={
                                              ans.meal === m.id
                                                ? "is-meal-pill is-active"
                                                : "is-meal-pill"
                                            }
                                            aria-pressed={ans.meal === m.id}
                                            onClick={() =>
                                              api.setAnswer(id, { meal: m.id as MealChoice })
                                            }
                                            {...langAttrs(lang)}
                                          >
                                            {m.label}
                                          </button>
                                        ))}
                                      </div>
                                      {api.errors[`meal:${id}`] && (
                                        <span className="is-field__err" {...langAttrs(lang)}>
                                          {api.errors[`meal:${id}`]}
                                        </span>
                                      )}
                                    </div>
                                  )}
                                </div>
                              )}
                            </fieldset>
                          );
                        })}
                      </div>

                      {api.errors.events && (
                        <p className="is-field__err" role="alert" {...langAttrs(lang)}>
                          {api.errors.events}
                        </p>
                      )}

                      {/* Phone & Note */}
                      <div className="is-subform__extras">
                        <label className="is-field">
                          <span className="is-mono is-field__label" {...langAttrs(lang)}>
                            {t(IS.rsvpPhoneLabel)}
                          </span>
                          <input
                            className="is-input"
                            type="tel"
                            autoComplete="tel"
                            value={api.draft.phone}
                            onChange={(e) => api.setField("phone", e.currentTarget.value)}
                          />
                        </label>

                        {config.rsvp.collectNote && (
                          <label className="is-field">
                            <span className="is-mono is-field__label" {...langAttrs(lang)}>
                              {t(IS.rsvpNoteLabel)}
                            </span>
                            <textarea
                              className="is-input is-textarea"
                              rows={3}
                              value={api.draft.note}
                              onChange={(e) => api.setField("note", e.currentTarget.value)}
                            />
                          </label>
                        )}
                      </div>

                      {api.status === "error" && (
                        <p className="is-field__err" role="alert" {...langAttrs(lang)}>
                          {api.errorMessage}{" "}
                          <a href={api.whatsappUrl} target="_blank" rel="noopener noreferrer">
                            WhatsApp ↗
                          </a>
                        </p>
                      )}

                      <div className="is-subform__footer">
                        <button
                          type="submit"
                          className="is-btn is-btn--accent is-btn--lg"
                          disabled={api.status === "submitting"}
                          {...langAttrs(lang)}
                        >
                          {t(api.status === "submitting" ? IS.rsvpSending : IS.rsvpSubmit)}
                        </button>
                        <a
                          className="is-btn is-btn--outline is-btn--lg"
                          href={api.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          {...langAttrs(lang)}
                        >
                          {t(UI.confirmWhatsApp)} ↗
                        </a>
                      </div>
                    </form>
                  );
                }}
              </RsvpForm>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
