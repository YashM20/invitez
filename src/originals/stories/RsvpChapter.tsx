/**
 * Chapter 12 · Personalised RSVP Finale & Colophon.
 * The signature screen-recorded moment: the motion settles onto a warm couple portrait,
 * and an editorial card rises from the lower third bearing the guest household's name
 * from `?g=<token>` with one-tap RSVP sheet & WhatsApp fallback.
 */
import { fill, langAttrs, useInvite, type RsvpFormApi } from "../core";
import { StoryPhoto } from "./assets";
import { householdTitle, ST } from "./copy";

export interface RsvpChapterProps {
  photo: string;
  active: boolean;
  rsvp: RsvpFormApi;
  onOpenRsvp: () => void;
}

export function RsvpChapter({ photo, active, rsvp, onOpenRsvp }: RsvpChapterProps) {
  const { config, events, guest, lang, t } = useInvite();
  const household = householdTitle(guest, lang);
  const count = events.length;
  const reservedLine =
    count === 1 ? t(ST.oneEventReserved) : fill(t(ST.eventsReserved), { n: count });
  const confirmed = rsvp.status === "success";

  return (
    <article
      className={active ? "st-chapter st-finale is-active" : "st-chapter st-finale"}
      aria-label={t(ST.chRsvp)}
      {...langAttrs(lang)}
    >
      <div className="st-media">
        <StoryPhoto name={photo} className="st-media-img st-media-img--still" />
      </div>
      <div className="st-scrim st-scrim--finale" aria-hidden="true" />

      <div className="st-finale__inner">
        <div className="st-finale__card st-rise">
          <p className="st-eyebrow">{t(ST.youreInvited)}</p>
          <h2 className="st-finale__household">{household}</h2>
          <p className="st-finale__sub">
            {reservedLine} <span className="st-finale__nowrap">{t(ST.confirmIn)}</span>
          </p>

          <div className="st-finale__actions" data-interactive="true">
            <button
              type="button"
              className="st-btn st-btn--primary st-btn--full"
              onClick={onOpenRsvp}
            >
              {confirmed ? t(ST.rsvpConfirmedCta) : t(ST.confirmRsvp)}
            </button>
            <a
              className="st-btn st-btn--ghost st-btn--full"
              href={rsvp.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t(ST.whatsappFallback)}
            </a>
          </div>

          <p className="st-finale__signoff">{t(config.copy.signOff)}</p>
        </div>

        <footer className="st-colophon">
          {config.gifting && <p className="st-colophon__gift">{t(ST.noBoxedGifts)}</p>}
          <p className="st-colophon__hosts">{config.families.map((f) => t(f.name)).join(" · ")}</p>
          <p className="st-colophon__credit">
            {t(ST.musicCredit)} · {t(ST.visualsCredit)}
          </p>
        </footer>
      </div>
    </article>
  );
}
