/**
 * Rann hero: dusk over the white Rann, told in embroidery.
 *
 * Five depth bands (sky, moon, far salt + bhungas, near salt crust, foreground toran) inside a
 * sticky stage that scrolls for ~1.8 viewports. Intro, 5.5 s: sky + moon (0) → dupatta curtain parts
 * sideways (300 ms) → names (1.4 s; Latin stitched per letter, Devanagari as a whole line) → toran
 * drops (2.2 s) → the mirror wave (~3.3 s, 25 ms stagger rippling from the centre). Then the
 * mirrors glint under the pointer/finger and at random. Everything animates transform/opacity
 * only, loops pause off-screen, and reduced motion gets a short fade with no loops.
 */
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { preload } from "react-dom";
import {
  formatDateSpan,
  langAttrs,
  useAudioGate,
  useInvite,
  useLoopPause,
  usePrefersReducedMotion,
  UI,
} from "../core";
import { Art, asset, type Mirror } from "./assets";

const STAGGER_MS = 25;
const WAVE_AT_MS = 3300;

/** One stitched name line: per-letter stroke draw, then fill (Latin only). */
function StitchedName({ text, delay, label }: { text: string; delay: number; label?: string }) {
  const ref = useRef<SVGTextElement>(null);
  const outlineRef = useRef<SVGTextElement>(null);
  const letters = Array.from(text);

  // Long names: squeeze into the box instead of overflowing (no layout shift: the box is fixed).
  useEffect(() => {
    let alive = true;
    void document.fonts.ready.then(() => {
      const el = ref.current;
      if (!alive || !el) return;
      const len = el.getComputedTextLength();
      for (const t of [el, outlineRef.current]) {
        if (!t) continue;
        if (len > 960) {
          t.setAttribute("textLength", "960");
          t.setAttribute("lengthAdjust", "spacingAndGlyphs");
        } else {
          t.removeAttribute("textLength");
        }
      }
    });
    return () => {
      alive = false;
    };
  }, [text]);

  const spans = (cls: string) =>
    letters.map((ch, i) => (
      <tspan key={i} className={cls} style={{ "--i": i, "--d": `${delay}ms` } as CSSProperties}>
        {ch}
      </tspan>
    ));

  return (
    <svg className="rh-name" viewBox="0 0 1000 200" role="img" aria-label={label ?? text}>
      <text ref={outlineRef} x="500" y="158" textAnchor="middle" className="rh-name__outline">
        {spans("rh-l rh-l--o")}
      </text>
      <text ref={ref} x="500" y="158" textAnchor="middle" className="rh-name__fill">
        {spans("rh-l rh-l--f")}
      </text>
    </svg>
  );
}

/** A toran with CSS mirrors laid over its sockets. */
function Toran({ index }: { index: number }) {
  const toran = asset("toran");
  const mirrors = toran.mirrors ?? [];
  return (
    <div className={`rh-toran rh-toran--${index}`} style={{ "--k": index } as CSSProperties}>
      <div className="rh-toran__sway">
        <Art name="toran" priority alt="" sizes="(min-width: 700px) 50vw, 104vw" />
        {mirrors.map((m: Mirror, i) => (
          <span
            key={i}
            className="rh-mirror"
            style={
              {
                left: `${(m.x - m.r) * 100}%`,
                top: `calc(${m.y * 100}% - ${m.r * 100 * (toran.w / toran.h)}%)`,
                width: `${m.r * 200}%`,
              } as CSSProperties
            }
          >
            <i className="rh-mirror__face">
              <i className="rh-mirror__streak" />
            </i>
            <i className="rh-mirror__bloom" />
          </span>
        ))}
      </div>
    </div>
  );
}

function glint(mirror: HTMLElement, strength = 1, delay = 0): void {
  const bloom = mirror.querySelector<HTMLElement>(".rh-mirror__bloom");
  const streak = mirror.querySelector<HTMLElement>(".rh-mirror__streak");
  if (!bloom || !streak) throw new Error("[rann] mirror is missing its glint parts");
  const s = Math.max(0.25, Math.min(1, strength));
  bloom.animate(
    [
      { opacity: 0, transform: "scale(.4) rotate(0deg)" },
      { opacity: s, transform: `scale(${0.9 + 0.5 * s}) rotate(25deg)`, offset: 0.35 },
      { opacity: 0, transform: "scale(.7) rotate(45deg)" },
    ],
    { duration: 820, delay, easing: "cubic-bezier(.22,1,.36,1)", fill: "both" },
  );
  streak.animate(
    [
      { transform: "translateX(-140%) rotate(28deg)", opacity: 0 },
      { opacity: 0.9 * s, offset: 0.3 },
      { transform: "translateX(140%) rotate(28deg)", opacity: 0 },
    ],
    { duration: 640, delay, easing: "cubic-bezier(.45,0,.2,1)", fill: "both" },
  );
}

