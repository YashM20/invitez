"""Rann placeholder prep: download public sources, key/crop/mask into PNG intermediates.

Usage: python -I prep.py <cache_dir> <out_dir>
Then:  bun run src/originals/rann/tools/encode.ts <out_dir>
       (sharp -> AVIF + WebP in public/o/rann/placeholder, plus the manifest sizes)

Sources and licences are listed in public/o/rann/placeholder/PLACEHOLDERS.md. Every file made here is
a stand-in, to be replaced by generated (agy/Gemini) art under the same manifest keys.
"""

import json
import os
import sys
import time
import urllib.parse
import urllib.request

import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../.."))
SHOOT = os.path.join(ROOT, "originals/research/assets/shootout/agy-plus/raw")
COMMONS = {
    "shawl.jpg": ("Shawl from India, Rabari culture, Honolulu Museum of Art 6794.1.JPG", 1350),
    "hanging.jpg": ("Embroidered hanging, Kutch (western India.jpg", 1185),
    "carriers.jpg": ("Baby carriers from India, Sindh or Kutch, Honolulu Museum of Art 5449.jpg", 3000),
    "garba.jpg": ("Navratri Garba Dancers.jpg", 1920),
    "whitedesert.jpg": ("White salt desert at Rann of Kutch.jpg", 2000),
    "saltdesert.jpg": ("Salt desert, Great Rann of Kutch (16494913578).jpg", 1280),
    "shirt.jpg": ("Woman’s shirt from Kutch, Gujarat, India, IMA 55114.jpg".replace("’", "'"), 2000),
    "quilt.jpg": ("Sindhi Pakistani Quilt.jpg", 2000),
}


def fetch(cache: str) -> None:
    os.makedirs(cache, exist_ok=True)
    for name, (title, width) in COMMONS.items():
        path = os.path.join(cache, name)
        if os.path.exists(path) and os.path.getsize(path) > 10_000:
            continue
        url = (
            "https://commons.wikimedia.org/wiki/Special:FilePath/"
            + urllib.parse.quote(title)
            + f"?width={width}"
        )
        req = urllib.request.Request(url, headers={"User-Agent": "invite-template-builder/0.1"})
        with urllib.request.urlopen(req) as r, open(path, "wb") as f:
            f.write(r.read())
        Image.open(path).verify()  # fail loud on an HTML error page
        time.sleep(1.5)


def rgb_hsv(a: np.ndarray):
    rgb = a[..., :3].astype(np.float32) / 255.0
    mx = rgb.max(-1)
    mn = rgb.min(-1)
    d = mx - mn + 1e-6
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    h = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) / 6
    s = np.where(mx > 0, (mx - mn) / (mx + 1e-6), 0)
    return h, s, mx


def key_magenta(img: Image.Image, h_lo=0.78, h_hi=0.97, v_min=0.45, s_full=0.55, s_none=0.28):
    """Soft-key magenta backgrounds (the shoot-out's #FF00FF drifts, so key by hue band)."""
    a = np.array(img.convert("RGB")).astype(np.float32)
    h, s, v = rgb_hsv(a)
    inband = (h >= h_lo) & (h <= h_hi) & (v >= v_min)
    t = np.clip((s - s_none) / (s_full - s_none), 0, 1)
    alpha = np.where(inband, 1 - t, 1.0)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    spill = inband & (alpha > 0)
    lim = np.minimum(np.minimum(r, b), g + 30)
    a[..., 0] = np.where(spill, lim, r)
    a[..., 2] = np.where(spill, lim, b)
    # drop isolated specks: keep solid components larger than 0.2% of the image
    solid = alpha > 0.5
    lab, n = ndimage.label(solid)
    if n:
        sizes = ndimage.sum(solid, lab, range(1, n + 1))
        keep = np.isin(lab, 1 + np.where(sizes > solid.size * 0.002)[0])
        alpha = np.where(solid & ~keep, 0, alpha)
    out = np.dstack([a, alpha * 255]).clip(0, 255).astype(np.uint8)
    o = Image.fromarray(out, "RGBA")
    o.putalpha(o.getchannel("A").filter(ImageFilter.GaussianBlur(0.6)))
    return o.crop(o.getchannel("A").point(lambda x: 255 if x > 8 else 0).getbbox())


