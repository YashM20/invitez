/**
 * Client-side Keepsake Monogram Export (SVG + 2048×2048 high-res PNG)
 * and Monogrammed RSVP Confirmation Pass PNG.
 *
 * Uses the exact same `computeMonogramLayout()` solver as `<MonogramMark />`.
 */
import { computeMonogramLayout, type MonogramInput, type MonogramLayout } from "./monogramEngine";

export interface ExportStyle {
  /** Foreground glyph & rule ink hex. */
  ink: string;
  /** Background fill hex, or "transparent" for transparent PNG/SVG. */
  bg: string;
  /** Halo knockout stroke hex (defaults to bg or #F6F2EB when transparent). */
  halo?: string;
}

function escapeXml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Builds a clean, print-ready standalone SVG string for stationery / wax seals / boards. */
export function buildMonogramSvgString(input: MonogramInput, style: ExportStyle): string {
  const layout = computeMonogramLayout(input);
  const isIndic = layout.script === "devanagari";
  const fontFamily = isIndic
    ? "'Tiro Devanagari Marathi', 'Noto Serif Devanagari', Georgia, serif"
    : "'Fraunces', Georgia, serif";
  const monoFamily = isIndic ? "'Noto Sans Devanagari', sans-serif" : "'IBM Plex Mono', monospace";
  const halo = style.halo ?? (style.bg === "transparent" ? "#F6F2EB" : style.bg);

  const parts: string[] = [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${layout.viewBox.join(" ")}" width="2048" height="2048" lang="${layout.lang}">`,
    `  <title>${escapeXml(`${layout.glyphA} & ${layout.glyphB} — Monogram ${layout.yearFull}`)}</title>`,
  ];

  if (style.bg !== "transparent") {
    parts.push(`  <rect width="400" height="400" fill="${style.bg}" />`);
  }

  if (layout.frame) {
    parts.push(
      `  <rect x="${layout.frame.x}" y="${layout.frame.y}" width="${layout.frame.w}" height="${layout.frame.h}" fill="none" stroke="${style.ink}" stroke-width="1.4" opacity="0.78" />`,
    );
  }

  for (const r of layout.rules) {
    parts.push(
      `  <line x1="${r.x1}" y1="${r.y1}" x2="${r.x2}" y2="${r.y2}" stroke="${style.ink}" stroke-width="${r.width}" opacity="0.74" />`,
    );
  }

  for (const r of layout.rails) {
    parts.push(
      `  <rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="${style.ink}" />`,
    );
  }

  if (layout.bindu) {
    parts.push(
      `  <circle cx="${layout.bindu.cx}" cy="${layout.bindu.cy}" r="${layout.bindu.r}" fill="${style.ink}" />`,
    );
  }

  const weight = isIndic ? "400" : "350";
  parts.push(
    `  <text x="${layout.a.x}" y="${layout.a.y}" text-anchor="middle" fill="${style.ink}" font-family="${fontFamily}" font-size="${layout.a.fontSize}" font-weight="${weight}" font-style="${layout.a.italic ? "italic" : "normal"}">${escapeXml(layout.glyphA)}</text>`,
  );

  const haloAttrs = layout.knockoutB
    ? ` stroke="${halo}" stroke-width="${layout.knockoutWidth}" stroke-linejoin="round" paint-order="stroke fill"`
    : "";
  parts.push(
    `  <text x="${layout.b.x}" y="${layout.b.y}" text-anchor="middle" fill="${style.ink}"${haloAttrs} font-family="${fontFamily}" font-size="${layout.b.fontSize}" font-weight="${weight}" font-style="${layout.b.italic ? "italic" : "normal"}">${escapeXml(layout.glyphB)}</text>`,
  );

  if (layout.stamp) {
    const ls = layout.stamp.tracking ? ` letter-spacing="${layout.stamp.tracking}"` : "";
    parts.push(
      `  <text x="${layout.stamp.x}" y="${layout.stamp.y}" text-anchor="${layout.stamp.anchor}" fill="${style.ink}" opacity="0.8" font-family="${monoFamily}" font-size="${layout.stamp.size}" font-weight="500"${ls}>${escapeXml(layout.stamp.text)}</text>`,
    );
  }

  parts.push("</svg>");
  return parts.join("\n");
}

