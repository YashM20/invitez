"""Visual & behavioral verification runner for recreated Framer templates.

Mirrors research/missingpieceinvites/_scripts/worker3/capture_reference.py
(viewports, UA, locale, settle timing, scroll offsets, intro video extraction,
fake-clock countdown) and compares screenshots against templates/<slug>/screenshots/reference/.

Invoked by scripts/verify.ts using the existing Playwright + Pillow Python venv.
"""

import argparse
import glob
import html
import json
import math
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
from datetime import datetime, timezone
from PIL import Image, ImageChops, ImageDraw
from playwright.sync_api import sync_playwright

REPO_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
TEMPLATES_ROOT = os.path.join(REPO_ROOT, "research", "missingpieceinvites", "templates")
REPORTS_ROOT = os.path.join(REPO_ROOT, "verify-reports")
FFMPEG = shutil.which("ffmpeg") or r"D:\FFmpeg\bin\ffmpeg.exe"
FFPROBE = shutil.which("ffprobe") or r"D:\FFmpeg\bin\ffprobe.exe"

UA_DESKTOP = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)
UA_MOBILE = (
    "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 "
    "(KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1"
)
TRACKER_DOMAINS = (
    "googletagmanager.com",
    "google-analytics.com",
    "contentsquare.net",
    "pixelflow",
    "doubleclick.net",
    "connect.facebook.net",
    "facebook.com/tr",
    "events.framer.com",
    "clarity.ms",
    "hotjar.com",
    "fbcdn.net",
)

VIEWPORTS = {
    390: (390, 844),
    1024: (1024, 768),
    1440: (1440, 900),
}
JPEG_QUALITY = 85
BUY_PILL_BLUR_PX = 8  # FloatingButton pill: backdrop-filter blur(8px)
SETTLE_WAIT_S = 1.5
APPEAR_SETTLE_S = 6.5
DEFAULT_REF_TIME = datetime(2026, 11, 24, 11, 0, 0, tzinfo=timezone.utc)


def build_seed_random_script(seed):
    """Deterministic Mulberry32 Math.random override for reproducible candidate runs."""
    return f"""(() => {{
      let s = {int(seed) & 0xFFFFFFFF} >>> 0;
      Math.random = function() {{
        s = (s + 0x6D2B79F5) >>> 0;
        let t = Math.imul(s ^ (s >>> 15), 1 | s);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      }};
    }})();"""


def load_ref_manifest(slug):
    p = os.path.join(TEMPLATES_ROOT, slug, "screenshots", "reference", "_manifest.json")
    if os.path.exists(p):
        try:
            return json.load(open(p, encoding="utf-8"))
        except Exception:
            pass
    return {}


def load_live_demo_url(slug):
    meta_path = os.path.join(TEMPLATES_ROOT, slug, "meta.json")
    if not os.path.exists(meta_path):
        raise FileNotFoundError(f"Missing template meta.json for slug '{slug}': {meta_path}")
    meta = json.load(open(meta_path, encoding="utf-8"))
    demo_url = meta.get("demo_url")
    if not demo_url:
        raise ValueError(f"No demo_url in {meta_path}")
    return demo_url


def resolve_det_ref_root(slug, det_ref_dir=None):
    if det_ref_dir:
        return os.path.abspath(det_ref_dir)
    return os.path.join(TEMPLATES_ROOT, slug, "screenshots", "reference-det")


def load_countdown_fake_dt(slug):
    """Return capture_reference.py's E5 fake-clock start datetime (target - 10d 5h 31m 25s)."""
    td_path = os.path.join(TEMPLATES_ROOT, slug, "rebuild", "template-data.json")
    if not os.path.exists(td_path):
        return None
    td = json.load(open(td_path, encoding="utf-8"))
    cd_meta = td.get("countdown")
    if not (isinstance(cd_meta, dict) and cd_meta.get("target_iso")):
        return None
    target_iso = cd_meta["target_iso"]
    utc_hour = int(cd_meta.get("utc_hour") or 0)
    dt = datetime.fromisoformat(target_iso.replace("Z", "+00:00")).astimezone(timezone.utc)
    target_dt = dt.replace(hour=utc_hour, minute=0, second=0, microsecond=0)
    fake_sec = target_dt.timestamp() - (10 * 86400 + 5 * 3600 + 31 * 60 + 25)
    return datetime.fromtimestamp(fake_sec, tz=timezone.utc)


def resolve_clock_dt(slug, clock_countdown=False):
    """Resolve deterministic clock start time.

    - Default (E2 scroll & E4 intro): matches the reference capture timestamp from
      _manifest.json (2026-11-24) so E2 countdown text matches E2 reference frames
      while freezing Date, performance.now, rAF, withFX loops and WebGL u_time.
    - clock_countdown=True (or E5 countdown test): uses capture_reference.py's exact
      E5 offset (target - 10d 5h 31m 25s) so countdown reads e.g. 10D 05H 31M.
    """
    if clock_countdown:
        cd_dt = load_countdown_fake_dt(slug)
        if cd_dt is not None:
            return cd_dt
    manifest = load_ref_manifest(slug)
    fin = (manifest.get("summary") or {}).get("finishedAt")
    if isinstance(fin, str):
        try:
            return datetime.fromisoformat(fin.replace("Z", "+00:00")).astimezone(timezone.utc)
        except Exception:
            pass
    return DEFAULT_REF_TIME


# WAAPI lockstep for scroll captures. Playwright's page.clock fakes timers, rAF and
# performance.now(), but NOT the compositor's animation timeline, so WAAPI animations (motion
# runs some appear transforms that way, e.g. city's "Tomb" 5.56s spring) keep running in real
# time and get captured mid-flight at a machine-speed-dependent progress. That made identical
# runs disagree by up to 34% of pixels (sub-pixel shifts of large layers). With this init script
# every new WAAPI animation starts paused and is stamped with its *virtual* spawn time;
# WAAPI_SYNC seeks all animations to virtual-now minus spawn and finishes the finite ones that
# are past their end (so motion's onfinish commits still run). WAAPI_SYNC is a no-op unless the
# init script ran, so verify_intro's own lockstep is unaffected.
WAAPI_LOCKSTEP_INIT = """(() => {
  window.__verifyLockstep = true;
  const origAnimate = Element.prototype.animate;
  if (typeof origAnimate !== 'function') return;
  Element.prototype.animate = function (...args) {
    const anim = origAnimate.apply(this, args);
    try {
      anim.__verifySpawn = performance.now();
      anim.pause();
      anim.currentTime = 0;
    } catch {}
    return anim;
  };
})();"""

WAAPI_SYNC = """() => {
  if (!window.__verifyLockstep || !document.getAnimations) return 0;
  const now = performance.now();
  let n = 0;
  for (const anim of document.getAnimations()) {
    try {
      if (anim.__verifySpawn === undefined) anim.__verifySpawn = now;
      const t = Math.max(0, now - anim.__verifySpawn);
      const end = anim.effect ? anim.effect.getComputedTiming().endTime : Infinity;
      if (Number.isFinite(end) && t >= end) {
        anim.finish();
      } else {
        anim.pause();
        anim.currentTime = t;
      }
      n++;
    } catch {}
  }
  return n;
}"""


def sync_waapi(page):
    try:
        return page.evaluate(WAAPI_SYNC)
    except Exception:
        return 0


# Flush Chromium's native BeginMainFrame / IntersectionObserver delivery pipeline without
# advancing Playwright's virtual clock. Under page.clock.pause_at(), window.scrollTo() queues
# a native scroll event for the next real BeginMainFrame, and IntersectionObserver callbacks
# (used by withFX __framer__loopPauseOffscreen and styleAppear) only fire on real rendering
# updates. Flushing before and after a single 16ms virtual tick makes scroll-driven transforms
# and offscreen-paused loops start at the exact same virtual timestamp on every run.
FLUSH_IO_JS = """() => new Promise(resolve => {
  const io = new IntersectionObserver(() => {
    io.disconnect();
    const io2 = new IntersectionObserver(() => {
      io2.disconnect();
      resolve();
    });
    io2.observe(document.documentElement);
  });
  io.observe(document.documentElement);
})"""


def flush_io(page):
    try:
        page.evaluate(FLUSH_IO_JS)
    except Exception:
        pass


def scroll_and_flush(page, target_y_expr, controlled_clock=True):
    """Scroll to target_y_expr (int or JS expression), flush native scroll -> virtual rAF -> IO."""
    page.evaluate(f"window.scrollTo({{top: {target_y_expr}, behavior: 'instant'}})")
    if controlled_clock:
        flush_io(page)
        page.clock.run_for(16)
        sync_waapi(page)
        flush_io(page)


def advance_clock(page, total_ms, step_ms=250):
    """Advance Playwright's controlled clock in small steps so rAF / motion springs tick smoothly.
    Keeps WAAPI animations in lockstep with the virtual clock when WAAPI_LOCKSTEP_INIT is installed."""
    remaining = int(round(total_ms))
    while remaining > 0:
        chunk = min(step_ms, remaining)
        page.clock.run_for(chunk)
        sync_waapi(page)
        remaining -= chunk


