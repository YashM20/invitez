/**
 * Real-time night-sky renderer for T4 · Constellation.
 * Primary path: raw WebGL2 (zero external library overhead, 2 draw calls total).
 * Automatic fallback: visually matched Canvas2D renderer when WebGL2 is unavailable or lost.
 */
import { computeLightPositions, smoothstep, type CoupleSky } from "./seed";

export interface SkyRenderState {
  timeSec: number;
  /** 0..1 scroll progress from separated orbits → merged binary star. */
  merge: number;
  /** 0..1 staggered intro reveal after the Gate opens. */
  intro: number;
}

export interface SkyRenderer {
  readonly backend: "webgl2" | "canvas2d";
  resize: (width: number, height: number, dpr: number) => void;
  render: (state: SkyRenderState) => void;
  destroy: () => void;
}

// ───────────────────────────── WebGL2 Shaders ─────────────────────────────

const BG_VERT = `#version 300 es
precision highp float;
const vec2 POS[3] = vec2[3](
  vec2(-1.0, -1.0),
  vec2( 3.0, -1.0),
  vec2(-1.0,  3.0)
);
out vec2 vUv;
void main() {
  vec2 p = POS[gl_VertexID];
  vUv = p * 0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}
`;

const BG_FRAG = `#version 300 es
precision mediump float;
in vec2 vUv;
out vec4 outColor;

uniform vec2 uRes;
uniform float uTime;
uniform float uMerge;
uniform float uIntro;
uniform vec2 uLightA;
uniform vec2 uLightB;
uniform vec3 uColA;
uniform vec3 uColB;
uniform float uNebulaAngle;
uniform float uNebulaShift;

float hash21(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float amp = 0.55;
  v += amp * vnoise(p);
  p = p * 2.03 + vec2(7.1, 3.7);
  amp *= 0.5;
  v += amp * vnoise(p);
  p = p * 2.01 + vec2(2.3, 5.9);
  amp *= 0.5;
  v += amp * vnoise(p);
  return v;
}

vec3 starGlow(vec2 p, vec2 center, vec3 tint, float scale, float spikeStrength) {
  vec2 d = p - center;
  float r = length(d);
  float core = exp(-r * (110.0 / scale)) * 1.25;
  float halo = (0.00075 * scale * scale) / (r * r + 0.00042 * scale * scale);
  float haze = exp(-r * (6.8 / scale)) * 0.22 * scale;
  // Subtle 4-point telescopic diffraction rays
  float spH = exp(-abs(d.y) * (150.0 / scale) - abs(d.x) * (13.0 / scale));
  float spV = exp(-abs(d.x) * (150.0 / scale) - abs(d.y) * (13.0 / scale));
  float spikes = (spH + spV) * 0.48 * spikeStrength;
  vec3 hotCore = mix(tint, vec3(1.0, 0.99, 0.96), 0.72);
  return hotCore * (core + spikes) + tint * (halo + haze);
}

void main() {
  vec2 uv = vUv;
  float aspect = uRes.x / max(uRes.y, 1.0);
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

  // 1. Deep navy-black zenith to midnight horizon dome
  vec3 zenith = vec3(0.014, 0.022, 0.062);
  vec3 midSky = vec3(0.026, 0.044, 0.112);
  vec3 horizon = vec3(0.042, 0.062, 0.138);
  vec3 col = mix(horizon, midSky, smoothstep(0.0, 0.45, uv.y));
  col = mix(col, zenith, smoothstep(0.4, 1.0, uv.y));

  // 2. Seeded diagonal Milky Way stardust veil
  float ca = cos(uNebulaAngle);
  float sa = sin(uNebulaAngle);
  vec2 np = mat2(ca, -sa, sa, ca) * p;
  float band = exp(-np.y * np.y * 5.2);
  float dust = fbm(np * 2.4 + vec2(uNebulaShift, uTime * 0.008));
  float dust2 = fbm(np * 4.6 - vec2(uNebulaShift * 0.5, uTime * 0.006));
  vec3 nebulaCool = vec3(0.11, 0.17, 0.34);
  vec3 nebulaWarm = vec3(0.28, 0.22, 0.18);
  vec3 nebula = mix(nebulaCool, nebulaWarm, smoothstep(0.32, 0.78, dust2));
  col += nebula * band * dust * 0.24 * uIntro;

  // 3. Soft glowing lights (Partner A & Partner B)
  // Note: GL uv.y=0 is bottom, while screen y=0 is top; flip light Y.
  vec2 lA = vec2((uLightA.x - 0.5) * aspect, (1.0 - uLightA.y) - 0.5);
  vec2 lB = vec2((uLightB.x - 0.5) * aspect, (1.0 - uLightB.y) - 0.5);

  float breatheA = 0.94 + 0.06 * sin(uTime * 1.15);
  float breatheB = 0.94 + 0.06 * cos(uTime * 1.05 + 1.1);
  float lightVis = smoothstep(0.05, 0.85, uIntro);
  float mergeBoost = 1.0 + uMerge * 0.42;

  col += starGlow(p, lA, uColA, 1.02 * breatheA * mergeBoost, 0.72 + uMerge * 0.45) * lightVis;
  col += starGlow(p, lB, uColB, 0.98 * breatheB * mergeBoost, 0.72 + uMerge * 0.45) * lightVis;

  // 4. Delicate luminous filament connecting the two lights as they draw near
  float sep = length(lA - lB);
  if (sep > 0.004 && sep < 0.55) {
    vec2 pa = p - lA;
    vec2 ba = lB - lA;
    float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
    float dSeg = length(pa - ba * h);
    float bridge = exp(-dSeg * 88.0) * smoothstep(0.52, 0.05, sep) * smoothstep(0.004, 0.04, sep);
    col += vec3(0.98, 0.92, 0.78) * bridge * 0.36 * lightVis;
  }

  // 5. Conjunction corona bloom when the two lights unite (rich champagne gold, crisp dark edges)
  if (uMerge > 0.01) {
    vec2 mid = (lA + lB) * 0.5;
    float dMid = length(p - mid);
    float ringR = mix(0.13, 0.088, uMerge);
    float ring = exp(-pow((dMid - ringR) * 38.0, 2.0)) * uMerge * 0.22;
    float halo = exp(-dMid * 7.2) * uMerge * 0.24;
    // Diagonal 45-deg soft secondary spikes at full conjunction
    vec2 dp = p - mid;
    vec2 rdp = vec2(dp.x - dp.y, dp.x + dp.y) * 0.7071;
    float dSpike = (exp(-abs(rdp.x) * 135.0 - abs(rdp.y) * 18.0) +
                    exp(-abs(rdp.y) * 135.0 - abs(rdp.x) * 18.0)) * uMerge * 0.34;
    col += vec3(1.0, 0.87, 0.64) * (ring + halo + dSpike) * lightVis;
  }

  // 6. Gentle vignette + filmic highlight rolloff
  float vig = smoothstep(1.25, 0.15, length(p * vec2(0.82, 1.05)));
  col *= mix(0.76, 1.0, vig);
  col = 1.0 - exp(-col * 1.25);

  outColor = vec4(col, 1.0);
}
`;

