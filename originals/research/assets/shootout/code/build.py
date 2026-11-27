"""Procedural (code-drawn) Rann art: the shoot-out's third art source.

Writes moon.svg, toran.svg, salt-tile.svg, horizon.svg, names.svg, corner.svg, cloth.svg,
demo.html and sheet.html next to this file. Deterministic: every irregularity comes from seeded noise.

Run (from the repo root):
  uv run --with uharfbuzz --with fonttools --with skia-pathops python \
    originals/research/assets/shootout/code/build.py --font <Eczar[wght].ttf>

The font is Eczar (SIL OFL 1.1), from
https://github.com/google/fonts/raw/main/ofl/eczar/Eczar%5Bwght%5D.ttf . Only glyph outlines are baked
into names.svg / demo.html (as paths); the font file itself is not shipped.
"""

import argparse
import xml.etree.ElementTree as ET
import io
import math
import os
import random
import re

import pathops
import uharfbuzz as hb
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

OUT = os.path.dirname(os.path.abspath(__file__))

# Palette (concepts.md, Rann)
INDIGO = "#1B2140"
SALT = "#F2EEE4"
SALT_SH = "#C9CEDB"
MADDER = "#B3262E"
MARIGOLD = "#E3A21A"
LEAF = "#2F7D5B"
MUD = "#A9785A"
MIRROR = "#D8DDE6"
# derived thread shades (documented in results.md)
INDIGO2 = "#2B3570"
MADDER2 = "#7E1A22"
STRAW = "#C4923C"


# ---------------------------------------------------------------- helpers
def fm(x):
    s = f"{x:.1f}"
    if s.endswith(".0"):
        s = s[:-2]
    if s == "-0":
        s = "0"
    return s


def pt(p):
    return f"{fm(p[0])} {fm(p[1])}"


def rgb(c):
    c = c.lstrip("#")
    return [int(c[i : i + 2], 16) for i in (0, 2, 4)]


def hexc(v):
    return "#%02x%02x%02x" % tuple(max(0, min(255, round(x))) for x in v)


def shade(c, k):
    return hexc([x * k for x in rgb(c)])


def mix(a, b, t):
    A, B = rgb(a), rgb(b)
    return hexc([A[i] + (B[i] - A[i]) * t for i in range(3)])


def vary(c, rng, amt=0.06):
    """Thread-lot variation: brightness and a small per-channel drift."""
    k = 1 + rng.uniform(-amt, amt)
    return hexc([x * k + rng.uniform(-5, 5) for x in rgb(c)])


class Noise:
    """Periodic 1-D value noise, seeded."""

    def __init__(self, seed, n=97):
        r = random.Random(seed)
        self.v = [r.uniform(-1, 1) for _ in range(n)]
        self.n = n

    def __call__(self, x):
        i = math.floor(x)
        t = x - i
        t = t * t * (3 - 2 * t)
        a = self.v[i % self.n]
        b = self.v[(i + 1) % self.n]
        return a + (b - a) * t


