# Vachan — Practical Research & Build Reference

_2026-11-27 · For `src/originals/vachan` (Concept 5 · Vachan: The Spoken Promise — Banarasi Emerald & Gold Silk)._

Grounded in `originals/plan/04-tana-bana-vachan-brief.md` (sincere, dignified, couture, zero gimmicks) and `originals/research/new-concepts/concepts-b.md`.

---

## 0. Urgent Typography Alert (Marathi Verification Fix)

The concept draft in `concepts-b.md` suggested **`Laila`** and **`Amita`** for Vachan's Devanagari display. Both **failed** our HarfBuzz Marathi glyph verification (`originals/research/marathi/language-and-copy.md` §5):

- **`Laila`** has **no `MAR` `locl` feature** (renders Hindi `ल`/`श`, not Marathi).
- **`Amita`** breaks on Marathi eyelash-ra (`ऱ्या`).

**Use verified `MARATHI_FONTS` instead** (`src/originals/core/fonts/langFonts.ts`):

```ts
import type { LangFontStacks } from "../core";

export const VACHAN_FONTS: LangFontStacks = {
  en: {
    display: '"Playfair", Georgia, serif', // variable opsz + wght, Roman & Italic (OFL)
    body: '"Plus Jakarta Sans", system-ui, sans-serif',
  },
  hi: {
    display: '"Noto Serif Devanagari", "Tiro Devanagari Marathi", serif',
    body: '"Noto Sans Devanagari", "Plus Jakarta Sans", sans-serif',
  },
  mr: {
    display: '"Tiro Devanagari Marathi", "Noto Serif Devanagari", serif', // Marathi ल/श by default, Safari-safe
    body: '"Noto Sans Devanagari", "Mukta", sans-serif',
  },
};
```

_(Alternate sculptural serif for `hi`/`mr`: **Martel** — 200–900 weights, verified in `MARATHI_FONTS`. Keep `letter-spacing: 0` on all Devanagari and `line-height >= 1.55`.)_

---

## 1. Web Audio Waveform & Gold Acoustic Filament Patterns

Vachan's signature motif is a **single `1px` spun-gold thread** that ripples gently as a whisper-thin acoustic filament when a vow or elder's blessing plays, and rests as a serene hairline when paused, muted, or under `prefers-reduced-motion`.

### 1.1 Architecture: Precomputed Peaks First + Optional Live `AnalyserNode`

Do **not** rely solely on Web Audio `AnalyserNode` (`createMediaElementSource`) on mobile! On iOS Safari and Android WhatsApp WebViews:

1. `AudioContext` starts `"suspended"` and **must** call `ctx.resume()` synchronously inside the user tap gesture.
2. `createMediaElementSource(audioEl)` can mute playback completely if CORS headers are missing or on certain WebKit builds when streaming `.m4a`.
3. Decoding full audio buffers via `decodeAudioData()` spikes RAM on ₹10K Android phones.

**The rock-solid hybrid pattern (recommended):**

- **Primary driver (zero risk, works everywhere): Precomputed RMS peaks (`peaks.json`).** At build time (in your audio pipeline script), extract an array of **15 samples/second** normalized amplitudes (`0.0–1.0`, ~300 floats = **< 1.5 KB JSON** for a 20 s clip). During playback, index `peaks[Math.floor(audio.currentTime * 15)]` and linearly interpolate between adjacent samples with light exponential smoothing (`amp += (target - amp) * 0.22`).
- **Optional live `AnalyserNode` enhancement:** Only attach `AudioContext` + `AnalyserNode` (`fftSize = 256`, `smoothingTimeConstant = 0.82`) if you want live frequency tilt on desktop/Chrome; compute RMS from `getByteTimeDomainData(buf)` (`sum((v - 128)^2)`). Fall back seamlessly to `peaks.json` if `AudioContext` throws or stays suspended.

```ts
// Build-time peak extraction using ffmpeg -> raw 8kHz mono PCM -> 15 Hz RMS JSON
// ffmpeg -i vow-en.m4a -ac 1 -ar 8000 -f f32le pipe:1
// Group every 533 samples (~66.7ms), compute sqrt(mean(x*x)), normalise to [0, 1], round to 3 decimals.
```