function drawMonogramToContext(
  ctx: CanvasRenderingContext2D,
  layout: MonogramLayout,
  style: ExportStyle,
  x: number,
  y: number,
  size: number,
) {
  const scale = size / 400;
  const isIndic = layout.script === "devanagari";
  const fontFamily = isIndic
    ? '"Tiro Devanagari Marathi", "Noto Serif Devanagari", serif'
    : '"Fraunces", Georgia, serif';
  const monoFamily = isIndic ? '"Noto Sans Devanagari", sans-serif' : '"IBM Plex Mono", monospace';
  const halo = style.halo ?? (style.bg === "transparent" ? "#F6F2EB" : style.bg);

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  if (layout.frame) {
    ctx.save();
    ctx.strokeStyle = style.ink;
    ctx.globalAlpha = 0.78;
    ctx.lineWidth = 1.4;
    ctx.strokeRect(layout.frame.x, layout.frame.y, layout.frame.w, layout.frame.h);
    ctx.restore();
  }

  ctx.save();
  ctx.strokeStyle = style.ink;
  ctx.globalAlpha = 0.74;
  for (const r of layout.rules) {
    ctx.lineWidth = r.width;
    ctx.beginPath();
    ctx.moveTo(r.x1, r.y1);
    ctx.lineTo(r.x2, r.y2);
    ctx.stroke();
  }
  ctx.restore();

  ctx.fillStyle = style.ink;
  for (const r of layout.rails) ctx.fillRect(r.x, r.y, r.w, r.h);

  if (layout.bindu) {
    ctx.fillStyle = style.ink;
    ctx.beginPath();
    ctx.arc(layout.bindu.cx, layout.bindu.cy, layout.bindu.r, 0, Math.PI * 2);
    ctx.fill();
  }

  const weight = isIndic ? "400" : "350";
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";

  // Glyph A
  ctx.fillStyle = style.ink;
  ctx.font = `${layout.a.italic ? "italic " : ""}${weight} ${layout.a.fontSize}px ${fontFamily}`;
  ctx.fillText(layout.glyphA, layout.a.x, layout.a.y);

  // Glyph B
  ctx.font = `${layout.b.italic ? "italic " : ""}${weight} ${layout.b.fontSize}px ${fontFamily}`;
  if (layout.knockoutB) {
    ctx.save();
    ctx.strokeStyle = halo;
    ctx.lineWidth = layout.knockoutWidth;
    ctx.lineJoin = "round";
    ctx.strokeText(layout.glyphB, layout.b.x, layout.b.y);
    ctx.restore();
  }
  ctx.fillStyle = style.ink;
  ctx.fillText(layout.glyphB, layout.b.x, layout.b.y);

  // Micro stamp
  if (layout.stamp) {
    ctx.save();
    ctx.fillStyle = style.ink;
    ctx.globalAlpha = 0.8;
    ctx.font = `500 ${layout.stamp.size}px ${monoFamily}`;
    if (!isIndic) ctx.letterSpacing = `${layout.stamp.tracking}px`;
    ctx.textAlign =
      layout.stamp.anchor === "start" ? "left" : layout.stamp.anchor === "end" ? "right" : "center";
    ctx.fillText(layout.stamp.text, layout.stamp.x, layout.stamp.y);
    ctx.restore();
  }

  ctx.restore();
}

/** Loads exactly the faces a layout needs (Tiro may never have loaded in the English view). */
async function ensureFonts(layout: MonogramLayout, extra: string[] = []): Promise<void> {
  const isIndic = layout.script === "devanagari";
  const glyphs = `${layout.glyphA}${layout.glyphB}`;
  const loads = isIndic
    ? [
        document.fonts.load('400 100px "Tiro Devanagari Marathi"', glyphs),
        document.fonts.load('500 20px "Noto Sans Devanagari"', layout.yearFull),
      ]
    : [
        document.fonts.load('350 100px "Fraunces"', glyphs),
        document.fonts.load('italic 350 100px "Fraunces"', glyphs),
        document.fonts.load('500 20px "IBM Plex Mono"', layout.stamp?.text ?? "0"),
      ];
  for (const f of extra) loads.push(document.fonts.load(f));
  const faces = await Promise.all(loads);
  if (faces.slice(0, 1).every((list) => list.length === 0)) {
    throw new Error("[monogram] monogram webfont failed to load; refusing to export a fallback");
  }
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

/** Downloads a clean vector SVG of the couple's monogram. */
export function downloadMonogramSvg(input: MonogramInput, style: ExportStyle, filename: string) {
  const svg = buildMonogramSvgString(input, style);
  const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
  triggerDownload(blob, filename);
}

/** Renders and downloads a crisp 2048×2048 PNG using the live loaded webfonts. */
export async function downloadMonogramPng(
  input: MonogramInput,
  style: ExportStyle,
  filename: string,
  size = 2048,
): Promise<void> {
  const layout = computeMonogramLayout(input);
  await ensureFonts(layout);
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("[monogram] 2D canvas unavailable for PNG export");

  if (style.bg !== "transparent") {
    ctx.fillStyle = style.bg;
    ctx.fillRect(0, 0, size, size);
  }
  drawMonogramToContext(ctx, layout, style, 0, 0, size);

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) throw new Error("[monogram] PNG encoding failed");
  triggerDownload(blob, filename);
}