export function Hero() {
  const { config, events, lang, greeting, guest, t } = useInvite();
  const gate = useAudioGate();
  const reduced = usePrefersReducedMotion();
  // The closed curtain is the LCP element: preload it (AVIF, the size the <picture> will pick).
  const curtain = asset("curtain");
  preload(curtain.src.replace(/\.webp$/, ".avif"), {
    as: "image",
    type: "image/avif",
    imageSrcSet: curtain.avif,
    imageSizes: "52vw",
    fetchPriority: "high",
  });
  const stageRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"pre" | "intro" | "idle">("pre");
  useLoopPause(stageRef, "0px");

  const a = config.partnerA;
  const b = config.partnerB;
  const latinA = a.firstName.en;
  const latinB = b.firstName.en;
  const devA = a.firstName.hi;
  const devB = b.firstName.hi;
  const invocation =
    config.invocation && config.invocation.symbol !== "none" ? config.invocation : undefined;
  const invocationText = invocation?.text ? (invocation.text.hi ?? invocation.text.en) : null;
  const dateLine = config.dateLine ? t(config.dateLine) : formatDateSpan(config, events, lang);
  const city = t(config.city);

  // Start the intro on the first frame after mount.
  useLayoutEffect(() => {
    const id = requestAnimationFrame(() => setPhase("intro"));
    return () => cancelAnimationFrame(id);
  }, []);

  // Mirror wave, then pointer glints and random idle glints.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || phase !== "intro" || reduced) return;
    const visibleMirrors = () =>
      Array.from(stage.querySelectorAll<HTMLElement>(".rh-mirror")).filter(
        (m) => m.offsetParent !== null,
      );

    let centres: { el: HTMLElement; x: number; y: number }[] = [];
    const measure = () => {
      const sr = stage.getBoundingClientRect();
      centres = visibleMirrors().map((el) => {
        const r = el.getBoundingClientRect();
        return { el, x: r.left - sr.left + r.width / 2, y: r.top - sr.top + r.height / 2 };
      });
    };

    const timers: number[] = [];
    timers.push(
      window.setTimeout(() => {
        measure();
        const cx = stage.clientWidth / 2;
        const sorted = [...centres].sort(
          (p, q) => Math.hypot(p.x - cx, p.y) - Math.hypot(q.x - cx, q.y),
        );
        sorted.forEach((m, i) => glint(m.el, 1, i * STAGGER_MS));
        timers.push(window.setTimeout(() => setPhase("idle"), sorted.length * STAGGER_MS + 900));
      }, WAVE_AT_MS),
    );
    return () => timers.forEach(clearTimeout);
  }, [phase, reduced]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || phase !== "idle" || reduced) return;
    let centres: { el: HTMLElement; x: number; y: number }[] = [];
    const last = new WeakMap<HTMLElement, number>();
    const measure = () => {
      const sr = stage.getBoundingClientRect();
      centres = Array.from(stage.querySelectorAll<HTMLElement>(".rh-mirror"))
        .filter((m) => m.offsetParent !== null)
        .map((el) => {
          const r = el.getBoundingClientRect();
          return { el, x: r.left - sr.left + r.width / 2, y: r.top - sr.top + r.height / 2 };
        });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);

    let raf = 0;
    let px = 0;
    let py = 0;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const onMove = (e: PointerEvent) => {
      const sr = stage.getBoundingClientRect();
      px = e.clientX - sr.left;
      py = e.clientY - sr.top;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const now = performance.now();
        const radius = Math.max(70, stage.clientWidth * 0.09);
        for (const m of centres) {
          const d = Math.hypot(m.x - px, m.y - py);
          if (d > radius) continue;
          if (now - (last.get(m.el) ?? 0) < 700) continue;
          last.set(m.el, now);
          glint(m.el, 1 - d / radius + 0.3);
        }
        if (fine) {
          stage.style.setProperty("--px", ((px / stage.clientWidth - 0.5) * 2).toFixed(3));
          stage.style.setProperty("--py", ((py / stage.clientHeight - 0.5) * 2).toFixed(3));
        }
      });
    };
    stage.addEventListener("pointermove", onMove, { passive: true });
    stage.addEventListener("pointerdown", onMove, { passive: true });

    // A random mirror catches the moon every 3–7 s while the hero is on screen.
    let idle = 0;
    const tick = () => {
      idle = window.setTimeout(
        () => {
          if (!document.hidden && stage.dataset.offscreen === undefined && centres.length) {
            glint(centres[Math.floor(Math.random() * centres.length)].el, 0.75);
          }
          tick();
        },
        3000 + Math.random() * 4000,
      );
    };
    tick();
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      clearTimeout(idle);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerdown", onMove);
    };
  }, [phase, reduced]);

  const openInvite = () => {
    gate.open();
    document
      .getElementById("rann-couple")
      ?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  };

  const copy = config.copy;
  return (
    <section className="rh" aria-label={`${latinA} & ${latinB}`}>
      <div
        ref={stageRef}
        className="rh-stage"
        data-phase={phase}
        data-reduced={reduced ? "" : undefined}
      >
        <div className="rh-sky" aria-hidden="true">
          <i className="rh-stars rh-stars--a" />
          <i className="rh-stars rh-stars--b" />
          <i className="rh-glow" />
        </div>

        <div className="rh-band rh-band--moon" aria-hidden="true">
          <div className="rh-moon">
            <i className="rh-moon__halo" />
            <Art name="moon" priority alt="" sizes="(min-width: 700px) 24vw, 50vw" />
          </div>
        </div>

        <div className="rh-band rh-band--far" aria-hidden="true">
          <div className="rh-land">
            <Art name="heroFar" priority alt="" className="rh-far" sizes="max(100vw, 122vh)" />
            <i className="rh-shimmer rh-shimmer--far" />
            <div
              className="rh-huts"
              style={{ "--huts-mask": `url(${asset("huts").src})` } as CSSProperties}
            >
              <i className="rh-huts__shadow" />
              <Art name="huts" priority alt="" sizes="(min-width: 700px) 20vw, 40vw" />
              <i className="rh-huts__haze" />
            </div>
          </div>
        </div>

        <div className="rh-band rh-band--near" aria-hidden="true">
          <div className="rh-land rh-land--near">
            <Art name="heroNear" priority alt="" className="rh-near" sizes="max(100vw, 122vh)" />
            <i className="rh-shimmer rh-shimmer--near" />
          </div>
        </div>

        <div className="rh-band rh-band--copy">
          <div className="rh-copy">
            {guest && <p className="rh-greeting">{greeting}</p>}
            {invocationText && (
              <p className="rh-invocation" lang="hi" data-script="indic">
                {invocationText}
              </p>
            )}
            {devA && devB && (
              <p className="rh-dev" lang="hi" data-script="indic">
                {devA} <span className="rh-dev__amp">संग</span> {devB}
              </p>
            )}
            <h1 className="rh-names">
              <StitchedName text={latinA} delay={1500} />
              <span className="rh-amp" aria-hidden="true">
                &amp;
              </span>
              <span className="oc-visually-hidden"> &amp; </span>
              <StitchedName text={latinB} delay={1500 + latinA.length * 60 + 200} />
            </h1>
            <p className="rh-date">
              <span>{dateLine}</span>
              <i className="rh-date__dot" aria-hidden="true" />
              <span>{city}</span>
            </p>
          </div>
        </div>

        <div className="rh-band rh-band--toran" aria-hidden="true">
          <div className="rh-torans">
            <Toran index={0} />
            <Toran index={1} />
          </div>
        </div>

        <div className="rh-curtain rh-curtain--l" aria-hidden="true">
          <Art name="curtain" priority alt="" sizes="52vw" />
          <i className="rh-curtain__fold" />
        </div>
        <div className="rh-curtain rh-curtain--r" aria-hidden="true">
          <Art name="curtain" priority alt="" sizes="52vw" />
          <i className="rh-curtain__fold" />
        </div>

        <div className="rh-cta">
          <button type="button" className="rann-btn rann-btn--mirror" onClick={openInvite}>
            {t(UI.open)}
          </button>
        </div>
      </div>
      <div className="rh-request-wrap">
        <div className="rh-request rann-cloth">
          <p className="rh-request__host" {...langAttrs(lang)}>
            {t(copy.hostLine)}
          </p>
          <p className="rh-request__body" {...langAttrs(lang)}>
            {t(copy.requestLine)}
          </p>
        </div>
      </div>
    </section>
  );
}