def smooth(pts, closed=False):
    """Quadratic midpoint smoothing; reads as a hand-guided needle line."""
    if closed:
        n = len(pts)
        mids = [((pts[i][0] + pts[(i + 1) % n][0]) / 2, (pts[i][1] + pts[(i + 1) % n][1]) / 2) for i in range(n)]
        d = f"M{pt(mids[-1])}"
        for i in range(n):
            d += f"Q{pt(pts[i])} {pt(mids[i])}"
        return d + "Z"
    if len(pts) < 3:
        return f"M{pt(pts[0])}L{pt(pts[-1])}"
    d = f"M{pt(pts[0])}"
    for i in range(1, len(pts) - 1):
        m = ((pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2)
        d += f"Q{pt(pts[i])} {pt(m)}"
    return d + f"L{pt(pts[-1])}"


def wobble(pts, amp, seed, freq=0.35):
    """Displace a polyline perpendicular to its direction with seeded noise."""
    nz = Noise(seed)
    out = []
    for i, (x, y) in enumerate(pts):
        a = pts[max(i - 1, 0)]
        b = pts[min(i + 1, len(pts) - 1)]
        dx, dy = b[0] - a[0], b[1] - a[1]
        L = math.hypot(dx, dy) or 1
        o = nz(i * freq) * amp
        out.append((x - dy / L * o, y + dx / L * o))
    return out


def line_pts(a, b, step=6):
    n = max(2, int(math.hypot(b[0] - a[0], b[1] - a[1]) / step) + 1)
    return [(a[0] + (b[0] - a[0]) * i / (n - 1), a[1] + (b[1] - a[1]) * i / (n - 1)) for i in range(n)]


def circle_pts(cx, cy, r, n=48, amp=0.0, seed=1):
    nz = Noise(seed)
    return [
        (
            cx + (r + nz(i * 0.5) * amp) * math.cos(2 * math.pi * i / n),
            cy + (r + nz(i * 0.5) * amp) * math.sin(2 * math.pi * i / n),
        )
        for i in range(n)
    ]


# ---------------------------------------------------------------- document
class Doc:
    """One SVG document. Classes and ids are prefixed so several docs can be inlined into one page."""

    def __init__(self, p, seed):
        self.p = p
        self.rng = random.Random(seed)
        self.css = {}
        self.defs = []
        self.n = 0
        self.has_mirror = False

    def nid(self):
        self.n += 1
        return f"{self.p}{self.n}"

    def _cls(self, name, rule):
        self.css[f".{self.p}{name}"] = rule
        return f"{self.p}{name}"

    def chain(self, d, col, w=2.4, inner=None, extra=""):
        """Chain stitch: round-capped dashes that just touch (the links) plus a darker, shorter inner
        dash centred in each link (the loop's open eye). One path in <defs>, two <use>s."""
        key = fm(w).replace(".", "_")
        L = w * 2.3
        dash = L - w * 0.95
        idash = dash * 0.45
        iw = w * 0.34
        off = (dash - idash) / 2
        s = self._cls("s", "fill:none;stroke-linecap:round;stroke-linejoin:round")
        o = self._cls(f"c{key}", f"stroke-width:{fm(w)}px;stroke-dasharray:{dash:.2f} {L - dash:.2f}")
        i = self._cls(
            f"c{key}i",
            f"stroke-width:{iw:.2f}px;stroke-dasharray:{idash:.2f} {L - idash:.2f};stroke-dashoffset:{-off:.2f}",
        )
        pid = self.nid()
        self.defs.append(f'<path id="{pid}" d="{d}"/>')
        ish = inner or shade(col, 0.55)
        return f'<use href="#{pid}" class="{s} {o}" stroke="{col}"{extra}/><use href="#{pid}" class="{s} {i}" stroke="{ish}"{extra}/>'

    def run(self, d, col, w=1.4, dash=None, gap=None, extra=""):
        """Running stitch."""
        dash = dash if dash is not None else w * 2.6
        gap = gap if gap is not None else w * 2.2
        key = f"{fm(w)}_{fm(dash)}_{fm(gap)}".replace(".", "p")
        s = self._cls("s", "fill:none;stroke-linecap:round;stroke-linejoin:round")
        r = self._cls(f"r{key}", f"stroke-width:{fm(w)}px;stroke-dasharray:{fm(dash)} {fm(gap)}")
        return f'<path class="{s} {r}" d="{d}" stroke="{col}"{extra}/>'

    def daisy(self, x, y, ang, length, col, w=1.5):
        """Lazy-daisy petal: a single elongated chain loop."""
        c, s = math.cos(ang), math.sin(ang)
        tip = (x + c * length, y + s * length)
        bw = length * 0.38
        nx, ny = -s * bw, c * bw
        m1 = (x + c * length * 0.55 + nx, y + s * length * 0.55 + ny)
        m2 = (x + c * length * 0.55 - nx, y + s * length * 0.55 - ny)
        d = f"M{pt((x, y))}Q{pt(m1)} {pt(tip)}Q{pt(m2)} {pt((x, y))}Z"
        s_ = self._cls("s", "fill:none;stroke-linecap:round;stroke-linejoin:round")
        return f'<path class="{s_}" d="{d}" stroke="{col}" stroke-width="{fm(w)}"/>'

    def knots(self, pts, col, r=1.3):
        """French knots."""
        return "".join(f'<circle cx="{fm(x)}" cy="{fm(y)}" r="{fm(r)}" fill="{col}"/>' for x, y in pts)

    def mirror(self, x, y, scale, thread, rot=None, cls=""):
        """Abhla mirror disc in a buttonhole-stitched socket. Defined once at r=10, then <use>d."""
        if not self.has_mirror:
            self.has_mirror = True
            ticks = ""
            for k in range(22):
                a = 2 * math.pi * k / 22
                ticks += f"M{pt((10.4 * math.cos(a), 10.4 * math.sin(a)))}L{pt((13.6 * math.cos(a), 13.6 * math.sin(a)))}"
            self.defs.append(
                f'<linearGradient id="{self.p}mg" x1="0" y1="0" x2="1" y2="1">'
                '<stop offset="0" stop-color="#6E7891"/><stop offset=".36" stop-color="#C9CEDB"/>'
                '<stop offset=".5" stop-color="#FFFFFF"/><stop offset=".63" stop-color="#B4BBCB"/>'
                '<stop offset="1" stop-color="#4E566D"/></linearGradient>'
                f'<g id="{self.p}m"><path d="{ticks}" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>'
                '<circle r="10.9" fill="none" stroke="currentColor" stroke-width="1.6"/>'
                f'<circle r="9.6" fill="url(#{self.p}mg)"/>'
                '<ellipse cx="-3.2" cy="-3.8" rx="2.8" ry="1.4" transform="rotate(-38 -3.2 -3.8)" fill="#fff" opacity=".85"/></g>'
            )
        rot = rot if rot is not None else self.rng.uniform(-25, 25)
        c = f' class="{cls}"' if cls else ""
        return f'<use href="#{self.p}m"{c} transform="translate({fm(x)} {fm(y)}) rotate({fm(rot)}) scale({scale:.3f})" color="{thread}"/>'

    def svg(self, vb, body, extra_css="", attrs="", title=""):
        css = "".join(f"{k}{{{v}}}" for k, v in self.css.items()) + extra_css
        t = f"<title>{title}</title>" if title else ""
        return (
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}"{attrs}>{t}'
            f"<style>{css}</style><defs>{''.join(self.defs)}</defs>{body}</svg>"
        )