export interface RsvpPassData {
  monogram: MonogramInput;
  style: ExportStyle;
  coupleLine: string;
  guestName: string;
  dateLine: string;
  city: string;
  events: { title: string; when: string; venue: string; count: number }[];
  /** Localised pass strings (the pass follows the guest's language). */
  labels: { pass: string; guests: (n: number) => string; house: string };
}

/** Downloads a 1200×1600 monogrammed Confirmation & Keepsake Pass PNG after RSVP. */
export async function downloadRsvpPassPng(data: RsvpPassData, filename: string): Promise<void> {
  await ensureFonts(computeMonogramLayout(data.monogram), [
    '400 54px "Fraunces"',
    '500 30px "Fraunces"',
    '400 24px "DM Sans"',
    '400 22px "IBM Plex Mono"',
  ]);
  const W = 1200;
  const H = 1600;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("[monogram] 2D canvas unavailable for pass export");

  const bg = data.style.bg === "transparent" ? "#F6F2EB" : data.style.bg;
  const ink = data.style.ink;
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Outer architectural frame
  ctx.strokeStyle = ink;
  ctx.globalAlpha = 0.28;
  ctx.lineWidth = 2;
  ctx.strokeRect(48, 48, W - 96, H - 96);
  ctx.globalAlpha = 1;

  // Monogram emblem at top centre
  const layout = computeMonogramLayout(data.monogram);
  drawMonogramToContext(ctx, layout, { ...data.style, bg }, (W - 360) / 2, 92, 360);

  // Header metadata
  ctx.fillStyle = ink;
  ctx.textAlign = "center";
  ctx.globalAlpha = 0.65;
  ctx.font = '400 22px "IBM Plex Mono", "Noto Sans Devanagari", monospace';
  ctx.fillText(data.labels.pass, W / 2, 504);
  ctx.globalAlpha = 1;

  ctx.font = '400 54px "Fraunces", "Tiro Devanagari Marathi", Georgia, serif';
  ctx.fillText(data.guestName, W / 2, 586);

  ctx.font = '400 24px "DM Sans", "Noto Sans Devanagari", sans-serif';
  ctx.globalAlpha = 0.72;
  ctx.fillText(`${data.coupleLine} · ${data.dateLine}`, W / 2, 636);
  ctx.fillText(data.city, W / 2, 672);
  ctx.globalAlpha = 1;

  // Divider rule
  ctx.strokeStyle = ink;
  ctx.globalAlpha = 0.2;
  ctx.beginPath();
  ctx.moveTo(110, 728);
  ctx.lineTo(W - 110, 728);
  ctx.stroke();
  ctx.globalAlpha = 1;

  // Confirmed event schedule
  let y = 804;
  ctx.textAlign = "left";
  for (const ev of data.events.slice(0, 5)) {
    ctx.font = '500 30px "Fraunces", "Tiro Devanagari Marathi", Georgia, serif';
    ctx.fillStyle = ink;
    ctx.fillText(ev.title, 116, y);

    ctx.font = '400 21px "IBM Plex Mono", "Noto Sans Devanagari", monospace';
    ctx.globalAlpha = 0.72;
    ctx.textAlign = "right";
    ctx.fillText(data.labels.guests(ev.count), W - 116, y);
    ctx.textAlign = "left";

    ctx.font = '400 22px "DM Sans", "Noto Sans Devanagari", sans-serif';
    ctx.fillText(`${ev.when} · ${ev.venue}`, 116, y + 36);
    ctx.globalAlpha = 1;

    y += 116;
  }

  // Footer colophon
  ctx.textAlign = "center";
  ctx.font = '400 20px "IBM Plex Mono", monospace';
  ctx.globalAlpha = 0.55;
  ctx.font = '400 20px "IBM Plex Mono", "Noto Sans Devanagari", monospace';
  ctx.fillText(data.labels.house, W / 2, H - 96);

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) throw new Error("[monogram] Pass PNG encoding failed");
  triggerDownload(blob, filename);
}
