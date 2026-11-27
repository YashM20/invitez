/**
 * Per-Event RSVP & Personalised Woven Keepsake Confirmation.
 * Powered by core <RsvpForm>: scoped strictly to the guest's invited events, per-event silk-pill
 * attendance toggles, headcount stepper capped at reserved seats, dietary choice, blessing note,
 * and 1-tap WhatsApp elder fallback. Submitting renders a woven Banarasi silk & antique zari
 * keepsake confirmation card with the family's name, confirmed itinerary, and bundled .ics.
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
import { TB } from "./copy";
import { ButiDivider, GathbandhanCrest } from "./motifs";

function KeepsakeCard({ api }: { api: RsvpFormApi }) {
  const { config, t, lang, guest } = useInvite();
  const attending = api.events.filter((v) => api.draft.answers[v.event.id]?.attending);
  const url = config.sharing.canonicalUrl ?? window.location.href.split("?")[0];

  const downloadBundle = () => {
    downloadIcs(
      `${config.slug}-itinerary`,
      buildIcs(attending.map((v) => calendarData(config, v.event, lang, url))),
    );
  };

  return (
    <div className="tb-keepsake tb-silk" role="status" {...langAttrs(lang)}>
      <div className="tb-keepsake__border" aria-hidden="true" />
      <GathbandhanCrest monogram={config.monogram} size={70} className="tb-keepsake__crest" />
      <p className="tb-kicker">{t(TB.keepsakeStamp)}</p>
      <h3 className="tb-keepsake__guest">{api.draft.name || guest?.name || t(UI.thanks)}</h3>

      {attending.length > 0 ? (
        <>
          <p className="tb-keepsake__lead">{t(TB.keepsakeLead)}</p>
          <ol className="tb-keepsake__list">
            {attending.map((v) => {
              const ans = api.draft.answers[v.event.id];
              return (
                <li key={v.event.id} className="tb-keepsake__item">
                  <div>
                    <strong>{v.title}</strong>
                    <p>
                      {v.dayLabel} · {v.timeLabel}
                    </p>
                    <p className="tb-keepsake__venue">{v.venueName}</p>
                  </div>
                  <span className="tb-keepsake__count">
                    {ans?.count ?? 1} {t(UI.guests)}
                  </span>
                </li>
              );
            })}
          </ol>
          <div className="tb-keepsake__actions">
            <button type="button" className="tb-btn tb-btn--zari" onClick={downloadBundle}>
              {t(TB.downloadAllIcs)}
            </button>
            <a
              className="tb-btn tb-btn--on-silk"
              href={api.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t(UI.confirmWhatsApp)}
            </a>
          </div>
        </>
      ) : (
        <p className="tb-keepsake__lead">{t(TB.keepsakeDecline)}</p>
      )}

      {api.mock && <p className="tb-keepsake__mock">{t(TB.mockNote)}</p>}
    </div>
  );
}

function FormBody({ api }: { api: RsvpFormApi }) {
  const { t, lang, guest } = useInvite();

  if (api.status === "closed") {
    return (
      <p className="tb-rsvp__closed" {...langAttrs(lang)}>
        {t(UI.rsvpClosed)}
      </p>
    );
  }
  if (api.status === "success") return <KeepsakeCard api={api} />;

  return (
    <form className="tb-rsvp__form" onSubmit={api.submit} noValidate {...langAttrs(lang)}>
      <input {...api.honeypot} />

      <div className="tb-rsvp__identity">
        <label className="tb-field">
          <span className="tb-field__label">{t(UI.yourName)}</span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            value={api.draft.name}
            placeholder={guest?.name ?? t(UI.yourName)}
            onChange={(e) => api.setField("name", e.currentTarget.value)}
            aria-invalid={api.errors.name ? true : undefined}
            aria-describedby={api.errors.name ? "tb-rsvp-err-name" : undefined}
          />
          {api.errors.name && (
            <span id="tb-rsvp-err-name" className="tb-field__err">
              {api.errors.name}
            </span>
          )}
        </label>

        <label className="tb-field">
          <span className="tb-field__label">{t(UI.phone)}</span>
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

      <div className="tb-rsvp__events">
        {api.events.map((v) => {
          const id = v.event.id;
          const ans = api.draft.answers[id];
          const isYes = ans?.attending === true;
          const isNo = ans?.attending === false;
          const countErr = api.errors[`count:${id}`];
          const mealErr = api.errors[`meal:${id}`];

          return (
            <div key={id} className="tb-rsvp-row" data-attending={isYes ? "" : undefined}>
              <div className="tb-rsvp-row__info">
                <h3 className="tb-rsvp-row__title">{v.title}</h3>
                <p className="tb-rsvp-row__when">
                  {v.dayLabel} · {v.timeLabel.replace(/\s+(am|pm)\b/gi, "\u00A0$1")}
                </p>
              </div>

              <div className="tb-rsvp-row__pills" role="radiogroup" aria-label={v.title}>
                <button
                  type="button"
                  role="radio"
                  aria-checked={isYes}
                  className={isYes ? "tb-rsvp-pill is-yes" : "tb-rsvp-pill"}
                  onClick={() =>
                    api.setAnswer(id, { attending: true, count: Math.max(1, ans?.count ?? 1) })
                  }
                >
                  {t(TB.attendingYes)}
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={isNo}
                  className={isNo ? "tb-rsvp-pill is-no" : "tb-rsvp-pill"}
                  onClick={() => api.setAnswer(id, { attending: false })}
                >
                  {t(TB.attendingNo)}
                </button>
              </div>

              {isYes && (
                <div className="tb-rsvp-row__extras">
                  <div className="tb-stepper">
                    <span className="tb-field__label">{t(UI.guests)}</span>
                    <div className="tb-stepper__ctl">
                      <button
                        type="button"
                        aria-label="-"
                        onClick={() =>
                          api.setAnswer(id, { count: Math.max(1, (ans?.count ?? 1) - 1) })
                        }
                      >
                        −
                      </button>
                      <span className="tb-stepper__val">{ans?.count ?? 1}</span>
                      <button
                        type="button"
                        aria-label="+"
                        onClick={() =>
                          api.setAnswer(id, {
                            count: Math.min(api.maxParty, (ans?.count ?? 1) + 1),
                          })
                        }
                      >
                        +
                      </button>
                    </div>
                    {countErr && <span className="tb-field__err">{countErr}</span>}
                  </div>

                  <label className="tb-field tb-field--compact">
                    <span className="tb-field__label">{t(UI.meal)}</span>
                    <select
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
                    {mealErr && <span className="tb-field__err">{mealErr}</span>}
                  </label>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {api.errors.events && <p className="tb-field__err">{api.errors.events}</p>}

      <label className="tb-field">
        <span className="tb-field__label">{t(UI.note)}</span>
        <textarea
          rows={3}
          value={api.draft.note}
          onChange={(e) => api.setField("note", e.currentTarget.value)}
        />
      </label>

      <div className="tb-rsvp__submit">
        <button
          type="submit"
          className="tb-btn tb-btn--silk tb-btn--lg"
          disabled={api.status === "submitting"}
        >
          {api.status === "submitting" ? t(UI.sending) : t(TB.confirmSubmit)}
        </button>
        <a
          className="tb-btn tb-btn--outline tb-btn--lg"
          href={api.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t(TB.whatsappFallback)}
        </a>
      </div>

      {api.status === "error" && (
        <p className="tb-field__err" role="alert">
          {api.errorMessage ?? t(UI.errSend)}
        </p>
      )}
    </form>
  );
}

export function RsvpSection() {
  const { t, lang } = useInvite();

  return (
    <section id="tb-rsvp" className="tb-section tb-tussar tb-rsvp" aria-labelledby="tb-rsvp-h">
      <div className="tb-wrap tb-wrap--narrow">
        <Reveal effect="rise" className="tb-head">
          <p className="tb-kicker" {...langAttrs(lang)}>
            {t(TB.rsvpKicker)}
          </p>
          <h2 id="tb-rsvp-h" className="tb-heading" {...langAttrs(lang)}>
            {t(TB.rsvpTitle)}
          </h2>
          <p className="tb-head__sub" {...langAttrs(lang)}>
            {t(TB.rsvpHint)}
          </p>
          <ButiDivider tone="tussar" className="tb-head__divider" />
        </Reveal>

        <Reveal effect="rise" className="tb-rsvp__card">
          <RsvpForm>{(api) => <FormBody api={api} />}</RsvpForm>
        </Reveal>
      </div>
    </section>
  );
}
