/**
 * RSVP: per-event attendance, headcount and meal (core's useRsvpForm), styled as cloth. Each
 * submit stitches a new mirror onto the guest toran, labelled with the guest's name in thread.
 */
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { langAttrs, useInvite, useRsvpForm, UI } from "../core";
import { SectionHead, StitchFrame } from "./stitch";

const keyFor = (slug: string) => `rann-toran:${slug}`;
const SOCKETS = 7;

function readMirrors(slug: string): string[] {
  const raw = localStorage.getItem(keyFor(slug));
  if (!raw) return [];
  const parsed: unknown = JSON.parse(raw);
  if (!Array.isArray(parsed)) throw new Error(`[rann] ${keyFor(slug)} is not an array`);
  return parsed.filter((n): n is string => typeof n === "string");
}

/** Vertical sag of the cord at slot i of SOCKETS (quadratic, 20 px at the centre). */
const sag = (i: number) => {
  const x = (i + 0.5) / SOCKETS;
  return `${Math.round(80 * x * (1 - x))}px`;
};

function GuestToran({ names, fresh }: { names: string[]; fresh: number | null }) {
  const { t } = useInvite();
  const shown = names.slice(-SOCKETS);
  const empty = Math.max(0, SOCKETS - shown.length);
  return (
    <div
      className="rr-toran"
      aria-label={t({ en: "Guests who have replied", hi: "उत्तर देने वाले मेहमान" })}
    >
      <svg className="rr-cord" viewBox="0 0 700 40" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 6 Q 350 46 700 6" />
      </svg>
      <ul className="rr-mirrors">
        {shown.map((name, i) => {
          const absolute = names.length - shown.length + i;
          return (
            <li
              key={`${absolute}-${name}`}
              className={`rr-mirror${absolute === fresh ? " rr-mirror--new" : ""}`}
              style={{ "--i": i, "--sag": sag(i) } as CSSProperties}
            >
              <i className="rr-mirror__thread" aria-hidden="true" />
              <i className="rr-mirror__disc" aria-hidden="true">
                <i className="rr-mirror__glint" />
              </i>
              <span className="rr-mirror__name">{name}</span>
            </li>
          );
        })}
        {Array.from({ length: empty }, (_, i) => (
          <li
            key={`e${i}`}
            className="rr-mirror rr-mirror--empty"
            style={{ "--i": shown.length + i, "--sag": sag(shown.length + i) } as CSSProperties}
            aria-hidden="true"
          >
            <i className="rr-mirror__thread" />
            <i className="rr-mirror__disc" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Rsvp() {
  const { config, t, lang } = useInvite();
  const api = useRsvpForm();
  const [names, setNames] = useState<string[]>(() => readMirrors(config.slug));
  const [fresh, setFresh] = useState<number | null>(null);
  const stitched = useRef(false);

  // A "RSVP" link on an event panel pre-answers that event.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest<HTMLAnchorElement>(
        'a[href="#rann-rsvp"][data-event]',
      );
      const id = a?.dataset.event;
      if (id && api.draft.answers[id]) api.setAnswer(id, { attending: true });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [api]);

  useEffect(() => {
    if (api.status !== "success") {
      stitched.current = false;
      return;
    }
    if (stitched.current) return;
    stitched.current = true;
    const name = api.draft.name.trim().split(/\s+/)[0] ?? "";
    setNames((prev) => {
      const next = [...prev, name];
      localStorage.setItem(keyFor(config.slug), JSON.stringify(next));
      setFresh(next.length - 1);
      return next;
    });
  }, [api.status, api.draft.name, config.slug]);

  const closed = api.status === "closed";
  return (
    <section id="rann-rsvp" className="rr" aria-label={t(UI.rsvp)}>
      <SectionHead
        kicker={t({ en: "Add your mirror", hi: "अपना शीशा जोड़ें" })}
        title={t({ en: "Will you join us?", hi: "क्या आप आएँगे?" })}
        titleLang={langAttrs(lang)}
      />
      <GuestToran names={names} fresh={fresh} />
      <form className="rr-form rann-cloth" onSubmit={api.submit} noValidate {...langAttrs(lang)}>
        <StitchFrame radius={24} />
        {closed ? (
          <p className="rr-closed">{t(UI.rsvpClosed)}</p>
        ) : api.status === "success" ? (
          <div className="rr-done" role="status">
            <p className="rr-done__title">{t(UI.thanks)}</p>
            <p className="rr-done__body">
              {t({
                en: "Your mirror is stitched onto the toran above.",
                hi: "आपका शीशा ऊपर तोरण पर टाँक दिया गया है।",
              })}
            </p>
            <a
              className="rann-btn"
              href={api.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t(UI.confirmWhatsApp)}
            </a>
          </div>
        ) : (
          <>
            <input {...api.honeypot} />
            <label className="rr-field">
              <span className="rr-label">{t(UI.yourName)}</span>
              <input
                className="rr-input"
                name="name"
                autoComplete="name"
                value={api.draft.name}
                onChange={(e) => api.setField("name", e.currentTarget.value)}
                aria-invalid={api.errors.name ? true : undefined}
              />
              {api.errors.name && <span className="rr-error">{api.errors.name}</span>}
            </label>
            <label className="rr-field">
              <span className="rr-label">{t(UI.phone)}</span>
              <input
                className="rr-input"
                name="phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                value={api.draft.phone}
                onChange={(e) => api.setField("phone", e.currentTarget.value)}
              />
            </label>

            <fieldset className="rr-events">
              <legend className="rr-label">
                {t({ en: "Your celebrations", hi: "आपके कार्यक्रम" })}
              </legend>
              {api.events.map((view) => {
                const a = api.draft.answers[view.event.id];
                if (!a) return null;
                const countErr = api.errors[`count:${view.event.id}`];
                const mealErr = api.errors[`meal:${view.event.id}`];
                return (
                  <div
                    key={view.event.id}
                    className="rr-event"
                    data-attending={String(a.attending)}
                  >
                    <div className="rr-event__head">
                      <p className="rr-event__title">{view.title}</p>
                      <p className="rr-event__day">{view.dayLabel}</p>
                    </div>
                    <div className="rr-choice" role="group" aria-label={view.title}>
                      <button
                        type="button"
                        className="rr-chip"
                        aria-pressed={a.attending === true}
                        onClick={() => api.setAnswer(view.event.id, { attending: true })}
                      >
                        {t(UI.attending)}
                      </button>
                      <button
                        type="button"
                        className="rr-chip"
                        aria-pressed={a.attending === false}
                        onClick={() => api.setAnswer(view.event.id, { attending: false })}
                      >
                        {t(UI.declining)}
                      </button>
                    </div>
                    {a.attending && (
                      <div className="rr-detail">
                        <div className="rr-stepper">
                          <span className="rr-label">{t(UI.guests)}</span>
                          <button
                            type="button"
                            className="rr-step"
                            aria-label="−"
                            disabled={a.count <= 1}
                            onClick={() => api.setAnswer(view.event.id, { count: a.count - 1 })}
                          >
                            −
                          </button>
                          <output className="rr-count" aria-live="polite">
                            {a.count}
                          </output>
                          <button
                            type="button"
                            className="rr-step"
                            aria-label="+"
                            disabled={a.count >= api.maxParty}
                            onClick={() => api.setAnswer(view.event.id, { count: a.count + 1 })}
                          >
                            +
                          </button>
                        </div>
                        {countErr && <span className="rr-error">{countErr}</span>}
                        <div className="rr-meals" role="group" aria-label={t(UI.meal)}>
                          {api.meals.map((m) => (
                            <button
                              key={m.id}
                              type="button"
                              className="rr-chip rr-chip--small"
                              aria-pressed={a.meal === m.id}
                              onClick={() => api.setAnswer(view.event.id, { meal: m.id })}
                            >
                              {m.label}
                            </button>
                          ))}
                        </div>
                        {mealErr && <span className="rr-error">{mealErr}</span>}
                      </div>
                    )}
                  </div>
                );
              })}
              {api.errors.events && <span className="rr-error">{api.errors.events}</span>}
            </fieldset>

            <label className="rr-field">
              <span className="rr-label">{t(UI.note)}</span>
              <textarea
                className="rr-input rr-textarea"
                name="note"
                rows={3}
                value={api.draft.note}
                onChange={(e) => api.setField("note", e.currentTarget.value)}
              />
            </label>
            {api.status === "error" && (
              <p className="rr-error" role="alert">
                {api.errorMessage}
              </p>
            )}
            <div className="rr-submit">
              <button
                type="submit"
                className="rann-btn rann-btn--mirror"
                disabled={api.status === "submitting"}
              >
                {t(api.status === "submitting" ? UI.sending : UI.submit)}
              </button>
              <a className="rr-wa" href={api.whatsappUrl} target="_blank" rel="noopener noreferrer">
                {t(UI.confirmWhatsApp)}
              </a>
            </div>
          </>
        )}
      </form>
    </section>
  );
}
