/**
 * `/o/core`: an unstyled reference page that mounts every core section with the demo couple.
 * For template authors and for checking core behaviour; not a template.
 */
import {
  AddToCalendar,
  AudioGate,
  Countdown,
  EventList,
  Gallery,
  LangToggle,
  LoopZone,
  RsvpForm,
  Reveal,
  formatDateSpan,
  langAttrs,
  useInvite,
} from "./index";

export default function CoreDemoPage() {
  const { config, t, lang, greeting, events, guest, invalidToken } = useInvite();
  return (
    <AudioGate
      gate={({ open }) => (
        <div
          style={{
            position: "fixed",
            inset: 0,
            display: "grid",
            placeItems: "center",
            background: "#000c",
          }}
        >
          <button type="button" onClick={open} style={{ padding: "12px 20px" }}>
            Open the invitation
          </button>
        </div>
      )}
    >
      <main
        {...langAttrs(lang)}
        style={{ maxWidth: 720, margin: "0 auto", padding: 24, fontFamily: "system-ui" }}
      >
        <LangToggle />
        <h1>
          {t(config.partnerA.firstName)} & {t(config.partnerB.firstName)}
        </h1>
        <p>{formatDateSpan(config, events, lang)}</p>
        <p data-testid="greeting">{greeting}</p>
        <p style={{ opacity: 0.6 }}>
          guest: {guest ? `${guest.id} (${guest.source}, ${guest.seats} seats)` : "anonymous"}
          {invalidToken && ` · invalid token "${invalidToken}"`}
        </p>
        <Countdown classNames={{ unit: "unit" }} />
        <Reveal as="section" effect="rise">
          <h2>Events ({events.length})</h2>
          <EventList />
        </Reveal>
        {events[0] && (
          <Reveal as="section" effect="fade">
            <h2>Custom render prop</h2>
            <AddToCalendar event={events[0]}>
              {({ googleUrl }) => <a href={googleUrl}>Google link for {t(events[0].title)}</a>}
            </AddToCalendar>
          </Reveal>
        )}
        <LoopZone>
          <p>Loops in here pause off-screen.</p>
        </LoopZone>
        <Reveal as="section">
          <h2>RSVP</h2>
          <RsvpForm />
        </Reveal>
        <Gallery />
      </main>
    </AudioGate>
  );
}