# ---------------------------------------------------------------- 1. moon
def build_moon():
    d = Doc("mo", 11)
    rng = d.rng
    cx = cy = 150
    R = 70
    mirrors = []
    b = []
    # halo (static here; the demo replaces it with a compositor-animated HTML layer)
    d.defs.append(
        f'<radialGradient id="mohg"><stop offset=".42" stop-color="{SALT}" stop-opacity=".34"/>'
        f'<stop offset="1" stop-color="{SALT}" stop-opacity="0"/></radialGradient>'
    )
    b.append(f'<circle class="mohalo" cx="{cx}" cy="{cy}" r="150" fill="url(#mohg)"/>')
    # appliqué disc
    b.append(f'<path d="{smooth(circle_pts(cx, cy, R + 1, 40, 0.8, 3), True)}" fill="#E9E4D6"/>')
    # spiral chain-stitch fill, split into thread lots
    turns, r0, r1 = 15, 3, 66.5
    steps = turns * 22
    nz = Noise(5)
    pts = []
    for i in range(steps + 1):
        th = 2 * math.pi * turns * i / steps
        r = r0 + (r1 - r0) * i / steps + nz(i * 0.21) * 0.55
        pts.append((cx + r * math.cos(th), cy + r * math.sin(th)))
    lots = [SALT, MIRROR, "#E8DFC8", "#E2E4EA", SALT, "#EFE8D6"]
    cuts = sorted(rng.sample(range(30, steps - 20), 5))
    bounds = [0] + cuts + [steps]
    for k in range(len(bounds) - 1):
        seg = pts[bounds[k] : bounds[k + 1] + 1]
        b.append(d.chain(smooth(seg), vary(lots[k % len(lots)], rng, 0.03), 2.6, inner="#A9AFBF"))
    # maria: two appliqué patches with running-stitch edges
    for (mx, my, mr, sd) in [(cx - 20, cy - 14, 17, 21), (cx + 22, cy + 18, 12, 22), (cx - 6, cy + 30, 8, 23)]:
        p = circle_pts(mx, my, mr, 18, mr * 0.22, sd)
        b.append(f'<path d="{smooth(p, True)}" fill="{SALT_SH}" opacity=".5"/>')
        b.append(d.run(smooth(p, True), "#9EA6BA", 1.1))
    # cloth weave over the disc (feTurbulence, used once, static)
    d.defs.append(
        '<filter id="mow" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".9 .12" '
        'numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 .12 0 0 0 0 .14 0 0 0 0 .25 1.6 0 0 0 -.62"/></filter>'
        f'<clipPath id="moc"><circle cx="{cx}" cy="{cy}" r="{R}"/></clipPath>'
    )
    b.append(f'<g clip-path="url(#moc)"><rect x="{cx - R}" y="{cy - R}" width="{2 * R}" height="{2 * R}" filter="url(#mow)" opacity=".55"/></g>')
    # disc edge + marigold running ring
    b.append(d.chain(smooth(circle_pts(cx, cy, R + 0.5, 44, 0.5, 8), True), "#B7BDCC", 2.4))
    b.append(d.run(smooth(circle_pts(cx, cy, 77, 52, 0.6, 9), True), MARIGOLD, 1.5))
    # rays and mirror ring
    for k in range(24):
        a = math.radians(k * 15 + rng.uniform(-1.3, 1.3) - 90)
        long_ = k % 2 == 0
        ra, rb = (82, 136 + rng.uniform(-3, 3)) if long_ else (106, 123 + rng.uniform(-2, 2))
        seg = [(cx + r * math.cos(a), cy + r * math.sin(a)) for r in [ra + (rb - ra) * t / 5 for t in range(6)]]
        seg = wobble(seg, 1.4, 40 + k, 0.7)
        col = vary(SALT if k % 4 in (0, 1) else MIRROR, rng, 0.04)
        b.append(d.chain(smooth(seg), col, 2.4 if long_ else 2.1, inner="#8E95A8"))
        if not long_:
            mx, my = cx + 93 * math.cos(a), cy + 93 * math.sin(a)
            mirrors.append((mx, my, 6.2 * 1.36))
            b.append(d.mirror(mx, my, 0.62, MARIGOLD if k % 4 == 1 else MADDER))
    svg = d.svg("0 0 300 300", "".join(b), title="Moon, chain-stitch rays and abhla mirror ring (code-drawn)")
    return svg, mirrors, (300, 300)