def await_visible_images(page, timeout_ms=15000):
    """Wait until every in-viewport <img> is complete+decoded and CSS background-image URLs
    have decoded. Uses Playwright's real-time wait_for_function timeout so it works cleanly
    even while page.clock is paused. Returns a status dict (including timedOut).
    """
    t0 = time.perf_counter()
    try:
        info = page.evaluate(
            """() => {
              window.__verifyImgDone = false;
              const vh = window.innerHeight;
              const imgs = Array.from(document.querySelectorAll('img')).filter(img => {
                const r = img.getBoundingClientRect();
                return r.bottom > -200 && r.top < vh + 200 && (r.width > 0 || r.height > 0);
              });
              const bgUrlSet = new Set();
              const bgEls = document.querySelectorAll('[data-framer-background-image-wrapper], [data-framer-name]');
              for (const el of bgEls) {
                const r = el.getBoundingClientRect();
                if (r.bottom <= -200 || r.top >= vh + 200) continue;
                const bg = getComputedStyle(el).backgroundImage;
                if (!bg || bg === 'none') continue;
                const matches = bg.matchAll(/url\\(["']?([^"')]+)["']?\\)/g);
                for (const m of matches) {
                  if (m[1] && !m[1].startsWith('data:')) bgUrlSet.add(m[1]);
                }
              }
              const waitImg = (img) => {
                // Under a paused Playwright clock + instant scrollTo, below-the-fold lazy images
                // can remain unstarted (complete === true && naturalWidth === 0). Promote visible
                // lazy images to eager so Chromium fetches and decodes them before capture.
                const hasSrc = Boolean(
                  img.getAttribute('src') ||
                  img.getAttribute('srcset') ||
                  img.parentElement?.querySelector('source[srcset]')
                );
                let forcedEager = false;
                if (img.loading === 'lazy' && img.naturalWidth === 0 && hasSrc) {
                  img.loading = 'eager';
                  forcedEager = true;
                }
                const loadP = (img.complete && (!forcedEager || img.naturalWidth > 0))
                  ? Promise.resolve()
                  : new Promise(res => {
                      img.addEventListener('load', res, { once: true });
                      img.addEventListener('error', res, { once: true });
                    });
                return loadP.then(() => (img.naturalWidth > 0 && img.decode ? img.decode().catch(() => {}) : undefined));
              };
              const waitBg = (url) => new Promise(res => {
                const im = new Image();
                im.onload = () => (im.decode ? im.decode().catch(() => {}).finally(res) : res());
                im.onerror = () => res();
                im.src = url;
              });
              const tasks = [
                ...imgs.map(waitImg),
                ...Array.from(bgUrlSet).map(waitBg),
              ];
              Promise.all(tasks).finally(() => { window.__verifyImgDone = true; });
              return { imgCount: imgs.length, bgCount: bgUrlSet.size };
            }"""
        )
        page.wait_for_function("() => window.__verifyImgDone === true", timeout=timeout_ms)
        return {
            "timedOut": False,
            "waitedMs": round((time.perf_counter() - t0) * 1000),
            "imgCount": info.get("imgCount", 0),
            "bgCount": info.get("bgCount", 0),
        }
    except Exception:
        return {
            "timedOut": True,
            "waitedMs": round((time.perf_counter() - t0) * 1000),
        }


def make_context(browser, width, height, record_video_dir=None, record_video_size=None, seed=1337):
    is_mob = width < 810
    kwargs = {
        "viewport": {"width": width, "height": height},
        "device_scale_factor": 1,
        "user_agent": UA_MOBILE if is_mob else UA_DESKTOP,
        "locale": "en-IN",
    }
    if is_mob:
        kwargs["is_mobile"] = True
        kwargs["has_touch"] = True
    if record_video_dir:
        kwargs["record_video_dir"] = record_video_dir
        kwargs["record_video_size"] = record_video_size or {"width": width, "height": height}
    ctx = browser.new_context(**kwargs)
    if seed is not None:
        ctx.add_init_script(build_seed_random_script(seed))

    def handler(route):
        url = route.request.url
        if any(dom in url for dom in TRACKER_DOMAINS):
            route.abort()
        elif "/@vite/client" in url:
            # Neutralize Vite dev HMR reconnect location.reload() under Playwright's
            # advanced fake clock while preserving updateStyle/createHotContext for CSS.
            try:
                resp = route.fetch()
                body = resp.text().replace("location.reload()", "void 0")
                headers = {k: v for k, v in resp.headers.items() if k.lower() != "content-length"}
                route.fulfill(status=resp.status, headers=headers, body=body)
            except Exception:
                route.continue_()
        else:
            route.continue_()

    ctx.route("**/*", handler)
    return ctx


def wait_for_template_mount(page, max_steps=60):
    """Pump virtual clock frames until the lazy template route mounts [data-framer-name]."""
    for _ in range(max_steps):
        if page.evaluate("() => document.querySelectorAll('[data-framer-name]').length > 3"):
            return True
        page.clock.run_for(50)
    return False


def load_and_settle(
    page,
    url,
    wait_appear=True,
    pre_scroll=True,
    controlled_clock=True,
    max_pre_scroll_y=None,
):
    page.goto(url, wait_until="domcontentloaded", timeout=90000)
    try:
        page.wait_for_load_state("networkidle", timeout=15000)
    except Exception:
        pass
    try:
        page.evaluate("() => document.fonts ? document.fonts.ready : Promise.resolve()")
    except Exception:
        pass

    if controlled_clock:
        wait_for_template_mount(page)
        flush_io(page)
        advance_clock(page, int((APPEAR_SETTLE_S if wait_appear else 1.5) * 1000), step_ms=250)
    else:
        time.sleep(APPEAR_SETTLE_S if wait_appear else 1.5)

    if pre_scroll:
        vh = page.evaluate("window.innerHeight")
        h = page.evaluate("document.documentElement.scrollHeight")
        if max_pre_scroll_y is not None:
            h = min(h, int(math.floor(max_pre_scroll_y)))
        y = 0
        steps = 0
        while y < h and steps < 200:
            y += vh
            scroll_and_flush(page, y, controlled_clock=controlled_clock)
            if controlled_clock:
                advance_clock(page, 134, step_ms=134)
            else:
                time.sleep(0.15)
            h = page.evaluate("document.documentElement.scrollHeight")
            if max_pre_scroll_y is not None:
                h = min(h, int(math.floor(max_pre_scroll_y)))
            steps += 1
        bottom_expr = (
            str(int(math.floor(max_pre_scroll_y)))
            if max_pre_scroll_y is not None
            else "document.documentElement.scrollHeight"
        )
        scroll_and_flush(page, bottom_expr, controlled_clock=controlled_clock)
        try:
            page.wait_for_load_state("networkidle", timeout=10000)
        except Exception:
            pass
        if controlled_clock:
            advance_clock(page, 384, step_ms=200)
            scroll_and_flush(page, 0, controlled_clock=True)
            advance_clock(page, 1484, step_ms=250)
        else:
            time.sleep(0.4)
            page.evaluate("window.scrollTo({top: 0, behavior: 'instant'})")
            time.sleep(1.5)


def extract_oracle_masks(slug, width, height, mask_petals=True):
    """Extract viewport-sticky demo masks (Watermark, Buy button) and document-space masks
    (meenaya-2 leaked Section 7 marketing footer, unseeded petal canvases) from style-oracle.
    """
    oracle_path = os.path.join(
        TEMPLATES_ROOT, slug, "screenshots", "reference", f"style-oracle-{width}.json"
    )
    if not os.path.exists(oracle_path):
        return {
            "viewportRects": [],
            "docRects": [],
            "slideshowDocRects": [],
            "leakedFooterTop": None,
            "leakedFooterHeight": None,
        }
    oracle = json.load(open(oracle_path, encoding="utf-8"))
    vp_rects = []
    doc_rects = []
    leaked_footer_top = None
    leaked_footer_h = None
    pad = 6
    for el in oracle.get("elements", []):
        if not el.get("visible"):
            continue
        chain = el.get("chain", [])
        name = el.get("name", "")
        bb = el.get("bbox")
        if not bb:
            continue

        # 1. meenaya-2 leaked marketing-site footer (Section 7)
        if slug == "meenaya-2" and name == "Section 7":
            leaked_footer_top = float(bb["y"])
            leaked_footer_h = float(bb["height"])
            continue

        # 2. Unseeded falling-petal canvas (ParticlesBackground_1.js in city-3 / meenaya-2 / raabta-2)
        if mask_petals and name == "DO NOT EDIT | CHANGES IRREVERSIBLE":
            if bb["width"] > 2 and bb["height"] > 2:
                doc_rects.append(
                    (
                        max(0, int(math.floor(bb["x"]))),
                        max(0, int(math.floor(bb["y"]))),
                        min(width, int(math.ceil(bb["x"] + bb["width"]))),
                        int(math.ceil(bb["y"] + bb["height"])),
                    )
                )
            continue

        # 3. Deliberately-dropped sticky Watermark & Buy button overlays
        in_demo = any(c in ("Watermark", "Buy button stack") for c in chain) or name in (
            "Missing Piece Logo",
            "Buy button - 1999",
        )
        if not in_demo or name == "Trans":
            continue
        if bb["width"] <= 2 or bb["height"] <= 2:
            continue
        # The Buy pill (FloatingButton LpQMHSxlP) is frosted: backdrop-filter blur(8px), no
        # box-shadow (original CSS). Pad its rects by the blur radius so its antialiased rounded
        # edge is covered; watermarks keep the default pad.
        p = BUY_PILL_BLUR_PX if "Buy button stack" in chain or name == "Buy button - 1999" else pad
        x0 = max(0, int(math.floor(bb["x"] - p)))
        y0 = max(0, int(math.floor(bb["y"] - p)))
        x1 = min(width, int(math.ceil(bb["x"] + bb["width"] + p)))
        y1 = min(height, int(math.ceil(bb["y"] + bb["height"] + p)))
        if x1 > x0 and y1 > y0:
            vp_rects.append((x0, y0, x1, y1))

    return {
        "viewportRects": vp_rects,
        "docRects": doc_rects,
        "slideshowDocRects": [],
        "leakedFooterTop": leaked_footer_top,
        "leakedFooterHeight": leaked_footer_h,
    }


