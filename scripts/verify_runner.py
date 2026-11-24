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
SETTLE_WAIT_S = 1.5
APPEAR_SETTLE_S = 6.5


def make_context(browser, width, height, record_video_dir=None, record_video_size=None):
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

    def handler(route):
        if any(dom in route.request.url for dom in TRACKER_DOMAINS):
            route.abort()
        else:
            route.continue_()

    ctx.route("**/*", handler)
    return ctx


def load_and_settle(page, url, wait_appear=True, pre_scroll=True):
    page.goto(url, wait_until="domcontentloaded", timeout=90000)
    try:
        page.wait_for_load_state("networkidle", timeout=15000)
    except Exception:
        pass
    try:
        page.evaluate("() => document.fonts ? document.fonts.ready : Promise.resolve()")
    except Exception:
        pass
    time.sleep(APPEAR_SETTLE_S if wait_appear else 1.5)
    if pre_scroll:
        vh = page.evaluate("window.innerHeight")
        h = page.evaluate("document.documentElement.scrollHeight")
        y = 0
        steps = 0
        while y < h and steps < 200:
            y += vh
            page.evaluate(f"window.scrollTo({{top: {y}, behavior: 'instant'}})")
            time.sleep(0.15)
            h = page.evaluate("document.documentElement.scrollHeight")
            steps += 1
        page.evaluate("window.scrollTo({top: document.documentElement.scrollHeight, behavior: 'instant'})")
        try:
            page.wait_for_load_state("networkidle", timeout=10000)
        except Exception:
            pass
        time.sleep(0.4)
        page.evaluate("window.scrollTo({top: 0, behavior: 'instant'})")
        time.sleep(1.5)


def extract_demo_masks(slug, width, height):
    """Extract viewport bounding boxes of deliberately-dropped Watermark & Buy button overlays
    from reference style-oracle-<width>.json.
    """
    oracle_path = os.path.join(
        TEMPLATES_ROOT, slug, "screenshots", "reference", f"style-oracle-{width}.json"
    )
    if not os.path.exists(oracle_path):
        return []
    oracle = json.load(open(oracle_path, encoding="utf-8"))
    rects = []
    pad = 6
    for el in oracle.get("elements", []):
        if not el.get("visible"):
            continue
        chain = el.get("chain", [])
        name = el.get("name", "")
        in_demo = any(c in ("Watermark", "Buy button stack") for c in chain)
        if not in_demo:
            continue
        if name == "Trans":
            continue
        bb = el.get("bbox")
        if not bb or bb["width"] <= 2 or bb["height"] <= 2:
            continue
        # Only take visible child boxes (logo / buy pill) inside viewport
        x0 = max(0, int(math.floor(bb["x"] - pad)))
        y0 = max(0, int(math.floor(bb["y"] - pad)))
        x1 = min(width, int(math.ceil(bb["x"] + bb["width"] + pad)))
        y1 = min(height, int(math.ceil(bb["y"] + bb["height"] + pad)))
        if x1 > x0 and y1 > y0:
            rects.append((x0, y0, x1, y1))
    return rects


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