# ---------------------------------------------------------------- 2. toran
def build_toran():
    d = Doc("to", 23)
    rng = d.rng
    W = 1050
    b = []
    mirrors = []
    # flaps (drawn first, band overlaps their tops)
    flap_fill = [MARIGOLD, INDIGO2, LEAF, MADDER2, INDIGO2]
    flap_thread = {MARIGOLD: MADDER, INDIGO2: SALT, LEAF: MARIGOLD, MADDER2: MARIGOLD}
    for k in range(10):
        sym = min(k, 9 - k)
        fill = flap_fill[sym]
        th = flap_thread[fill]
        x0, x1 = 105 * k + 2, 105 * (k + 1) - 2
        xm = (x0 + x1) / 2
        tip = (xm + rng.uniform(-2, 2), 226 + rng.uniform(-3, 3))
        rot = rng.uniform(-1.4, 1.4)
        g = [f'<g transform="rotate({fm(rot)} {fm(xm)} 74)">']
        # slightly sagging appliqué edges
        lpts = wobble(line_pts((x0, 70), tip, 12), 1.2, 100 + k)
        rpts = wobble(line_pts(tip, (x1, 70), 12), 1.2, 200 + k)
        poly = lpts + rpts[1:]
        g.append(f'<path d="{smooth(poly, True)}" fill="{vary(fill, rng, 0.03)}"/>')

        # chain-stitch outline, inset
        def inset(p, f):
            return (xm + (p[0] - xm) * f, 74 + (p[1] - 74) * f)

        ol = [inset(p, 0.9) for p in lpts] + [inset(p, 0.9) for p in rpts[1:]]
        g.append(d.chain(smooth(ol), vary(th, rng), 2.2))
        inner = [inset(p, 0.66) for p in lpts] + [inset(p, 0.66) for p in rpts[1:]]
        g.append(d.run(smooth(inner), mix(th, fill, 0.35), 1.2))
        # stem with lazy-daisy pairs
        stem = wobble(line_pts((xm, 92), (xm, 166), 8), 0.8, 300 + k)
        g.append(d.chain(smooth(stem), vary(th, rng), 1.7))
        for j, yy in enumerate((104, 124, 144)):
            ln = 13 - j * 2.5
            g.append(d.daisy(xm, yy, math.radians(-145), ln, vary(th, rng)))
            g.append(d.daisy(xm, yy, math.radians(-35), ln, vary(th, rng)))
        g.append(d.knots([(xm, 176), (xm - 5, 184), (xm + 5, 184)], SALT if fill != INDIGO2 else MARIGOLD, 1.8))
        # tassel + bead
        for t in range(5):
            dx = (t - 2) * 1.6
            g.append(
                f'<path d="M{pt(tip)}l{fm(dx)} {fm(16 + rng.uniform(-2, 3))}" stroke="{vary(MADDER if t % 2 else MARIGOLD, rng)}" stroke-width="1.4" stroke-linecap="round"/>'
            )
        g.append(f'<circle cx="{fm(tip[0])}" cy="{fm(tip[1])}" r="3.4" fill="{MARIGOLD}" stroke="{MADDER2}" stroke-width="1"/>')
        g.append("</g>")
        b.append("".join(g))
    # cord
    b.append(f'<path d="M0 5H{W}" stroke="{MADDER2}" stroke-width="6.5"/>')
    b.append(d.run(f"M0 5H{W}", MARIGOLD, 5, 1.6, 3.4))
    # band
    top = wobble(line_pts((0, 9), (W, 9), 35), 0.9, 7)
    bot = wobble(line_pts((W, 77), (0, 77), 35), 1.1, 8)
    b.append(f'<path d="{smooth(top + bot, True)}" fill="{MADDER}"/>')
    for y, s in ((15.5, 9), (70.5, 10)):
        b.append(d.chain(smooth(wobble(line_pts((4, y), (W - 4, y), 14), 0.7, s)), vary(MARIGOLD, rng, 0.03), 2.3))
    for y, s in ((21.5, 11), (64.5, 12)):
        b.append(d.run(smooth(wobble(line_pts((6, y), (W - 6, y), 18), 0.5, s)), SALT, 1.1, 2.6, 2.4))
    # 21 mirror sockets
    for k in range(21):
        x = 25 + 50 * k
        mirrors.append((x, 42.5, 12.5 * 1.36))
        b.append(d.mirror(x, 42.5, 1.25, MARIGOLD if k % 2 == 0 else SALT, cls=f"tom tom{k}"))
    # four-petal flowers between sockets
    for k in range(20):
        x = 50 + 50 * k
        col = LEAF if k % 2 == 0 else INDIGO2
        for a in (-90, 0, 90, 180):
            b.append(d.daisy(x, 42.5, math.radians(a + 45), 7.5, vary(col, rng), 1.4))
        b.append(d.knots([(x, 42.5)], MARIGOLD, 1.9))
    svg = d.svg(f"0 0 {W} 250", "".join(b), title="Toran with 21 abhla mirror sockets (code-drawn)")
    return svg, mirrors, (W, 250)


# ---------------------------------------------------------------- 3a. salt-crust tile (seamless)
def rounded(P, r):
    """Closed polygon with corners rounded by ~r (hand-cut appliqué edges)."""
    n = len(P)
    d = ""
    for i in range(n):
        p, a, c = P[i], P[i - 1], P[(i + 1) % n]
        la = math.hypot(a[0] - p[0], a[1] - p[1]) or 1
        lc = math.hypot(c[0] - p[0], c[1] - p[1]) or 1
        ta, tc = min(r / la, 0.4), min(r / lc, 0.4)
        q0 = (p[0] + (a[0] - p[0]) * ta, p[1] + (a[1] - p[1]) * ta)
        q1 = (p[0] + (c[0] - p[0]) * tc, p[1] + (c[1] - p[1]) * tc)
        d += ("M" if i == 0 else "L") + f"{pt(q0)}Q{pt(p)} {pt(q1)}"
    return d + "Z"