### 1.2 SVG Filament vs `<canvas>` Cost on Budget Android

| Approach                                                   | Visual Crispness                                                      | Budget-Android Cost (₹10K phone)                                                                    | Verdict                                                               |
| ---------------------------------------------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| **Inline SVG `<path>` (5–7 Bézier points, 24–30 fps rAF)** | Razor-crisp vector hairline at any DPR; inherits CSS colour variables | **Very low** (~0.4 ms/frame) when **no `<feGaussianBlur>`** filter is attached                      | **Winner for Vachan's single gold thread**                            |
| **2D `<canvas>`**                                          | Needs manual `devicePixelRatio` scaling; blurs if resized             | Low for tiny 48 px strip; **high** for full-height vertical thread (huge backing bitmap allocation) | Skip for full-height spine thread; unnecessary                        |
| **CSS `transform: scaleX()` on 5–7 hairline bars**         | Good for compact audio player indicator                               | **Lowest** (100% compositor)                                                                        | Great for the small persistent audio status pill in the Hero / header |

**How to render a luminous gold filament in SVG without expensive blur filters:**

Draw **two identical `<path>` elements** sharing the same `d` string inside a narrow fixed-width SVG (`width="48"`, `viewBox="0 0 48 240"`):

1. Back halo path: `stroke="rgba(217, 178, 98, 0.24)"`, `stroke-width="4"`, `stroke-linecap="round"`
2. Core filament path: `stroke="url(#vachan-gold)"`, `stroke-width="1.2"`, `stroke-linecap="round"`

Throttle the `requestAnimationFrame` update to **24–30 fps** (`if (now - last < 33) return;`), pause immediately when `audio.paused`, off-screen (`IntersectionObserver`), or `prefers-reduced-motion: reduce` (render straight vertical line `M 24 0 L 24 240`).

```ts
// 6-segment smooth sine-modulated vertical filament around x = 24
export function buildFilamentPath(amp: number, phase: number, height = 240): string {
  const maxSwing = 14 * amp; // gentle, dignified — never loud equalizer spikes
  const pts = [0, 0.2, 0.4, 0.6, 0.8, 1].map((t, i) => {
    const env = Math.sin(t * Math.PI); // pin top & bottom cleanly to x = 24
    const wave =
      Math.sin(t * Math.PI * 2.5 + phase) * 0.7 + Math.sin(t * Math.PI * 5 - phase * 1.4) * 0.3;
    const x = 24 + env * maxSwing * wave;
    return [Number(x.toFixed(2)), Math.round(t * height)] as const;
  });
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = ((pts[i][0] + pts[i + 1][0]) / 2).toFixed(2);
    const my = ((pts[i][1] + pts[i + 1][1]) / 2).toFixed(2);
    d += ` Q ${pts[i][0]} ${pts[i][1]}, ${mx} ${my}`;
  }
  const last = pts[pts.length - 1];
  return `${d} T ${last[0]} ${last[1]}`;
}
```

---

## 2. Timed Captions Synced to Audio (WebVTT vs JSON)

### Comparison

| Method                                            | Pros                                                                                                                                                                        | Cons                                                                                               | Verdict                                                              |
| ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| **Native `<track kind="captions" src="...vtt">`** | Standard WebVTT; browser fires `cuechange`; works with assistive tech                                                                                                       | Styling `::cue` is inconsistent across mobile WebViews; requires separate `.vtt` file per language | Use as **secondary `<audio><track>`** for native media accessibility |
| **JSON Phrase/Line Timings** (`cues.json`)        | Single bilingual/trilingual structure (`en` / `hi` / `mr`), zero parsing overhead, exact CSS typography control, highlights entire poetic lines without breaking Devanagari | Needs a 15-line React sync hook on `timeupdate` / `rAF`                                            | **Primary driver for Vachan's Vow illumination & live captions**     |

### Clean Cue Schema (Whole Poetic Phrases — Never Per-Word Indic Splits)

```ts
export interface VowCue {
  id: string;
  start: number; // seconds
  end: number; // seconds
  speaker: { en: string; hi: string; mr: string };
  text: { en: string; hi: string; mr: string };
}
```

