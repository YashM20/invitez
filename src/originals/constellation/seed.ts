/**
 * Deterministic night-sky generator seeded from the couple's names.
 * Every couple gets a reproducible, unique star field, Milky Way tilt, asterism,
 * and dual orbital parameters — zero randomness on reload.
 */

export interface SkyStar {
  /** Normalized 0..1 horizontal position. */
  x: number;
  /** Normalized 0..1 vertical position. */
  y: number;
  /** Base radius in logical px (0.7..2.6). */
  size: number;
  /** Base brightness 0.25..1.0. */
  brightness: number;
  /** RGB 0..1 spectral tint (blackbody warm gold → ivory → pale blue). */
  r: number;
  g: number;
  b: number;
  /** Twinkle angular frequency (rad/s). */
  twinkleSpeed: number;
  /** Twinkle phase offset (rad). */
  twinklePhase: number;
  /** Parallax depth strata: 0.25 (far), 0.6 (mid), 1.0 (near). */
  depth: number;
}

export interface BinaryOrbit {
  /** Semi-major axis in aspect-normalized viewport units (0.14..0.28). */
  rx: number;
  /** Semi-minor axis (0.09..0.19). */
  ry: number;
  /** Orbital angular speed (rad/s). */
  speed: number;
  /** Initial orbital angle (rad). */
  phase: number;
  /** Orbital inclination angle (rad). */
  tilt: number;
  /** Spectral RGB tint (0..1). */
  color: [number, number, number];
}

export interface GuestStar {
  id: string;
  name: string;
  x: number;
  y: number;
  size: number;
  /** Warm champagne to lunar ice tint CSS hex. */
  tint: string;
  /** Celestial catalog designation, e.g. "HD 4821". */
  designation: string;
  /** Attends at least one event. */
  attending: boolean;
  /** Added live in this session or stored in localStorage. */
  isUser?: boolean;
}

export interface CoupleSky {
  seed: number;
  seedA: number;
  seedB: number;
  /** Catalog designation derived from initials + hash, e.g. "KS · 419A". */
  catalog: string;
  /** Deterministic right ascension / declination label. */
  celestialRef: string;
  stars: SkyStar[];
  /** Subtle background asterism index pairs connecting bright stars. */
  asterism: [number, number][];
  orbitA: BinaryOrbit;
  orbitB: BinaryOrbit;
  nebulaAngle: number;
  nebulaShift: number;
}