def build_salt():
    d = Doc("st", 31)
    W, H = 280, 240  # 8 x 35 by 12 x 20: the hex-corner lattice wraps exactly, so the tile is seamless
    NX, NY = 8, 12

    def corner(x, y):
        ix, iy = round(x / 35), round(y / 20)
        r = random.Random((ix % NX) * 131 + (iy % NY) * 7919 + 17)
        return (x + r.uniform(-11, 11), y + r.uniform(-8, 8)), (ix % NX, iy % NY)

    plates = ["#F2EEE4", "#EEEBE3", "#E9E7E2", "#F5F2EB", "#E7E8EC", "#EFEBE1"]
    b = [f'<rect width="{W}" height="{H}" fill="#A9B1C4"/>']
    edges = {}
    subs = []
    for r in range(-1, 6):
        for c in range(-1, 6):
            cx = 70 * c + (35 if r % 2 else 0)
            cy = 60 * r
            if cx < -50 or cx > W + 50 or cy < -50 or cy > H + 50:
                continue
            raw = [(cx + 35, cy - 20), (cx + 35, cy + 20), (cx, cy + 40), (cx - 35, cy + 20), (cx - 35, cy - 20), (cx, cy - 40)]
            cs = [corner(x, y) for x, y in raw]
            P = [p for p, _ in cs]
            gx = sum(p[0] for p in P) / 6
            gy = sum(p[1] for p in P) / 6
            key = (c % 4, r % 4)
            rr = random.Random(key[0] * 97 + key[1] * 13 + 5)
            fill = plates[rr.randrange(len(plates))]

            def ins(p, dist):
                L = math.hypot(p[0] - gx, p[1] - gy)
                return (gx + (p[0] - gx) * (L - dist) / L, gy + (p[1] - gy) * (L - dist) / L)

            b.append(f'<path d="{rounded([ins(p, 2.4) for p in P], 4)}" fill="{fill}"/>')
            b.append(d.run(rounded([ins(p, 9) for p in P], 6), "#CCD2DE", 0.9, 2.4, 2.2))
            if rr.random() < 0.45:
                b.append(d.knots([(gx + rr.uniform(-7, 7), gy + rr.uniform(-7, 7)) for _ in range(rr.randint(1, 3))], "#D2D8E3", 1.2))
            # a third of the plates carry a secondary crack from a corner towards the opposite edge
            if rr.random() < 0.35:
                i = rr.randrange(6)
                a = P[i]
                o1, o2 = P[(i + 3) % 6], P[(i + 4) % 6]
                t = rr.uniform(0.3, 0.7)
                e = (o1[0] + (o2[0] - o1[0]) * t, o1[1] + (o2[1] - o1[1]) * t)
                m = ((a[0] + e[0]) / 2 + rr.uniform(-4, 4), (a[1] + e[1]) / 2 + rr.uniform(-4, 4))
                subs.append(f"M{pt(a)}L{pt(m)}L{pt(e)}")
            # crack edges, oriented by wrapped lattice key so the copies across a seam dash identically
            for i in range(6):
                (pa, ka), (pb, kb) = cs[i], cs[(i + 1) % 6]
                if ka > kb:
                    (pa, ka), (pb, kb) = (pb, kb), (pa, ka)
                ek = (round(pa[0]), round(pa[1]), round(pb[0]), round(pb[1]))
                edges.setdefault(ek, f"M{pt(pa)}L{pt(pb)}")
    ridge = "".join(edges.values())
    sub = "".join(subs)
    # raised salt ridges: soft shadow, then a bright chain stitch on every crack
    b.append(f'<path d="{ridge}{sub}" transform="translate(.8 1.5)" fill="none" stroke="#8E97AE" stroke-width="3.4" stroke-linecap="round" opacity=".45"/>')
    b.append(d.chain(ridge, "#FDFCF8", 2.8, inner="#B3BBCC"))
    b.append(d.chain(sub, "#F7F5EF", 1.7, inner="#C0C7D5"))
    svg = d.svg(f"0 0 {W} {H}", "".join(b), title="Seamless cracked salt-crust tile (code-drawn)")
    return svg


# ---------------------------------------------------------------- 3b. horizon strip with bhungas
def bhunga(d, x, base, s):
    rng = d.rng
    g = [f'<g transform="translate({fm(x)} {fm(base)}) scale({s})">']
    g.append(f'<ellipse cx="0" cy="1" rx="30" ry="4" fill="{SALT_SH}" opacity=".7"/>')
    body = f"M-19 0Q0 4 19 0L19 -24Q0 -21 -19 -24Z"
    g.append(f'<path d="{body}" fill="{vary(MUD, rng, 0.04)}"/>')
    # lime-washed band with lippan zigzag and tiny mirrors
    g.append(f'<path d="M-19 -14Q0 -11 19 -14L19 -8Q0 -5 -19 -8Z" fill="{SALT}"/>')
    zz = "M-18 -12" + "".join(f"L{-18 + i * 3} {-12 + (3 if i % 2 else 0)}" for i in range(1, 13))
    g.append(d.run(zz, MADDER, 0.8, 1.6, 0.9))
    g.append(d.knots([(-12, -18.5), (12, -18.5)], MIRROR, 1.2))
    # door
    g.append(f'<path d="M-5 1.5V-12Q0 -17 5 -12V1.5Z" fill="{INDIGO}"/>')
    g.append(d.chain("M-5 1.5V-12Q0 -17 5 -12V1.5", MARIGOLD, 1.2))
    g.append(d.chain(body, "#6E4A33", 1.3))
    # thatched cone
    roof = "M0 -60Q-8 -40 -27 -23Q0 -16 27 -23Q8 -40 0 -60Z"
    g.append(f'<path d="{roof}" fill="{vary(STRAW, rng, 0.05)}"/>')
    hatch = "".join(f"M0 -58L{fm(-24 + i * 6 + rng.uniform(-1, 1))} {fm(-22 + abs(i - 4) * -0.6)}" for i in range(9))
    g.append(d.run(hatch, "#8A6220", 0.8, 2.2, 1.6))
    g.append(d.chain(roof, "#7A5420", 1.3))
    g.append(f'<path d="M0 -60V-67" stroke="#7A5420" stroke-width="1.6" stroke-linecap="round"/>')
    g.append(d.knots([(0, -68)], MARIGOLD, 1.8))
    g.append("</g>")
    return "".join(g)


