/**
 * Vachan's Spoken Thread Audio & Visual Waveform Controller.
 *
 * Hybrid architecture (per originals/research/tana-bana-vachan/vachan.md):
 * - Primary filament energy: precomputed RMS peaks (`audio.manifest.json`) interpolated against
 *   live playback time — 100% reliable on iOS Safari, Android WhatsApp WebView, and muted mode.
 * - Progressive enhancement: live Web Audio `AnalyserNode` (`getByteTimeDomainData`) when sound
 *   is ON and AudioContext is active, blended smoothly with the precomputed envelope.
 * - Sound-OFF mode ("Enter Quietly" or muted elders): runs a real-time silent visual clock from
 *   0 → clip.duration so timed gold captions and the acoustic filament still play effortlessly.
 */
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
import { useInvite, usePrefersReducedMotion } from "../core";
import {
  AMBIENT_BED,
  getVoiceClip,
  type CaptionCue,
  type VoiceClip,
  type VoiceClipId,
} from "./assets";

export type VoiceKind = "vow" | "elder";

export interface ActivePlayback {
  kind: VoiceKind;
  clipId: VoiceClipId;
  clip: VoiceClip;
  playing: boolean;
  /** Current seconds into the clip (audio clock when unmuted, visual clock when muted). */
  time: number;
  /** Index of the active caption cue, or -1 if between cues / before start. */
  cueIndex: number;
  activeCue: CaptionCue | null;
  ended: boolean;
}

export interface VachanAudioApi {
  opened: boolean;
  muted: boolean;
  /** User chose "Enter Quietly" or toggled mute. */
  toggleMute: () => void;
  /** Start a specific clip ("vow" or "elder"). Pass forceUnmuted=true from the Gate tap. */
  playClip: (kind: VoiceKind, opts?: { restart?: boolean; forceMuted?: boolean }) => void;
  pauseClip: () => void;
  toggleClip: (kind: VoiceKind) => void;
  /** Jump to a specific cue inside a clip (works with sound ON or OFF). */
  seekCue: (kind: VoiceKind, cueIndex: number) => void;
  /** Sample instantaneous 0..1 amplitude for the SVG gold filament (no React re-renders). */
  sampleAmplitude: (kind: VoiceKind) => number;
  playback: ActivePlayback | null;
  /** Called by Gate buttons to unlock audio & start the vow experience. */
  enter: (withSound: boolean) => void;
}

const VachanAudioContext = createContext<VachanAudioApi | null>(null);

export function useVachanAudio(): VachanAudioApi {
  const ctx = useContext(VachanAudioContext);
  if (!ctx) throw new Error("[vachan] useVachanAudio() must be used inside <VachanAudioProvider>");
  return ctx;
}

const MUTE_KEY = "vc-muted:vachan";

function findCueIndex(cues: CaptionCue[], t: number): number {
  for (let i = 0; i < cues.length; i++) {
    if (t >= cues[i].start - 0.12 && t <= cues[i].end + 0.35) return i;
  }
  return -1;
}

function samplePeaks(peaks: number[], time: number, duration: number): number {
  if (peaks.length === 0 || duration <= 0) return 0;
  const f = Math.min(1, Math.max(0, time / duration)) * (peaks.length - 1);
  const i0 = Math.floor(f);
  const i1 = Math.min(peaks.length - 1, i0 + 1);
  const frac = f - i0;
  return peaks[i0] * (1 - frac) + peaks[i1] * frac;
}