const STAR_VERT = `#version 300 es
precision highp float;
layout(location = 0) in vec2 aPos;
layout(location = 1) in float aSize;
layout(location = 2) in vec3 aColor;
layout(location = 3) in vec3 aTwinkle; // x: brightness, y: speed, z: phase
layout(location = 4) in float aDepth;

uniform float uTime;
uniform float uDpr;
uniform float uScroll;
uniform float uIntro;

out vec3 vColor;
out float vAlpha;
out float vGlow;

void main() {
  // Subtle vertical parallax with scroll
  float y = fract(aPos.y - uScroll * aDepth * 0.075);
  vec2 clip = vec2(aPos.x * 2.0 - 1.0, 1.0 - y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);

  // Staggered star awakening during the opening 2.4s
  float awake = smoothstep(aPos.y * 0.45, aPos.y * 0.45 + 0.55, uIntro);
  float tw = 0.68 + 0.32 * sin(uTime * aTwinkle.y + aTwinkle.z);

  gl_PointSize = aSize * uDpr * (2.6 + 0.35 * tw);
  vColor = aColor;
  vAlpha = aTwinkle.x * tw * awake;
  vGlow = step(1.75, aSize);
}
`;

const STAR_FRAG = `#version 300 es
precision mediump float;
in vec3 vColor;
in float vAlpha;
in float vGlow;
out vec4 outColor;

void main() {
  vec2 d = gl_PointCoord - 0.5;
  float r = length(d) * 2.0;
  if (r > 1.0) discard;
  float core = exp(-r * r * 7.5);
  float soft = pow(max(0.0, 1.0 - r), 2.6) * 0.55;
  // Crisp miniature 4-point cross sparkle for hero stars
  float cross = (exp(-abs(d.x) * 26.0 - abs(d.y) * 5.0) +
                 exp(-abs(d.y) * 26.0 - abs(d.x) * 5.0)) * 0.42 * vGlow;
  float a = clamp((core + soft + cross) * vAlpha, 0.0, 1.0);
  outColor = vec4(vColor, a);
}
`;