def extract_live_slideshow_rects(page, width):
    """Return document-space bounding boxes of visible slideshow viewports so scroll-frame
    diffs don't fail on wall-clock autoplay phase mismatch against the live reference capture.
    """
    raw = page.evaluate(
        """() => {
          const sy = window.scrollY;
          const out = [];
          const seen = new Set();
          document.querySelectorAll('.framer--slideshow-controls').forEach(ctrl => {
            const sec = ctrl.closest('section');
            if (!sec || seen.has(sec)) return;
            seen.add(sec);
            const r = sec.getBoundingClientRect();
            if (r.width <= 2 || r.height <= 2) return;
            out.push({ x: r.left, y: r.top + sy, width: r.width, height: r.height });
          });
          return out;
        }"""
    )
    rects = []
    for bb in raw or []:
        x0 = max(0, int(math.floor(bb["x"])))
        y0 = max(0, int(math.floor(bb["y"])))
        x1 = min(width, int(math.ceil(bb["x"] + bb["width"])))
        y1 = int(math.ceil(bb["y"] + bb["height"]))
        if x1 > x0 and y1 > y0:
            rects.append((x0, y0, x1, y1))
    return rects


def build_frame_mask(width, height, mask_spec, scroll_y):
    """Build per-frame L-mode mask (255 = compare, 0 = ignore) combining sticky demo rects,
    document-space petal canvas rects, slideshow viewport rects (wall-clock phase), and
    meenaya-2's leaked Section 7 footer.
    """
    rects = list(mask_spec["viewportRects"])
    for dx0, dy0, dx1, dy1 in mask_spec["docRects"] + mask_spec.get("slideshowDocRects", []):
        ry0 = max(0, dy0 - scroll_y)
        ry1 = min(height, dy1 - scroll_y)
        if ry1 > ry0 and dx1 > dx0:
            rects.append((dx0, ry0, dx1, ry1))
    footer_top = mask_spec.get("leakedFooterTop")
    if footer_top is not None and scroll_y + height > footer_top:
        fy0 = max(0, int(math.floor(footer_top - scroll_y)))
        if fy0 < height:
            rects.append((0, fy0, width, height))
    return build_mask_image(width, height, rects) if rects else None


def build_mask_image(width, height, rects):
    """Return L-mode mask where 255 = compare pixel, 0 = ignored demo-only region."""
    mask = Image.new("L", (width, height), 255)
    if rects:
        draw = ImageDraw.Draw(mask)
        for r in rects:
            draw.rectangle(r, fill=0)
    return mask


def compute_image_diff(ref_path, cand_path, threshold, mask_img=None):
    """Compare two RGB images. Returns rawDiffPct, maskedDiffPct, meanAbsDiff, diffImg."""
    ref = Image.open(ref_path).convert("RGB")
    cand = Image.open(cand_path).convert("RGB")
    if cand.size != ref.size:
        cand = cand.resize(ref.size, Image.LANCZOS)

    w, h = ref.size
    diff = ImageChops.difference(ref, cand)
    r_b, g_b, b_b = diff.split()
    max_ch = ImageChops.lighter(ImageChops.lighter(r_b, g_b), b_b)

    # Binary diff map (255 where pixel exceeds threshold)
    bin_diff = max_ch.point(lambda v: 255 if v > threshold else 0)
    hist_raw = bin_diff.histogram()
    total_px = w * h
    raw_diff_px = hist_raw[255]
    raw_pct = round((raw_diff_px / total_px) * 100.0, 4) if total_px else 0.0

    if mask_img is not None:
        masked_bin = ImageChops.multiply(bin_diff, mask_img)
        mask_hist = mask_img.histogram()
        valid_px = mask_hist[255]
        masked_diff_px = masked_bin.histogram()[255]
        masked_pct = round((masked_diff_px / valid_px) * 100.0, 4) if valid_px else 0.0
        masked_max = ImageChops.multiply(max_ch, mask_img)
        mh = masked_max.histogram()
        mean_abs = round(sum(i * c for i, c in enumerate(mh)) / valid_px, 2) if valid_px else 0.0
    else:
        masked_bin = bin_diff
        masked_pct = raw_pct
        mh = max_ch.histogram()
        mean_abs = round(sum(i * c for i, c in enumerate(mh)) / total_px, 2) if total_px else 0.0

    # Build visual diff image: faded candidate with red diff pixels & blue-tinted masked demo areas
    vis = cand.point(lambda v: int(v * 0.35))
    red_overlay = Image.new("RGB", (w, h), (255, 48, 48))
    vis.paste(red_overlay, (0, 0), masked_bin)
    if mask_img is not None:
        inv_mask = ImageChops.invert(mask_img)
        blue_tint = Image.new("RGB", (w, h), (40, 120, 220))
        vis = Image.composite(Image.blend(vis, blue_tint, 0.25), vis, inv_mask)

    return {
        "rawDiffPct": raw_pct,
        "maskedDiffPct": masked_pct,
        "meanAbsDiff": mean_abs,
        "diffImage": vis,
        "refImage": ref,
        "candImage": cand,
    }


def save_side_by_side(ref_im, cand_im, diff_im, out_path):
    w, h = ref_im.size
    gap = 6
    canvas = Image.new("RGB", (w * 3 + gap * 2, h), (24, 24, 24))
    canvas.paste(ref_im, (0, 0))
    canvas.paste(cand_im, (w + gap, 0))
    canvas.paste(diff_im, (w * 2 + gap * 2, 0))
    canvas.save(out_path, quality=JPEG_QUALITY)


def probe_video_duration(path):
    if os.path.exists(FFPROBE):
        p = subprocess.run(
            [
                FFPROBE,
                "-v",
                "error",
                "-show_entries",
                "format=duration",
                "-of",
                "default=noprint_wrappers=1:nokey=1",
                path,
            ],
            capture_output=True,
            text=True,
            check=False,
        )
        try:
            return float(p.stdout.strip())
        except Exception:
            pass
    p = subprocess.run([FFMPEG, "-i", path], capture_output=True, text=True, check=False)
    m = re.search(r"Duration:\s*(\d+):(\d+):(\d+\.\d+)", p.stderr)
    if m:
        return int(m.group(1)) * 3600 + int(m.group(2)) * 60 + float(m.group(3))
    return None


def resolve_scroll_offsets(slug, width, stride, leaked_footer_top, y_range=None):
    w, h = VIEWPORTS[width]
    ref_scroll_dir = os.path.join(TEMPLATES_ROOT, slug, "screenshots", "reference", "scroll", str(width))
    ref_files = sorted(glob.glob(os.path.join(ref_scroll_dir, "*_settled.jpg")))
    ref_source = "scroll"
    if not ref_files:
        bp_dir = os.path.join(TEMPLATES_ROOT, slug, "screenshots", "reference", "breakpoints", f"{w}x{h}")
        ref_files = sorted(glob.glob(os.path.join(bp_dir, "seg_*_y*.jpg")))
        ref_source = "breakpoints" if ref_files else "oracle-only"

    offsets = []
    skipped_footer_offsets = 0
    for rf in ref_files:
        bn = os.path.basename(rf)
        m = re.match(r"(\d+)_settled\.jpg$", bn) or re.match(r"seg_\d+_y(\d+)\.jpg$", bn)
        if m:
            y = int(m.group(1))
            # Skip any offset beyond the candidate's max scrollable position (invite_ref_h - viewport_h),
            # otherwise the candidate clamps at the bottom while the reference scrolls into the stripped footer.
            if leaked_footer_top is not None and y > leaked_footer_top - h:
                skipped_footer_offsets += 1
                continue
            offsets.append((y, rf))

    # --y-range START:END keeps only offsets in [START, END] (investigation runs)
    if y_range is not None:
        offsets = [(y, rf) for y, rf in offsets if y_range[0] <= y <= y_range[1]]

    # Apply stride while always keeping first and last offset
    if stride > 1 and len(offsets) > 2:
        sampled = offsets[::stride]
        if sampled[-1][0] != offsets[-1][0]:
            sampled.append(offsets[-1])
        offsets = sampled

    return offsets, ref_source, skipped_footer_offsets


