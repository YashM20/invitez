/**
 * Section 8 · Stand as Our Witness (Smart RSVP + Written Blessing + Optional Mock Voice Blessing)
 * & The Gold-on-Emerald Witness Keepsake Card (with live PNG save + all-events .ics bundle).
 */
import { useCallback, useEffect, useRef, useState } from "react";
import {
  buildIcs,
  calendarData,
  downloadIcs,
  langAttrs,
  MEAL_LABELS,
  Reveal,
  RsvpForm,
  UI,
  useInvite,
  type RsvpFormApi,
} from "../core";
import { VC } from "./copy";

/** Render a crisp 1080×1350 emerald-and-gold PNG keepsake on demand (no extra runtime library). */
function exportKeepsakePng(params: {
  coupleNames: string;
  monogram: string;
  dateCity: string;
  guestName: string;
  events: string[];
  blessing: string;
  slug: string;
}) {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Emerald-obsidian radial silk ground
  const bg = ctx.createRadialGradient(540, 360, 80, 540, 675, 860);
  bg.addColorStop(0, "#17302B");
  bg.addColorStop(0.55, "#0C1816");
  bg.addColorStop(1, "#07100E");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1080, 1350);

  // Double gold hairline border
  ctx.strokeStyle = "rgba(217, 178, 98, 0.58)";
  ctx.lineWidth = 2;
  ctx.strokeRect(48, 48, 984, 1254);
  ctx.strokeStyle = "rgba(217, 178, 98, 0.25)";
  ctx.lineWidth = 1;
  ctx.strokeRect(66, 66, 948, 1218);

  // Top & bottom vertical gold thread accents
  ctx.strokeStyle = "#D9B262";
  ctx.beginPath();
  ctx.moveTo(540, 66);
  ctx.lineTo(540, 146);
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.fillStyle = "#E6C67A";
  ctx.font = "500 22px 'Plus Jakarta Sans', Georgia, serif";
  ctx.fillText("OFFICIAL WITNESS KEEPSAKE", 540, 200);

  // Couple monogram & names
  ctx.fillStyle = "#F0D9A3";
  ctx.font = "italic 400 72px 'Playfair Display', Georgia, serif";
  ctx.fillText(params.coupleNames, 540, 305);

  ctx.fillStyle = "#A3B2AB";
  ctx.font = "400 24px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(params.dateCity, 540, 362);

  // Gold horizontal divider with center knot
  ctx.strokeStyle = "rgba(217, 178, 98, 0.45)";
  ctx.beginPath();
  ctx.moveTo(220, 425);
  ctx.lineTo(860, 425);
  ctx.stroke();
  ctx.fillStyle = "#F0D9A3";
  ctx.beginPath();
  ctx.arc(540, 425, 6, 0, Math.PI * 2);
  ctx.fill();

  // Guest witness name
  ctx.fillStyle = "#E6C67A";
  ctx.font = "500 22px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText("WITNESS TO OUR PROMISE", 540, 505);

  ctx.fillStyle = "#F4EDE1";
  ctx.font = "400 54px 'Playfair Display', Georgia, serif";
  ctx.fillText(params.guestName, 540, 582);

  // Confirmed celebrations
  let y = 675;
  ctx.fillStyle = "#E6C67A";
  ctx.font = "500 21px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText("CONFIRMED CELEBRATIONS", 540, y);
  y += 48;
  ctx.fillStyle = "#F4EDE1";
  ctx.font = "400 26px 'Plus Jakarta Sans', sans-serif";
  const shown = params.events.length > 0 ? params.events : ["Sending blessings from afar"];
  for (const line of shown.slice(0, 5)) {
    ctx.fillText(line, 540, y);
    y += 42;
  }

  // Personal written blessing (wrapped cleanly)
  if (params.blessing.trim()) {
    y = Math.max(y + 42, 960);
    ctx.fillStyle = "#E6C67A";
    ctx.font = "500 21px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("INSCRIBED BLESSING", 540, y);
    y += 50;
    ctx.fillStyle = "#F0D9A3";
    ctx.font = "italic 400 32px 'Playfair Display', Georgia, serif";
    const words = `“${params.blessing.trim()}”`.split(/\s+/);
    let line = "";
    for (const w of words) {
      const next = line ? `${line} ${w}` : w;
      if (ctx.measureText(next).width > 760) {
        ctx.fillText(line, 540, y);
        line = w;
        y += 44;
      } else {
        line = next;
      }
    }
    if (line) ctx.fillText(line, 540, y);
  }

  // Footer monogram seal
  ctx.fillStyle = "rgba(217, 178, 98, 0.72)";
  ctx.font = "400 28px 'Playfair Display', Georgia, serif";
  ctx.fillText(params.monogram, 540, 1235);

  const a = document.createElement("a");
  a.download = `${params.slug}-witness-keepsake.png`;
  a.href = canvas.toDataURL("image/png");
  a.click();
}