def circle(img: Image.Image, cx, cy, r, size):
    c = img.convert("RGB").crop((cx - r, cy - r, cx + r, cy + r)).resize((size, size), Image.LANCZOS)
    m = Image.new("L", (size * 4, size * 4), 0)
    ImageDraw.Draw(m).ellipse((0, 0, size * 4 - 1, size * 4 - 1), fill=255)
    c.putalpha(m.resize((size, size), Image.LANCZOS))
    return c


def solo_roundel(img: Image.Image, cx: int, cy: int, r: int, partner_side: str) -> Image.Image:
    """One person from the shared couple portrait: a tight circle, with the side facing the other
    partner faded into the portrait's own gold linen ground so only one person reads."""
    rgb = img.convert("RGB")
    linen = np.median(np.array(rgb.crop((215, 235, 300, 300))).reshape(-1, 3), axis=0)
    size = 560
    c = np.array(rgb.crop((cx - r, cy - r, cx + r, cy + r)).resize((size, size), Image.LANCZOS))
    x = np.linspace(0, 1, size)[None, :, None]
    if partner_side == "left":
        x = 1 - x
    w = np.clip((x - 0.66) / 0.24, 0, 1) ** 1.6
    yy, xx = np.mgrid[0:size, 0:size]
    d = np.hypot(xx - size / 2, yy - size / 2) / (size / 2)
    w = np.maximum(w, (np.clip((d - 0.82) / 0.18, 0, 1) ** 2)[..., None] * 0.55)
    out = c * (1 - w) + linen[None, None, :] * w
    res = Image.fromarray(out.clip(0, 255).astype(np.uint8))
    m = Image.new("L", (size * 4, size * 4), 0)
    ImageDraw.Draw(m).ellipse((0, 0, size * 4 - 1, size * 4 - 1), fill=255)
    res.putalpha(m.resize((size, size), Image.LANCZOS))
    return res


def panorama(out: str) -> dict:
    im = Image.open(os.path.join(SHOOT, "02-rann-panorama.jpg")).convert("RGB")
    scene = im.crop((50, 92, 1326, 672))  # inside the stitched frame
    a = np.array(scene).astype(np.int32)
    H, W = a.shape[:2]
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    land = ((g >= r - 2) & (b > r + 18)) | ((r + g + b) > 420)
    # horizon per column: first row (from 150) where the next 8 rows are all land
    hz = np.full(W, H, dtype=np.int32)
    win = np.lib.stride_tricks.sliding_window_view(land[150:], 8, axis=0).all(-1)
    for x in range(W):
        rows = np.where(win[:, x])[0]
        if rows.size:
            hz[x] = 150 + rows[0]
    hz = ndimage.median_filter(hz, size=31, mode="nearest")
    # the huts and the setting sun confuse the detector; the real horizon is nearly flat
    mid = int(np.median(hz))
    hz = np.clip(hz, mid - 3, mid + 3)
    yy = np.arange(H)[:, None]
    alpha = (yy >= hz[None, :]).astype(np.float32)
    # huts (far left): keep warm thatch/mud pixels above the horizon
    h, s, v = rgb_hsv(a.astype(np.uint8))
    hut_box = np.zeros_like(alpha, dtype=bool)
    hut_box[95:300, 25:440] = True
    warm = ((h < 0.16) | (h > 0.97)) & (s > 0.18) & (v > 0.18)
    hut = hut_box & warm
    hut = ndimage.binary_closing(hut, iterations=3)
    hut = ndimage.binary_fill_holes(hut)
    lab, n = ndimage.label(hut)
    sizes = ndimage.sum(hut, lab, range(1, n + 1))
    hut = np.isin(lab, 1 + np.where(sizes > 1500)[0])
    # Huts become their own layer (so CSS can sit them on the horizon with a contact shadow);
    # the far band gets salt copied in from further right where they stood.
    hut_a = Image.fromarray((hut * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.3))
    huts = scene.copy()
    huts.putalpha(hut_a)
    ys, xs = np.where(hut)
    box = (int(xs.min()) - 3, int(ys.min()) - 3, int(xs.max()) + 4, int(ys.max()) + 4)
    huts.crop(box).save(os.path.join(out, "huts.png"))
    cover = ndimage.binary_dilation(hut, iterations=5)
    patched = a.copy()
    rows, cols = np.where(cover & (yy >= hz[None, :]))
    patched[rows, cols] = a[rows, np.minimum(cols + 420, W - 1)]
    scene = Image.fromarray(patched.astype(np.uint8))
    alpha = np.where(cover & (yy < hz[None, :]), 0, alpha)
    am = Image.fromarray((alpha * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.8))
    full = scene.copy()
    full.putalpha(am)
    # far band: huts + horizon + mid salt; bottom fades so the near band takes over
    far = full.crop((0, 90, W, 400))
    fa = np.array(far.getchannel("A")).astype(np.float32)
    ramp = np.clip((far.height - 1 - np.arange(far.height)) / 40.0, 0, 1)[:, None]
    far.putalpha(Image.fromarray((fa * ramp).astype(np.uint8)))
    far.save(os.path.join(out, "hero-far.png"))
    # near band: foreground crust, feathered top
    near = scene.crop((0, 360, W, H)).convert("RGBA")
    na = np.clip(np.arange(near.height) / 40.0, 0, 1)[:, None] * np.ones((1, W))
    near.putalpha(Image.fromarray((na * 255).astype(np.uint8)))
    near.save(os.path.join(out, "hero-near.png"))
    return {
        "horizonY": round(float(np.median(hz) - 90) / far.height, 4),
        "huts": {"box": box, "baseFromHorizon": int(box[3] - np.median(hz)), "sceneW": W},
    }


