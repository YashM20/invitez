/**
 * RSVP as a call sheet: one row per scene with IN / OUT, headcount and meal. The confirmation is
 * the guest's personal call times with a single .ics for every scene they're in.
 */
import {
  MEAL_LABELS,
  Reveal,
  RsvpForm,
  UI,
  buildIcs,
  calendarData,
  downloadIcs,
  langAttrs,
  useInvite,
  type RsvpFormApi,
} from "../core";
import { OC } from "./copy";
import { useProductionLine } from "./Gate";

function Confirmation({ api }: { api: RsvpFormApi }) {
  const { config, t, lang, guest } = useInvite();
  const yes = api.events.filter((v) => api.draft.answers[v.event.id]?.attending);
  const url = config.sharing.canonicalUrl ?? window.location.href.split("?")[0];
  const bundle = () =>
    downloadIcs(
      `${config.slug}-call-times`,
      buildIcs(yes.map((v) => calendarData(config, v.event, lang, url))),
    );
  return (
    <div className="oc-call__done" role="status" {...langAttrs(lang)}>
      <p className="oc-credit oc-call__stamp">{t(OC.onTheSheet)}</p>
      <h3 className="oc-call__thanks">{api.draft.name || guest?.name || t(UI.thanks)}</h3>
      {yes.length > 0 ? (
        <>
          <p className="oc-call__lead">{t(OC.yourCallTimes)}</p>
          <ol className="oc-call__times">
            {yes.map((v) => (
              <li key={v.event.id}>
                <span className="oc-call__time">{v.timeLabel.split("–")[0].trim()}</span>
                <span>
                  <strong>{v.title}</strong>
                  <br />
                  {v.dayLabel} · {v.venueName}
                </span>
              </li>
            ))}
          </ol>
          <div className="oc-call__after">
            <button type="button" className="oc-btn" onClick={bundle}>
              {t(OC.allCallTimes)} <span className="oc-btn__tag">.ics</span>
            </button>
            <a
              className="oc-btn oc-btn--quiet"
              href={api.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t(UI.confirmWhatsApp)}
            </a>
          </div>
        </>
      ) : (
        <p className="oc-call__lead">{t(OC.missedYou)}</p>
      )}
      {api.mock && <p className="oc-call__mock">{t(OC.mockNote)}</p>}
    </div>
  );
}

