/**
 * Per-event RSVP as a hotel reservation folio: one row per invited gathering (attending /
 * unable, guests capped at the household's seats, meal), a note for arrivals, then a personal
 * itinerary card with one .ics for everything the guest said yes to.
 */
import {
  MEAL_LABELS,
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
  type RsvpFormApi,
} from "../core";
import { WK } from "./copy";
import { clockLabel } from "./horizon";
import { SectionHead } from "./SectionHead";

function Itinerary({ api }: { api: RsvpFormApi }) {
  const { config, t, lang, guest } = useInvite();
  const yes = api.events.filter((v) => api.draft.answers[v.event.id]?.attending);
  const url = config.sharing.canonicalUrl ?? window.location.href.split("?")[0];
  const bundle = () =>
    downloadIcs(
      `${config.slug}-weekend`,
      buildIcs(yes.map((v) => calendarData(config, v.event, lang, url))),
    );
  return (
    <div className="wk-folio wk-folio--done" role="status" {...langAttrs(lang)}>
      <p className="wk-kicker">{t(WK.rsvpConfirmedKicker)}</p>
      <h3 className="wk-folio__thanks">{api.draft.name || guest?.name || t(UI.thanks)}</h3>
      {yes.length > 0 ? (
        <>
          <p className="wk-folio__lead">{t(WK.rsvpConfirmedLead)}</p>
          <ol className="wk-itin">
            {yes.map((v) => (
              <li key={v.event.id}>
                <span className="wk-num wk-itin__time">{clockLabel(v.event)}</span>
                <span>
                  <strong>{v.title}</strong>
                  <span className="wk-itin__soft">
                    {v.dayLabel} · {v.venueName.split(",")[0]}
                  </span>
                </span>
                <span className="wk-num wk-itin__n">
                  × {api.draft.answers[v.event.id]?.count ?? 1}
                </span>
              </li>
            ))}
          </ol>
          <div className="wk-folio__actions">
            <button type="button" className="wk-btn wk-btn--primary" onClick={bundle}>
              {t(WK.rsvpBundleIcs)}
            </button>
            <a className="wk-btn" href={api.whatsappUrl} target="_blank" rel="noopener noreferrer">
              {t(UI.confirmWhatsApp)}
            </a>
          </div>
        </>
      ) : (
        <p className="wk-folio__lead">{t(WK.rsvpDeclinedLead)}</p>
      )}
      {api.mock && <p className="wk-folio__mock">{t(WK.rsvpMockNote)}</p>}
    </div>
  );
}