def verify_scroll_width(browser, slug, url, width, out_dir, stride, threshold, check_oracle):
    w, h = VIEWPORTS[width]
    ref_scroll_dir = os.path.join(TEMPLATES_ROOT, slug, "screenshots", "reference", "scroll", str(width))
    ref_files = sorted(glob.glob(os.path.join(ref_scroll_dir, "*_settled.jpg")))
    if not ref_files:
        return {"width": width, "error": f"No reference scroll frames in {ref_scroll_dir}"}

    offsets = []
    for rf in ref_files:
        m = re.match(r"(\d+)_settled\.jpg$", os.path.basename(rf))
        if m:
            offsets.append((int(m.group(1)), rf))

    # Apply stride while always keeping first and last offset
    if stride > 1 and len(offsets) > 2:
        sampled = offsets[::stride]
        if sampled[-1][0] != offsets[-1][0]:
            sampled.append(offsets[-1])
        offsets = sampled

    mask_rects = extract_demo_masks(slug, w, h)
    mask_img = build_mask_image(w, h, mask_rects) if mask_rects else None

    cand_dir = os.path.join(out_dir, f"scroll_{width}")
    os.makedirs(cand_dir, exist_ok=True)

    ctx = make_context(browser, w, h)
    console_errors = []
    page_errors = []
    failed_requests = []
    try:
        page = ctx.new_page()
        page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
        page.on("pageerror", lambda err: page_errors.append(str(err)))
        page.on(
            "requestfailed",
            lambda req: failed_requests.append(f"{req.url} ({req.failure})")
            if not any(d in req.url for d in TRACKER_DOMAINS)
            else None,
        )

        load_and_settle(page, url, wait_appear=True, pre_scroll=True)
        cand_height = page.evaluate("document.documentElement.scrollHeight")
        html_cls = page.evaluate("document.documentElement.className")

        oracle_summary = None
        if check_oracle:
            ref_oracle_path = os.path.join(
                TEMPLATES_ROOT, slug, "screenshots", "reference", f"style-oracle-{width}.json"
            )
            if os.path.exists(ref_oracle_path):
                ref_oracle = json.load(open(ref_oracle_path, encoding="utf-8"))
                ref_h = ref_oracle.get("scrollHeight")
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
                    "candScrollHeight": cand_height,
                    "heightDelta": cand_height - ref_h if ref_h is not None else None,
                    "sectionDeltas": diffs,
                }

        frames = []
        for y, ref_path in offsets:
            page.evaluate(
                f"() => new Promise(res => {{ window.scrollTo({{top: {y}, behavior: 'instant'}}); requestAnimationFrame(() => res()); }})"
            )
            time.sleep(SETTLE_WAIT_S)
            actual_y = page.evaluate("window.scrollY")
            cand_path = os.path.join(cand_dir, f"{y:05d}_settled.jpg")
            page.screenshot(path=cand_path, type="jpeg", quality=JPEG_QUALITY)

            res = compute_image_diff(ref_path, cand_path, threshold, mask_img)
            frames.append(
                {
                    "offset": y,
                    "actualScrollY": actual_y,
                    "refFile": ref_path,
                    "candFile": cand_path,
                    "rawDiffPct": res["rawDiffPct"],
                    "maskedDiffPct": res["maskedDiffPct"],
                    "meanAbsDiff": res["meanAbsDiff"],
                    "_res": res,
                }
            )
    finally:
        ctx.close()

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
        "scrollHeight": cand_height,
        "htmlClassName": html_cls,
        "maskRectCount": len(mask_rects),
        "framesChecked": len(frames),
        "framesPassed": pass_count,
        "maxMaskedDiffPct": round(max(masked_vals), 4) if masked_vals else 0.0,
        "avgMaskedDiffPct": round(sum(masked_vals) / len(masked_vals), 4) if masked_vals else 0.0,
        "medianMaskedDiffPct": round(sorted(masked_vals)[len(masked_vals) // 2], 4) if masked_vals else 0.0,
        "maxRawDiffPct": round(max(raw_vals), 4) if raw_vals else 0.0,
        "avgRawDiffPct": round(sum(raw_vals) / len(raw_vals), 4) if raw_vals else 0.0,
        "consoleErrors": console_errors[:20],
        "pageErrors": page_errors[:20],
        "failedRequests": failed_requests[:20],
        "oracle": oracle_summary,
        "frames": frames,
    }


def verify_intro(browser, slug, url, out_dir, threshold):
    results = {}
    post_dcl_wait = 7.2
    sample_ms = [0, 500, 1000, 1500, 2500, 4000, 6000]

    for width in (390, 1440):
        w, h = VIEWPORTS[width]
        ref_intro_dir = os.path.join(TEMPLATES_ROOT, slug, "screenshots", "reference", "intro", str(width))
        if not os.path.isdir(ref_intro_dir):
            continue
        mask_rects = extract_demo_masks(slug, w, h)
        mask_img = build_mask_image(w, h, mask_rects) if mask_rects else None

        cand_intro_dir = os.path.join(out_dir, f"intro_{width}")
        os.makedirs(cand_intro_dir, exist_ok=True)
        tmp = tempfile.mkdtemp(prefix=f"verify_intro_{slug}_{width}_")
        ctx = make_context(browser, w, h, record_video_dir=tmp)
        vpath = None
        try:
            page = ctx.new_page()
            page.goto(url, wait_until="domcontentloaded", timeout=90000)
            page.wait_for_timeout(int(post_dcl_wait * 1000))
            vpath = page.video.path()
        finally:
            ctx.close()

        samples = []
        if vpath and os.path.exists(vpath):
            vid_dur = probe_video_duration(vpath)
            dcl_offset = max(0.0, (vid_dur - post_dcl_wait) if vid_dur is not None else 0.0)
            raw_pat = os.path.join(tmp, "f_%03d.jpg")
            subprocess.run(
                [
                    FFMPEG,
                    "-loglevel",
                    "error",
                    "-y",
                    "-ss",
                    f"{dcl_offset:.3f}",
                    "-i",
                    vpath,
                    "-vf",
                    "fps=10",
                    "-frames:v",
                    "61",
                    "-q:v",
                    "3",
                    raw_pat,
                ],
                check=False,
            )
            extracted = sorted(glob.glob(os.path.join(tmp, "f_*.jpg")))
            for i, src in enumerate(extracted):
                ms = i * 100
                shutil.move(src, os.path.join(cand_intro_dir, f"t{ms:04d}.jpg"))

            for ms in sample_ms:
                ref_f = os.path.join(ref_intro_dir, f"t{ms:04d}.jpg")
                cand_f = os.path.join(cand_intro_dir, f"t{ms:04d}.jpg")
                if os.path.exists(ref_f) and os.path.exists(cand_f):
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
        shutil.rmtree(tmp, ignore_errors=True)
        results[str(width)] = {"samples": samples}
    return results


def verify_interactions(browser, slug, url):
    report = {"music": None, "slideshow": None, "countdown": None}

    # 1. Music toggle + Slideshow on 1440
    ctx = make_context(browser, 1440, 900)
    try:
        page = ctx.new_page()
        load_and_settle(page, url, wait_appear=True, pre_scroll=True)

        read_audio = """() => {
          const aud = document.querySelector('audio');
          const icon = document.querySelector('.framer-audio-icon');
          if (!aud && !icon) return null;
          return {
            src: aud ? (aud.currentSrc || aud.src || aud.getAttribute('src')) : null,
            paused: aud ? aud.paused : null,
            loop: aud ? aud.loop : null,
            iconAria: icon ? icon.getAttribute('aria-label') : null,
          };
        }"""
        aud0 = page.evaluate(read_audio)
        if aud0 and page.locator(".framer-audio-icon").count() > 0:
            page.locator(".framer-audio-icon").first.click(force=True, timeout=5000)
            page.wait_for_timeout(800)
            aud1 = page.evaluate(read_audio)
            page.locator(".framer-audio-icon").first.click(force=True, timeout=5000)
            page.wait_for_timeout(800)
            aud2 = page.evaluate(read_audio)
            report["music"] = {
                "initial": aud0,
                "afterClick1": aud1,
                "afterClick2": aud2,
                "toggled": bool(
                    aud1 and aud2 and aud0["paused"] != aud1["paused"] and aud1["paused"] != aud2["paused"]
                ),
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
            page.wait_for_timeout(2800)
            dot_after_auto = page.evaluate(read_dot)
            target_dot = (dot_after_auto + 2) % ss_info["dotCount"]
            page.locator(
                f'.framer--slideshow-controls button[aria-label="Scroll to page {target_dot + 1}"]'
            ).first.click(force=True, timeout=5000)
            page.wait_for_timeout(600)
            dot_after_click = page.evaluate(read_dot)
            report["slideshow"] = {
                **ss_info,
                "dotBefore": dot_before,
                "dotAfterAutoplay": dot_after_auto,
                "autoplayAdvanced": dot_after_auto != dot_before,
                "clickedTarget": target_dot,
                "dotAfterClick": dot_after_click,
                "dotClickWorked": dot_after_click == target_dot,
            }
    finally:
        ctx.close()

    # 2. Countdown with fake Date clock
    td_path = os.path.join(TEMPLATES_ROOT, slug, "rebuild", "template-data.json")
    td = json.load(open(td_path, encoding="utf-8")) if os.path.exists(td_path) else {}
    cd_meta = td.get("countdown")
    if isinstance(cd_meta, dict) and cd_meta.get("target_iso"):
        target_iso = cd_meta["target_iso"]
        utc_hour = int(cd_meta.get("utc_hour") or 0)
        ctx_c = make_context(browser, 1440, 900)
        try:
            ctx_c.add_init_script(
                f"""(() => {{
                  const baseTarget = new Date({json.dumps(target_iso)});
                  const targetMs = baseTarget.setUTCHours({utc_hour});
                  const fakeStart = targetMs - (10*86400 + 5*3600 + 31*60 + 5) * 1000;
                  const realStart = Date.now();
                  const OrigDate = Date;
                  class FakeDate extends OrigDate {{
                    constructor(...args) {{
                      if (args.length === 0) super(fakeStart + (OrigDate.now() - realStart));
                      else super(...args);
                    }}
                    static now() {{ return fakeStart + (OrigDate.now() - realStart); }}
                  }}
                  FakeDate.UTC = OrigDate.UTC;
                  FakeDate.parse = OrigDate.parse;
                  window.Date = FakeDate;
                  window.__W3_TARGET_MS__ = targetMs;
                }})();"""
            )
            page = ctx_c.new_page()
            load_and_settle(page, url, wait_appear=False, pre_scroll=False)
            t0 = page.evaluate(
                """() => {
                  const p = Array.from(document.querySelectorAll('p[style*="tabular-nums"]')).find(el => getComputedStyle(el).display !== 'none');
                  return p ? p.innerText : null;
                }"""
            )
            page.wait_for_timeout(5500)
            t1 = page.evaluate(
                """() => {
                  const p = Array.from(document.querySelectorAll('p[style*="tabular-nums"]')).find(el => getComputedStyle(el).display !== 'none');
                  return p ? p.innerText : null;
                }"""
            )
            report["countdown"] = {
                "t0": t0,
                "t1": t1,
                "ticked": bool(t0 and t1 and t0 != t1),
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
        f"- **Timestamp:** {summary['timestamp']}",
        f"- **RGB threshold:** {summary['threshold']} (per-channel max abs delta)",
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
            f"{wres['scrollHeight']} / {oh.get('refScrollHeight', '?')} (Δ{oh.get('heightDelta', '?')})"
            if oh
            else str(wres["scrollHeight"])
        )
        errs = len(wres["consoleErrors"]) + len(wres["pageErrors"]) + len(wres["failedRequests"])
        lines.append(
            f"| {w_str} | {h_cell} | {wres['framesChecked']} | {wres['framesPassed']}/{wres['framesChecked']} "
            f"| {wres['avgMaskedDiffPct']:.3f}% | {wres['maxMaskedDiffPct']:.3f}% "
            f"| {wres['avgRawDiffPct']:.3f}% | {errs} |"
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
            lines.append(
                f"- **Music:** toggled={m['toggled']} (paused: {m['initial']['paused']} → {m['afterClick1']['paused']} → {m['afterClick2']['paused']}, src=`{m['initial']['src']}`)"
            )
        if inter.get("slideshow"):
            s = inter["slideshow"]
            lines.append(
                f"- **Slideshow:** dots={s['dotCount']}, autoplayAdvanced={s['autoplayAdvanced']} ({s['dotBefore']}→{s['dotAfterAutoplay']}), dotClickWorked={s['dotClickWorked']} (target {s['clickedTarget']}→{s['dotAfterClick']})"
            )
        if inter.get("countdown"):
            c = inter["countdown"]
            lines.append(f"- **Countdown:** ticked={c['ticked']} (`{c['t0']}` → `{c['t1']}`)")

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
<p>URL: <code>{html.escape(url)}</code> · Threshold: {summary['threshold']}</p>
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
    ap.add_argument("--intro", action="store_true")
    ap.add_argument("--interactions", action="store_true")
    ap.add_argument("--oracle", action="store_true")
    ap.add_argument("--out", default=None)
    args = ap.parse_args()

    widths = [int(x.strip()) for x in args.widths.split(",") if x.strip()]
    out_dir = args.out or os.path.join(REPORTS_ROOT, args.slug)
    os.makedirs(out_dir, exist_ok=True)

    summary = {
        "slug": args.slug,
        "url": args.url,
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "threshold": args.threshold,
        "stride": args.stride,
        "widths": {},
        "intro": None,
        "interactions": None,
    }

    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            headless=True,
            args=["--autoplay-policy=no-user-gesture-required", "--disable-dev-shm-usage"],
        )
        try:
            for w in widths:
                print(f"[verify:{args.slug}] capturing width={w} (stride={args.stride})...", flush=True)
                summary["widths"][str(w)] = verify_scroll_width(
                    browser, args.slug, args.url, w, out_dir, args.stride, args.threshold, args.oracle
                )
            if args.intro:
                print(f"[verify:{args.slug}] capturing intro timelines...", flush=True)
                summary["intro"] = verify_intro(browser, args.slug, args.url, out_dir, args.threshold)
            if args.interactions:
                print(f"[verify:{args.slug}] testing interactions...", flush=True)
                summary["interactions"] = verify_interactions(browser, args.slug, args.url)
        finally:
            browser.close()

    write_reports(args.slug, args.url, out_dir, summary)
    print(f"[verify:{args.slug}] report written to {os.path.join(out_dir, 'report.md')}", flush=True)


if __name__ == "__main__":
    main()