function compileShader(gl: WebGL2RenderingContext, type: number, src: string): WebGLShader | null {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    console.warn("[constellation] shader compile failed:", gl.getShaderInfoLog(sh));
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

function linkProgram(
  gl: WebGL2RenderingContext,
  vertSrc: string,
  fragSrc: string,
): WebGLProgram | null {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vertSrc);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fragSrc);
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    return null;
  }
  const prog = gl.createProgram();
  if (!prog) return null;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.warn("[constellation] program link failed:", gl.getProgramInfoLog(prog));
    gl.deleteProgram(prog);
    return null;
  }
  return prog;
}

// ───────────────────────────── WebGL2 Backend ─────────────────────────────

function createWebGL2Renderer(canvas: HTMLCanvasElement, sky: CoupleSky): SkyRenderer | null {
  const gl = canvas.getContext("webgl2", {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "low-power",
    preserveDrawingBuffer: false,
  });
  if (!gl) return null;

  const bgProg = linkProgram(gl, BG_VERT, BG_FRAG);
  const starProg = linkProgram(gl, STAR_VERT, STAR_FRAG);
  if (!bgProg || !starProg) {
    if (bgProg) gl.deleteProgram(bgProg);
    if (starProg) gl.deleteProgram(starProg);
    return null;
  }

  const bgVao = gl.createVertexArray();
  const starVao = gl.createVertexArray();
  const starBuf = gl.createBuffer();
  if (!bgVao || !starVao || !starBuf) return null;

  // Pack star attributes: [x, y, size, r, g, b, brightness, speed, phase, depth] = 10 floats/star
  const STRIDE = 10;
  const data = new Float32Array(sky.stars.length * STRIDE);
  sky.stars.forEach((s, i) => {
    const o = i * STRIDE;
    data[o] = s.x;
    data[o + 1] = s.y;
    data[o + 2] = s.size;
    data[o + 3] = s.r;
    data[o + 4] = s.g;
    data[o + 5] = s.b;
    data[o + 6] = s.brightness;
    data[o + 7] = s.twinkleSpeed;
    data[o + 8] = s.twinklePhase;
    data[o + 9] = s.depth;
  });

  gl.bindVertexArray(starVao);
  gl.bindBuffer(gl.ARRAY_BUFFER, starBuf);
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  const bytes = STRIDE * 4;
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, bytes, 0);
  gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(1, 1, gl.FLOAT, false, bytes, 8);
  gl.enableVertexAttribArray(2);
  gl.vertexAttribPointer(2, 3, gl.FLOAT, false, bytes, 12);
  gl.enableVertexAttribArray(3);
  gl.vertexAttribPointer(3, 3, gl.FLOAT, false, bytes, 24);
  gl.enableVertexAttribArray(4);
  gl.vertexAttribPointer(4, 1, gl.FLOAT, false, bytes, 36);
  gl.bindVertexArray(null);

  const bgU = {
    res: gl.getUniformLocation(bgProg, "uRes"),
    time: gl.getUniformLocation(bgProg, "uTime"),
    merge: gl.getUniformLocation(bgProg, "uMerge"),
    intro: gl.getUniformLocation(bgProg, "uIntro"),
    lightA: gl.getUniformLocation(bgProg, "uLightA"),
    lightB: gl.getUniformLocation(bgProg, "uLightB"),
    colA: gl.getUniformLocation(bgProg, "uColA"),
    colB: gl.getUniformLocation(bgProg, "uColB"),
    nebulaAngle: gl.getUniformLocation(bgProg, "uNebulaAngle"),
    nebulaShift: gl.getUniformLocation(bgProg, "uNebulaShift"),
  };

  const starU = {
    time: gl.getUniformLocation(starProg, "uTime"),
    dpr: gl.getUniformLocation(starProg, "uDpr"),
    scroll: gl.getUniformLocation(starProg, "uScroll"),
    intro: gl.getUniformLocation(starProg, "uIntro"),
  };

  let curW = 1;
  let curH = 1;
  let curDpr = 1;

  return {
    backend: "webgl2",
    resize(width, height, dpr) {
      curW = Math.max(1, Math.round(width * dpr));
      curH = Math.max(1, Math.round(height * dpr));
      curDpr = dpr;
      if (canvas.width !== curW || canvas.height !== curH) {
        canvas.width = curW;
        canvas.height = curH;
      }
      gl.viewport(0, 0, curW, curH);
    },
    render({ timeSec, merge, intro }) {
      const aspect = curW / Math.max(curH, 1);
      const { a, b, merged } = computeLightPositions(sky, timeSec, merge, aspect);

      // Pass 1: Night sky dome + nebula + two glowing orbital lights + conjunction bloom
      gl.disable(gl.BLEND);
      gl.useProgram(bgProg);
      gl.bindVertexArray(bgVao);
      gl.uniform2f(bgU.res, curW, curH);
      gl.uniform1f(bgU.time, timeSec);
      gl.uniform1f(bgU.merge, merged);
      gl.uniform1f(bgU.intro, intro);
      gl.uniform2f(bgU.lightA, a[0], a[1]);
      gl.uniform2f(bgU.lightB, b[0], b[1]);
      gl.uniform3fv(bgU.colA, sky.orbitA.color);
      gl.uniform3fv(bgU.colB, sky.orbitB.color);
      gl.uniform1f(bgU.nebulaAngle, sky.nebulaAngle);
      gl.uniform1f(bgU.nebulaShift, sky.nebulaShift);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      // Pass 2: Deterministic twinkling star field (additive blend)
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
      gl.useProgram(starProg);
      gl.bindVertexArray(starVao);
      gl.uniform1f(starU.time, timeSec);
      gl.uniform1f(starU.dpr, curDpr);
      gl.uniform1f(starU.scroll, merge);
      gl.uniform1f(starU.intro, intro);
      gl.drawArrays(gl.POINTS, 0, sky.stars.length);
      gl.bindVertexArray(null);
    },
    destroy() {
      gl.deleteBuffer(starBuf);
      gl.deleteVertexArray(starVao);
      gl.deleteVertexArray(bgVao);
      gl.deleteProgram(bgProg);
      gl.deleteProgram(starProg);
    },
  };
}