def moon_disc(moon: Image.Image) -> Image.Image:
    """The shoot-out moon has a stitched crescent in its disc; blend 8 rotations of the centre so
    it reads as a full, couched-thread disc."""
    w, h = moon.size
    cx, cy, r = w / 2, h / 2, 0.175 * w
    rgb = moon.convert("RGB")
    acc = np.zeros((h, w, 3), np.float32)
    for k in range(8):
        acc += np.array(rgb.rotate(45 * k, resample=Image.BICUBIC, center=(cx, cy))).astype(np.float32)
    acc /= 8
    yy, xx = np.mgrid[0:h, 0:w]
    d = np.hypot(xx - cx, yy - cy)
    m = np.clip((r - d) / 6.0, 0, 1)[..., None]
    base = np.array(rgb).astype(np.float32)
    out = base * (1 - m) + acc * m
    res = Image.fromarray(out.clip(0, 255).astype(np.uint8))
    res.putalpha(moon.getchannel("A"))
    return res


def toran(out: str) -> dict:
    t = key_magenta(Image.open(os.path.join(SHOOT, "03-toran.jpg")), v_min=0.55)
    t.save(os.path.join(out, "toran.png"))
    # detect mirror sockets: grey, low-saturation round blobs
    a = np.array(t).astype(np.uint8)
    h, s, v = rgb_hsv(a)
    grey = (s < 0.22) & (v > 0.25) & (v < 0.85) & (a[..., 3] > 200)
    grey = ndimage.binary_opening(grey, iterations=2)
    lab, n = ndimage.label(grey)
    mirrors = []
    for i, sl in enumerate(ndimage.find_objects(lab), start=1):
        hgt = sl[0].stop - sl[0].start
        wid = sl[1].stop - sl[1].start
        area = (lab[sl] == i).sum()
        if 18 <= wid <= 70 and 18 <= hgt <= 70 and 0.6 < wid / hgt < 1.6 and area > 0.5 * wid * hgt:
            cy, cx = ndimage.center_of_mass(lab == i)
            mirrors.append(
                {
                    "x": round(cx / t.width, 4),
                    "y": round(cy / t.height, 4),
                    "r": round(max(wid, hgt) / 2 / t.width, 4),
                }
            )
    mirrors.sort(key=lambda m: (round(m["y"], 1), m["x"]))
    return {"mirrors": mirrors}


def save_crop(src: Image.Image, box, name: str, out: str, scale: float = 1.0) -> None:
    src.crop(tuple(int(v * scale) for v in box)).save(os.path.join(out, name), quality=95)