/** 32-bit FNV-1a hash of an arbitrary string. */
export function fnv1a(input: string): number {
  let h = 0x811c9dc5;
  const s = input.trim().toLowerCase();
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** Fast, deterministic Mulberry32 PRNG returning floats in [0, 1). */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Realistic blackbody star tints (warm champagne, starlight ivory, lunar blue-white, amber). */
const STAR_PALETTE: [number, number, number][] = [
  [1.0, 0.96, 0.89], // Warm ivory (most common)
  [1.0, 0.91, 0.74], // Champagne gold
  [0.84, 0.91, 1.0], // Pale celestial blue
  [1.0, 0.84, 0.64], // Soft amber
  [0.95, 0.96, 1.0], // Crisp starlight white
];

const GUEST_TINTS = ["#F6DC9D", "#FFF6E5", "#CFE0FF", "#F5CCA0", "#E8EEFF"] as const;

export function createCoupleSky(nameA: string, nameB: string, starCount = 460): CoupleSky {
  const seedA = fnv1a(nameA || "partner-a");
  const seedB = fnv1a(nameB || "partner-b");
  const seed = fnv1a(`${nameA.trim().toLowerCase()}::${nameB.trim().toLowerCase()}`);

  const rand = mulberry32(seed);
  const randA = mulberry32(seedA);
  const randB = mulberry32(seedB);

  const nebulaAngle = -0.45 + rand() * 0.9;
  const nebulaShift = rand() * 10;
  const ca = Math.cos(nebulaAngle);
  const sa = Math.sin(nebulaAngle);

  const stars: SkyStar[] = [];
  for (let i = 0; i < starCount; i++) {
    // 30% of stars cluster gently along the seeded diagonal Milky Way band (astronomical depth).
    let x: number;
    let y: number;
    if (i < starCount * 0.3) {
      const along = (rand() - 0.5) * 1.45;
      const across = (rand() + rand() + rand() - 1.5) * 0.22;
      x = 0.5 + (along * ca - across * sa);
      y = 0.5 + (along * sa + across * ca);
      if (x < 0 || x > 1 || y < 0 || y > 1) {
        x = rand();
        y = rand();
      }
    } else {
      x = rand();
      y = rand();
    }

    // Power-law brightness distribution: many faint pinpricks, ~6% luminous beacons.
    const mag = Math.pow(rand(), 2.6);
    const depth = mag < 0.2 ? 0.25 : mag < 0.65 ? 0.6 : 1.0;
    const size = 0.62 + mag * 2.45;
    const brightness = 0.18 + mag * 0.82;

    // Warm-biased blackbody star colours (50% warm ivory, 25% champagne, 15% pale blue, 10% amber).
    const cRoll = rand();
    const color =
      cRoll < 0.5
        ? STAR_PALETTE[0]
        : cRoll < 0.75
          ? STAR_PALETTE[1]
          : cRoll < 0.9
            ? STAR_PALETTE[2]
            : STAR_PALETTE[3];

    stars.push({
      x,
      y,
      size,
      brightness,
      r: color[0],
      g: color[1],
      b: color[2],
      twinkleSpeed: 0.55 + rand() * 1.75,
      twinklePhase: rand() * Math.PI * 2,
      depth,
    });
  }

  // Pick a quiet asterism of 6 bright mid-field stars with moderate spacing.
  const brightIndices = stars
    .map((s, idx) => ({ s, idx }))
    .filter(({ s }) => s.depth === 1.0 && s.x > 0.12 && s.x < 0.88 && s.y > 0.14 && s.y < 0.84)
    .slice(0, 7);

  const asterism: [number, number][] = [];
  for (let i = 0; i < brightIndices.length - 1; i++) {
    const a = brightIndices[i];
    const b = brightIndices[i + 1];
    const dist = Math.hypot(a.s.x - b.s.x, a.s.y - b.s.y);
    if (dist < 0.36) asterism.push([a.idx, b.idx]);
  }

  // Two distinct slow orbits seeded individually from each partner's name.
  const basePhase = randA() * Math.PI * 2;
  const tiltBase = (rand() - 0.5) * 0.42;

  const orbitA: BinaryOrbit = {
    rx: 0.24 + randA() * 0.05,
    ry: 0.14 + randA() * 0.04,
    speed: 0.13 + randA() * 0.04,
    phase: basePhase,
    tilt: tiltBase,
    // Warm champagne starlight
    color: [0.98, 0.84, 0.58],
  };

  const orbitB: BinaryOrbit = {
    rx: 0.23 + randB() * 0.05,
    ry: 0.13 + randB() * 0.04,
    speed: 0.12 + randB() * 0.04,
    phase: basePhase + Math.PI + (randB() - 0.5) * 0.45,
    tilt: -tiltBase * 0.7,
    // Pale lunar blue-ivory
    color: [0.78, 0.87, 1.0],
  };

  const initA = (nameA.trim()[0] ?? "A").toUpperCase();
  const initB = (nameB.trim()[0] ?? "B").toUpperCase();
  const codeNum = (seed % 8999) + 1000;
  const raH = String(Math.floor(rand() * 24)).padStart(2, "0");
  const raM = String(Math.floor(rand() * 60)).padStart(2, "0");
  const decD = String(18 + Math.floor(rand() * 38)).padStart(2, "0");
  const decM = String(Math.floor(rand() * 60)).padStart(2, "0");

  return {
    seed,
    seedA,
    seedB,
    catalog: `${initA}${initB} · ${codeNum}`,
    celestialRef: `RA ${raH}h ${raM}m · DEC +${decD}°${decM}′`,
    stars,
    asterism,
    orbitA,
    orbitB,
    nebulaAngle,
    nebulaShift,
  };
}

/** Smoothstep helper in [0, 1]. */
export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Computes the screen UV positions (0..1) of both orbiting lights for a given elapsed time (s)
 * and scroll merge progress (0..1). At merge = 1 they unite at the celestial center (0.5, 0.46).
 */
export function computeLightPositions(
  sky: CoupleSky,
  timeSec: number,
  mergeProgress: number,
  aspect: number,
): { a: [number, number]; b: [number, number]; merged: number } {
  const m = smoothstep(0.08, 0.86, mergeProgress);
  const decay = 1 - m;
  const isPortrait = aspect < 0.85;
  // Tighter horizontal ellipse on portrait; poise the orbit above the opening title & conjunction card.
  const xScale = isPortrait ? 0.82 : 1.05;
  const yScale = isPortrait ? 0.56 : 0.92;
  const cx = 0.5;
  const cy = isPortrait ? 0.25 + m * 0.08 : 0.41 - m * 0.06;

  // Add a subtle spiral twist as they draw closer together.
  const spiral = m * 1.35;

  const posFor = (o: BinaryOrbit, dir: number): [number, number] => {
    const angle = o.phase + timeSec * o.speed * dir + spiral * dir;
    const lx = Math.cos(angle) * o.rx * decay * xScale;
    const ly = Math.sin(angle) * o.ry * decay * yScale;
    const ct = Math.cos(o.tilt);
    const st = Math.sin(o.tilt);
    return [cx + (lx * ct - ly * st), cy + (lx * st + ly * ct)];
  };

  return {
    a: posFor(sky.orbitA, 1),
    b: posFor(sky.orbitB, 1),
    merged: smoothstep(0.65, 1.0, mergeProgress),
  };
}

/** Places a named guest star deterministically in the sky chart without crowding the edges. */
export function createGuestStar(
  name: string,
  coupleSeed: number,
  attending = true,
  isUser = false,
): GuestStar {
  const h = fnv1a(`${coupleSeed}::guest::${name}`);
  const rand = mulberry32(h);
  const num = (h % 8990) + 1010;
  return {
    id: `star-${h.toString(36)}`,
    name: name.trim(),
    x: 0.1 + rand() * 0.8,
    y: 0.14 + rand() * 0.68,
    size: 2.8 + rand() * 2.2,
    tint: GUEST_TINTS[Math.floor(rand() * GUEST_TINTS.length)],
    designation: `NGC ${num}`,
    attending,
    isUser,
  };
}