// ───────────────────────────── Canvas2D Fallback ─────────────────────────────

/** Pre-bakes a 128×128 radial glow + diffraction spike sprite once (zero per-frame gradient allocations). */
function bakeGlowSprite(rgb: [number, number, number]): HTMLCanvasElement {
  const size = 128;
  const half = size / 2;
  const off = document.createElement("canvas");
  off.width = size;
  off.height = size;
  const c = off.getContext("2d");
  if (!c) return off;

  const r = Math.round(rgb[0] * 255);
  const g = Math.round(rgb[1] * 255);
  const b = Math.round(rgb[2] * 255);
  const grad = c.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, "rgba(255, 252, 244, 0.98)");
  grad.addColorStop(0.12, `rgba(${r}, ${g}, ${b}, 0.68)`);
  grad.addColorStop(0.42, `rgba(${r}, ${g}, ${b}, 0.16)`);
  grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
  c.fillStyle = grad;
  c.fillRect(0, 0, size, size);

  // Soft 4-point telescopic diffraction rays
  c.globalCompositeOperation = "lighter";
  const hGrad = c.createLinearGradient(8, half, size - 8, half);
  hGrad.addColorStop(0, "rgba(255,250,240,0)");
  hGrad.addColorStop(0.5, "rgba(255,250,240,0.48)");
  hGrad.addColorStop(1, "rgba(255,250,240,0)");
  c.strokeStyle = hGrad;
  c.lineWidth = 1.4;
  c.beginPath();
  c.moveTo(8, half);
  c.lineTo(size - 8, half);
  c.stroke();

  const vGrad = c.createLinearGradient(half, 8, half, size - 8);
  vGrad.addColorStop(0, "rgba(255,250,240,0)");
  vGrad.addColorStop(0.5, "rgba(255,250,240,0.48)");
  vGrad.addColorStop(1, "rgba(255,250,240,0)");
  c.strokeStyle = vGrad;
  c.beginPath();
  c.moveTo(half, 8);
  c.lineTo(half, size - 8);
  c.stroke();
  return off;
}