/** Optional browser-local voice blessing recorder (mock mode only — never uploaded). */
function MockVoiceBlessing({
  attachedUrl,
  onAttach,
}: {
  attachedUrl: string | null;
  onAttach: (url: string | null) => void;
}) {
  const { t, lang } = useInvite();
  const [recording, setRecording] = useState(false);
  const [error, setError] = useState(false);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);

  const stop = useCallback(() => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    recorderRef.current?.stop();
    setRecording(false);
  }, []);

  const start = useCallback(async () => {
    setError(false);
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setError(true);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      chunksRef.current = [];
      rec.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      rec.onstop = () => {
        stream.getTracks().forEach((tr) => tr.stop());
        if (chunksRef.current.length > 0) {
          const blob = new Blob(chunksRef.current, { type: rec.mimeType || "audio/webm" });
          onAttach(URL.createObjectURL(blob));
        }
      };
      recorderRef.current = rec;
      rec.start();
      setRecording(true);
      // Cap mock voice blessing at 10 seconds
      timerRef.current = window.setTimeout(stop, 10_000);
    } catch {
      setError(true);
      setRecording(false);
    }
  }, [onAttach, stop]);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      recorderRef.current?.stop();
    },
    [],
  );

  return (
    <div className="vc-voice-mock" {...langAttrs(lang)}>
      <div className="vc-voice-mock__head">
        <span className="vc-voice-mock__title">{t(VC.voiceBlessingTitle)}</span>
        <span className="vc-voice-mock__hint">{t(VC.voiceBlessingHint)}</span>
      </div>
      <div className="vc-voice-mock__controls">
        {!attachedUrl ? (
          <button
            type="button"
            className={recording ? "vc-btn vc-btn--gold" : "vc-btn vc-btn--quiet vc-btn--compact"}
            onClick={recording ? stop : () => void start()}
            aria-pressed={recording}
          >
            {recording ? t(VC.recordStop) : t(VC.recordStart)}
          </button>
        ) : (
          <div className="vc-voice-mock__attached">
            <span className="vc-voice-mock__ok">{t(VC.recordRecorded)}</span>
            <audio controls src={attachedUrl} className="vc-voice-mock__player" />
            <button
              type="button"
              className="vc-btn vc-btn--quiet vc-btn--compact"
              onClick={() => onAttach(null)}
            >
              {t(VC.recordClear)}
            </button>
          </div>
        )}
      </div>
      {error && <p className="vc-voice-mock__err">{t(VC.recordUnavailable)}</p>}
    </div>
  );
}

