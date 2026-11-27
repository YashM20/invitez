import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useInvite } from "../context";
import { t, UI } from "../i18n";

export interface AudioGateApi {
  /** The guest has tapped "open". */
  opened: boolean;
  /** Opens the invite and starts the music with a fade. Must run inside a tap/click handler. */
  open: () => void;
  muted: boolean;
  toggleMute: () => void;
  /** False when the config has no `music`; mute controls should then hide. */
  hasMusic: boolean;
}

const AudioGateContext = createContext<AudioGateApi | null>(null);

/** The gate state from anywhere inside `<AudioGate>` (e.g. a mute pill in the template header). */
export function useAudioGate(): AudioGateApi {
  const ctx = useContext(AudioGateContext);
  if (!ctx) throw new Error("[originals] useAudioGate() must be used inside <AudioGate>");
  return ctx;
}

export interface AudioGateProps {
  /** The invite itself; mounted under the gate from the start (so the hero can preload/paint). */
  children: ReactNode;
  /** The tap-to-open overlay, shown until `opened`. Call `api.open` from its button. */
  gate: (api: AudioGateApi) => ReactNode;
  /**
   * Persistent mute control, shown after opening when there is music. Default: a plain button
   * with `aria-pressed`. Pass `null` to render your own via `useAudioGate()`.
   */
  muteButton?: ((api: AudioGateApi) => ReactNode) | null;
  /** Called after open (start the intro timeline here). */
  onOpen?: () => void;
  className?: string;
}

const muteKey = (slug: string) => `oc-muted:${slug}`;

/** `HTMLMediaElement.volume` throws outside [0, 1]. */
export function clampVolume(v: number): number {
  return Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0;
}

/** Linear fade-in: the volume `elapsedMs` into a `fadeMs` ramp towards `target`, always in [0, 1]. */
export function fadeVolume(elapsedMs: number, fadeMs: number, target: number): number {
  const k = fadeMs <= 0 ? 1 : Math.min(1, Math.max(0, elapsedMs / fadeMs));
  return clampVolume(target * k);
}

/**
 * Tap-to-open gate that unlocks audio (unmuted autoplay is impossible on a first visit). Music is
 * created with `preload="none"` and started inside the tap handler, fading in to `music.volume`.
 * The mute choice is remembered per couple in localStorage.
 */
export function AudioGate({ children, gate, muteButton, onOpen, className }: AudioGateProps) {
  const { config, lang } = useInvite();
  const music = config.music;
  const [opened, setOpened] = useState(false);
  const [muted, setMuted] = useState(() => {
    if (typeof localStorage === "undefined") return false;
    return localStorage.getItem(muteKey(config.slug)) === "1";
  });
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRef = useRef(0);

  const open = useCallback(() => {
    if (opened) return;
    setOpened(true);
    if (music) {
      const audio = audioRef.current ?? new Audio();
      audioRef.current = audio;
      audio.preload = "none";
      audio.loop = true;
      audio.src = music.src;
      audio.muted = muted;
      audio.volume = 0;
      const target = music.volume ?? 0.6;
      const fadeMs = music.fadeMs ?? 1500;
      audio.play().then(
        () => {
          // rAF timestamps are frame-start times and can be earlier than t0, so clamp: a
          // negative or > 1 volume throws IndexSizeError.
          const t0 = performance.now();
          const step = (now: number) => {
            const v = fadeVolume(now - t0, fadeMs, target);
            audio.volume = v;
            if (v < clampVolume(target)) fadeRef.current = requestAnimationFrame(step);
          };
          fadeRef.current = requestAnimationFrame(step);
        },
        (err: unknown) => {
          // Autoplay refused despite the gesture (e.g. iOS silent switch): keep the invite open,
          // show the control as muted so one more tap retries, and report it.
          console.error("[originals] music failed to start", err);
          setMuted(true);
        },
      );
    }
    onOpen?.();
  }, [opened, music, muted, onOpen]);

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      localStorage.setItem(muteKey(config.slug), next ? "1" : "0");
      const audio = audioRef.current;
      if (audio) {
        audio.muted = next;
        if (!next && audio.paused) {
          audio.volume = clampVolume(music?.volume ?? 0.6);
          void audio
            .play()
            .catch((err: unknown) => console.error("[originals] music play failed", err));
        }
      }
      return next;
    });
  }, [config.slug, music]);

  useEffect(
    () => () => {
      cancelAnimationFrame(fadeRef.current);
      audioRef.current?.pause();
    },
    [],
  );

  // Pause while the tab is hidden; resume on return.
  useEffect(() => {
    const onVisibility = () => {
      const audio = audioRef.current;
      if (!audio || !opened) return;
      if (document.hidden) audio.pause();
      else if (!muted) void audio.play().catch(() => undefined);
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [opened, muted]);

  const api = useMemo<AudioGateApi>(
    () => ({ opened, open, muted, toggleMute, hasMusic: Boolean(music) }),
    [opened, open, muted, toggleMute, music],
  );

  return (
    <AudioGateContext.Provider value={api}>
      <div className={className} data-opened={opened ? "" : undefined}>
        {children}
        {!opened && gate(api)}
        {opened &&
          api.hasMusic &&
          muteButton !== null &&
          (muteButton ? (
            muteButton(api)
          ) : (
            <button type="button" aria-pressed={!muted} onClick={toggleMute}>
              {t(muted ? UI.unmute : UI.mute, lang)}
            </button>
          ))}
      </div>
    </AudioGateContext.Provider>
  );
}