def build_horizon():
    d = Doc("hz", 41)
    rng = d.rng
    W, H, HY = 1200, 160, 100
    b = []
    top = wobble(line_pts((0, HY), (W, HY), 30), 0.8, 3)
    d.defs.append(
        f'<linearGradient id="hzg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9DAE0"/>'
        f'<stop offset="1" stop-color="{SALT}"/></linearGradient>'
    )
    b.append(f'<path d="{smooth(top)}L{W} {H}L0 {H}Z" fill="url(#hzg)"/>')
    b.append(d.chain(smooth(top), "#B6BCCB", 1.8))
    y, gap, w = HY + 4, 3.0, 0.8
    k = 0
    while y < H:
        ln = wobble(line_pts((0, y), (W, y), 40), 0.6, 60 + k)
        b.append(d.run(smooth(ln), "#C5CAD6", w, 2 + w * 3, 1.5 + w * 2.5))
        k += 1
        gap *= 1.38
        w = min(w * 1.12, 1.6)
        y += gap
    # thorn scrub as cross-stitch clusters
    for sx in (196, 232, 470, 820, 1010):
        for _ in range(rng.randint(4, 8)):
            px, py = sx + rng.uniform(-9, 9), HY - 1 + rng.uniform(-6, 1)
            sz = rng.uniform(1.6, 2.6)
            col = vary(LEAF, rng, 0.12)
            b.append(
                f'<path d="M{fm(px - sz)} {fm(py - sz)}l{fm(2 * sz)} {fm(2 * sz)}M{fm(px + sz)} {fm(py - sz)}l{fm(-2 * sz)} {fm(2 * sz)}" stroke="{col}" stroke-width="1.1" stroke-linecap="round"/>'
            )
    for x, base, s in ((52, 107, 0.82), (104, 111, 1.0), (150, 106, 0.7)):
        b.append(bhunga(d, x, base, s))
    svg = d.svg(f"0 0 {W} {H}", "".join(b), title="Salt-flat horizon with three bhunga huts (code-drawn)")
    return svg


# ---------------------------------------------------------------- 4. chain-stitch lettering
class Shaper:
    def __init__(self, font_path, wght):
        tt = TTFont(font_path)
        if "fvar" in tt:
            tt = instancer.instantiateVariableFont(tt, {"wght": wght})
        bio = io.BytesIO()
        tt.save(bio)
        data = bio.getvalue()
        self.tt = TTFont(io.BytesIO(data))
        self.gs = self.tt.getGlyphSet()
        self.order = self.tt.getGlyphOrder()
        self.face = hb.Face(hb.Blob(data))
        self.font = hb.Font(self.face)
        self.upem = self.face.upem

    def line(self, text, size, x, baseline, align="center", tracking=0.0):
        """Shape a whole run (proper Indic shaping, no per-letter split), union the glyphs into one outline.
        Returns (contours [(d, xmin, xmax)], union_d, width)."""
        buf = hb.Buffer()
        buf.add_str(text)
        buf.guess_segment_properties()
        hb.shape(self.font, buf, {"kern": True, "liga": True})
        s = size / self.upem
        adv = sum(p.x_advance for p in buf.glyph_positions) + tracking * self.upem * (len(buf.glyph_infos) - 1)
        width = adv * s
        ox = x - width / 2 if align == "center" else x
        path = pathops.Path()
        pen = path.getPen(glyphSet=self.gs)
        cx = 0
        for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
            name = self.order[info.codepoint]
            tp = TransformPen(pen, (s, 0, 0, -s, ox + (cx + pos.x_offset) * s, baseline - pos.y_offset * s))
            self.gs[name].draw(tp)
            cx += pos.x_advance + tracking * self.upem
        path.simplify(fix_winding=True)
        sp = SVGPathPen(None, ntos=fm)
        path.draw(sp)
        dd = sp.getCommands()
        conts = []
        for c in re.findall(r"M[^M]*", dd):
            xs = [float(v) for v in re.findall(r"-?\d+(?:\.\d+)?", c)[0::2]]
            conts.append((c, min(xs), max(xs)))
        conts.sort(key=lambda t: t[1])
        return conts, dd, width


def build_names(shaper, sh_light):
    d = Doc("nm", 51)
    W, H = 560, 230
    b = []
    d.defs.append(
        f'<pattern id="nmsat" width="2.6" height="2.6" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)">'
        f'<rect width="2.6" height="2.6" fill="#E9E2D0"/><path d="M0 .7H2.6" stroke="#FFFDF6" stroke-width="1.15"/></pattern>'
        f'<pattern id="nmsat2" width="2.4" height="2.4" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">'
        f'<rect width="2.4" height="2.4" fill="#E2A01F"/><path d="M0 .6H2.4" stroke="#F5C55A" stroke-width="1"/></pattern>'
    )
    lines = [
        ("काव्या और सिद्धार्थ", 66, 92, "nmsat", "#E3A21A", 0.0, "hi"),
        ("Kavya & Siddharth", 42, 186, "nmsat2", "#F2EEE4", 0.35, "en"),
    ]
    mask = []
    for text, size, base, pat, thread, t0, lang in lines:
        conts, union_d, width = shaper.line(text, size, W / 2, base)
        x0, x1 = W / 2 - width / 2, W / 2 + width / 2
        # satin fill (fades in), chain-stitch outline (stitches on, contour by contour in reading order)
        b.append(f'<g lang="{lang}"><path class="nmfill" style="--fd:{t0 + 0.9:.2f}s" d="{union_d}" fill="url(#{pat})"/>')
        b.append(f'<g mask="url(#nmk{lang})">{d.chain(union_d, thread, 2.1, inner=shade(thread, 0.5))}</g></g>')
        m = [f'<mask id="nmk{lang}" maskUnits="userSpaceOnUse" x="0" y="0" width="{W}" height="{H}">']
        for c, cx0, cx1 in conts:
            delay = t0 + 1.25 * (cx0 - x0) / (x1 - x0)
            dur = 0.45 + min(0.6, (cx1 - cx0) / 160)
            m.append(f'<path class="nmd" pathLength="1" style="--d:{delay:.2f}s;--t:{dur:.2f}s" d="{c}"/>')
        m.append("</mask>")
        mask.append("".join(m))
    # divider: running stitch with a centre mirror
    b.append(f'<g class="nmfill" style="--fd:1.1s">{d.run("M150 128H262M298 128H410", MARIGOLD, 1.3, 3.4, 2.6)}</g>')
    b.append(f'<g class="nmfill" style="--fd:1.1s">{d.mirror(280, 128, 0.62, MADDER, rot=0)}</g>')
    d.defs.extend(mask)
    css = (
        ".nmd{fill:none;stroke:#fff;stroke-width:7px;stroke-dasharray:1 1;stroke-dashoffset:1;"
        "animation:nmdraw var(--t) cubic-bezier(.22,1,.36,1) calc(var(--nm-start,.3s) + var(--d)) forwards}"
        ".nmfill{opacity:0;animation:nmfade .9s ease-out calc(var(--nm-start,.3s) + var(--fd)) forwards}"
        "@keyframes nmdraw{to{stroke-dashoffset:0}}@keyframes nmfade{to{opacity:1}}"
        "@media (prefers-reduced-motion:reduce){.nmd{animation:none;stroke-dashoffset:0}.nmfill{animation:none;opacity:1}}"
    )
    svg = d.svg(
        f"0 0 {W} {H}",
        "".join(b),
        extra_css=css,
        attrs=' role="img" aria-label="काव्या और सिद्धार्थ · Kavya &amp; Siddharth"',
        title="Kavya &amp; Siddharth",
    )
    return svg, [(280, 128, 6.2 * 1.36)], (W, H)