function KeepsakeCard({
  api,
  sealed,
  voiceUrl,
}: {
  api: RsvpFormApi;
  sealed: boolean;
  voiceUrl: string | null;
}) {
  const { config, t, lang, guest, greeting } = useInvite();
  const confirmed = api.events.filter((v) => api.draft.answers[v.event.id]?.attending);
  const holder = api.draft.name.trim() || guest?.name || greeting;
  const blessing = api.draft.note.trim();
  const coupleNames = `${t(config.partnerA.firstName)} ${lang === "hi" ? "और" : "&"} ${t(config.partnerB.firstName)}`;
  const datePart = config.dateLine ? t(config.dateLine) : "";
  const cityPart = t(config.city);

  const downloadBundle = () => {
    const url = config.sharing.canonicalUrl ?? window.location.href.split("?")[0];
    downloadIcs(
      `${config.slug}-witness-events`,
      buildIcs(confirmed.map((v) => calendarData(config, v.event, lang, url))),
    );
  };

  const savePng = () =>
    exportKeepsakePng({
      coupleNames: `${config.partnerA.firstName.en} & ${config.partnerB.firstName.en}`,
      monogram: config.monogram,
      dateCity: `${config.dateLine?.en ?? ""} · ${config.city.en}`,
      guestName: holder,
      events: confirmed.map((v) => `${v.title} · ${v.dayLabel}`),
      blessing,
      slug: config.slug,
    });

  return (
    <Reveal effect="rise" id="vc-keepsake" className="vc-keepsake-wrap">
      <div
        className={sealed ? "vc-keepsake vc-buti-surface is-sealed" : "vc-keepsake vc-buti-surface"}
        role={sealed ? "status" : undefined}
        {...langAttrs(lang)}
      >
        <div className="vc-keepsake__inner">
          <span className="vc-keepsake__thread" aria-hidden="true" />
          <p className="vc-keepsake__badge">{t(VC.keepsakeBadge)}</p>
          <h3 className="vc-keepsake__couple">
            <span className="vc-gold-foil">{coupleNames}</span>
          </h3>
          <p className="vc-keepsake__date">
            <span className="vc-nowrap">{datePart}</span>
            <span className="vc-dot" aria-hidden="true" />
            <span className="vc-nowrap">{cityPart}</span>
          </p>

          <div className="vc-keepsake__rule" aria-hidden="true">
            <span />
            <i />
            <span />
          </div>

          <p className="vc-keepsake__sub">{t(VC.keepsakeSubtitle)}</p>
          <p className="vc-keepsake__holder">
            <span className="vc-gold-foil">{holder}</span>
          </p>

          <div className="vc-keepsake__section">
            <p className="vc-keepsake__label">{t(VC.keepsakeEventsLabel)}</p>
            {confirmed.length > 0 ? (
              <ul className="vc-keepsake__events">
                {confirmed.map((v) => (
                  <li key={v.event.id}>
                    <strong>{v.title}</strong>
                    <span>{v.dayLabel}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="vc-keepsake__empty">
                {sealed ? t(VC.keepsakeNoEvents) : t(VC.keepsakePreviewEvents)}
              </p>
            )}
          </div>

          {blessing && (
            <div className="vc-keepsake__section">
              <p className="vc-keepsake__label">{t(VC.keepsakeBlessingLabel)}</p>
              <blockquote className="vc-keepsake__blessing">“{blessing}”</blockquote>
            </div>
          )}

          {voiceUrl && (
            <div className="vc-keepsake__section">
              <p className="vc-keepsake__label">{t(VC.recordRecorded)}</p>
              <audio controls src={voiceUrl} className="vc-voice-mock__player" />
            </div>
          )}

          <div className="vc-keepsake__actions">
            <button type="button" className="vc-btn vc-btn--gold" onClick={savePng}>
              {t(VC.downloadCard)}
            </button>
            {confirmed.length > 0 && (
              <button type="button" className="vc-btn vc-btn--subtle" onClick={downloadBundle}>
                {t(VC.addAllIcs)}
              </button>
            )}
            <a
              className="vc-btn vc-btn--quiet vc-btn--compact"
              href={api.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t(UI.confirmWhatsApp)}
            </a>
          </div>

          {!sealed && <p className="vc-keepsake__hint">{t(VC.previewCardHint)}</p>}
          {sealed && api.mock && <p className="vc-keepsake__hint">{t(VC.mockNotice)}</p>}
          <p className="vc-keepsake__monogram" aria-hidden="true">
            {config.monogram}
          </p>
        </div>
      </div>
    </Reveal>
  );
}

function Ledger({ api }: { api: RsvpFormApi }) {
  const { t, lang, guest } = useInvite();
  const [voiceUrl, setVoiceUrl] = useState<string | null>(null);

  useEffect(
    () => () => {
      if (voiceUrl) URL.revokeObjectURL(voiceUrl);
    },
    [voiceUrl],
  );

  if (api.status === "closed") {
    return (
      <div className="vc-silk-card vc-rsvp__closed" {...langAttrs(lang)}>
        <p>{t(UI.rsvpClosed)}</p>
      </div>
    );
  }

  const sealed = api.status === "success";

  return (
    <div className="vc-rsvp__stack">
      {!sealed && (
        <Reveal effect="rise" className="vc-rsvp__folio vc-silk-card">
          <form className="vc-form" onSubmit={api.submit} noValidate {...langAttrs(lang)}>
            <input {...api.honeypot} />

            <div className="vc-form__row">
              <label className="vc-field">
                <span className="vc-field__label">{t(UI.yourName)}</span>
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  className="vc-input"
                  value={api.draft.name}
                  placeholder={guest?.name ?? t(UI.yourName)}
                  onChange={(e) => api.setField("name", e.currentTarget.value)}
                  aria-invalid={api.errors.name ? true : undefined}
                />
                {api.errors.name && <span className="vc-err">{api.errors.name}</span>}
              </label>

              <label className="vc-field">
                <span className="vc-field__label">{t(UI.phone)}</span>
                <input
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  inputMode="tel"
                  className="vc-input"
                  value={api.draft.phone}
                  onChange={(e) => api.setField("phone", e.currentTarget.value)}
                />
              </label>
            </div>

            <div className="vc-form__events">
              {api.events.map((v) => {
                const id = v.event.id;
                const ans = api.draft.answers[id];
                const attending = ans?.attending === true;
                return (
                  <div key={id} className={attending ? "vc-rsvp-event is-in" : "vc-rsvp-event"}>
                    <div className="vc-rsvp-event__info">
                      <strong className="vc-rsvp-event__title">{v.title}</strong>
                      <span className="vc-rsvp-event__when">
                        <span className="vc-nowrap">{v.dayLabel}</span>
                        <span className="vc-dot" aria-hidden="true" />
                        <span className="vc-nowrap">{v.timeLabel}</span>
                      </span>
                    </div>

                    <div className="vc-seg" role="radiogroup" aria-label={`${v.title} attendance`}>
                      <button
                        type="button"
                        role="radio"
                        aria-checked={ans?.attending === true}
                        className="vc-seg__btn"
                        onClick={() =>
                          api.setAnswer(id, {
                            attending: true,
                            count: Math.max(1, ans?.count ?? 1),
                          })
                        }
                      >
                        {t(VC.attending)}
                      </button>
                      <button
                        type="button"
                        role="radio"
                        aria-checked={ans?.attending === false}
                        className="vc-seg__btn"
                        onClick={() => api.setAnswer(id, { attending: false })}
                      >
                        {t(VC.declining)}
                      </button>
                    </div>

                    {attending && (
                      <div className="vc-rsvp-event__details">
                        <label className="vc-mini-field">
                          <span>{t(UI.guests)}</span>
                          <select
                            className="vc-select"
                            value={ans.count}
                            onChange={(e) =>
                              api.setAnswer(id, { count: Number(e.currentTarget.value) })
                            }
                          >
                            {Array.from({ length: api.maxParty }, (_, k) => (
                              <option key={k + 1} value={k + 1}>
                                {k + 1}
                              </option>
                            ))}
                          </select>
                        </label>

                        <label className="vc-mini-field">
                          <span>{t(UI.meal)}</span>
                          <select
                            className="vc-select"
                            value={ans.meal ?? ""}
                            onChange={(e) =>
                              api.setAnswer(id, {
                                meal: e.currentTarget.value as (typeof api.meals)[number]["id"],
                              })
                            }
                          >
                            <option value="">—</option>
                            {api.meals.map((m) => (
                              <option key={m.id} value={m.id}>
                                {m.label || t(MEAL_LABELS[m.id])}
                              </option>
                            ))}
                          </select>
                        </label>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            {api.errors.events && <p className="vc-err">{api.errors.events}</p>}

            <label className="vc-field">
              <span className="vc-field__label">{t(VC.blessingLabel)}</span>
              <textarea
                rows={2}
                className="vc-input vc-textarea"
                placeholder={t(VC.blessingPlaceholder)}
                value={api.draft.note}
                onChange={(e) => api.setField("note", e.currentTarget.value)}
              />
            </label>

            {api.mock && <MockVoiceBlessing attachedUrl={voiceUrl} onAttach={setVoiceUrl} />}

            <div className="vc-form__submit">
              <button
                type="submit"
                className="vc-btn vc-btn--gold"
                disabled={api.status === "submitting"}
              >
                {api.status === "submitting" ? t(UI.sending) : t(VC.submitWitness)}
              </button>
              <a
                className="vc-btn vc-btn--quiet"
                href={api.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t(VC.elderWhatsapp)}
              </a>
            </div>

            {api.status === "error" && (
              <p className="vc-err" role="alert">
                {api.errorMessage ?? t(UI.errSend)}
              </p>
            )}
          </form>
        </Reveal>
      )}

      <KeepsakeCard api={api} sealed={sealed} voiceUrl={voiceUrl} />
    </div>
  );
}

export function WitnessRsvp() {
  const { t, lang } = useInvite();
  return (
    <section id="vc-rsvp" className="vc-section vc-rsvp" aria-labelledby="vc-rsvp-h">
      <div className="vc-wrap">
        <Reveal effect="fade" className="vc-head">
          <p className="vc-eyebrow" {...langAttrs(lang)}>
            {t(VC.rsvpEyebrow)}
          </p>
          <h2 id="vc-rsvp-h" className="vc-heading" {...langAttrs(lang)}>
            <span className="vc-gold-foil">{t(VC.rsvpHeading)}</span>
          </h2>
          <p className="vc-lead" {...langAttrs(lang)}>
            {t(VC.rsvpLead)}
          </p>
        </Reveal>

        <RsvpForm>{(api) => <Ledger api={api} />}</RsvpForm>
      </div>
    </section>
  );
}
