/**
 * Section 10 · Per-event RSVP as a guest card framed by the monogram stamp. Prefilled from `?g=`,
 * only invited events, attending toggle, headcount stepper (≤ reserved seats), meal pills, note,
 * and WhatsApp as a one-tap fallback. On success: a monogrammed confirmation and a downloadable
 * keepsake pass (PNG with the guest's timings).
 */
import { useState } from "react";
import {
  MEAL_LABELS,
  RsvpForm,
  UI,
  fill,
  formatShortDate,
  langAttrs,
  useInvite,
  zonedToEpoch,
  type RsvpFormApi,
} from "../core";
import { MG } from "./copy";
import { MonogramMark } from "./MonogramMark";
import { downloadRsvpPassPng, type ExportStyle } from "./monogramExport";
import type { MonogramModePreference } from "./monogramEngine";
import { Rise, SectionHead } from "./ui";

function Stepper({
  value,
  max,
  onChange,
  label,
}: {
  value: number;
  max: number;
  onChange: (n: number) => void;
  label: string;
}) {
  return (
    <div className="mg-stepper" role="group" aria-label={label}>
      <button
        type="button"
        aria-label="−"
        disabled={value <= 1}
        onClick={() => onChange(Math.max(1, value - 1))}
      >
        −
      </button>
      <output className="mg-tabular" aria-live="polite">
        {value}
      </output>
      <button
        type="button"
        aria-label="+"
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
      >
        +
      </button>
    </div>
  );
}