# ---------------------------------------------------------------- 5. border corner
def corner_body(d, seed=0):
    rng = d.rng
    b = []
    S = 160
    # kodi teeth (running-stitch zigzag) on the outer edge
    zz = "M4 160" + "".join(f"L{4 + (5 if i % 2 else 0)} {160 - i * 5}" for i in range(1, 32)) + "L4 4"
    zz += "".join(f"L{4 + i * 5} {4 + (5 if i % 2 else 0)}" for i in range(1, 32)) + "L160 4"
    b.append(d.run(zz, MADDER, 1.2, 2.4, 1.4))
    L1 = smooth(wobble(line_pts((14, 160), (14, 14), 10), 0.5, 3) + wobble(line_pts((14, 14), (160, 14), 10), 0.5, 4)[1:])
    b.append(d.chain(L1, vary(MARIGOLD, rng, 0.03), 2.2))
    L2 = "M22 160V22H160"
    b.append(d.run(L2, SALT, 1.1, 2.6, 2.2))
    # wave vines along both arms
    wv = [(66 + i * 3, 33 + 3.2 * math.sin(i * 0.55)) for i in range(32)]
    b.append(d.chain(smooth(wobble(wv, 0.4, 9)), vary(MADDER, rng), 1.8))
    wv2 = [(33 + 3.2 * math.sin(i * 0.55), 66 + i * 3) for i in range(32)]
    b.append(d.chain(smooth(wobble(wv2, 0.4, 10)), vary(MADDER, rng), 1.8))
    mirrors = []
    for p in ((96, 33), (138, 33), (33, 96), (33, 138)):
        mirrors.append((p[0], p[1], 5.4 * 1.36))
        b.append(d.mirror(p[0], p[1], 0.54, LEAF))
    # rosette
    cx = cy = 46
    for k in range(8):
        a = math.radians(k * 45 + 22.5)
        b.append(d.daisy(cx + 9.5 * math.cos(a), cy + 9.5 * math.sin(a), a, 12, vary(MADDER if k % 2 else MARIGOLD, rng), 1.7))
    b.append(d.knots([(cx + 26 * math.cos(math.radians(k * 45)), cy + 26 * math.sin(math.radians(k * 45))) for k in range(8)], LEAF, 1.9))
    mirrors.append((cx, cy, 7.2 * 1.36))
    b.append(d.mirror(cx, cy, 0.72, MARIGOLD))
    return "".join(b), mirrors


def build_corner():
    d = Doc("co", 61)
    body, _ = corner_body(d)
    return d.svg("0 0 160 160", body, title="Embroidered border corner, running stitch and abhla (code-drawn)")


def build_card(shaper):
    """Demo-only: an appliqué name patch framed by four corners (reusing the corner motif) + date line."""
    d = Doc("cd", 71)
    W, H = 340, 204
    sc = 0.52
    b = [f'<path d="{smooth(wobble([(4, 4), (W / 2, 3), (W - 4, 4), (W - 3, H / 2), (W - 4, H - 4), (W / 2, H - 3), (4, H - 4), (3, H / 2)], 0.8, 2), True)}" fill="#252C57"/>']
    body, cm = corner_body(d)
    d.defs.append(f'<g id="cdc">{body}</g>')
    mirrors = []
    for sx, sy, tx, ty in ((1, 1, 0, 0), (-1, 1, W, 0), (1, -1, 0, H), (-1, -1, W, H)):
        b.append(f'<use href="#cdc" transform="translate({tx} {ty}) scale({fm(sx * sc)} {fm(sy * sc)})"/>')
        for x, y, r in cm:
            mirrors.append((tx + sx * sc * x, ty + sy * sc * y, r * sc))
    e = 160 * sc
    for off, kind in ((14 * sc, "c"), (22 * sc, "r")):
        segs = [((e, off), (W - e, off)), ((e, H - off), (W - e, H - off)), ((off, e), (off, H - e)), ((W - off, e), (W - off, H - e))]
        dd = "".join(f"M{pt(a)}L{pt(c)}" for a, c in segs)
        b.append(d.chain(dd, MARIGOLD, 2.2 * sc + 0.4) if kind == "c" else d.run(dd, SALT, 0.9, 2.2, 1.8))
    conts, dd, _ = shaper.line("19 – 21 FEBRUARY 2027", 11, W / 2, H - 24, tracking=0.12)
    b.append(f'<path class="cddate" d="{dd}" fill="{SALT_SH}"/>')
    svg = d.svg(f"0 0 {W} {H}", "".join(b))
    return svg, mirrors, (W, H)