function createCanvas2DRenderer(canvas: HTMLCanvasElement, sky: CoupleSky): SkyRenderer {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("[constellation] neither WebGL2 nor Canvas2D is available");

  const spriteA = bakeGlowSprite(sky.orbitA.color);
  const spriteB = bakeGlowSprite(sky.orbitB.color);
  const fallbackStars = sky.stars.slice(0, 280);

  let curW = 1;
  let curH = 1;
  let curDpr = 1;
  let bgGrad: CanvasGradient | null = null;

  return {
    backend: "canvas2d",
    resize(width, height, dpr) {
      curW = Math.max(1, width);
      curH = Math.max(1, height);
      curDpr = dpr;
      const pw = Math.round(curW * curDpr);
      const ph = Math.round(curH * curDpr);
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
      }
      ctx.setTransform(curDpr, 0, 0, curDpr, 0, 0);
      bgGrad = ctx.createLinearGradient(0, 0, 0, curH);
      bgGrad.addColorStop(0, "#040715");
      bgGrad.addColorStop(0.55, "#070e22");
      bgGrad.addColorStop(1, "#0b132b");
    },
    render({ timeSec, merge, intro }) {
      const w = curW;
      const h = curH;
      const aspect = w / Math.max(h, 1);

      ctx.fillStyle = bgGrad ?? "#050814";
      ctx.fillRect(0, 0, w, h);

      // Deterministic twinkling stars (capped count for smooth budget mobile fallback)
      for (const s of fallbackStars) {
        const yNorm = (((s.y - merge * s.depth * 0.075) % 1) + 1) % 1;
        const awake = smoothstep(s.y * 0.45, s.y * 0.45 + 0.55, intro);
        if (awake <= 0.01) continue;
        const tw = 0.68 + 0.32 * Math.sin(timeSec * s.twinkleSpeed + s.twinklePhase);
        const alpha = s.brightness * tw * awake;
        ctx.fillStyle = `rgba(${Math.round(s.r * 255)}, ${Math.round(s.g * 255)}, ${Math.round(s.b * 255)}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x * w, yNorm * h, s.size * 0.85, 0, Math.PI * 2);
        ctx.fill();
      }

      // Two soft orbiting lights via pre-baked sprites (zero per-frame gradient allocation)
      const { a, b, merged } = computeLightPositions(sky, timeSec, merge, aspect);
      const vis = smoothstep(0.05, 0.85, intro);
      const diam = Math.min(w, h) * (0.28 + merged * 0.12);
      const half = diam * 0.5;

      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = vis;
      ctx.drawImage(spriteA, a[0] * w - half, a[1] * h - half, diam, diam);
      ctx.drawImage(spriteB, b[0] * w - half, b[1] * h - half, diam, diam);
      if (merged > 0.02) {
        const mx = (a[0] + b[0]) * 0.5 * w;
        const my = (a[1] + b[1]) * 0.5 * h;
        const ringR = Math.min(w, h) * (0.13 - merged * 0.03);
        ctx.strokeStyle = `rgba(255, 238, 198, ${(0.24 * merged * vis).toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(mx, my, ringR, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    },
    destroy() {
      bgGrad = null;
    },
  };
}

/** Creates a WebGL2 sky renderer with an automatic Canvas2D fallback. */
export function createSkyRenderer(
  canvas: HTMLCanvasElement,
  sky: CoupleSky,
  force2D = false,
): SkyRenderer {
  if (!force2D) {
    const glRenderer = createWebGL2Renderer(canvas, sky);
    if (glRenderer) return glRenderer;
  }
  return createCanvas2DRenderer(canvas, sky);
}