function Card({
  api,
  year,
  mode,
  passStyle,
}: {
  api: RsvpFormApi;
  year: string;
  mode: MonogramModePreference;
  passStyle: () => ExportStyle;
}) {
  const { config, t, lang, guest } = useInvite();
  const [passBusy, setPassBusy] = useState(false);
  const aFirst = t(config.partnerA.firstName);
  const bFirst = t(config.partnerB.firstName);
  const stamp = (
    <div className="mg-card__stamp">
      <MonogramMark partnerA={aFirst} partnerB={bFirst} lang={lang} year={year} mode={mode} />
    </div>
  );

  if (api.status === "closed") {
    return (
      <div className="mg-card">
        {stamp}
        <p className="mg-card__closed" {...langAttrs(lang)}>
          {t(UI.rsvpClosed)}
        </p>
      </div>
    );
  }

  if (api.status === "success") {
    const yes = api.events.filter((v) => api.draft.answers[v.event.id]?.attending);
    const downloadPass = async () => {
      setPassBusy(true);
      try {
        await downloadRsvpPassPng(
          {
            monogram: { partnerA: aFirst, partnerB: bFirst, lang, year, mode },
            style: passStyle(),
            coupleLine: `${aFirst} & ${bFirst}`,
            guestName: api.draft.name,
            dateLine: config.dateLine ? t(config.dateLine) : "",
            city: t(config.city),
            events: yes.map((v) => ({
              title: v.title,
              when: `${formatShortDate(v.times.start, v.times.zone, lang)} · ${v.timeLabel}`,
              venue: v.venueName,
              count: api.draft.answers[v.event.id]?.count ?? 1,
            })),
            labels: {
              pass: t(MG.passTitle),
              guests: (n) => `${n} ${t(MG.rsvpCount)}`,
              house: fill(t(MG.houseOf), { a: aFirst, b: bFirst }),
            },
          },
          `${config.slug}-pass.png`,
        );
      } finally {
        setPassBusy(false);
      }
    };
    return (
      <div className="mg-card mg-card--done" role="status">
        {stamp}
        <p className="mg-kicker" {...langAttrs(lang)}>
          {t(MG.rsvpConfirmedTitle)}
        </p>
        <h3 className="mg-card__done-name" {...langAttrs(lang)}>
          {api.draft.name}
        </h3>
        <p className="mg-card__done-text" {...langAttrs(lang)}>
          {t(UI.thanks)}
        </p>
        {yes.length > 0 && (
          <ul className="mg-card__done-list" {...langAttrs(lang)}>
            {yes.map((v) => (
              <li key={v.event.id}>
                <span>{v.title}</span>
                <span className="mg-tabular">
                  {formatShortDate(v.times.start, v.times.zone, lang)} · {v.timeLabel}
                </span>
              </li>
            ))}
          </ul>
        )}
        <div className="mg-card__actions">
          <button
            type="button"
            className="mg-btn mg-btn--primary"
            disabled={passBusy}
            onClick={() => void downloadPass()}
            {...langAttrs(lang)}
          >
            {t(MG.rsvpPassBtn)}
          </button>
          <a
            className="mg-btn mg-btn--outline"
            href={api.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            {...langAttrs(lang)}
          >
            {t(UI.confirmWhatsApp)}
          </a>
        </div>
      </div>
    );
  }

  return (
    <form className="mg-card" onSubmit={api.submit} noValidate {...langAttrs(lang)}>
      {stamp}
      <input {...api.honeypot} />
      {guest && (
        <p className="mg-card__for">
          <span className="mg-kicker">{t(MG.invitationFor)}</span>
          <strong>{t(guest.greeting)}</strong>
          <span className="mg-card__seats">
            {fill(t(MG.rsvpSeats), { seats: String(api.maxParty) })}
          </span>
        </p>
      )}

      <div className="mg-card__fields">
        <label className="mg-field">
          <span>{t(MG.rsvpName)}</span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            value={api.draft.name}
            onChange={(e) => api.setField("name", e.currentTarget.value)}
            aria-invalid={api.errors.name ? true : undefined}
          />
          {api.errors.name && <span className="mg-err">{api.errors.name}</span>}
        </label>
        <label className="mg-field">
          <span>{t(MG.rsvpPhone)}</span>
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

      <fieldset className="mg-card__events">
        <legend className="mg-kicker">{t(MG.rsvpEventsLabel)}</legend>
        {api.events.map((v) => {
          const id = v.event.id;
          const ans = api.draft.answers[id];
          const yes = ans?.attending === true;
          return (
            <div
              key={id}
              id={`mg-rsvp-${id}`}
              className={yes ? "mg-rsvp-row is-yes" : "mg-rsvp-row"}
            >
              <div className="mg-rsvp-row__info">
                <strong>{v.title}</strong>
                <span className="mg-tabular">
                  {formatShortDate(v.times.start, v.times.zone, lang)} · {v.timeLabel}
                </span>
              </div>
              <div className="mg-seg" role="radiogroup" aria-label={v.title}>
                <button
                  type="button"
                  role="radio"
                  aria-checked={yes}
                  onClick={() =>
                    api.setAnswer(id, { attending: true, count: Math.max(1, ans?.count ?? 1) })
                  }
                >
                  {t(MG.rsvpYes)}
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={ans?.attending === false}
                  onClick={() => api.setAnswer(id, { attending: false })}
                >
                  {t(MG.rsvpNo)}
                </button>
              </div>
              {yes && (
                <div className="mg-rsvp-row__more">
                  <div className="mg-rsvp-row__count">
                    <span className="mg-kicker">{t(MG.rsvpCount)}</span>
                    <Stepper
                      value={ans.count}
                      max={api.maxParty}
                      label={`${v.title} · ${t(MG.rsvpCount)}`}
                      onChange={(n) => api.setAnswer(id, { count: n })}
                    />
                  </div>
                  <div className="mg-pills" role="radiogroup" aria-label={t(MG.rsvpMeal)}>
                    {api.meals.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        role="radio"
                        aria-checked={ans.meal === m.id}
                        className="mg-pill"
                        onClick={() => api.setAnswer(id, { meal: m.id })}
                      >
                        {m.label || t(MEAL_LABELS[m.id])}
                      </button>
                    ))}
                  </div>
                  {(api.errors[`count:${id}`] || api.errors[`meal:${id}`]) && (
                    <span className="mg-err">
                      {api.errors[`count:${id}`] ?? api.errors[`meal:${id}`]}
                    </span>
                  )}
                </div>
              )}
            </div>
          );
        })}
        {api.errors.events && <p className="mg-err">{api.errors.events}</p>}
      </fieldset>

      <label className="mg-field">
        <span>{t(MG.rsvpNote)}</span>
        <textarea
          rows={2}
          value={api.draft.note}
          onChange={(e) => api.setField("note", e.currentTarget.value)}
        />
      </label>

      <div className="mg-card__actions">
        <button
          type="submit"
          className="mg-btn mg-btn--primary"
          disabled={api.status === "submitting"}
        >
          {api.status === "submitting" ? t(MG.rsvpSubmitting) : t(MG.rsvpSubmit)}
        </button>
        <a
          className="mg-btn mg-btn--outline"
          href={api.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t(MG.rsvpWhatsapp)}
        </a>
      </div>
      {api.status === "error" && (
        <p className="mg-err" role="alert">
          {api.errorMessage ?? t(UI.errSend)}
        </p>
      )}
    </form>
  );
}

export function GuestCard({
  year,
  mode,
  passStyle,
}: {
  year: string;
  mode: MonogramModePreference;
  passStyle: () => ExportStyle;
}) {
  const { config, t, lang } = useInvite();
  const deadline = config.rsvp.deadline;
  return (
    <section id="mg-rsvp" className="mg-section mg-rsvp" aria-labelledby="mg-rsvp-h">
      <div className="mg-container mg-rsvp__inner">
        <SectionHead
          id="mg-rsvp-h"
          kicker={MG.rsvpKicker}
          heading={MG.rsvpHeading}
          lead={
            deadline
              ? `${t(MG.rsvpDeadline)} ${formatShortDate(
                  zonedToEpoch(deadline.local, deadline.zone ?? config.timeZone),
                  deadline.zone ?? config.timeZone,
                  lang,
                )}`
              : undefined
          }
          align="center"
        />
        <Rise>
          <RsvpForm>
            {(api) => <Card api={api} year={year} mode={mode} passStyle={passStyle} />}
          </RsvpForm>
        </Rise>
      </div>
    </section>
  );
}