function Folio({ api }: { api: RsvpFormApi }) {
  const { config, t, lang, guest } = useInvite();
  if (api.status === "closed") {
    return (
      <p className="wk-folio__lead" {...langAttrs(lang)}>
        {t(UI.rsvpClosed)}
      </p>
    );
  }
  if (api.status === "success") return <Itinerary api={api} />;
  const deadline = config.rsvp.deadline;
  return (
    <form className="wk-folio" onSubmit={api.submit} noValidate {...langAttrs(lang)}>
      <input {...api.honeypot} />
      <div className="wk-folio__top">
        {deadline && (
          <p className="wk-folio__deadline">
            {t(WK.rsvpDeadline)}{" "}
            <strong>
              {formatDay(zonedTimeToEpoch(deadline, config.timeZone), config.timeZone, lang)}
            </strong>
          </p>
        )}
        <p className="wk-folio__seats">
          {api.maxParty === 1
            ? t(WK.rsvpReservedOne)
            : fill(t(WK.rsvpReserved), { n: api.maxParty })}
        </p>
      </div>

      <div className="wk-folio__fields">
        <label className="wk-field">
          <span>{t(WK.rsvpYourName)}</span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            value={api.draft.name}
            placeholder={guest?.name ?? ""}
            onChange={(e) => api.setField("name", e.currentTarget.value)}
            aria-invalid={api.errors.name ? true : undefined}
            aria-describedby={api.errors.name ? "wk-err-name" : undefined}
          />
          {api.errors.name && (
            <span id="wk-err-name" className="wk-err">
              {api.errors.name}
            </span>
          )}
        </label>
        <label className="wk-field">
          <span>{t(WK.rsvpPhone)}</span>
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            inputMode="tel"
            value={api.draft.phone}
            onChange={(e) => api.setField("phone", e.currentTarget.value)}
          />
        </label>
      </div>

      <ol className="wk-rows">
        {api.events.map((v) => {
          const id = v.event.id;
          const ans = api.draft.answers[id];
          const countErr = api.errors[`count:${id}`];
          const mealErr = api.errors[`meal:${id}`];
          return (
            <li
              key={id}
              id={`wk-rsvp-${id}`}
              className="wk-row"
              data-in={ans?.attending ? "" : undefined}
            >
              <div className="wk-row__what">
                <span className="wk-num wk-row__time">{clockLabel(v.event)}</span>
                <span>
                  <strong className="wk-row__title">{v.title}</strong>
                  <span className="wk-row__day">{v.dayLabel}</span>
                </span>
              </div>
              <div className="wk-seg" role="radiogroup" aria-label={v.title}>
                <button
                  type="button"
                  role="radio"
                  aria-checked={ans?.attending === true}
                  className="wk-seg__opt"
                  onClick={() =>
                    api.setAnswer(id, { attending: true, count: Math.max(1, ans?.count ?? 1) })
                  }
                >
                  {t(WK.rsvpYes)}
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={ans?.attending === false}
                  className="wk-seg__opt"
                  onClick={() => api.setAnswer(id, { attending: false })}
                >
                  {t(WK.rsvpNo)}
                </button>
              </div>
              <div className="wk-row__more">
                <label className="wk-field wk-field--inline">
                  <span>{t(UI.guests)}</span>
                  <select
                    disabled={!ans?.attending}
                    value={ans?.attending ? ans.count : ""}
                    onChange={(e) => api.setAnswer(id, { count: Number(e.currentTarget.value) })}
                    aria-invalid={countErr ? true : undefined}
                  >
                    {!ans?.attending && <option value="">–</option>}
                    {Array.from({ length: api.maxParty }, (_, k) => (
                      <option key={k + 1} value={k + 1}>
                        {k + 1}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="wk-field wk-field--inline">
                  <span>{t(UI.meal)}</span>
                  <select
                    disabled={!ans?.attending}
                    value={ans?.meal ?? ""}
                    onChange={(e) =>
                      api.setAnswer(id, {
                        meal: e.currentTarget.value as (typeof api.meals)[number]["id"],
                      })
                    }
                    aria-invalid={mealErr ? true : undefined}
                  >
                    <option value="">–</option>
                    {api.meals.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.label || t(MEAL_LABELS[m.id])}
                      </option>
                    ))}
                  </select>
                </label>
                {(countErr || mealErr) && <span className="wk-err">{countErr ?? mealErr}</span>}
              </div>
            </li>
          );
        })}
      </ol>
      {api.errors.events && <p className="wk-err">{api.errors.events}</p>}

      <label className="wk-field wk-field--note">
        <span>{t(UI.note)}</span>
        <textarea
          rows={3}
          value={api.draft.note}
          placeholder={t(WK.rsvpNotePlaceholder)}
          onChange={(e) => api.setField("note", e.currentTarget.value)}
        />
      </label>

      <div className="wk-folio__actions">
        <button
          type="submit"
          className="wk-btn wk-btn--primary"
          disabled={api.status === "submitting"}
        >
          {api.status === "submitting" ? t(UI.sending) : t(WK.rsvpSubmit)}
        </button>
        <a className="wk-btn" href={api.whatsappUrl} target="_blank" rel="noopener noreferrer">
          {t(UI.confirmWhatsApp)}
        </a>
        {api.status === "error" && (
          <p className="wk-err" role="alert">
            {api.errorMessage ?? t(UI.errSend)}
          </p>
        )}
      </div>
    </form>
  );
}

export function Rsvp() {
  const { t } = useInvite();
  return (
    <section id="wk-rsvp" className="wk-section wk-rsvp" aria-labelledby="wk-rsvp-h">
      <div className="wk-shell wk-rsvp__grid">
        <SectionHead
          id="wk-rsvp-h"
          kicker={t(WK.rsvpKicker)}
          title={t(WK.rsvpHeading)}
          lead={t(WK.rsvpLead)}
        />
        <Reveal effect="rise">
          <RsvpForm>{(api) => <Folio api={api} />}</RsvpForm>
        </Reveal>
      </div>
    </section>
  );
}