function Sheet({ api }: { api: RsvpFormApi }) {
  const { config, t, lang, guest } = useInvite();
  const production = useProductionLine();
  if (api.status === "closed") {
    return (
      <p className="oc-call__lead" {...langAttrs(lang)}>
        {t(UI.rsvpClosed)}
      </p>
    );
  }
  if (api.status === "success") return <Confirmation api={api} />;
  const head = `${config.partnerA.firstName.en} & ${config.partnerB.firstName.en}`;
  return (
    <form className="oc-call__form" onSubmit={api.submit} noValidate {...langAttrs(lang)}>
      <input {...api.honeypot} />
      <div className="oc-call__header">
        <div>
          <p className="oc-credit">{production}</p>
          <p className="oc-call__film" lang="en">
            {head}
          </p>
        </div>
        <label className="oc-call__field">
          <span className="oc-credit">{t(OC.talent)}</span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            value={api.draft.name}
            placeholder={guest?.name ?? t(UI.yourName)}
            onChange={(e) => api.setField("name", e.currentTarget.value)}
            aria-invalid={api.errors.name ? true : undefined}
            aria-describedby={api.errors.name ? "oc-call-err-name" : undefined}
          />
          {api.errors.name && (
            <span id="oc-call-err-name" className="oc-call__err">
              {api.errors.name}
            </span>
          )}
        </label>
        <label className="oc-call__field">
          <span className="oc-credit">{t(UI.phone)}</span>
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

      <div className="oc-call__table" role="table" aria-label={t(OC.callSheet)}>
        <div className="oc-call__row oc-call__row--head" role="row">
          <span role="columnheader" className="oc-credit">
            {t(OC.scene)}
          </span>
          <span role="columnheader" className="oc-credit">
            {t(OC.call)}
          </span>
          <span role="columnheader" className="oc-credit">
            {t(OC.inOut)}
          </span>
          <span role="columnheader" className="oc-credit">
            {t(UI.guests)}
          </span>
          <span role="columnheader" className="oc-credit">
            {t(UI.meal)}
          </span>
        </div>
        {api.events.map((v, i) => {
          const id = v.event.id;
          const ans = api.draft.answers[id];
          const countErr = api.errors[`count:${id}`];
          const mealErr = api.errors[`meal:${id}`];
          return (
            <div
              key={id}
              id={`oc-row-${id}`}
              className="oc-call__row"
              role="row"
              data-in={ans?.attending ? "" : undefined}
            >
              <span role="cell" className="oc-call__scene">
                <span className="oc-call__no">{String(i + 1).padStart(2, "0")}</span>
                <strong>{v.title}</strong>
              </span>
              <span role="cell" className="oc-call__when">
                {v.dayLabel}
                <br />
                {v.timeLabel}
              </span>
              <span role="cell" className="oc-call__toggle">
                <span
                  className="oc-seg"
                  role="radiogroup"
                  aria-label={`${v.title}: ${t(OC.inOut)}`}
                >
                  <button
                    type="button"
                    role="radio"
                    aria-checked={ans?.attending === true}
                    className="oc-seg__opt"
                    onClick={() =>
                      api.setAnswer(id, { attending: true, count: Math.max(1, ans?.count ?? 1) })
                    }
                  >
                    {t(OC.in)}
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={ans?.attending === false}
                    className="oc-seg__opt"
                    onClick={() => api.setAnswer(id, { attending: false })}
                  >
                    {t(OC.out)}
                  </button>
                </span>
              </span>
              <span role="cell">
                <select
                  className="oc-call__select"
                  aria-label={`${v.title}: ${t(UI.guests)}`}
                  disabled={!ans?.attending}
                  value={ans?.attending ? ans.count : ""}
                  onChange={(e) => api.setAnswer(id, { count: Number(e.currentTarget.value) })}
                  aria-invalid={countErr ? true : undefined}
                >
                  {!ans?.attending && <option value="">—</option>}
                  {Array.from({ length: api.maxParty }, (_, k) => (
                    <option key={k + 1} value={k + 1}>
                      {k + 1}
                    </option>
                  ))}
                </select>
                {countErr && <span className="oc-call__err">{countErr}</span>}
              </span>
              <span role="cell">
                <select
                  className="oc-call__select"
                  aria-label={`${v.title}: ${t(UI.meal)}`}
                  disabled={!ans?.attending}
                  value={ans?.meal ?? ""}
                  onChange={(e) =>
                    api.setAnswer(id, {
                      meal: e.currentTarget.value as (typeof api.meals)[number]["id"],
                    })
                  }
                  aria-invalid={mealErr ? true : undefined}
                >
                  <option value="">—</option>
                  {api.meals.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.label || t(MEAL_LABELS[m.id])}
                    </option>
                  ))}
                </select>
                {mealErr && <span className="oc-call__err">{mealErr}</span>}
              </span>
            </div>
          );
        })}
      </div>
      {api.errors.events && <p className="oc-call__err">{api.errors.events}</p>}

      <label className="oc-call__field oc-call__field--note">
        <span className="oc-credit">{t(UI.note)}</span>
        <textarea
          rows={2}
          value={api.draft.note}
          onChange={(e) => api.setField("note", e.currentTarget.value)}
        />
      </label>

      <div className="oc-call__submit">
        <button
          type="submit"
          className="oc-btn oc-btn--primary"
          disabled={api.status === "submitting"}
        >
          {api.status === "submitting" ? t(UI.sending) : t(OC.confirmCall)}
        </button>
        <a
          className="oc-btn oc-btn--quiet"
          href={api.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp
        </a>
        {api.status === "error" && (
          <p className="oc-call__err" role="alert">
            {api.errorMessage ?? t(UI.errSend)}
          </p>
        )}
      </div>
    </form>
  );
}

export function CallSheet() {
  const { t, lang } = useInvite();
  return (
    <section id="oc-callsheet" className="oc-section oc-call" aria-labelledby="oc-call-h">
      <div className="oc-section__head">
        <h2 id="oc-call-h" className="oc-title-card" {...langAttrs(lang)}>
          {t(OC.callSheet)}
        </h2>
        <p className="oc-section__kicker" {...langAttrs(lang)}>
          {t(OC.callHint)}
        </p>
      </div>
      <Reveal effect="rise" className="oc-call__paper">
        <RsvpForm>{(api) => <Sheet api={api} />}</RsvpForm>
      </Reveal>
    </section>
  );
}