- **Why phrase-level beats word-by-word karaoke:** Word-by-word highlighting feels like a lyrics app or gimmick and risks breaking Devanagari shaping if spans split ligatures. Illuminating **one complete vow line at a time** (inactive `opacity: 0.48`, active `opacity: 1` + gentle gold-thread knot pulse beside the active line) reads like cinema subtitles meets gold-foil poetry.
- **Sync precision:** HTML5 `timeupdate` fires only ~4×/second (250 ms jitter). While `isPlaying`, poll `audio.currentTime` inside a lightweight 15 fps `requestAnimationFrame` loop (only calling `setActiveCueId` when the index actually changes—zero wasted React re-renders).

---

## 3. Free TTS & CC Speech Sources for Clearly Labelled Demo Vows

Per `originals/plan/04-tana-bana-vachan-brief.md`: **never use a real person's voice without a licence**, always **clearly label demo audio** (e.g., `"Demo voice preview · Couples record their own 20s vow"`), and credit every source in `public/o/vachan/CREDITS.md`.

### Ranked Sources (English & Hindi Demo Vows + Elder's Blessing)

| #   | Engine / Source                                                                                                               | Languages                                                                       | Licence                                                                                 | Practical Quality & Notes                                                                                                                                                                                                                                                                                                                                      |
| --- | ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **Indic Parler-TTS** (AI4Bharat, Hugging Face: `ai4bharat/indic-parler-tts`)                                                  | **Hindi, English (Indian accent), Marathi** + 20 Indian languages               | **Apache 2.0** (code, weights & outputs — unrestricted commercial use)                  | **Best legally clean Indian-accented Hindi + English TTS.** Promptable tone: e.g. _"A warm, calm female/male Indian voice speaking slowly and sincerely in a quiet room, clear studio audio."_ Needs ~4 GB VRAM locally or Hugging Face Spaces.                                                                                                                |
| 2   | **Kokoro-82M** (Hugging Face: `hexgrad/Kokoro-82M`)                                                                           | **English** (fast CPU inference)                                                | **Apache 2.0** (code & weights — unrestricted commercial use)                           | Studio-grade, natural, intimate English voice on plain CPU via `kokoro-onnx` / Python. Pair with Indic Parler-TTS for Hindi.                                                                                                                                                                                                                                   |
| 3   | **Piper TTS** (`OHF-Voice/piper1-gpl`)                                                                                        | **English** (excellent), limited Hindi                                          | **GPL-3.0** engine; individual voice models vary (MIT / CC0 / CC BY — check model card) | Runs offline on CPU in seconds. Remember: running Piper as a build-time CLI to generate `.m4a` audio assets does **not** taint your web app's licence; check the specific voice checkpoint's licence for the audio output.                                                                                                                                     |
| 4   | **Edge TTS** (`edge-tts` Python CLI — `en-IN-NeerjaNeural`, `en-IN-PrabhatNeural`, `hi-IN-SwaraNeural`, `hi-IN-MadhurNeural`) | **Indian English & Hindi** (very natural, zero GPU needed, runs in 2 s via CLI) | **Microsoft consumer endpoint — ToS grey area / non-commercial**                        | **Fastest dev stand-in today**, especially for both `en-IN` and `hi-IN` plus a warm older timbre (slightly lowered pitch `-6Hz`, slower rate `-12%` for the elder's blessing). **Must be flagged `COPYRIGHTED / NON-COMMERCIAL — replace before selling` in `CREDITS.md`** and credited visibly as a synthetic demo voice, per `04-tana-bana-vachan-brief.md`! |
| 5   | **Mozilla Common Voice** (<https://commonvoice.mozilla.org/>)                                                                 | Hindi & English (real humans)                                                   | **CC0 1.0 Universal**                                                                   | Public-domain single sentences; useful only if you want raw ambient speech texture, not tailored wedding vows.                                                                                                                                                                                                                                                 |
| ✗   | **Web Speech API (`window.speechSynthesis`)**                                                                                 | System-dependent                                                                | N/A                                                                                     | **Do not use.** Robotic voices, broken/silent inside Android WhatsApp WebView, impossible to sync `peaks.json` or guarantee Indian-English/Hindi pronunciation.                                                                                                                                                                                                |

### Recording / Mastering Tip for Demo Vows

Whatever source generates the demo clips, run a gentle `ffmpeg` finishing pass so voices sound intimate and warm (like _The Wedding Filmer_), not dry TTS:

```sh
ffmpeg -i raw.wav -af "highpass=f=85,lowpass=f=7800,acompressor=threshold=-18dB:ratio=2.5,loudnorm=I=-16:TP=-1.5" -c:a aac -b:a 64k vow-en.m4a
```

Target **≤ 180 KB per 20 s voice clip** (`preload="none"`, fetched only when tapped). Layer softly over a quiet `-18 dB` ambient tanpura/cello bed (`Dhaka` or `Tanpura 10` CC0) so the vow feels cinematic rather than clinical.

---

## 4. The Banarasi Brocade Look in CSS

Banarasi nocturnal silk (`#0C1816`) looks extraordinary on AMOLED phones when it has **depth and woven relief**—not flat `#000` or generic dark-mode grey.

### 4.1 Layered Emerald-Obsidian Silk & Brocade Ground

1. **Deep emerald-obsidian radial candlelight:**

```css
.vc-silk-ground {
  background-color: #0c1816;
  background-image:
    radial-gradient(85% 55% at 50% 14%, rgba(30, 62, 55, 0.42) 0%, rgba(12, 24, 22, 0) 68%),
    radial-gradient(60% 45% at 82% 72%, rgba(217, 178, 98, 0.055) 0%, transparent 65%),
    linear-gradient(180deg, #0b1614 0%, #10211e 48%, #091311 100%);
}
```

2. **Subtle Banarasi jacquard/brocade relief:**
   - **With CC0 texture tile:** Download Poly Haven's **`floral_jacquard`** (<https://polyhaven.com/a/floral_jacquard>, CC0 1.0 — dark embossed woven floral jacquard!) or **`quatrefoil_jacquard_fabric`** (<https://polyhaven.com/a/quatrefoil_jacquard_fabric>, CC0 1.0). Desaturate in `sharp` to a 320 px monochrome AVIF tile (≤ 12 KB) and overlay at `opacity: 0.07–0.09` with `mix-blend-mode: soft-light` (or pre-tinted `#18312C` alpha PNG at normal blend for budget Android).
   - **Pure-CSS geometric _buti_ lattice (0 KB fallback or card accent):** An ultra-delicate SVG `<pattern>` (`36×36 px`) of hairline `#D9B262` diamond _butis_ at `opacity: 0.06` framed inside `1px solid rgba(217, 178, 98, 0.24)` card borders.

### 4.2 Frosted-Silk Cards (Budget-Android Safe)

Avoid unconditional `backdrop-filter: blur(16px)` on scrolling dark cards—it drops frame rates on mid-range Android WebViews. Gate blur behind hover-capable / high-perf media queries or use a richly layered translucent-to-solid silk panel:

```css
.vc-silk-card {
  background: linear-gradient(160deg, rgba(22, 43, 39, 0.94) 0%, rgba(15, 31, 28, 0.96) 100%);
  border: 1px solid rgba(217, 178, 98, 0.24);
  box-shadow:
    inset 0 1px 0 rgba(240, 217, 163, 0.12),
    0 18px 40px -22px rgba(0, 0, 0, 0.7);
}

/* Optional subtle frost only on desktop/high-end devices; Elder Mode locks solid #152825 */
@media (hover: hover) and (pointer: fine) {
  .vc-silk-card {
    background: rgba(21, 40, 37, 0.74);
    backdrop-filter: blur(10px);
  }
}

[data-elder="true"] .vc-silk-card {
  background: #152825;
  backdrop-filter: none;
  border-color: rgba(240, 217, 163, 0.42);
}
```

---

## 5. Accessibility for Muted Elders (Captions, Transcripts & Contrast)

Most Indian parents and grandparents open WhatsApp links with their **phone on silent** or in a crowded living room. Vachan must feel 100% emotionally complete **with zero sound**.

1. **Always-visible poetic text first:** Never hide vows or elders' blessings behind a Play button. Render the full vow couplet and elders' blessing directly in the flow; playing audio _enhances_ the text by illuminating each line sequentially along the golden thread.
2. **Synced live caption ribbon + full transcript disclosure:**
   - While any clip plays, render a compact sticky/inline caption strip (`role="status" aria-live="polite" aria-atomic="true"`) showing speaker + active phrase in the active language (`EN / हि / मर`), with a subtle `"Demo voice"` badge.
   - Directly beneath each voice player (Couple's Vow & Elders' Blessing), include a native `<details>` / `<summary>` toggle: **"Read full transcript / पूरा पाठ पढ़ें / संपूर्ण मजकूर वाचा"** so muted readers or screen-reader users can read the entire spoken message at their own pace.
3. **Zero autoplay, unambiguous controls:**
   - Gate offers two equal-dignity actions: **"Hear Their Promise"** (starts audio + fades in over 1.6 s) and **"Enter Quietly"** (enters silently, keeps filament serene, leaves a gentle `"Listen"` trigger inside the Vows & Elders sections).
   - Persistent top-right controls (`min-width: 44px; min-height: 44px`, `48px` in Elder Mode): `EN | हि | मर`, `Elder View`, and `Mute / Listen` (`aria-pressed`).
4. **Contrast on nocturnal silk:**
   - Body copy: `#F4EDE1` on `#0C1816` = **15.8:1 (WCAG AAA)**.
   - Muted metadata: `#A3B2AB` on `#0C1816` = **8.1:1 (WCAG AAA)**; on `#152825` card = **6.5:1 (WCAG AA+)**.
   - Gold labels: use `#E6C67A` (not dark `#B88D44`) for small text on `#0C1816` so contrast stays **≥ 10.2:1**.
   - **Elder Mode (`[data-elder="true"]`):** bumps base body to `18px`, switches copy to `#F7F2E8` on solid `#152825`, pauses foil sweeps and filament motion, and expands transcripts by default.

---

## 6. Performant Gold-Foil Text Effects

Real gold foil looks **satin-champagne**, not flat yellow or shiny plastic.

### 6.1 Static Satin Gold-Foil Typography (Zero Animation Cost)

```css
.vc-gold-foil {
  color: #e6c67a; /* crisp solid fallback */
  background-image: linear-gradient(
    125deg,
    #b88d44 0%,
    #e6c67a 28%,
    #f5e4bc 48%,
    #d9b262 72%,
    #9e7432 100%
  );
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  /* Subtle warm depth so foil sits off emerald silk */
  filter: drop-shadow(0 1px 0 rgba(12, 24, 22, 0.55));
}

/* CRITICAL: Devanagari matra/ukar clipping protection! */
.vc-gold-foil[lang="hi"],
.vc-gold-foil[lang="mr"],
[lang="hi"] .vc-gold-foil,
[lang="mr"] .vc-gold-foil {
  padding-block: 0.24em;
  line-height: 1.5;
  letter-spacing: 0;
}

/* High-contrast / Elder Mode override: clean solid luminous gold */
@media (forced-colors: active) {
  .vc-gold-foil {
    background: none;
    -webkit-text-fill-color: currentColor;
    filter: none;
  }
}
[data-elder="true"] .vc-gold-foil {
  background: none;
  -webkit-text-fill-color: #f0d9a3;
  color: #f0d9a3;
  filter: none;
}
```

### 6.2 One-Shot Specular Sheen (Budget-Android Safe)

- **Avoid** infinite `background-position` keyframes on large headlines—they repaint every frame on Android WebView and look tacky/glittery.
- **Preferred:** Run a **single, restrained 1.6 s glint** on reveal for the hero couple names only (`background-size: 220% 100%`, shifting once `100% 0 → 0% 0` with `animation-fill-mode: forwards`, disabled under `prefers-reduced-motion` and Elder Mode). For section rules, borders, and keepsake cards, use a compositor-only `transform: translateX()` sheen strip (same technique as `tana-bana.md` §1.3).
- **Avoid `filter: drop-shadow()` on animated elements** — drop-shadow forces software compositing when combined with animations; apply it only to static display headings, or omit it completely on moving text.