export function VachanAudioProvider({
  children,
  onOpen,
}: {
  children: ReactNode;
  onOpen?: () => void;
}) {
  const { lang } = useInvite();
  const reducedMotion = usePrefersReducedMotion();

  const [opened, setOpened] = useState(false);
  const [muted, setMuted] = useState(() => {
    if (typeof localStorage === "undefined") return false;
    return localStorage.getItem(MUTE_KEY) === "1";
  });
  const [activeKind, setActiveKind] = useState<VoiceKind | null>(null);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [cueIndex, setCueIndex] = useState(-1);
  const [displayTime, setDisplayTime] = useState(0);

  const mutedRef = useRef(muted);
  mutedRef.current = muted;
  const playingRef = useRef(playing);
  playingRef.current = playing;
  const activeKindRef = useRef<VoiceKind | null>(activeKind);
  activeKindRef.current = activeKind;
  const langRef = useRef(lang);
  langRef.current = lang;

  // Audio elements & optional Web Audio AnalyserNode
  const voiceElRef = useRef<HTMLAudioElement | null>(null);
  const ambientElRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const timeBufRef = useRef<Uint8Array<ArrayBuffer> | null>(null);

  // Silent visual clock refs (for muted / Enter Quietly playback)
  const silentTimeRef = useRef(0);
  const lastFrameRef = useRef(0);
  const smoothAmpRef = useRef(0);

  const clipIdFor = useCallback((kind: VoiceKind, forLang = langRef.current): VoiceClipId => {
    const l = forLang === "hi" ? "hi" : "en";
    return `${kind}-${l}` as VoiceClipId;
  }, []);

  const ensureVoiceAudio = useCallback((): HTMLAudioElement => {
    if (voiceElRef.current) return voiceElRef.current;
    const el = new Audio();
    el.preload = "none";
    el.crossOrigin = "anonymous";
    voiceElRef.current = el;
    return el;
  }, []);

  /** Attach Web Audio AnalyserNode progressively inside a user gesture; never fail playback. */
  const attachAnalyser = useCallback((el: HTMLAudioElement) => {
    if (analyserRef.current) {
      if (audioCtxRef.current?.state === "suspended") {
        void audioCtxRef.current.resume().catch(() => undefined);
      }
      return;
    }
    try {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const source = ctx.createMediaElementSource(el);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.8;
      source.connect(analyser);
      analyser.connect(ctx.destination);
      audioCtxRef.current = ctx;
      analyserRef.current = analyser;
      timeBufRef.current = new Uint8Array(new ArrayBuffer(analyser.fftSize));
      if (ctx.state === "suspended") void ctx.resume().catch(() => undefined);
    } catch {
      // Fall back silently to precomputed peaks.json if Web Audio is restricted.
    }
  }, []);

  const startAmbientBed = useCallback(() => {
    if (mutedRef.current) return;
    let amb = ambientElRef.current;
    if (!amb) {
      amb = new Audio(AMBIENT_BED.src);
      amb.preload = "none";
      amb.loop = true;
      amb.volume = 0;
      ambientElRef.current = amb;
    }
    amb.muted = false;
    void amb
      .play()
      .then(() => {
        if (!amb) return;
        const t0 = performance.now();
        const ramp = (now: number) => {
          if (!amb || amb.paused || mutedRef.current) return;
          const k = Math.min(1, (now - t0) / 2200);
          amb.volume = 0.22 * k;
          if (k < 1) requestAnimationFrame(ramp);
        };
        requestAnimationFrame(ramp);
      })
      .catch(() => undefined);
  }, []);

  const stopAmbientBed = useCallback(() => {
    const amb = ambientElRef.current;
    if (amb) {
      amb.pause();
      amb.volume = 0;
    }
  }, []);

  const playClip = useCallback(
    (kind: VoiceKind, opts?: { restart?: boolean; forceMuted?: boolean }) => {
      const id = clipIdFor(kind);
      const clip = getVoiceClip(id);
      const isMuted = opts?.forceMuted ?? mutedRef.current;

      setActiveKind(kind);
      activeKindRef.current = kind;
      setEnded(false);

      const el = ensureVoiceAudio();
      const sameSrc = el.src.endsWith(clip.src);
      if (!sameSrc) {
        el.src = clip.src;
        silentTimeRef.current = 0;
      } else if (opts?.restart || silentTimeRef.current >= clip.duration - 0.2) {
        silentTimeRef.current = 0;
        el.currentTime = 0;
      }

      if (isMuted) {
        el.pause();
        stopAmbientBed();
        lastFrameRef.current = performance.now();
        setPlaying(true);
        playingRef.current = true;
        return;
      }

      // Pause ambient drone while voice plays (the voice clips already have a subtle bed mixed in).
      stopAmbientBed();
      attachAnalyser(el);
      el.muted = false;
      el.volume = 0.92;
      if (opts?.restart || el.ended) el.currentTime = 0;
      else if (
        silentTimeRef.current > 0 &&
        Math.abs(el.currentTime - silentTimeRef.current) > 0.6
      ) {
        el.currentTime = Math.min(clip.duration - 0.1, silentTimeRef.current);
      }

      void el
        .play()
        .then(() => {
          setPlaying(true);
          playingRef.current = true;
        })
        .catch(() => {
          // If browser blocks audio playback, seamlessly keep playing visually in muted caption mode.
          lastFrameRef.current = performance.now();
          setMuted(true);
          mutedRef.current = true;
          setPlaying(true);
          playingRef.current = true;
        });
    },
    [attachAnalyser, clipIdFor, ensureVoiceAudio, stopAmbientBed],
  );

  const pauseClip = useCallback(() => {
    voiceElRef.current?.pause();
    setPlaying(false);
    playingRef.current = false;
  }, []);

  const toggleClip = useCallback(
    (kind: VoiceKind) => {
      if (activeKindRef.current === kind && playingRef.current) {
        pauseClip();
      } else {
        playClip(kind, { restart: activeKindRef.current === kind && ended });
      }
    },
    [ended, pauseClip, playClip],
  );

  const seekCue = useCallback(
    (kind: VoiceKind, idx: number) => {
      const clip = getVoiceClip(clipIdFor(kind));
      const cue = clip.cues[idx];
      if (!cue) return;
      silentTimeRef.current = cue.start;
      setDisplayTime(cue.start);
      setCueIndex(idx);
      const el = ensureVoiceAudio();
      if (!el.src.endsWith(clip.src)) el.src = clip.src;
      if (!mutedRef.current) {
        el.currentTime = cue.start;
      }
      playClip(kind, { restart: false });
    },
    [clipIdFor, ensureVoiceAudio, playClip],
  );

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      mutedRef.current = next;
      try {
        localStorage.setItem(MUTE_KEY, next ? "1" : "0");
      } catch {
        // ignore storage errors
      }
      const el = voiceElRef.current;
      if (next) {
        if (el && !el.paused) {
          silentTimeRef.current = el.currentTime;
          el.pause();
        }
        stopAmbientBed();
        lastFrameRef.current = performance.now();
      } else {
        // Switching sound ON: resume active voice clip if currently playing, else start subtle ambient bed.
        const kind = activeKindRef.current;
        if (kind && playingRef.current) {
          const clip = getVoiceClip(clipIdFor(kind));
          const audio = ensureVoiceAudio();
          if (!audio.src.endsWith(clip.src)) audio.src = clip.src;
          attachAnalyser(audio);
          audio.muted = false;
          audio.volume = 0.92;
          audio.currentTime = Math.min(clip.duration - 0.1, silentTimeRef.current);
          void audio.play().catch(() => undefined);
        } else if (opened) {
          startAmbientBed();
        }
      }
      return next;
    });
  }, [attachAnalyser, clipIdFor, ensureVoiceAudio, opened, startAmbientBed, stopAmbientBed]);

  const enter = useCallback(
    (withSound: boolean) => {
      if (opened) return;
      const nextMuted = !withSound;
      setMuted(nextMuted);
      mutedRef.current = nextMuted;
      try {
        localStorage.setItem(MUTE_KEY, nextMuted ? "1" : "0");
      } catch {
        // ignore
      }
      setOpened(true);
      onOpen?.();
      // Begin the spoken vow inside the gesture (with slight dramatic breath handled by clip's 0.75s lead-in).
      playClip("vow", { restart: true, forceMuted: nextMuted });
    },
    [onOpen, opened, playClip],
  );

  // When language switches while open, keep the active clip synced to the new language.
  useEffect(() => {
    if (!opened || !activeKindRef.current) return;
    const kind = activeKindRef.current;
    const clip = getVoiceClip(clipIdFor(kind, lang));
    const el = voiceElRef.current;
    if (el && !el.src.endsWith(clip.src)) {
      const wasPlaying = playingRef.current;
      el.pause();
      el.src = clip.src;
      silentTimeRef.current = 0;
      setDisplayTime(0);
      setCueIndex(-1);
      setEnded(false);
      if (wasPlaying) {
        playClip(kind, { restart: true });
      }
    }
  }, [clipIdFor, lang, opened, playClip]);

  // Lightweight 15 fps caption & clock sync loop while playing (zero wasted renders).
  useEffect(() => {
    if (!playing || !activeKind) return;
    const clip = getVoiceClip(clipIdFor(activeKind, lang));
    let rafId = 0;
    let lastTick = 0;
    let lastCue = -99;
    lastFrameRef.current = performance.now();

    const step = (now: number) => {
      rafId = requestAnimationFrame(step);
      if (now - lastTick < 66) return; // ~15 fps cue polling
      const dt = Math.min(0.25, (now - lastFrameRef.current) / 1000);
      lastFrameRef.current = now;
      lastTick = now;

      let t = silentTimeRef.current;
      const el = voiceElRef.current;
      if (!mutedRef.current && el && !el.paused && Number.isFinite(el.currentTime)) {
        t = el.currentTime;
        silentTimeRef.current = t;
      } else {
        t = silentTimeRef.current + dt;
        silentTimeRef.current = t;
      }

      if (t >= clip.duration || (!mutedRef.current && el?.ended)) {
        setPlaying(false);
        playingRef.current = false;
        setEnded(true);
        setCueIndex(-1);
        setDisplayTime(clip.duration);
        if (!mutedRef.current && activeKind === "vow") {
          startAmbientBed();
        }
        return;
      }

      const idx = findCueIndex(clip.cues, t);
      if (idx !== lastCue) {
        lastCue = idx;
        setCueIndex(idx);
      }
      setDisplayTime(t);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [activeKind, clipIdFor, lang, playing, startAmbientBed]);

  // Pause audio if browser tab is backgrounded.
  useEffect(() => {
    const onVis = () => {
      if (document.hidden) {
        voiceElRef.current?.pause();
        ambientElRef.current?.pause();
      } else if (opened && !mutedRef.current && playingRef.current) {
        void voiceElRef.current?.play().catch(() => undefined);
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [opened]);

  useEffect(
    () => () => {
      voiceElRef.current?.pause();
      ambientElRef.current?.pause();
      void audioCtxRef.current?.close().catch(() => undefined);
    },
    [],
  );

  /** Sample 0..1 filament energy without triggering React re-renders. */
  const sampleAmplitude = useCallback(
    (kind: VoiceKind): number => {
      if (reducedMotion) return 0;
      const isThisActive = activeKindRef.current === kind && playingRef.current;
      if (!isThisActive) {
        smoothAmpRef.current *= 0.88;
        return smoothAmpRef.current;
      }
      const clip = getVoiceClip(clipIdFor(kind, langRef.current));
      const t =
        !mutedRef.current && voiceElRef.current && !voiceElRef.current.paused
          ? voiceElRef.current.currentTime
          : silentTimeRef.current;

      let target = samplePeaks(clip.peaks, t, clip.duration);

      // Blend live Web Audio AnalyserNode energy when available & active
      const analyser = analyserRef.current;
      const buf = timeBufRef.current;
      if (!mutedRef.current && analyser && buf && audioCtxRef.current?.state === "running") {
        analyser.getByteTimeDomainData(buf);
        let sum = 0;
        for (let i = 0; i < buf.length; i++) {
          const v = (buf[i] - 128) / 128;
          sum += v * v;
        }
        const liveRms = Math.min(1, Math.sqrt(sum / buf.length) * 3.4);
        if (liveRms > 0.015) {
          target = liveRms * 0.65 + target * 0.35;
        }
      }

      smoothAmpRef.current += (target - smoothAmpRef.current) * 0.24;
      return smoothAmpRef.current;
    },
    [clipIdFor, reducedMotion],
  );

  const playback = useMemo<ActivePlayback | null>(() => {
    if (!activeKind) return null;
    const clipId = clipIdFor(activeKind, lang);
    const clip = getVoiceClip(clipId);
    return {
      kind: activeKind,
      clipId,
      clip,
      playing,
      time: displayTime,
      cueIndex,
      activeCue: cueIndex >= 0 ? (clip.cues[cueIndex] ?? null) : null,
      ended,
    };
  }, [activeKind, clipIdFor, cueIndex, displayTime, ended, lang, playing]);

  const api = useMemo<VachanAudioApi>(
    () => ({
      opened,
      muted,
      toggleMute,
      playClip,
      pauseClip,
      toggleClip,
      seekCue,
      sampleAmplitude,
      playback,
      enter,
    }),
    [
      opened,
      muted,
      toggleMute,
      playClip,
      pauseClip,
      toggleClip,
      seekCue,
      sampleAmplitude,
      playback,
      enter,
    ],
  );

  return <VachanAudioContext.Provider value={api}>{children}</VachanAudioContext.Provider>;
}