def reference_cadence_ms(offsets):
    """Per-offset settle times (ms) reproducing the wall-clock cadence of the reference capture.

    capture_reference.py took an immediate screenshot, slept SETTLE_WAIT_S, took the settled
    screenshot and sampled transforms, so real time between settled frames was ~1.8-2.4s, not the
    1.5s verify advances. Slow time-based effects (e.g. city-2's footer CAR spring, triggered
    near the bottom) therefore lagged the reference. The settled files' mtimes record the
    reference's real elapsed time between frames; with a stride, gaps between selected offsets
    sum naturally. The first offset keeps the default. Returns {y: ms} or None.
    """
    if len(offsets) < 2:
        return None
    try:
        mt = [(y, os.path.getmtime(rf)) for y, rf in offsets]
    except OSError:
        return None
    out = {}
    for (_, t0), (y, t1) in zip(mt, mt[1:]):
        ms = (t1 - t0) * 1000.0
        if not (500.0 <= ms <= 10000.0):
            return None
        out[y] = int(round(ms))
    return out


def capture_scroll_sequence(
    browser,
    slug,
    url,
    width,
    offsets_y,
    out_img_dir,
    clock_dt,
    seed=1337,
    leaked_footer_top=None,
    leaked_footer_h=None,
    check_oracle=False,
    mask_slideshow=False,
    decode_timeout_ms=15000,
    settle_ms_by_y=None,
):
    """Capture settled scroll frames under the deterministic virtual-clock + WAAPI-lockstep
    + IO-flush harness. Shared identically by candidate verification and --det-ref live capture.
    """
    w, h = VIEWPORTS[width]
    os.makedirs(out_img_dir, exist_ok=True)
    ctx = make_context(browser, w, h, seed=seed)
    ctx.add_init_script(WAAPI_LOCKSTEP_INIT)
    console_errors = []
    page_errors = []
    failed_requests = []
    slideshow_rects = []
    oracle_summary = None
    captured = []
    decode_timeouts = []
    scroll_height = 0
    html_cls = ""

    try:
        page = ctx.new_page()
        page.clock.pause_at(clock_dt)
        page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
        page.on("pageerror", lambda err: page_errors.append(str(err)))
        page.on(
            "requestfailed",
            lambda req: failed_requests.append(f"{req.url} ({req.failure})")
            if (
                not any(d in req.url for d in TRACKER_DOMAINS)
                and "ERR_ABORTED" not in str(req.failure)
            )
            else None,
        )

        load_and_settle(
            page,
            url,
            wait_appear=True,
            pre_scroll=True,
            controlled_clock=True,
            max_pre_scroll_y=leaked_footer_top,
        )
        if mask_slideshow:
            slideshow_rects = extract_live_slideshow_rects(page, w)
        scroll_height = page.evaluate("document.documentElement.scrollHeight")
        html_cls = page.evaluate("document.documentElement.className")

        if check_oracle:
            ref_oracle_path = os.path.join(
                TEMPLATES_ROOT, slug, "screenshots", "reference", f"style-oracle-{width}.json"
            )
            if os.path.exists(ref_oracle_path):
                ref_oracle = json.load(open(ref_oracle_path, encoding="utf-8"))
                ref_h = ref_oracle.get("scrollHeight")
                invite_ref_h = (
                    int(round(ref_h - leaked_footer_h))
                    if (ref_h is not None and leaked_footer_h is not None)
                    else ref_h
                )
                cand_sections = page.evaluate(
                    """() => {
                      const sy = window.scrollY;
                      const out = {};
                      document.querySelectorAll('[data-framer-name]').forEach(el => {
                        const n = el.dataset.framerName;
                        if (!out[n]) {
                          const r = el.getBoundingClientRect();
                          const cs = getComputedStyle(el);
                          out[n] = { y: Math.round((r.top + sy) * 100) / 100, h: Math.round(r.height * 100) / 100, w: Math.round(r.width * 100) / 100, font: cs.fontFamily };
                        }
                      });
                      return out;
                    }"""
                )
                ref_sections = {}
                for el in ref_oracle.get("elements", []):
                    n = el["name"]
                    if n not in ref_sections:
                        ref_sections[n] = {
                            "y": el["bbox"]["y"],
                            "h": el["bbox"]["height"],
                            "w": el["bbox"]["width"],
                            "font": el["computed"]["fontFamily"],
                        }
                key_names = [
                    "Main Container",
                    "Section 1",
                    "Invite",
                    "Bride and Groom",
                    "Events",
                    "Things to know",
                    "Instagram",
                    "Footer",
                ]
                diffs = {}
                for kn in key_names:
                    if kn in ref_sections and kn in cand_sections:
                        diffs[kn] = {
                            "refY": ref_sections[kn]["y"],
                            "candY": cand_sections[kn]["y"],
                            "dy": round(cand_sections[kn]["y"] - ref_sections[kn]["y"], 2),
                            "refH": ref_sections[kn]["h"],
                            "candH": cand_sections[kn]["h"],
                            "dh": round(cand_sections[kn]["h"] - ref_sections[kn]["h"], 2),
                        }
                oracle_summary = {
                    "refScrollHeight": ref_h,
                    "inviteRefScrollHeight": invite_ref_h,
                    "leakedFooterHeight": leaked_footer_h,
                    "candScrollHeight": scroll_height,
                    "heightDelta": scroll_height - invite_ref_h if invite_ref_h is not None else None,
                    "sectionDeltas": diffs,
                }

        for y in offsets_y:
            scroll_and_flush(page, y, controlled_clock=True)
            settle_ms = (settle_ms_by_y or {}).get(y, int(SETTLE_WAIT_S * 1000))
            advance_clock(page, settle_ms - 16, step_ms=250)
            dec = await_visible_images(page, timeout_ms=decode_timeout_ms)
            if dec.get("timedOut"):
                decode_timeouts.append({"offset": y, "waitedMs": dec.get("waitedMs")})
            # Headless raster race: with decoding="async" a frame can be rasterised before an
            # already-loaded image's decode lands, so the screenshot intermittently shows it blank.
            # Force sync decoding for the capture frame so every loaded image is in it.
            page.evaluate("() => { for (const i of document.images) i.decoding = 'sync'; }")
            page.clock.run_for(16)
            sync_waapi(page)
            actual_y = page.evaluate("window.scrollY")
            img_path = os.path.join(out_img_dir, f"{y:05d}_settled.jpg")
            page.screenshot(path=img_path, type="jpeg", quality=JPEG_QUALITY)
            captured.append(
                {
                    "offset": y,
                    "actualScrollY": actual_y,
                    "imgPath": img_path,
                    "decodeTimedOut": bool(dec.get("timedOut")),
                }
            )
    finally:
        ctx.close()

    return {
        "scrollHeight": scroll_height,
        "htmlClassName": html_cls,
        "slideshowDocRects": slideshow_rects,
        "oracle": oracle_summary,
        "consoleErrors": console_errors[:20],
        "pageErrors": page_errors[:20],
        "failedRequests": failed_requests[:20],
        "imageDecodeTimeouts": decode_timeouts,
        "captured": captured,
    }


def ensure_det_ref_scroll(
    browser,
    slug,
    width,
    offsets_y,
    clock_dt,
    seed=1337,
    leaked_footer_top=None,
    det_ref_root=None,
    recapture=False,
):
    """Ensure deterministic live-original scroll captures exist in reference-det/scroll/<width>/
    matching the exact (offsets, seed, clockStartIso) schedule. Never modifies reference/.
    """
    root = det_ref_root or resolve_det_ref_root(slug)
    det_dir = os.path.join(root, "scroll", str(width))
    meta_path = os.path.join(det_dir, "_meta.json")
    clock_iso = clock_dt.isoformat()

    if not recapture and os.path.exists(meta_path):
        try:
            meta = json.load(open(meta_path, encoding="utf-8"))
            if (
                meta.get("offsets") == list(offsets_y)
                and meta.get("seed") == seed
                and meta.get("clockStartIso") == clock_iso
                and all(os.path.exists(os.path.join(det_dir, f"{y:05d}_settled.jpg")) for y in offsets_y)
                # A capture whose images never decoded (live CDN stall) is not a valid reference.
                and not meta.get("imageDecodeTimeouts")
            ):
                print(
                    f"[verify:{slug}] reusing cached det-ref scroll width={width} ({len(offsets_y)} frames) from {det_dir}",
                    flush=True,
                )
                return det_dir, meta
        except Exception:
            pass

    live_url = load_live_demo_url(slug)
    print(
        f"[verify:{slug}] capturing LIVE original det-ref scroll width={width} ({len(offsets_y)} frames) from {live_url}...",
        flush=True,
    )
    # Retry once if live images fail to decode (CDN stall), then fail loud rather than diff
    # against reference frames with missing images (ayodhya 1024: 12 offsets timed out at 25s and
    # scored 33% against otherwise-identical candidates).
    for attempt in (1, 2):
        cap = capture_scroll_sequence(
            browser,
            slug,
            live_url,
            width,
            offsets_y,
            det_dir,
            clock_dt,
            seed=seed,
            leaked_footer_top=leaked_footer_top,
            check_oracle=False,
            mask_slideshow=False,
            decode_timeout_ms=25000,
        )
        if not cap["imageDecodeTimeouts"]:
            break
        print(
            f"[verify:{slug}] det-ref width={width} attempt {attempt}: image decode timed out at "
            f"{[t['offset'] for t in cap['imageDecodeTimeouts']]}",
            flush=True,
        )
    if cap["imageDecodeTimeouts"]:
        raise RuntimeError(
            f"det-ref capture for {slug} width={width} has image decode timeouts after retry; "
            "not usable as a reference"
        )
    meta = {
        "slug": slug,
        "url": live_url,
        "width": width,
        "viewport": {"width": VIEWPORTS[width][0], "height": VIEWPORTS[width][1]},
        "seed": seed,
        "clockStartIso": clock_iso,
        "offsets": list(offsets_y),
        "scrollHeight": cap["scrollHeight"],
        "htmlClassName": cap["htmlClassName"],
        "capturedAt": datetime.now(timezone.utc).isoformat(),
        "consoleErrors": cap["consoleErrors"],
        "pageErrors": cap["pageErrors"],
        "failedRequests": cap["failedRequests"],
        "imageDecodeTimeouts": cap["imageDecodeTimeouts"],
    }
    with open(meta_path, "w", encoding="utf-8") as f:
        json.dump(meta, f, indent=2, ensure_ascii=False)
    print(
        f"[verify:{slug}] saved det-ref scroll width={width} (h={cap['scrollHeight']}, decodeTO={len(cap['imageDecodeTimeouts'])}) -> {det_dir}",
        flush=True,
    )
    return det_dir, meta