# ---------------------------------------------------------------- cloth texture tile
def build_cloth():
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180"><filter id="w" x="0" y="0" width="1" height="1">'
        '<feTurbulence type="fractalNoise" baseFrequency=".7 .035" numOctaves="2" seed="3" stitchTiles="stitch" result="a"/>'
        '<feTurbulence type="fractalNoise" baseFrequency=".035 .7" numOctaves="2" seed="9" stitchTiles="stitch" result="b"/>'
        '<feBlend in="a" in2="b" mode="multiply"/>'
        '<feColorMatrix values="0 0 0 0 .05 0 0 0 0 .06 0 0 0 0 .14 -.7 0 0 0 .33"/></filter>'
        '<rect width="180" height="180" filter="url(#w)"/></svg>'
    )


# ---------------------------------------------------------------- demo
def strip(svg):
    return re.sub(r'^<svg xmlns="http://www.w3.org/2000/svg"', "<svg", svg)


def overlay(mirrors, size, cls):
    W, H = size
    return "".join(
        f'<i class="{cls}" style="left:{(x - r) / W * 100:.3f}%;top:{(y - r) / H * 100:.3f}%;width:{2 * r / W * 100:.3f}%;height:{2 * r / H * 100:.3f}%"></i>'
        for x, y, r in mirrors
    )


def datauri(svg):
    from urllib.parse import quote

    return "data:image/svg+xml," + quote(svg, safe=" =:/;,'()-.")


def stars():
    rng = random.Random(77)
    out = []
    for _ in range(46):
        x, y = rng.uniform(0, 1000), rng.uniform(0, 560)
        s = rng.uniform(1.2, 2.6)
        c = MARIGOLD if rng.random() < 0.25 else SALT
        out.append(f"M{fm(x - s)} {fm(y - s)}l{fm(2 * s)} {fm(2 * s)}M{fm(x + s)} {fm(y - s)}l{fm(-2 * s)} {fm(2 * s)}")
    return (
        '<svg class="stars" viewBox="0 0 1000 560" preserveAspectRatio="xMidYMin slice" aria-hidden="true">'
        f'<path d="{"".join(out[::2])}" stroke="{SALT}" stroke-width="1.1" stroke-linecap="round" opacity=".7"/>'
        f'<path d="{"".join(out[1::2])}" stroke="{MARIGOLD}" stroke-width="1.1" stroke-linecap="round" opacity=".6"/></svg>'
    )


def write(name, text):
    if name.endswith(".svg"):
        ET.fromstring(text)  # raises on malformed XML

    with open(os.path.join(OUT, name), "w", encoding="utf-8", newline="\n") as f:
        f.write(text)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--font", required=True, help="path to Eczar[wght].ttf (OFL)")
    a = ap.parse_args()
    if not os.path.isfile(a.font):
        raise SystemExit(f"font not found: {a.font}")
    sh600 = Shaper(a.font, 600)
    sh500 = Shaper(a.font, 500)

    moon, moon_m, moon_sz = build_moon()
    toran, toran_m, toran_sz = build_toran()
    salt = build_salt()
    horizon = build_horizon()
    names, names_m, names_sz = build_names(sh600, sh500)
    corner = build_corner()
    card, card_m, card_sz = build_card(sh500)
    cloth = build_cloth()

    for n, s in (
        ("moon.svg", moon),
        ("toran.svg", toran),
        ("salt-tile.svg", salt),
        ("horizon.svg", horizon),
        ("names.svg", names),
        ("corner.svg", corner),
        ("cloth.svg", cloth),
    ):
        write(n, s)

    tpl = open(os.path.join(OUT, "demo.template.html"), encoding="utf-8").read()
    rep = {
        "{{STARS}}": stars(),
        "{{MOON}}": strip(moon),
        "{{MOON_M}}": overlay(moon_m, moon_sz, "g"),
        "{{HORIZON}}": strip(horizon).replace("<svg", '<svg preserveAspectRatio="xMinYMax slice" aria-hidden="true"', 1),
        "{{CARD}}": strip(card),
        "{{CARD_M}}": overlay(card_m, card_sz, "g"),
        "{{NAMES}}": strip(names),
        "{{NAMES_M}}": overlay(names_m, names_sz, "g"),
        "{{TORAN}}": strip(toran).replace("<svg", '<svg aria-hidden="true"', 1),
        "{{TORAN_M}}": overlay(toran_m, toran_sz, "g"),
        "{{SALT_URI}}": datauri(salt),
        "{{CLOTH_URI}}": datauri(cloth),
    }
    for k, v in rep.items():
        if k not in tpl:
            raise SystemExit(f"template is missing {k}")
        tpl = tpl.replace(k, v)
    write("demo.html", tpl)
    print("mirrors:", len(moon_m) + len(toran_m) + len(card_m) + len(names_m))


if __name__ == "__main__":
    main()