def main() -> None:
    cache, out = sys.argv[1], sys.argv[2]
    os.makedirs(out, exist_ok=True)
    fetch(cache)
    meta = {"far": panorama(out), "toran": toran(out)}
    moon = key_magenta(Image.open(os.path.join(SHOOT, "01-full-moon.jpg")), h_lo=0.76)
    moon_disc(moon).save(os.path.join(out, "moon.png"))
    key_magenta(Image.open(os.path.join(SHOOT, "05-garba-ring.jpg")), h_lo=0.79, v_min=0.6).save(
        os.path.join(out, "garba-ring.png")
    )
    couple = Image.open(os.path.join(SHOOT, "04-couple-portrait.jpg"))
    solo_roundel(couple, 372, 478, 168, "right").save(os.path.join(out, "roundel-a.png"))
    solo_roundel(couple, 652, 448, 168, "left").save(os.path.join(out, "roundel-b.png"))
    varmala = Image.open(os.path.join(SHOOT, "07-couple-varmala.jpg"))
    key_magenta(varmala).save(os.path.join(out, "vignette-varmala.png"))
    # gallery
    Image.open(os.path.join(SHOOT, "06-rooftop-couple.jpg")).convert("RGB").save(
        os.path.join(out, "gallery-rooftop.jpg"), quality=95
    )
    save_crop(varmala.convert("RGB"), (232, 232, 792, 792), "gallery-varmala.jpg", out)
    save_crop(couple.convert("RGB"), (232, 232, 792, 792), "gallery-portrait.jpg", out)
    for name in ("garba", "whitedesert", "saltdesert"):
        Image.open(os.path.join(cache, f"{name}.jpg")).convert("RGB").save(
            os.path.join(out, f"gallery-{name}.jpg"), quality=95
        )
    # curtain: the bandhani odhni, top hem + body (box in 400-px-wide preview units)
    shawl = Image.open(os.path.join(cache, "shawl.jpg")).convert("RGB")
    save_crop(shawl, (50, 30, 372, 560), "curtain.jpg", out, shawl.width / 400)
    # story patches (boxes in 1500 / 640-px-wide preview units)
    car = Image.open(os.path.join(cache, "carriers.jpg")).convert("RGB")
    save_crop(car, (26, 20, 714, 704), "patch-1.jpg", out, car.width / 1500)
    save_crop(car, (778, 20, 1458, 700), "patch-3.jpg", out, car.width / 1500)
    hang = Image.open(os.path.join(cache, "hanging.jpg")).convert("RGB")
    save_crop(hang, (18, 14, 610, 296), "patch-2.jpg", out, hang.width / 640)
    # quilt map (box in 900-px-wide preview units)
    q = Image.open(os.path.join(cache, "quilt.jpg")).convert("RGB")
    save_crop(q, (92, 52, 796, 490), "quilt.jpg", out, q.width / 900)
    # event vignettes from the IMA shirt (mirror-work yoke), in 960-px-wide preview units
    sh = Image.open(os.path.join(cache, "shirt.jpg")).convert("RGB")
    ss = sh.width / 960
    circle(sh, int(405 * ss), int(300 * ss), int(150 * ss), 560).save(
        os.path.join(out, "vignette-yoke.png")
    )
    circle(sh, int(410 * ss), int(560 * ss), int(120 * ss), 560).save(
        os.path.join(out, "vignette-medallion.png")
    )
    # cloth grain tile: woven noise (neutral grey, used with a soft-light blend)
    rng = np.random.default_rng(7)
    warp = ndimage.gaussian_filter1d(rng.normal(0, 1, (256, 256)), 0.8, axis=0)
    weft = ndimage.gaussian_filter1d(rng.normal(0, 1, (256, 256)), 0.8, axis=1)
    weave = np.where((np.indices((256, 256)).sum(0) // 2) % 2 == 0, warp, weft)
    tile = (128 + 22 * weave / weave.std()).clip(0, 255).astype(np.uint8)
    Image.fromarray(tile, "L").save(os.path.join(out, "grain.png"))
    with open(os.path.join(out, "meta.json"), "w") as f:
        json.dump(meta, f, indent=1)
    print(json.dumps({"far": meta["far"], "mirrors": len(meta["toran"]["mirrors"])}))


if __name__ == "__main__":
    main()