def verify_scroll_width(
    browser,
    slug,
    url,
    width,
    out_dir,
    stride,
    threshold,
    check_oracle,
    seed=1337,
    mask_petals=True,
    mask_slideshow=True,
    clock_countdown=False,
    y_range=None,
    det_ref=False,
    recapture_det_ref=False,
    det_ref_root=None,
    ref_cadence=False,
):
    w, h = VIEWPORTS[width]
    mask_spec = extract_oracle_masks(slug, w, h, mask_petals=mask_petals)
    leaked_footer_top = mask_spec.get("leakedFooterTop")
    leaked_footer_h = mask_spec.get("leakedFooterHeight")

    offsets, ref_source, skipped_footer_offsets = resolve_scroll_offsets(
        slug, width, stride, leaked_footer_top, y_range=y_range
    )
    offsets_y = [y for y, _ in offsets]
    clock_dt = resolve_clock_dt(slug, clock_countdown=clock_countdown)

    if det_ref:
        det_dir, _ = ensure_det_ref_scroll(
            browser,
            slug,
            width,
            offsets_y,
            clock_dt,
            seed=seed,
            leaked_footer_top=leaked_footer_top,
            det_ref_root=det_ref_root,
            recapture=recapture_det_ref,
        )
        offsets = [(y, os.path.join(det_dir, f"{y:05d}_settled.jpg")) for y in offsets_y]
        ref_source = "det-ref"

    cand_dir = os.path.join(out_dir, f"scroll_{width}")
    cap = capture_scroll_sequence(
        browser,
        slug,
        url,
        width,
        offsets_y,
        cand_dir,
        clock_dt,
        seed=seed,
        leaked_footer_top=leaked_footer_top,
        leaked_footer_h=leaked_footer_h,
        check_oracle=check_oracle,
        mask_slideshow=mask_slideshow,
        # --ref-cadence only applies to wall-clock reference/scroll frames (det-ref and E1 segments
        # keep the fixed settle so both sides of those comparisons stay identical).
        settle_ms_by_y=reference_cadence_ms(offsets) if (ref_cadence and ref_source == "scroll") else None,
    )
    if mask_slideshow:
        mask_spec["slideshowDocRects"] = cap["slideshowDocRects"]

    ref_by_y = dict(offsets)
    frames = []
    for item in cap["captured"]:
        y = item["offset"]
        ref_path = ref_by_y[y]
        cand_path = item["imgPath"]
        frame_mask = build_frame_mask(w, h, mask_spec, y)
        res = compute_image_diff(ref_path, cand_path, threshold, frame_mask)
        frames.append(
            {
                "offset": y,
                "actualScrollY": item["actualScrollY"],
                "refFile": ref_path,
                "candFile": cand_path,
                "rawDiffPct": res["rawDiffPct"],
                "maskedDiffPct": res["maskedDiffPct"],
                "meanAbsDiff": res["meanAbsDiff"],
                "decodeTimedOut": item["decodeTimedOut"],
                "_res": res,
            }
        )

    # Save side-by-side comparisons for all frames > 0.5% or top 6 worst frames
    ranked = sorted(frames, key=lambda f: f["maskedDiffPct"], reverse=True)
    to_save = set(f["offset"] for f in ranked[:6]) | set(
        f["offset"] for f in frames if f["maskedDiffPct"] > 0.5
    )
    for f in frames:
        res = f.pop("_res")
        if f["offset"] in to_save:
            cmp_path = os.path.join(cand_dir, f"compare_{f['offset']:05d}.jpg")
            save_side_by_side(res["refImage"], res["candImage"], res["diffImage"], cmp_path)
            f["compareFile"] = os.path.relpath(cmp_path, out_dir)

    masked_vals = [f["maskedDiffPct"] for f in frames]
    raw_vals = [f["rawDiffPct"] for f in frames]
    pass_count = sum(1 for v in masked_vals if v <= 0.5)

    return {
        "width": width,
        "viewport": {"width": w, "height": h},
        "refSource": ref_source,
        "scrollHeight": cap["scrollHeight"],
        "htmlClassName": cap["htmlClassName"],
        "clockStartIso": clock_dt.isoformat(),
        "maskRectCount": len(mask_spec["viewportRects"]),
        "docMaskRectCount": len(mask_spec["docRects"]),
        "slideshowMaskRectCount": len(mask_spec.get("slideshowDocRects", [])),
        "skippedFooterOffsets": skipped_footer_offsets,
        "framesChecked": len(frames),
        "framesPassed": pass_count,
        "maxMaskedDiffPct": round(max(masked_vals), 4) if masked_vals else 0.0,
        "avgMaskedDiffPct": round(sum(masked_vals) / len(masked_vals), 4) if masked_vals else 0.0,
        "medianMaskedDiffPct": round(sorted(masked_vals)[len(masked_vals) // 2], 4) if masked_vals else 0.0,
        "maxRawDiffPct": round(max(raw_vals), 4) if raw_vals else 0.0,
        "avgRawDiffPct": round(sum(raw_vals) / len(raw_vals), 4) if raw_vals else 0.0,
        "consoleErrors": cap["consoleErrors"],
        "pageErrors": cap["pageErrors"],
        "failedRequests": cap["failedRequests"],
        "imageDecodeTimeouts": cap["imageDecodeTimeouts"],
        "oracle": cap["oracle"],
        "frames": frames,
    }


def capture_intro_sequence(
    browser,
    url,
    width,
    sample_ms,
    out_img_dir,
    clock_dt,
    seed=1337,
    decode_timeout_ms=15000,
):
    w, h = VIEWPORTS[width]
    os.makedirs(out_img_dir, exist_ok=True)
    ctx = make_context(browser, w, h, seed=seed)
    # Lock WAAPI compositor animations (which Playwright's page.clock does not freeze)
    # so appear animations created on mount start paused at t=0 and seek in lockstep.
    ctx.add_init_script(
        """(() => {
          window.__verifyWaapiMs = 0;
          const origAnimate = Element.prototype.animate;
          if (typeof origAnimate === 'function') {
            Element.prototype.animate = function(...args) {
              const anim = origAnimate.apply(this, args);
              try {
                anim.__verifySpawnMs = window.__verifyWaapiMs || 0;
                anim.pause();
                anim.currentTime = 0;
              } catch {}
              return anim;
            };
          }
        })();"""
    )
    intro_decode = {}
    try:
        page = ctx.new_page()
        page.clock.pause_at(clock_dt)
        page.goto(url, wait_until="domcontentloaded", timeout=90000)
        try:
            page.wait_for_load_state("networkidle", timeout=15000)
        except Exception:
            pass
        try:
            page.evaluate("() => document.fonts ? document.fonts.ready : Promise.resolve()")
        except Exception:
            pass
        # Pump minimal frames until lazy template mounts, then wait for hero imgs/bg to decode
        wait_for_template_mount(page)
        flush_io(page)
        intro_decode = await_visible_images(page, timeout_ms=decode_timeout_ms)

        sync_waapi_intro = """(ms) => {
          window.__verifyWaapiMs = ms;
          if (!document.getAnimations) return;
          for (const anim of document.getAnimations()) {
            try {
              if (anim.__verifySpawnMs === undefined) anim.__verifySpawnMs = 0;
              anim.pause();
              anim.currentTime = Math.max(0, ms - anim.__verifySpawnMs);
            } catch {}
          }
        }"""

        prev_ms = 0
        for ms in sample_ms:
            delta = ms - prev_ms
            if delta > 0:
                advance_clock(page, delta, step_ms=50)
            prev_ms = ms
            page.evaluate(sync_waapi_intro, ms)
            page.evaluate("() => { for (const i of document.images) i.decoding = 'sync'; }")
            out_f = os.path.join(out_img_dir, f"t{ms:04d}.jpg")
            page.screenshot(path=out_f, type="jpeg", quality=JPEG_QUALITY)
    finally:
        ctx.close()
    return intro_decode


def ensure_det_ref_intro(
    browser,
    slug,
    width,
    sample_ms,
    clock_dt,
    seed=1337,
    det_ref_root=None,
    recapture=False,
):
    root = det_ref_root or resolve_det_ref_root(slug)
    det_dir = os.path.join(root, "intro", str(width))
    meta_path = os.path.join(det_dir, "_meta.json")
    clock_iso = clock_dt.isoformat()
    if not recapture and os.path.exists(meta_path):
        try:
            meta = json.load(open(meta_path, encoding="utf-8"))
            if (
                meta.get("sampleMs") == list(sample_ms)
                and meta.get("seed") == seed
                and meta.get("clockStartIso") == clock_iso
                and all(os.path.exists(os.path.join(det_dir, f"t{ms:04d}.jpg")) for ms in sample_ms)
            ):
                print(
                    f"[verify:{slug}] reusing cached det-ref intro width={width} from {det_dir}",
                    flush=True,
                )
                return det_dir
        except Exception:
            pass

    live_url = load_live_demo_url(slug)
    print(
        f"[verify:{slug}] capturing LIVE original det-ref intro width={width} from {live_url}...",
        flush=True,
    )
    dec = capture_intro_sequence(
        browser,
        live_url,
        width,
        sample_ms,
        det_dir,
        clock_dt,
        seed=seed,
        decode_timeout_ms=25000,
    )
    meta = {
        "slug": slug,
        "url": live_url,
        "width": width,
        "seed": seed,
        "clockStartIso": clock_iso,
        "sampleMs": list(sample_ms),
        "heroDecodeTimedOut": bool(dec.get("timedOut")),
        "capturedAt": datetime.now(timezone.utc).isoformat(),
    }
    with open(meta_path, "w", encoding="utf-8") as f:
        json.dump(meta, f, indent=2, ensure_ascii=False)
    return det_dir


def verify_intro(
    browser,
    slug,
    url,
    out_dir,
    threshold,
    seed=1337,
    mask_petals=True,
    clock_countdown=False,
    det_ref=False,
    recapture_det_ref=False,
    det_ref_root=None,
):
    results = {}
    sample_ms = [0, 500, 1000, 1500, 2500, 4000, 6000]
    clock_dt = resolve_clock_dt(slug, clock_countdown=clock_countdown)

    for width in (390, 1440):
        w, h = VIEWPORTS[width]
        if det_ref:
            ref_intro_dir = ensure_det_ref_intro(
                browser,
                slug,
                width,
                sample_ms,
                clock_dt,
                seed=seed,
                det_ref_root=det_ref_root,
                recapture=recapture_det_ref,
            )
        else:
            ref_intro_dir = os.path.join(TEMPLATES_ROOT, slug, "screenshots", "reference", "intro", str(width))
            if not os.path.isdir(ref_intro_dir):
                continue
        mask_spec = extract_oracle_masks(slug, w, h, mask_petals=mask_petals)
        mask_img = build_frame_mask(w, h, mask_spec, 0)

        cand_intro_dir = os.path.join(out_dir, f"intro_{width}")
        intro_decode = capture_intro_sequence(
            browser,
            url,
            width,
            sample_ms,
            cand_intro_dir,
            clock_dt,
            seed=seed,
        )
        samples = []
        for ms in sample_ms:
            cand_f = os.path.join(cand_intro_dir, f"t{ms:04d}.jpg")
            ref_f = os.path.join(ref_intro_dir, f"t{ms:04d}.jpg")
            if os.path.exists(ref_f):
                res = compute_image_diff(ref_f, cand_f, threshold, mask_img)
                cmp_path = os.path.join(cand_intro_dir, f"compare_t{ms:04d}.jpg")
                save_side_by_side(res["refImage"], res["candImage"], res["diffImage"], cmp_path)
                samples.append(
                    {
                        "tMs": ms,
                        "rawDiffPct": res["rawDiffPct"],
                        "maskedDiffPct": res["maskedDiffPct"],
                        "compareFile": os.path.relpath(cmp_path, out_dir),
                    }
                )
        results[str(width)] = {
            "clockStartIso": clock_dt.isoformat(),
            "refSource": "det-ref" if det_ref else "reference",
            "heroDecodeTimedOut": bool(intro_decode.get("timedOut")),
            "samples": samples,
        }
    return results


def verify_interactions(browser, slug, url, seed=1337):
    report = {"music": None, "slideshow": None, "countdown": None}

    # 1. Music toggle + Slideshow on 1440 (real clock for media audio thread)
    ctx = make_context(browser, 1440, 900, seed=seed)
    try:
        page = ctx.new_page()
        load_and_settle(page, url, wait_appear=True, pre_scroll=True, controlled_clock=False)

        read_audio = """() => {
          const aud = document.querySelector('audio');
          const icon = document.querySelector('.framer-audio-icon');
          if (!aud && !icon) return null;
          return {
            src: aud ? (aud.currentSrc || aud.src || aud.getAttribute('src')) : null,
            paused: aud ? aud.paused : null,
            readyState: aud ? aud.readyState : null,
            loop: aud ? aud.loop : null,
            iconAria: icon ? icon.getAttribute('aria-label') : null,
          };
        }"""
        # Wait for audio canplay (readyState >= 3) on heavy/large tracks before reading initial state & clicking
        if page.locator("audio").count() > 0:
            try:
                page.wait_for_function(
                    "() => { const a = document.querySelector('audio'); return !a || a.readyState >= 3; }",
                    timeout=15000,
                )
            except Exception:
                pass
            page.wait_for_timeout(300)
        aud0 = page.evaluate(read_audio)
        if aud0 and page.locator(".framer-audio-icon").count() > 0:
            def click_audio_icon():
                # At 1440 on some templates (e.g. meenaya-2), .framer-audio-icon sits inside a
                # 1px sticky wrapper with a continuous scale-pulse loop (causing Playwright's
                # locator.click() actionability/scroll checks to time out) or is clipped/occluded.
                # Compute its effective visible rect and hit-test center: if directly hit-testable
                # in the viewport, fire a real page.mouse.click(cx, cy); otherwise dispatch a
                # bubbling MouseEvent('click') on the SVG icon (SVGElement has no .click()).
                hit_info = page.evaluate(
                    """() => {
                      const el = document.querySelector('.framer-audio-icon');
                      if (!el) return null;
                      const r = el.getBoundingClientRect();
                      let left = r.left, top = r.top, right = r.right, bottom = r.bottom;
                      let p = el.parentElement;
                      let clippedBy = null;
                      while (p && p !== document.documentElement) {
                        const cs = getComputedStyle(p);
                        if (/(hidden|clip|scroll|auto)/.test(cs.overflow + ' ' + cs.overflowX + ' ' + cs.overflowY)) {
                          const pr = p.getBoundingClientRect();
                          left = Math.max(left, pr.left);
                          top = Math.max(top, pr.top);
                          right = Math.min(right, pr.right);
                          bottom = Math.min(bottom, pr.bottom);
                          if ((right - left) <= 2 || (bottom - top) <= 2) {
                            clippedBy = p.dataset?.framerName || p.className || p.tagName;
                            break;
                          }
                        }
                        p = p.parentElement;
                      }
                      left = Math.max(0, left);
                      top = Math.max(0, top);
                      right = Math.min(window.innerWidth, right);
                      bottom = Math.min(window.innerHeight, bottom);
                      const visW = Math.max(0, right - left);
                      const visH = Math.max(0, bottom - top);
                      if (visW <= 2 || visH <= 2) {
                        return { occluded: true, occludedBy: clippedBy || 'clipped-rect', cx: 0, cy: 0 };
                      }
                      const cx = left + visW / 2;
                      const cy = top + visH / 2;
                      const hit = document.elementFromPoint(cx, cy);
                      const occluded = Boolean(!hit || (hit !== el && !el.contains(hit)));
                      return {
                        occluded,
                        occludedBy: occluded
                          ? (hit?.dataset?.framerName || hit?.closest?.('[data-framer-name]')?.dataset?.framerName || hit?.tagName || 'outside-viewport')
                          : null,
                        cx,
                        cy,
                      };
                    }"""
                )
                occluded = bool(not hit_info or hit_info.get("occluded"))
                occluded_by = hit_info.get("occludedBy") if hit_info else "missing-icon"
                if not occluded:
                    page.mouse.click(hit_info["cx"], hit_info["cy"])
                    return False, None
                page.evaluate(
                    """() => {
                      const el = document.querySelector('.framer-audio-icon');
                      if (el) el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window }));
                    }"""
                )
                return occluded, occluded_by

            occ1, occ_by1 = click_audio_icon()
            try:
                page.wait_for_function(
                    "(prev) => { const a = document.querySelector('audio'); return a && a.paused !== prev; }",
                    arg=aud0["paused"],
                    timeout=6000,
                )
            except Exception:
                pass
            page.wait_for_timeout(300)
            aud1 = page.evaluate(read_audio)
            occ2, occ_by2 = click_audio_icon()
            try:
                page.wait_for_function(
                    "(prev) => { const a = document.querySelector('audio'); return a && a.paused !== prev; }",
                    arg=aud1["paused"],
                    timeout=6000,
                )
            except Exception:
                pass
            page.wait_for_timeout(300)
            aud2 = page.evaluate(read_audio)
            report["music"] = {
                "initial": aud0,
                "afterClick1": aud1,
                "afterClick2": aud2,
                "toggled": bool(
                    aud1 and aud2 and aud0["paused"] != aud1["paused"] and aud1["paused"] != aud2["paused"]
                ),
                "pointerOccluded": bool(occ1 or occ2),
                "occludedBy": occ_by1 or occ_by2,
            }

        # Slideshow test
        ss_info = page.evaluate(
            """() => {
              const ctrl = document.querySelector('.framer--slideshow-controls');
              if (!ctrl) return null;
              const sec = ctrl.closest('section');
              if (!sec) return null;
              sec.scrollIntoView({block: 'center', behavior: 'instant'});
              const dots = Array.from(ctrl.querySelectorAll('button[aria-label^="Scroll to page"]'));
              return { dotCount: dots.length, liCount: sec.querySelectorAll('ul > li').length };
            }"""
        )
        if ss_info and ss_info["dotCount"] > 0:
            page.mouse.move(10, 10)
            page.wait_for_timeout(400)
            read_dot = """() => {
              const dots = Array.from(document.querySelectorAll('.framer--slideshow-controls button[aria-label^="Scroll to page"]'));
              let active = -1, best = -1;
              dots.forEach((b, i) => {
                const d = b.querySelector('div');
                const op = d ? parseFloat(getComputedStyle(d).opacity || '0') : 0;
                if (op > best) { best = op; active = i; }
              });
              return active;
            }"""
            dot_before = page.evaluate(read_dot)
            # Wait up to 3.5s for autoplay to advance so we immediately land on a fresh autoplay interval
            dot_after_auto = dot_before
            t_poll = time.perf_counter()
            while time.perf_counter() - t_poll < 3.5:
                page.wait_for_timeout(150)
                cur = page.evaluate(read_dot)
                if cur != dot_before:
                    dot_after_auto = cur
                    break
            # Let the autoplay page change commit before clicking. SlideShow's setPage computes the
            # jump from the currentItem captured at the dot's last render; clicking within ~150ms of
            # an autoplay advance (a startTransition update) used a stale value and the page didn't
            # move (raabta: target 3 -> stayed 1). Same original code, so this is harness timing.
            page.wait_for_timeout(700)
            dot_after_auto = page.evaluate(read_dot)
            target_dot = (dot_after_auto + 2) % ss_info["dotCount"]
            btn_selector = f'.framer--slideshow-controls button[aria-label="Scroll to page {target_dot + 1}"]'
            # Check whether a higher z-index overlay (e.g. Mirror "The frame" PNG at z-index: 1 in live Framer)
            # intercepts pointer events at the dot center, preserving original layout fidelity while still
            # verifying SlideShow's own dot click handler directly via DOM .click().
            hit_info = page.evaluate(
                """(sel) => {
                  const btn = document.querySelector(sel);
                  if (!btn) return null;
                  const r = btn.getBoundingClientRect();
                  const cx = r.left + r.width / 2;
                  const cy = r.top + r.height / 2;
                  const hit = document.elementFromPoint(cx, cy);
                  const occluded = Boolean(hit && hit !== btn && !btn.contains(hit));
                  return {
                    occluded,
                    occludedBy: occluded ? (hit.dataset?.framerName || hit.closest?.('[data-framer-name]')?.dataset?.framerName || hit.tagName) : null,
                  };
                }""",
                btn_selector,
            )
            pointer_occluded = bool(hit_info and hit_info.get("occluded"))
            if pointer_occluded:
                page.evaluate("(sel) => { const b = document.querySelector(sel); if (b) b.click(); }", btn_selector)
            else:
                page.locator(btn_selector).first.click(timeout=5000)
            # Read after the 0.3s dot opacity transition has finished (autoplay restarts its 2s timer
            # on the page change, so 800ms is clear of the next advance).
            page.wait_for_timeout(800)
            dot_after_click = page.evaluate(read_dot)
            report["slideshow"] = {
                **ss_info,
                "dotBefore": dot_before,
                "dotAfterAutoplay": dot_after_auto,
                "autoplayAdvanced": dot_after_auto != dot_before,
                "clickedTarget": target_dot,
                "dotAfterClick": dot_after_click,
                "dotClickWorked": dot_after_click == target_dot,
                "pointerOccluded": pointer_occluded,
                "occludedBy": hit_info.get("occludedBy") if hit_info else None,
            }
    finally:
        ctx.close()

    # 2. Countdown with Playwright controlled clock matching capture_reference.py E5 offset
    cd_fake_dt = load_countdown_fake_dt(slug)
    if cd_fake_dt is not None:
        manifest_e5 = (load_ref_manifest(slug).get("completed") or {}).get("E5") or {}
        ctx_c = make_context(browser, 1440, 900, seed=seed)
        try:
            page = ctx_c.new_page()
            page.clock.pause_at(cd_fake_dt)
            load_and_settle(page, url, wait_appear=False, pre_scroll=False, controlled_clock=True)
            read_cd = """() => {
              const p = Array.from(document.querySelectorAll('p[style*="tabular-nums"]')).find(el => getComputedStyle(el).display !== 'none');
              return p ? p.innerText : null;
            }"""
            t0 = page.evaluate(read_cd)
            # Advance 30s past the 25s minute boundary to trigger minute rollover
            page.clock.fast_forward(30000)
            page.clock.run_for(100)
            t1 = page.evaluate(read_cd)
            report["countdown"] = {
                "clockStartIso": cd_fake_dt.isoformat(),
                "t0": t0,
                "t1": t1,
                "refT0": manifest_e5.get("countdownT0"),
                "refT1": manifest_e5.get("countdownT1"),
                "ticked": bool(t0 and t1 and t0 != t1),
                "matchesRefT0": bool(t0 and manifest_e5.get("countdownT0") and t0 == manifest_e5.get("countdownT0")),
            }
        finally:
            ctx_c.close()

    return report


def write_reports(slug, url, out_dir, summary):
    # Markdown report
    lines = [
        f"# Verification Report — `{slug}`",
        "",
        f"- **URL:** `{url}`",
        f"- **Reference:** `{summary.get('refMode', 'reference')}`"
        + (f" (`{summary['detRefRoot']}`)" if summary.get("detRefRoot") else ""),
        f"- **Timestamp:** {summary['timestamp']}",
        f"- **RGB threshold:** {summary['threshold']} (per-channel max abs delta)",
        f"- **Determinism:** Playwright controlled clock (`clockCountdown={summary.get('clockCountdown', False)}`), seeded `Math.random` (`seed={summary.get('seed', 1337)}`), `maskPetals={summary.get('maskPetals', True)}`, `maskSlideshow={summary.get('maskSlideshow', True)}`",
        "",
        "## Scroll Frames Summary (Settled)",
        "",
        "| Width | Height (cand / ref) | Frames | Passed (<=0.5%) | Avg Masked % | Max Masked % | Avg Raw % | Console / Page Errors |",
        "|---:|---|---:|---:|---:|---:|---:|---:|",
    ]
    for w_str, wres in summary["widths"].items():
        if "error" in wres:
            lines.append(f"| {w_str} | — | 0 | 0 | — | — | — | {wres['error']} |")
            continue
        oh = wres.get("oracle") or {}
        h_cell = (
            f"{wres['scrollHeight']} / {oh.get('inviteRefScrollHeight', oh.get('refScrollHeight', '?'))} (Δ{oh.get('heightDelta', '?')})"
            if oh
            else str(wres["scrollHeight"])
        )
        errs = len(wres["consoleErrors"]) + len(wres["pageErrors"]) + len(wres["failedRequests"])
        dec_to = len(wres.get("imageDecodeTimeouts") or [])
        err_cell = f"{errs} (decodeTO={dec_to})" if dec_to else str(errs)
        if wres["framesChecked"] == 0:
            lines.append(
                f"| {w_str} | {h_cell} | 0 (no ref scroll) | — | — | — | — | {err_cell} |"
            )
            continue
        src_note = " (E1 bp)" if wres.get("refSource") == "breakpoints" else ""
        lines.append(
            f"| {w_str} | {h_cell} | {wres['framesChecked']}{src_note} | {wres['framesPassed']}/{wres['framesChecked']} "
            f"| {wres['avgMaskedDiffPct']:.3f}% | {wres['maxMaskedDiffPct']:.3f}% "
            f"| {wres['avgRawDiffPct']:.3f}% | {err_cell} |"
        )

    if summary.get("intro"):
        lines.extend(["", "## Intro Timeline", ""])
        for w_str, ires in summary["intro"].items():
            lines.append(f"### Width {w_str}")
            lines.append("| t (ms) | Masked Diff % | Raw Diff % |")
            lines.append("|---:|---:|---:|")
            for s in ires.get("samples", []):
                lines.append(f"| {s['tMs']} | {s['maskedDiffPct']:.3f}% | {s['rawDiffPct']:.3f}% |")

    if summary.get("interactions"):
        inter = summary["interactions"]
        lines.extend(["", "## Interactions", ""])
        if inter.get("music"):
            m = inter["music"]
            occ = f", pointerOccluded={m.get('pointerOccluded')} ({m.get('occludedBy')})" if m.get("pointerOccluded") else ""
            lines.append(
                f"- **Music:** toggled={m['toggled']} (paused: {m['initial']['paused']} → {m['afterClick1']['paused']} → {m['afterClick2']['paused']}{occ}, src=`{m['initial']['src']}`)"
            )
        if inter.get("slideshow"):
            s = inter["slideshow"]
            occ = f", pointerOccluded={s.get('pointerOccluded')} ({s.get('occludedBy')})" if s.get("pointerOccluded") else ""
            lines.append(
                f"- **Slideshow:** dots={s['dotCount']}, autoplayAdvanced={s['autoplayAdvanced']} ({s['dotBefore']}→{s['dotAfterAutoplay']}), dotClickWorked={s['dotClickWorked']} (target {s['clickedTarget']}→{s['dotAfterClick']}{occ})"
            )
        if inter.get("countdown"):
            c = inter["countdown"]
            lines.append(
                f"- **Countdown:** ticked={c['ticked']} (`{c['t0']}` → `{c['t1']}`, ref=`{c.get('refT0')}` → `{c.get('refT1')}`)"
            )

    md_path = os.path.join(out_dir, "report.md")
    with open(md_path, "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")

    # HTML report
    cards = []
    for w_str, wres in summary["widths"].items():
        if "error" in wres:
            continue
        cards.append(
            f"<h2>Width {html.escape(w_str)} — avg masked {wres['avgMaskedDiffPct']:.3f}%, max masked {wres['maxMaskedDiffPct']:.3f}% ({wres['framesPassed']}/{wres['framesChecked']} ≤ 0.5%)</h2>"
        )
        for fr in wres["frames"]:
            if "compareFile" in fr:
                cards.append(
                    f"<div class='frame'><div>y={fr['offset']}px (actual={fr['actualScrollY']}px) — masked: <b>{fr['maskedDiffPct']:.3f}%</b>, raw: {fr['rawDiffPct']:.3f}%, meanΔ: {fr['meanAbsDiff']}</div>"
                    f"<img src='{html.escape(fr['compareFile'])}' loading='lazy' /></div>"
                )
    for w_str, ires in (summary.get("intro") or {}).items():
        cards.append(f"<h2>Intro Timeline {html.escape(w_str)}</h2>")
        for s in ires.get("samples", []):
            cards.append(
                f"<div class='frame'><div>t={s['tMs']}ms — masked: <b>{s['maskedDiffPct']:.3f}%</b>, raw: {s['rawDiffPct']:.3f}%</div>"
                f"<img src='{html.escape(s['compareFile'])}' loading='lazy' /></div>"
            )

    html_doc = f"""<!doctype html>
<html><head><meta charset="utf-8"><title>Verify {html.escape(slug)}</title>
<style>
body {{ font-family: system-ui, sans-serif; background: #141414; color: #eee; margin: 24px; }}
.frame {{ margin: 16px 0; padding: 12px; background: #1f1f1f; border-radius: 8px; }}
.frame img {{ max-width: 100%; height: auto; display: block; margin-top: 8px; }}
</style></head>
<body>
<h1>Verify: {html.escape(slug)}</h1>
<p>URL: <code>{html.escape(url)}</code> · Threshold: {summary['threshold']} · Seed: {summary.get('seed', 1337)}</p>
{''.join(cards)}
</body></html>
"""
    with open(os.path.join(out_dir, "report.html"), "w", encoding="utf-8") as f:
        f.write(html_doc)

    with open(os.path.join(out_dir, "summary.json"), "w", encoding="utf-8") as f:
        json.dump(summary, f, indent=2, ensure_ascii=False)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--slug", required=True)
    ap.add_argument("--url", required=True)
    ap.add_argument("--widths", default="390,1024,1440")
    ap.add_argument("--stride", type=int, default=1)
    ap.add_argument("--threshold", type=int, default=18)
    ap.add_argument("--seed", type=int, default=1337)
    ap.add_argument("--intro", action="store_true")
    ap.add_argument("--interactions", action="store_true")
    ap.add_argument("--oracle", action="store_true")
    ap.add_argument("--no-mask-petals", action="store_true")
    ap.add_argument("--no-mask-slideshow", action="store_true")
    ap.add_argument("--clock-countdown", action="store_true")
    ap.add_argument("--out", default=None)
    ap.add_argument("--y-range", default=None, help="START:END scroll offsets to capture (inclusive)")
    ap.add_argument("--ref-cadence", action="store_true", help="Advance the virtual clock per frame by the reference capture's real cadence (settled-file mtimes)")
    ap.add_argument("--det-ref", action="store_true", help="Diff against deterministic live-original captures in screenshots/reference-det/")
    ap.add_argument("--recapture-det-ref", action="store_true", help="Force fresh recapture of screenshots/reference-det/ from live original")
    ap.add_argument("--det-ref-only", action="store_true", help="Only capture screenshots/reference-det/ from live original (no candidate diff)")
    ap.add_argument("--det-ref-dir", default=None, help="Optional custom output directory for deterministic reference captures")
    args = ap.parse_args()

    widths = [int(x.strip()) for x in args.widths.split(",") if x.strip()]
    mask_petals = not args.no_mask_petals
    mask_slideshow = not args.no_mask_slideshow
    out_dir = args.out or os.path.join(REPORTS_ROOT, args.slug)
    det_ref = args.det_ref or args.recapture_det_ref or args.det_ref_only
    det_ref_root = resolve_det_ref_root(args.slug, args.det_ref_dir) if det_ref else None
    y_range = tuple(int(v) for v in args.y_range.split(":")) if args.y_range else None

    if not args.det_ref_only:
        os.makedirs(out_dir, exist_ok=True)

    summary = {
        "slug": args.slug,
        "url": args.url,
        "refMode": "det-ref" if det_ref else "reference",
        "detRefRoot": det_ref_root,
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "threshold": args.threshold,
        "stride": args.stride,
        "seed": args.seed,
        "maskPetals": mask_petals,
        "maskSlideshow": mask_slideshow,
        "clockCountdown": args.clock_countdown,
        "widths": {},
        "intro": None,
        "interactions": None,
    }

    with sync_playwright() as pw:
        # Matches capture_reference.py line 1362 verbatim (autoplay allowed without user gesture)
        browser = pw.chromium.launch(
            headless=True,
            args=["--autoplay-policy=no-user-gesture-required", "--disable-dev-shm-usage"],
        )
        try:
            if args.det_ref_only:
                clock_dt = resolve_clock_dt(args.slug, clock_countdown=args.clock_countdown)
                for w in widths:
                    vp_w, vp_h = VIEWPORTS[w]
                    mask_spec = extract_oracle_masks(args.slug, vp_w, vp_h, mask_petals=mask_petals)
                    leaked_footer_top = mask_spec.get("leakedFooterTop")
                    offsets, _, _ = resolve_scroll_offsets(
                        args.slug, w, args.stride, leaked_footer_top, y_range=y_range
                    )
                    offsets_y = [y for y, _ in offsets]
                    ensure_det_ref_scroll(
                        browser,
                        args.slug,
                        w,
                        offsets_y,
                        clock_dt,
                        seed=args.seed,
                        leaked_footer_top=leaked_footer_top,
                        det_ref_root=det_ref_root,
                        recapture=True,
                    )
                if args.intro:
                    sample_ms = [0, 500, 1000, 1500, 2500, 4000, 6000]
                    for w in (390, 1440):
                        ensure_det_ref_intro(
                            browser,
                            args.slug,
                            w,
                            sample_ms,
                            clock_dt,
                            seed=args.seed,
                            det_ref_root=det_ref_root,
                            recapture=True,
                        )
                return

            for w in widths:
                print(f"[verify:{args.slug}] capturing width={w} (stride={args.stride})...", flush=True)
                summary["widths"][str(w)] = verify_scroll_width(
                    browser,
                    args.slug,
                    args.url,
                    w,
                    out_dir,
                    args.stride,
                    args.threshold,
                    args.oracle,
                    seed=args.seed,
                    mask_petals=mask_petals,
                    mask_slideshow=mask_slideshow,
                    clock_countdown=args.clock_countdown,
                    y_range=y_range,
                    det_ref=det_ref,
                    recapture_det_ref=args.recapture_det_ref,
                    det_ref_root=det_ref_root,
                    ref_cadence=args.ref_cadence,
                )
            if args.intro:
                print(f"[verify:{args.slug}] capturing intro timelines...", flush=True)
                summary["intro"] = verify_intro(
                    browser,
                    args.slug,
                    args.url,
                    out_dir,
                    args.threshold,
                    seed=args.seed,
                    mask_petals=mask_petals,
                    clock_countdown=args.clock_countdown,
                    det_ref=det_ref,
                    recapture_det_ref=args.recapture_det_ref,
                    det_ref_root=det_ref_root,
                )
            if args.interactions:
                print(f"[verify:{args.slug}] testing interactions...", flush=True)
                summary["interactions"] = verify_interactions(browser, args.slug, args.url, seed=args.seed)
        finally:
            browser.close()

    write_reports(args.slug, args.url, out_dir, summary)
    print(f"[verify:{args.slug}] report written to {os.path.join(out_dir, 'report.md')}", flush=True)


if __name__ == "__main__":
    main()
