"""Worker 3 (Section E) Ground-Truth Capture Pipeline for missingpieceinvites.com.

Captures E1..E6 under templates/<slug>/screenshots/reference/:
  E1. Missing breakpoints (1024x768 for all + extra sub-breakpoints per @media rules)
  E2. Fixed-offset scroll frames (390, 1024, 1440 every 250px: immediate + settled + transforms.json)
  E3. Scroll-through videos (390, 1440 at 400 px/s -> scrollthrough-{390|1440}.webm)
  E4. Intro timeline (every 100ms for 6s -> intro/{390|1440}/t0000.jpg .. t6000.jpg)
  E5. Interaction states (music toggle, slideshow + autoplay, desktop hovers, links, live countdown)
  E6. Computed-style oracle (style-oracle-{390|1024|1440}.json at settled state)

Strictly sequential: ONE Chromium instance, ONE page/context at a time.
Resumable via _manifest.json per template and _status/worker3-E.log.
"""

import argparse
import glob
import json
import math
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
import traceback
from datetime import datetime, timezone
from PIL import Image
from playwright.sync_api import sync_playwright

BASE_URL = "https://www.missingpieceinvites.com/demos"
TEMPLATES_ROOT = r"D:\MyRepo\invitez\research\missingpieceinvites\templates"
STATUS_DIR = r"D:\MyRepo\invitez\research\missingpieceinvites\_status"
LOG_PATH = os.path.join(STATUS_DIR, "worker3-E.log")
FFMPEG = shutil.which("ffmpeg") or r"D:\FFmpeg\bin\ffmpeg.exe"
FFPROBE = shutil.which("ffprobe") or r"D:\FFmpeg\bin\ffprobe.exe"

ALL_SLUGS = [
    "city",
    "ayodhya",
    "beach",
    "city-2",
    "city-3",
    "laavan",
    "meenaya",
    "meenaya-2",
    "mountain",
    "raabta",
    "raabta-2",
    "savethedate-city2",
    "thalassa",
    "whimsical",
]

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

JPEG_QUALITY = 85
SCROLL_STEP = 250
SETTLE_WAIT_S = 1.5
APPEAR_SETTLE_S = 6.5
MIN_FREE_BYTES = 1_000_000_000  # 1 GB safety floor

STYLE_ORACLE_JS = r"""
() => {
  const sy = window.scrollY;
  const sx = window.scrollX;
  const getChain = (el) => {
    const out = [];
    let cur = el.parentElement;
    while (cur && cur !== document.body) {
      if (cur.dataset && cur.dataset.framerName) out.unshift(cur.dataset.framerName);
      cur = cur.parentElement;
    }
    return out;
  };
  const els = document.querySelectorAll('[data-framer-name]');
  const items = [];
  els.forEach((el, idx) => {
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    const visible = cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 0 && r.height > 0;
    items.push({
      index: idx,
      name: el.dataset.framerName,
      tag: el.tagName.toLowerCase(),
      className: typeof el.className === 'string' ? el.className : '',
      appearId: el.dataset.framerAppearId || null,
      chain: getChain(el),
      visible,
      bbox: {
        x: Math.round((r.left + sx) * 100) / 100,
        y: Math.round((r.top + sy) * 100) / 100,
        width: Math.round(r.width * 100) / 100,
        height: Math.round(r.height * 100) / 100,
      },
      computed: {
        position: cs.position,
        top: cs.top,
        right: cs.right,
        bottom: cs.bottom,
        left: cs.left,
        zIndex: cs.zIndex,
        display: cs.display,
        flexDirection: cs.flexDirection,
        flexWrap: cs.flexWrap,
        justifyContent: cs.justifyContent,
        alignItems: cs.alignItems,
        alignContent: cs.alignContent,
        flexGrow: cs.flexGrow,
        flexShrink: cs.flexShrink,
        flexBasis: cs.flexBasis,
        padding: cs.padding,
        paddingTop: cs.paddingTop,
        paddingRight: cs.paddingRight,
        paddingBottom: cs.paddingBottom,
        paddingLeft: cs.paddingLeft,
        gap: cs.gap,
        rowGap: cs.rowGap,
        columnGap: cs.columnGap,
        width: cs.width,
        height: cs.height,
        background: cs.background,
        backgroundColor: cs.backgroundColor,
        backgroundImage: cs.backgroundImage,
        borderRadius: cs.borderRadius,
        opacity: cs.opacity,
        transform: cs.transform,
        fontFamily: cs.fontFamily,
        fontSize: cs.fontSize,
        fontWeight: cs.fontWeight,
        lineHeight: cs.lineHeight,
        letterSpacing: cs.letterSpacing,
        color: cs.color,
        objectFit: cs.objectFit,
        overflow: cs.overflow,
        mixBlendMode: cs.mixBlendMode,
      },
    });
  });
  return {
    viewport: { width: window.innerWidth, height: window.innerHeight },
    scrollY: sy,
    scrollHeight: document.documentElement.scrollHeight,
    htmlClassName: document.documentElement.className,
    count: items.length,
    elements: items,
  };
}
"""

TRANSFORMS_SAMPLE_JS = r"""
() => {
  const sy = window.scrollY;
  const items = [];
  const els = document.querySelectorAll('[data-framer-name]');
  els.forEach((el, idx) => {
    const cs = getComputedStyle(el);
    if (cs.display === 'none') return;
    const pos = cs.position;
    const tf = cs.transform;
    const isSticky = pos === 'sticky';
    const hasTransform = tf && tf !== 'none' && tf !== 'matrix(1, 0, 0, 1, 0, 0)' && tf !== 'matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)';
    if (!isSticky && !hasTransform) return;
    const r = el.getBoundingClientRect();
    items.push({
      index: idx,
      name: el.dataset.framerName,
      className: typeof el.className === 'string' ? el.className.split(' ')[0] : '',
      position: pos,
      top: cs.top,
      transform: tf,
      opacity: cs.opacity,
      viewportY: Math.round(r.top * 100) / 100,
      pageY: Math.round((r.top + sy) * 100) / 100,
    });
  });
  return { scrollY: sy, items };
}
"""


def log(msg):
    os.makedirs(STATUS_DIR, exist_ok=True)
    line = f"[{datetime.now().strftime('%Y-%m-%d %H:%M:%S')}] {msg}"
    print(line, flush=True)
    with open(LOG_PATH, "a", encoding="utf-8") as f:
        f.write(line + "\n")


def free_bytes(path=TEMPLATES_ROOT):
    return shutil.disk_usage(path).free


def ref_dir(slug):
    d = os.path.join(TEMPLATES_ROOT, slug, "screenshots", "reference")
    os.makedirs(d, exist_ok=True)
    return d


def load_manifest(slug):
    p = os.path.join(ref_dir(slug), "_manifest.json")
    if os.path.exists(p):
        with open(p, "r", encoding="utf-8") as f:
            return json.load(f)
    return {"slug": slug, "completed": {}, "notes": {}, "failures": []}


def save_manifest(slug, manifest):
    p = os.path.join(ref_dir(slug), "_manifest.json")
    with open(p, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2, ensure_ascii=False)


def block_trackers(ctx):
    def handler(route):
        url = route.request.url
        if any(dom in url for dom in TRACKER_DOMAINS):
            route.abort()
        else:
            route.continue_()

    ctx.route("**/*", handler)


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
    block_trackers(ctx)
    return ctx


def load_and_settle(page, url, wait_appear=True, pre_scroll=True):
    page.goto(url, wait_until="domcontentloaded", timeout=90000)
    try:
        page.wait_for_load_state("networkidle", timeout=20000)
    except Exception:
        pass
    try:
        page.evaluate("() => document.fonts ? document.fonts.ready : Promise.resolve()")
    except Exception:
        pass
    if wait_appear:
        time.sleep(APPEAR_SETTLE_S)
    else:
        time.sleep(1.5)
    if pre_scroll:
        vh = page.evaluate("window.innerHeight")
        h = page.evaluate("document.documentElement.scrollHeight")
        y = 0
        steps = 0
        while y < h and steps < 200:
            y += vh
            page.evaluate(f"window.scrollTo({{top: {y}, behavior: 'instant'}})")
            time.sleep(0.18)
            h = page.evaluate("document.documentElement.scrollHeight")
            steps += 1
        page.evaluate("window.scrollTo({top: document.documentElement.scrollHeight, behavior: 'instant'})")
        try:
            page.wait_for_load_state("networkidle", timeout=10000)
        except Exception:
            pass
        time.sleep(0.5)
        page.evaluate("window.scrollTo({top: 0, behavior: 'instant'})")
        time.sleep(1.8)


def get_breakpoint_spec(slug):
    raw_html_path = os.path.join(TEMPLATES_ROOT, slug, "raw", "demo.html")
    txt = open(raw_html_path, encoding="utf-8", errors="replace").read()
    medias = sorted(set(m.strip() for m in re.findall(r"@media\s*\([^{]+", txt) if "width" in m))
    joined = " ".join(medias)

    widths = [(1024, 768)]  # tablet for ALL templates
    if re.search(r"max-width:\s*499", joined) or re.search(r"min-width:\s*500", joined):
        widths.extend([(480, 844), (700, 844)])
    elif re.search(r"max-width:\s*709", joined) or re.search(r"min-width:\s*710", joined):
        widths.extend([(700, 844), (760, 844)])
    elif re.search(r"max-width:\s*809px\b", joined):
        widths.append((700, 844))

    if re.search(r"min-width:\s*1094", joined) or re.search(r"max-width:\s*1093", joined):
        widths.append((1150, 768))
    if re.search(r"max-width:\s*1199px\b", joined) and re.search(r"min-width:\s*1400", joined):
        widths.append((1300, 800))

    # deduplicate preserving order, sort by width
    seen = set()
    uniq = []
    for wh in sorted(widths, key=lambda x: x[0]):
        if wh[0] not in seen:
            seen.add(wh[0])
            uniq.append(wh)
    return medias, uniq


def make_contact_sheet(seg_paths, out_path, is_mobile_like):
    if not seg_paths:
        return None
    tw = 300 if is_mobile_like else 440
    cols = 6 if is_mobile_like else 4
    thumbs = []
    for p in seg_paths:
        with Image.open(p) as im:
            rgb = im.convert("RGB")
            h = int(rgb.height * tw / rgb.width)
            thumbs.append(rgb.resize((tw, h), Image.LANCZOS))
    th = max(t.height for t in thumbs)
    rows = (len(thumbs) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * (tw + 6) + 6, rows * (th + 6) + 6), (36, 36, 36))
    for i, t in enumerate(thumbs):
        r, c = divmod(i, cols)
        sheet.paste(t, (6 + c * (tw + 6), 6 + r * (th + 6)))
    sheet.save(out_path, quality=JPEG_QUALITY)
    return list(sheet.size)


def run_e1_breakpoints(browser, slug, url, manifest):
    log(f"[{slug}] E1: missing breakpoints")
    rdir = ref_dir(slug)
    bp_dir = os.path.join(rdir, "breakpoints")
    os.makedirs(bp_dir, exist_ok=True)
    medias, widths = get_breakpoint_spec(slug)
    captures = []
    for w, h in widths:
        tag = f"{w}x{h}"
        seg_dir = os.path.join(bp_dir, tag)
        os.makedirs(seg_dir, exist_ok=True)
        for old in glob.glob(os.path.join(seg_dir, "*.jpg")):
            os.remove(old)
        ctx = make_context(browser, w, h)
        try:
            page = ctx.new_page()
            load_and_settle(page, url, wait_appear=True, pre_scroll=True)
            total_h = page.evaluate("document.documentElement.scrollHeight")
            max_y = max(0, total_h - h)
            offsets = list(range(0, max_y, h))
            if not offsets or offsets[-1] != max_y:
                offsets.append(max_y)
            seg_paths = []
            for idx, y in enumerate(offsets):
                page.evaluate(f"window.scrollTo({{top: {y}, behavior: 'instant'}})")
                time.sleep(0.5)
                sp = os.path.join(seg_dir, f"seg_{idx:02d}_y{y:05d}.jpg")
                page.screenshot(path=sp, type="jpeg", quality=JPEG_QUALITY)
                seg_paths.append(sp)
            sheet_path = os.path.join(bp_dir, f"{tag}-contact-sheet.jpg")
            sheet_size = make_contact_sheet(seg_paths, sheet_path, is_mobile_like=(w < 810))
            captures.append({
                "width": w,
                "height": h,
                "pageHeight": total_h,
                "segments": len(seg_paths),
                "contactSheet": os.path.relpath(sheet_path, rdir),
                "contactSheetSize": sheet_size,
            })
            log(f"  [{slug}] E1 {tag}: height={total_h}, segs={len(seg_paths)}")
        finally:
            ctx.close()
        time.sleep(1.0)

    info = {"slug": slug, "mediaQueries": medias, "captures": captures}
    with open(os.path.join(rdir, "breakpoints.json"), "w", encoding="utf-8") as f:
        json.dump(info, f, indent=2, ensure_ascii=False)
    manifest["completed"]["E1"] = {
        "widths": [f"{c['width']}x{c['height']}" for c in captures],
        "totalSegments": sum(c["segments"] for c in captures),
    }
    save_manifest(slug, manifest)


QUICK = False  # --quick: E1 + E6 (oracle only) + E4 + E5; skip heavy E2 frames and E3 videos


def run_e2_e6_scroll_and_oracle(browser, slug, url, manifest):
    log(f"[{slug}] E2+E6: fixed-offset scroll frames & computed-style oracle (390, 1024, 1440)")
    rdir = ref_dir(slug)
    done_widths = manifest.get("completed", {}).get("E2_E6_widths", {})
    lenis_notes = []

    for w, h in [(390, 844), (1024, 768), (1440, 900)]:
        wk = str(w)
        if wk in done_widths:
            log(f"  [{slug}] E2+E6 width={w} already done, skipping")
            continue
        if QUICK and manifest.get("completed", {}).get("E6_quick_widths", {}).get(wk):
            continue
        sdir = os.path.join(rdir, "scroll", wk)
        os.makedirs(sdir, exist_ok=True)
        if not QUICK:
            for old in glob.glob(os.path.join(sdir, "*.jpg")):
                os.remove(old)

        ctx = make_context(browser, w, h)
        try:
            page = ctx.new_page()
            load_and_settle(page, url, wait_appear=True, pre_scroll=True)

            # E6: Computed-style oracle at settled y=0
            oracle = page.evaluate(STYLE_ORACLE_JS)
            oracle_path = os.path.join(rdir, f"style-oracle-{w}.json")
            with open(oracle_path, "w", encoding="utf-8") as f:
                json.dump(oracle, f, indent=1, ensure_ascii=False)
            log(f"  [{slug}] E6 width={w}: {oracle['count']} named elements, height={oracle['scrollHeight']}")
            if QUICK:
                manifest.setdefault("completed", {}).setdefault("E6_quick_widths", {})[wk] = True
                save_manifest(slug, manifest)
                continue

            # E2: Fixed-offset scroll frames every 250px
            total_h = oracle["scrollHeight"]
            max_y = max(0, total_h - h)
            offsets = list(range(0, max_y, SCROLL_STEP))
            if not offsets or offsets[-1] != max_y:
                offsets.append(max_y)

            html_cls = oracle["htmlClassName"]
            drifts = []
            records = []
            for y in offsets:
                page.evaluate(
                    f"() => new Promise(res => {{ window.scrollTo({{top: {y}, behavior: 'instant'}}); requestAnimationFrame(() => res()); }})"
                )
                imm_sample = page.evaluate(TRANSFORMS_SAMPLE_JS)
                imm_name = f"{y:05d}_immediate.jpg"
                page.screenshot(path=os.path.join(sdir, imm_name), type="jpeg", quality=JPEG_QUALITY)

                time.sleep(SETTLE_WAIT_S)

                set_sample = page.evaluate(TRANSFORMS_SAMPLE_JS)
                set_name = f"{y:05d}_settled.jpg"
                page.screenshot(path=os.path.join(sdir, set_name), type="jpeg", quality=JPEG_QUALITY)

                if abs(set_sample["scrollY"] - y) > 2 or abs(imm_sample["scrollY"] - y) > 2:
                    drifts.append({
                        "target": y,
                        "immY": imm_sample["scrollY"],
                        "setY": set_sample["scrollY"],
                    })

                records.append({
                    "offset": y,
                    "immediateFile": imm_name,
                    "settledFile": set_name,
                    "actualScrollY_immediate": imm_sample["scrollY"],
                    "actualScrollY_settled": set_sample["scrollY"],
                    "immediate": imm_sample["items"],
                    "settled": set_sample["items"],
                })

            tf_doc = {
                "slug": slug,
                "viewport": {"width": w, "height": h},
                "pageHeight": total_h,
                "stepPx": SCROLL_STEP,
                "settleWaitSec": SETTLE_WAIT_S,
                "htmlClassName": html_cls,
                "lenisHandling": "window.scrollTo({top, behavior:'instant'}); Lenis CSS already sets scroll-behavior:auto!important; verified actualScrollY at immediate and settled.",
                "scrollDrifts": drifts,
                "offsetCount": len(records),
                "offsets": records,
            }
            with open(os.path.join(sdir, "transforms.json"), "w", encoding="utf-8") as f:
                json.dump(tf_doc, f, indent=1, ensure_ascii=False)

            done_widths[wk] = {
                "pageHeight": total_h,
                "offsets": len(records),
                "frames": len(records) * 2,
                "oracleElements": oracle["count"],
                "drifts": len(drifts),
                "htmlClassName": html_cls,
            }
            lenis_notes.append(f"{w}w: htmlClass='{html_cls}', drifts={len(drifts)}/{len(records)}")
            manifest["completed"]["E2_E6_widths"] = done_widths
            save_manifest(slug, manifest)
            log(f"  [{slug}] E2 width={w}: {len(records)} offsets ({len(records)*2} frames), drifts={len(drifts)}")
        finally:
            ctx.close()
        time.sleep(1.0)

    if QUICK:
        save_manifest(slug, manifest)
        return
    manifest["completed"]["E2"] = True
    manifest["completed"]["E6"] = True
    manifest["notes"]["lenis"] = "; ".join(lenis_notes)
    save_manifest(slug, manifest)


def run_e3_scroll_videos(browser, slug, url, manifest):
    log(f"[{slug}] E3: scroll-through videos (390, 1440 at 400 px/s)")
    rdir = ref_dir(slug)
    results = {}
    # Note: viewport stays 1440x900 for desktop layout; record_video_size 960x600 (exact 16:10)
    # avoids Playwright's single-threaded VP8 encoder stalling 20+ min on 1440x900 animated pages.
    specs = [
        (390, 844, {"width": 390, "height": 844}),
        (1440, 900, {"width": 960, "height": 600}),
    ]
    for w, h, vsize in specs:
        out_path = os.path.join(rdir, f"scrollthrough-{w}.webm")
        tmp = tempfile.mkdtemp(prefix=f"e3_{slug}_{w}_")
        ctx = make_context(browser, w, h, record_video_dir=tmp, record_video_size=vsize)
        vpath = None
        try:
            page = ctx.new_page()
            page.goto(url, wait_until="domcontentloaded", timeout=90000)
            try:
                page.wait_for_load_state("networkidle", timeout=15000)
            except Exception:
                pass
            page.wait_for_timeout(2500)
            scroll_info = page.evaluate(
                """() => new Promise(resolve => {
                  const speed = 400;
                  const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
                  if (maxY <= 0) { resolve({maxY: 0, elapsedMs: 0, endY: 0}); return; }
                  const start = performance.now();
                  function step(now) {
                    const elapsed = (now - start) / 1000;
                    const y = Math.min(maxY, elapsed * speed);
                    window.scrollTo({ top: y, behavior: 'instant' });
                    if (y < maxY) {
                      requestAnimationFrame(step);
                    } else {
                      resolve({ maxY, elapsedMs: Math.round(now - start), endY: window.scrollY });
                    }
                  }
                  requestAnimationFrame(step);
                })"""
            )
            page.wait_for_timeout(1000)
            vpath = page.video.path()
        finally:
            ctx.close()
        if vpath and os.path.exists(vpath):
            if os.path.exists(out_path):
                os.remove(out_path)
            shutil.move(vpath, out_path)
            sz = os.path.getsize(out_path)
            results[str(w)] = {
                "file": os.path.basename(out_path),
                "bytes": sz,
                "videoSize": vsize,
                "scrollInfo": scroll_info,
            }
            log(f"  [{slug}] E3 {w}: {sz/1024/1024:.2f} MB ({vsize['width']}x{vsize['height']}), scroll={scroll_info}")
        else:
            manifest["failures"].append(f"E3 {w}: video file missing")
        shutil.rmtree(tmp, ignore_errors=True)
        time.sleep(1.0)

    manifest["completed"]["E3"] = results
    save_manifest(slug, manifest)


def probe_video_duration(path):
    if os.path.exists(FFPROBE):
        p = subprocess.run(
            [FFPROBE, "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", path],
            capture_output=True, text=True, check=False,
        )
        try:
            return float(p.stdout.strip())
        except Exception:
            pass
    # fallback: parse ffmpeg stderr Duration: HH:MM:SS.xx
    p = subprocess.run([FFMPEG, "-i", path], capture_output=True, text=True, check=False)
    m = re.search(r"Duration:\s*(\d+):(\d+):(\d+\.\d+)", p.stderr)
    if m:
        return int(m.group(1)) * 3600 + int(m.group(2)) * 60 + float(m.group(3))
    return None


def run_e4_intro_timeline(browser, slug, url, manifest):
    log(f"[{slug}] E4: intro timeline (every 100ms for 6s at 390, 1440)")
    rdir = ref_dir(slug)
    results = {}
    post_dcl_wait = 7.2

    for w, h in [(390, 844), (1440, 900)]:
        idir = os.path.join(rdir, "intro", str(w))
        os.makedirs(idir, exist_ok=True)
        for old in glob.glob(os.path.join(idir, "*.jpg")):
            os.remove(old)

        tmp = tempfile.mkdtemp(prefix=f"e4_{slug}_{w}_")
        ctx = make_context(browser, w, h, record_video_dir=tmp)
        vpath = None
        t_dcl = 0.0
        t_total = 0.0
        try:
            t_start = time.perf_counter()
            page = ctx.new_page()
            page.goto(url, wait_until="domcontentloaded", timeout=90000)
            t_dcl = time.perf_counter() - t_start
            # Must use page.wait_for_timeout (not time.sleep) so Playwright pumps screencast ACKs continuously!
            page.wait_for_timeout(int(post_dcl_wait * 1000))
            t_total = time.perf_counter() - t_start
            vpath = page.video.path()
        finally:
            ctx.close()

        if vpath and os.path.exists(vpath):
            vid_dur = probe_video_duration(vpath)
            if vid_dur is not None:
                dcl_offset = max(0.0, vid_dur - post_dcl_wait)
            else:
                dcl_offset = max(0.0, t_dcl)

            raw_pat = os.path.join(tmp, "f_%03d.jpg")
            cmd = [
                FFMPEG, "-loglevel", "error", "-y",
                "-ss", f"{dcl_offset:.3f}",
                "-i", vpath,
                "-vf", "fps=10",
                "-frames:v", "61",
                "-q:v", "3",
                raw_pat,
            ]
            subprocess.run(cmd, check=False)
            extracted = sorted(glob.glob(os.path.join(tmp, "f_*.jpg")))
            for i, src in enumerate(extracted):
                ms = i * 100
                dst = os.path.join(idir, f"t{ms:04d}.jpg")
                shutil.move(src, dst)
            if extracted and len(extracted) < 61:
                last_dst = os.path.join(idir, f"t{(len(extracted)-1)*100:04d}.jpg")
                for i in range(len(extracted), 61):
                    shutil.copy2(last_dst, os.path.join(idir, f"t{i*100:04d}.jpg"))

            meta = {
                "slug": slug,
                "viewport": {"width": w, "height": h},
                "wallDclSec": round(t_dcl, 3),
                "wallTotalSec": round(t_total, 3),
                "videoDurationSec": round(vid_dur, 3) if vid_dur is not None else None,
                "dclOffsetInVideoSec": round(dcl_offset, 3),
                "framesExtracted": len(extracted),
                "framesSaved": len(glob.glob(os.path.join(idir, "t*.jpg"))),
                "method": "Playwright video recording (wait_for_timeout pumping screencast) + ffmpeg fps=10 extraction aligned to DCL",
            }
            with open(os.path.join(idir, "meta.json"), "w", encoding="utf-8") as f:
                json.dump(meta, f, indent=2)
            results[str(w)] = meta
            log(f"  [{slug}] E4 {w}: frames={meta['framesExtracted']}/{meta['framesSaved']}, vid_dur={meta['videoDurationSec']}s, dcl_off={meta['dclOffsetInVideoSec']}s")
        else:
            manifest["failures"].append(f"E4 {w}: video missing")
        shutil.rmtree(tmp, ignore_errors=True)
        time.sleep(1.0)

    manifest["completed"]["E4"] = results
    save_manifest(slug, manifest)


def crop_around(img_path, out_path, rect, pad=60):
    if not rect or rect.get("width", 0) <= 0 or rect.get("height", 0) <= 0:
        return False
    with Image.open(img_path) as im:
        W, H = im.size
        x0 = max(0, int(rect["x"] - pad))
        y0 = max(0, int(rect["y"] - pad))
        x1 = min(W, int(rect["x"] + rect["width"] + pad))
        y1 = min(H, int(rect["y"] + rect["height"] + pad))
        if x1 - x0 < 10 or y1 - y0 < 10:
            return False
        im.crop((x0, y0, x1, y1)).convert("RGB").save(out_path, quality=JPEG_QUALITY)
    return True


def read_audio_state(page):
    return page.evaluate(
        """() => {
          const aud = document.querySelector('audio');
          const icon = document.querySelector('.framer-audio-icon');
          if (!aud && !icon) return null;
          return {
            src: aud ? (aud.currentSrc || aud.src || aud.getAttribute('src')) : null,
            paused: aud ? aud.paused : null,
            ended: aud ? aud.ended : null,
            loop: aud ? aud.loop : null,
            autoplay: aud ? aud.autoplay : null,
            muted: aud ? aud.muted : null,
            volume: aud ? aud.volume : null,
            readyState: aud ? aud.readyState : null,
            duration: aud && !isNaN(aud.duration) ? Math.round(aud.duration * 100) / 100 : null,
            currentTime: aud ? Math.round(aud.currentTime * 1000) / 1000 : null,
            iconAria: icon ? icon.getAttribute('aria-label') : null,
            iconRect: icon ? icon.getBoundingClientRect().toJSON() : null,
            containerRect: aud && aud.parentElement ? aud.parentElement.getBoundingClientRect().toJSON() : null,
          };
        }"""
    )


def collect_links(page):
    return page.evaluate(
        """() => {
          const chain = el => {
            const out = [];
            let cur = el;
            while (cur && cur !== document.body) {
              if (cur.dataset && cur.dataset.framerName) out.unshift(cur.dataset.framerName);
              cur = cur.parentElement;
            }
            return out;
          };
          const sy = window.scrollY;
          return Array.from(document.querySelectorAll('a[href]')).map((a, idx) => {
            const cs = getComputedStyle(a);
            const r = a.getBoundingClientRect();
            const vis = cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 0 && r.height > 0;
            return {
              index: idx,
              href: a.href,
              rawHref: a.getAttribute('href'),
              target: a.target || null,
              rel: a.rel || null,
              text: (a.innerText || a.textContent || '').trim().replace(/\\s+/g, ' ').slice(0, 120),
              chain: chain(a),
              visible: vis,
              bbox: { x: Math.round(r.left), y: Math.round(r.top + sy), w: Math.round(r.width), h: Math.round(r.height) },
            };
          });
        }"""
    )


def run_e5_interactions(browser, slug, url, manifest):
    log(f"[{slug}] E5: interaction states (music, slideshow, hovers, links, live countdown)")
    rdir = ref_dir(slug)
    idir = os.path.join(rdir, "interactions")
    os.makedirs(idir, exist_ok=True)
    for old in glob.glob(os.path.join(idir, "*.jpg")):
        os.remove(old)

    report = {
        "slug": slug,
        "music": {},
        "slideshow": None,
        "hovers": [],
        "links": {},
        "countdown": None,
    }

    # --- 1. Music toggle on mobile (390) + mobile links ---
    ctx_m = make_context(browser, 390, 844)
    try:
        page = ctx_m.new_page()
        load_and_settle(page, url, wait_appear=True, pre_scroll=False)
        report["links"]["390"] = collect_links(page)

        aud0 = read_audio_state(page)
        if aud0:
            p0 = os.path.join(idir, "music_390_initial.jpg")
            page.screenshot(path=p0, type="jpeg", quality=JPEG_QUALITY)
            crop_around(p0, os.path.join(idir, "music_390_btn_initial.jpg"), aud0.get("containerRect") or aud0.get("iconRect"), pad=30)

            click1 = None
            click2 = None
            icon = page.locator(".framer-audio-icon").first
            if icon.count() > 0 and aud0.get("iconRect") and aud0["iconRect"]["width"] > 0:
                try:
                    icon.click(force=True, timeout=5000)
                    page.wait_for_timeout(1200)
                    click1 = read_audio_state(page)
                    if click1 and click1["paused"] == aud0["paused"]:
                        # Retry once in case pulsing scale animation shifted pointer target
                        page.locator(".framer-audio-icon").first.click(force=True, timeout=5000)
                        page.wait_for_timeout(1200)
                        click1 = read_audio_state(page)
                    p1 = os.path.join(idir, "music_390_after_click1.jpg")
                    page.screenshot(path=p1, type="jpeg", quality=JPEG_QUALITY)
                    crop_around(p1, os.path.join(idir, "music_390_btn_after_click1.jpg"), click1.get("containerRect") or click1.get("iconRect"), pad=30)

                    page.locator(".framer-audio-icon").first.click(force=True, timeout=5000)
                    page.wait_for_timeout(1200)
                    click2 = read_audio_state(page)
                    if click2 and click1 and click2["paused"] == click1["paused"]:
                        page.locator(".framer-audio-icon").first.click(force=True, timeout=5000)
                        page.wait_for_timeout(1200)
                        click2 = read_audio_state(page)
                    p2 = os.path.join(idir, "music_390_after_click2.jpg")
                    page.screenshot(path=p2, type="jpeg", quality=JPEG_QUALITY)
                    crop_around(p2, os.path.join(idir, "music_390_btn_after_click2.jpg"), click2.get("containerRect") or click2.get("iconRect"), pad=30)
                except Exception as e:
                    manifest["failures"].append(f"E5 music 390 click: {e}")

            report["music"]["390"] = {
                "initial": aud0,
                "afterClick1": click1,
                "afterClick2": click2,
            }
            log(f"  [{slug}] E5 music(390): paused {aud0['paused']} -> {click1['paused'] if click1 else '?'} -> {click2['paused'] if click2 else '?'}")
        else:
            report["music"]["390"] = None
            log(f"  [{slug}] E5 music(390): none")
    finally:
        ctx_m.close()
    time.sleep(1.0)

    # --- 2. Desktop (1440): music, slideshow, hover states, desktop links ---
    ctx_d = make_context(browser, 1440, 900)
    try:
        page = ctx_d.new_page()
        load_and_settle(page, url, wait_appear=True, pre_scroll=True)
        report["links"]["1440"] = collect_links(page)

        # 2a. Desktop music toggle
        aud_d0 = read_audio_state(page)
        if aud_d0:
            p0 = os.path.join(idir, "music_1440_initial.jpg")
            page.screenshot(path=p0, type="jpeg", quality=JPEG_QUALITY)
            crop_around(p0, os.path.join(idir, "music_1440_btn_initial.jpg"), aud_d0.get("containerRect") or aud_d0.get("iconRect"), pad=30)
            click1 = None
            click2 = None
            if page.locator(".framer-audio-icon").count() > 0 and aud_d0.get("iconRect") and aud_d0["iconRect"]["width"] > 0:
                try:
                    page.locator(".framer-audio-icon").first.click(force=True, no_wait_after=True, timeout=10000)
                    page.wait_for_timeout(1200)
                    click1 = read_audio_state(page)
                    p1 = os.path.join(idir, "music_1440_after_click1.jpg")
                    page.screenshot(path=p1, type="jpeg", quality=JPEG_QUALITY)
                    crop_around(p1, os.path.join(idir, "music_1440_btn_after_click1.jpg"), click1.get("containerRect") or click1.get("iconRect"), pad=30)

                    page.locator(".framer-audio-icon").first.click(force=True, no_wait_after=True, timeout=10000)
                    page.wait_for_timeout(1200)
                    click2 = read_audio_state(page)
                    p2 = os.path.join(idir, "music_1440_after_click2.jpg")
                    page.screenshot(path=p2, type="jpeg", quality=JPEG_QUALITY)
                    crop_around(p2, os.path.join(idir, "music_1440_btn_after_click2.jpg"), click2.get("containerRect") or click2.get("iconRect"), pad=30)
                except Exception as e:
                    manifest["failures"].append(f"E5 music 1440 click: {e}")
            report["music"]["1440"] = {"initial": aud_d0, "afterClick1": click1, "afterClick2": click2}
        else:
            report["music"]["1440"] = None

        # 2b. Slideshow
        ss_info = page.evaluate(
            """() => {
              const ctrl = document.querySelector('.framer--slideshow-controls');
              if (!ctrl) return null;
              const sec = ctrl.closest('section');
              if (!sec) return null;
              sec.scrollIntoView({block: 'center', behavior: 'instant'});
              const r = sec.getBoundingClientRect();
              const dots = Array.from(ctrl.querySelectorAll('button[aria-label^="Scroll to page"]'));
              const prev = ctrl.querySelector('button[aria-label="Previous"]');
              const next = ctrl.querySelector('button[aria-label="Next"]');
              const lis = sec.querySelectorAll('ul > li');
              const imgs = Array.from(sec.querySelectorAll('ul > li img')).map(i => i.currentSrc || i.src);
              const uniqueImgs = Array.from(new Set(imgs));
              return {
                rect: r.toJSON(),
                scrollY: window.scrollY,
                dotCount: dots.length,
                liCount: lis.length,
                uniqueImages: uniqueImgs,
                prevVisible: prev ? (getComputedStyle(prev).display !== 'none' && prev.getBoundingClientRect().width > 0) : false,
                nextVisible: next ? (getComputedStyle(next).display !== 'none' && next.getBoundingClientRect().width > 0) : false,
              };
            }"""
        )
        if ss_info:
            page.mouse.move(10, 10)  # ensure cursor not hovering slideshow
            time.sleep(0.5)

            # Measure autoplay interval over ~10.5s by watching ul transform + dot opacities
            autoplay_samples = page.evaluate(
                """() => new Promise(resolve => {
                  const sec = document.querySelector('.framer--slideshow-controls')?.closest('section');
                  const ul = sec?.querySelector('ul');
                  const dots = Array.from(sec?.querySelectorAll('button[aria-label^="Scroll to page"]') || []);
                  const readState = () => {
                    const tf = ul ? getComputedStyle(ul).transform : '';
                    let activeDot = -1;
                    let bestOp = -1;
                    dots.forEach((b, i) => {
                      const d = b.querySelector('div');
                      const op = d ? parseFloat(getComputedStyle(d).opacity || '0') : 0;
                      if (op > bestOp) { bestOp = op; activeDot = i; }
                    });
                    return { tf, activeDot, bestOp: Math.round(bestOp * 100) / 100 };
                  };
                  const transitions = [];
                  const t0 = performance.now();
                  let prev = readState();
                  transitions.push({ tMs: 0, ...prev });
                  const iv = setInterval(() => {
                    const now = Math.round(performance.now() - t0);
                    const cur = readState();
                    const dotChanged = dots.length > 0 && cur.activeDot !== prev.activeDot;
                    if (dotChanged) {
                      transitions.push({ tMs: now, ...cur });
                      prev = cur;
                    }
                    if (now >= 10500) {
                      clearInterval(iv);
                      resolve({ transitions, endState: cur });
                    }
                  }, 100);
                })"""
            )
            trans = autoplay_samples.get("transitions", [])
            intervals = [trans[i]["tMs"] - trans[i - 1]["tMs"] for i in range(2, len(trans))]
            avg_interval_ms = round(sum(intervals) / len(intervals)) if intervals else None

            # Capture every slide via dots (or Next arrow) waiting for spring to settle
            wait_ul_settle_js = """() => new Promise(resolve => {
              const ul = document.querySelector('.framer--slideshow-controls')?.closest('section')?.querySelector('ul');
              if (!ul) { resolve(); return; }
              let last = getComputedStyle(ul).transform;
              let stable = 0;
              const start = performance.now();
              const iv = setInterval(() => {
                const cur = getComputedStyle(ul).transform;
                if (cur === last) stable++; else { stable = 0; last = cur; }
                if (stable >= 3 || performance.now() - start > 1300) {
                  clearInterval(iv);
                  resolve();
                }
              }, 60);
            })"""
            n_slides = ss_info["dotCount"] or len(ss_info["uniqueImages"]) or (ss_info["liCount"] // 4)
            slide_files = []
            if ss_info["dotCount"] > 0:
                for i in range(ss_info["dotCount"]):
                    btn = page.locator(f'.framer--slideshow-controls button[aria-label="Scroll to page {i + 1}"]').first
                    try:
                        btn.click(force=True, timeout=5000)
                        page.mouse.move(10, 10)
                        page.wait_for_timeout(350)
                        page.evaluate(wait_ul_settle_js)
                        fn = f"slideshow_slide_{i + 1:02d}.jpg"
                        page.screenshot(path=os.path.join(idir, fn), type="jpeg", quality=JPEG_QUALITY)
                        slide_files.append(fn)
                    except Exception as e:
                        manifest["failures"].append(f"E5 slideshow dot {i+1}: {e}")
            elif ss_info["nextVisible"] and n_slides > 0:
                for i in range(n_slides):
                    fn = f"slideshow_slide_{i + 1:02d}.jpg"
                    page.screenshot(path=os.path.join(idir, fn), type="jpeg", quality=JPEG_QUALITY)
                    slide_files.append(fn)
                    try:
                        page.locator('.framer--slideshow-controls button[aria-label="Next"]').first.click(force=True, timeout=5000)
                        page.mouse.move(10, 10)
                        page.wait_for_timeout(350)
                        page.evaluate(wait_ul_settle_js)
                    except Exception as e:
                        manifest["failures"].append(f"E5 slideshow next {i+1}: {e}")

            arrow_test = {"tested": False}
            if ss_info["nextVisible"] or ss_info["prevVisible"]:
                try:
                    # Click Next then Previous and capture
                    if ss_info["nextVisible"]:
                        page.locator('.framer--slideshow-controls button[aria-label="Next"]').first.click(force=True, timeout=5000)
                        time.sleep(0.8)
                        page.screenshot(path=os.path.join(idir, "slideshow_arrow_next.jpg"), type="jpeg", quality=JPEG_QUALITY)
                    if ss_info["prevVisible"]:
                        page.locator('.framer--slideshow-controls button[aria-label="Previous"]').first.click(force=True, timeout=5000)
                        time.sleep(0.8)
                        page.screenshot(path=os.path.join(idir, "slideshow_arrow_prev.jpg"), type="jpeg", quality=JPEG_QUALITY)
                    arrow_test = {"tested": True, "nextFile": "slideshow_arrow_next.jpg", "prevFile": "slideshow_arrow_prev.jpg"}
                except Exception as e:
                    arrow_test = {"tested": False, "error": str(e)}

            report["slideshow"] = {
                **ss_info,
                "slideCount": n_slides,
                "slideFiles": slide_files,
                "autoplayTransitions": trans,
                "observedAutoplayIntervalsMs": intervals,
                "avgAutoplayIntervalMs": avg_interval_ms,
                "arrowTest": arrow_test,
            }
            log(f"  [{slug}] E5 slideshow: slides={len(slide_files)}/{n_slides}, arrows={ss_info['nextVisible']}, avgAutoplay={avg_interval_ms}ms")
        else:
            log(f"  [{slug}] E5 slideshow: none")

        # 2c. Desktop hover states on CTAs / ring buttons / cards / floating button
        hover_targets = page.evaluate(
            """() => {
              const sy = window.scrollY;
              const results = [];
              const seenRects = [];
              const addEl = (el, kind, label) => {
                const cs = getComputedStyle(el);
                if (cs.display === 'none' || cs.visibility === 'hidden') return;
                const r = el.getBoundingClientRect();
                if (r.width < 15 || r.height < 15) return;
                const pageY = Math.round(r.top + sy);
                const pageX = Math.round(r.left);
                // dedupe overlapping elements
                if (seenRects.some(o => Math.abs(o.x - pageX) < 30 && Math.abs(o.y - pageY) < 30)) return;
                seenRects.push({x: pageX, y: pageY});
                const id = 'w3_hover_' + results.length;
                el.setAttribute('data-w3-hover-id', id);
                results.push({
                  id,
                  kind,
                  label: label.slice(0, 50),
                  tag: el.tagName.toLowerCase(),
                  href: el.getAttribute('href') || null,
                  framerName: el.dataset.framerName || null,
                  pageX, pageY,
                  w: Math.round(r.width), h: Math.round(r.height),
                });
              };
              // 1) All visible links (CTAs, ring buttons, buy button, route links)
              document.querySelectorAll('a[href]').forEach(a => {
                const fn = a.dataset.framerName || a.closest('[data-framer-name]')?.dataset.framerName || '';
                const txt = (a.innerText || '').trim().replace(/\\s+/g, ' ');
                addEl(a, 'link_cta', fn || txt || a.getAttribute('href'));
              });
              // 2) First 2 event cards / cards
              let cardCount = 0;
              document.querySelectorAll('[data-framer-name]').forEach(el => {
                if (cardCount >= 2) return;
                const n = el.dataset.framerName || '';
                if (/card/i.test(n) && !el.closest('a')) {
                  const r = el.getBoundingClientRect();
                  if (r.width >= 100 && r.height >= 100 && r.width <= 900) {
                    addEl(el, 'card', n);
                    cardCount++;
                  }
                }
              });
              return results.slice(0, 12);
            }"""
        )

        read_hover_style_js = """(id) => {
          const el = document.querySelector(`[data-w3-hover-id="${id}"]`);
          if (!el) return null;
          const snap = (node) => {
            const cs = getComputedStyle(node);
            return {
              transform: cs.transform,
              opacity: cs.opacity,
              backgroundColor: cs.backgroundColor,
              color: cs.color,
              borderColor: cs.borderColor,
              boxShadow: cs.boxShadow,
              scale: cs.scale,
            };
          };
          const childSnaps = {};
          el.querySelectorAll('[data-framer-name]').forEach((c, i) => {
            if (i < 6) childSnaps[`${i}:${c.dataset.framerName}`] = snap(c);
          });
          return { rect: el.getBoundingClientRect().toJSON(), self: snap(el), children: childSnaps };
        }"""

        for idx, t in enumerate(hover_targets):
            safe_lbl = re.sub(r"[^A-Za-z0-9_-]+", "_", t["label"]).strip("_")[:28] or t["kind"]
            try:
                page.evaluate(
                    """(id) => {
                      const el = document.querySelector(`[data-w3-hover-id="${id}"]`);
                      if (el) el.scrollIntoView({block: 'center', behavior: 'instant'});
                    }""",
                    t["id"],
                )
                page.mouse.move(5, 5)
                page.wait_for_timeout(450)
                st_norm = page.evaluate(read_hover_style_js, t["id"])
                if not st_norm or st_norm["rect"]["width"] <= 0:
                    continue
                r = st_norm["rect"]
                tmp_norm = os.path.join(idir, f"_tmp_norm_{idx}.jpg")
                page.screenshot(path=tmp_norm, type="jpeg", quality=JPEG_QUALITY)
                f_norm = f"hover_{idx:02d}_{safe_lbl}_normal.jpg"
                if not crop_around(tmp_norm, os.path.join(idir, f_norm), r, pad=60):
                    shutil.copy2(tmp_norm, os.path.join(idir, f_norm))
                os.remove(tmp_norm)

                cx = max(1, min(1438, r["x"] + r["width"] / 2))
                cy = max(1, min(898, r["y"] + r["height"] / 2))
                page.mouse.move(cx, cy)
                time.sleep(0.6)
                st_hov = page.evaluate(read_hover_style_js, t["id"])
                tmp_hov = os.path.join(idir, f"_tmp_hov_{idx}.jpg")
                page.screenshot(path=tmp_hov, type="jpeg", quality=JPEG_QUALITY)
                f_hov = f"hover_{idx:02d}_{safe_lbl}_hover.jpg"
                if not crop_around(tmp_hov, os.path.join(idir, f_hov), r, pad=60):
                    shutil.copy2(tmp_hov, os.path.join(idir, f_hov))
                os.remove(tmp_hov)

                # Compute diff
                diff = {}
                for k, v in st_norm["self"].items():
                    if st_hov["self"].get(k) != v:
                        diff[f"self.{k}"] = {"normal": v, "hover": st_hov["self"].get(k)}
                for ck, cv in st_norm["children"].items():
                    hv = st_hov["children"].get(ck, {})
                    for k, v in cv.items():
                        if hv.get(k) != v:
                            diff[f"child[{ck}].{k}"] = {"normal": v, "hover": hv.get(k)}

                report["hovers"].append({
                    **t,
                    "normalFile": f_norm,
                    "hoverFile": f_hov,
                    "changed": bool(diff),
                    "styleDiff": diff,
                })
            except Exception as e:
                manifest["failures"].append(f"E5 hover {idx} ({safe_lbl}): {e}")
        page.mouse.move(5, 5)
        log(f"  [{slug}] E5 hovers: {len(report['hovers'])} captured, {sum(1 for h in report['hovers'] if h['changed'])} had CSS/transform diff")
    finally:
        ctx_d.close()
    time.sleep(1.0)

    # --- 3. Countdown RUNNING (using Date init-script ~10 days before target) ---
    td_path = os.path.join(TEMPLATES_ROOT, slug, "rebuild", "template-data.json")
    td = json.load(open(td_path, encoding="utf-8")) if os.path.exists(td_path) else {}
    cd_meta = td.get("countdown")
    if isinstance(cd_meta, dict) and cd_meta.get("target_iso"):
        target_iso = cd_meta["target_iso"]
        utc_hour = int(cd_meta.get("utc_hour") or 0)
        # Compute target UTC ms: new Date(target_iso).setUTCHours(utc_hour)
        # Start fake clock at target - (10d 5h 31m 10s), wait until ~2s before minute rollover, capture t0, wait 4s, capture t1!
        ctx_c = make_context(browser, 1440, 900)
        try:
            ctx_c.add_init_script(
                f"""(() => {{
                  const baseTarget = new Date({json.dumps(target_iso)});
                  const targetMs = baseTarget.setUTCHours({utc_hour});
                  const fakeStart = targetMs - (10*86400 + 5*3600 + 31*60 + 25) * 1000;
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
            # Scroll to countdown <p style*="tabular-nums">
            cd_found = page.evaluate(
                """() => {
                  const ps = Array.from(document.querySelectorAll('p[style*="tabular-nums"]'));
                  const vis = ps.find(p => {
                    const cs = getComputedStyle(p);
                    return cs.display !== 'none' && cs.visibility !== 'hidden' && p.getBoundingClientRect().width > 0;
                  }) || ps[0];
                  if (!vis) return null;
                  vis.setAttribute('data-w3-countdown', '1');
                  vis.scrollIntoView({block: 'center', behavior: 'instant'});
                  const cs = getComputedStyle(vis);
                  return {
                    text: vis.innerText,
                    html: vis.innerHTML,
                    fontFamily: cs.fontFamily,
                    fontSize: cs.fontSize,
                    color: cs.color,
                    rect: vis.getBoundingClientRect().toJSON(),
                    fakeNowIso: new Date().toISOString(),
                    remSec: Math.floor((window.__W3_TARGET_MS__ - Date.now()) / 1000),
                  };
                }"""
            )
            if cd_found:
                # Wait until remaining seconds mod 60 is <= 3 so a 4.5s wait guarantees minute rollover!
                for _ in range(55):
                    rem = page.evaluate("Math.floor((window.__W3_TARGET_MS__ - Date.now()) / 1000)")
                    if 1 <= (rem % 60) <= 3:
                        break
                    page.wait_for_timeout(450)
                t0_state = page.evaluate(
                    """() => {
                      const el = document.querySelector('[data-w3-countdown="1"]');
                      el.scrollIntoView({block: 'center', behavior: 'instant'});
                      return {
                        text: el.innerText,
                        html: el.innerHTML,
                        fakeNowIso: new Date().toISOString(),
                        rect: el.getBoundingClientRect().toJSON(),
                      };
                    }"""
                )
                p_t0 = os.path.join(idir, "countdown_running_t0.jpg")
                page.screenshot(path=p_t0, type="jpeg", quality=JPEG_QUALITY)
                crop_around(p_t0, os.path.join(idir, "countdown_running_t0_crop.jpg"), t0_state["rect"], pad=80)

                time.sleep(4.5)

                t1_state = page.evaluate(
                    """() => {
                      const el = document.querySelector('[data-w3-countdown="1"]');
                      return {
                        text: el.innerText,
                        html: el.innerHTML,
                        fakeNowIso: new Date().toISOString(),
                        rect: el.getBoundingClientRect().toJSON(),
                      };
                    }"""
                )
                p_t1 = os.path.join(idir, "countdown_running_t1.jpg")
                page.screenshot(path=p_t1, type="jpeg", quality=JPEG_QUALITY)
                crop_around(p_t1, os.path.join(idir, "countdown_running_t1_crop.jpg"), t1_state["rect"], pad=80)

                report["countdown"] = {
                    "targetIso": target_iso,
                    "utcHour": utc_hour,
                    "fontFamily": cd_found["fontFamily"],
                    "fontSize": cd_found["fontSize"],
                    "color": cd_found["color"],
                    "t0": t0_state,
                    "t1": t1_state,
                    "ticked": t0_state["text"] != t1_state["text"],
                    "files": [
                        "countdown_running_t0.jpg",
                        "countdown_running_t0_crop.jpg",
                        "countdown_running_t1.jpg",
                        "countdown_running_t1_crop.jpg",
                    ],
                }
                log(f"  [{slug}] E5 countdown: '{t0_state['text']}' -> '{t1_state['text']}' (ticked={report['countdown']['ticked']})")
            else:
                manifest["failures"].append("E5 countdown: tabular-nums <p> element not found")
        finally:
            ctx_c.close()
    else:
        log(f"  [{slug}] E5 countdown: none in template-data.json")

    with open(os.path.join(idir, "interactions.json"), "w", encoding="utf-8") as f:
        json.dump(report, f, indent=2, ensure_ascii=False)

    manifest["completed"]["E5"] = {
        "hasMusic": bool(report["music"].get("390") or report["music"].get("1440")),
        "hasSlideshow": bool(report["slideshow"]),
        "slideshowSlides": len(report["slideshow"]["slideFiles"]) if report["slideshow"] else 0,
        "slideshowAvgAutoplayMs": report["slideshow"]["avgAutoplayIntervalMs"] if report["slideshow"] else None,
        "hoverTargets": len(report["hovers"]),
        "links1440": len(report["links"].get("1440", [])),
        "links390": len(report["links"].get("390", [])),
        "countdownTicked": report["countdown"]["ticked"] if report["countdown"] else None,
        "countdownT0": report["countdown"]["t0"]["text"] if report["countdown"] else None,
        "countdownT1": report["countdown"]["t1"]["text"] if report["countdown"] else None,
    }
    save_manifest(slug, manifest)


def dir_stats(path):
    count = 0
    total = 0
    for root, _, files in os.walk(path):
        for fn in files:
            count += 1
            total += os.path.getsize(os.path.join(root, fn))
    return count, total


def process_template(browser, slug, force=False):
    t0 = time.perf_counter()
    url = f"{BASE_URL}/{slug}"
    manifest = load_manifest(slug)
    if force:
        manifest = {"slug": slug, "completed": {}, "notes": {}, "failures": []}
        save_manifest(slug, manifest)

    parts = ("E1", "E4", "E5") if QUICK else ("E1", "E2", "E3", "E4", "E5", "E6")
    needed = [k for k in parts if not manifest["completed"].get(k)]
    if QUICK and not manifest["completed"].get("E6") and len(manifest["completed"].get("E6_quick_widths", {})) < 3:
        needed.append("E6(quick)")
    if not needed:
        log(f"[{slug}] ALREADY COMPLETE (skipping)")
        return

    fb = free_bytes()
    if fb < MIN_FREE_BYTES:
        raise RuntimeError(f"Low disk space on D: {fb/1e9:.2f} GB free < 1 GB safety floor")

    log(f"=== START {slug} ({url}) | missing={needed} | free={fb/1e9:.2f} GB ===")
    try:
        if not manifest["completed"].get("E1"):
            run_e1_breakpoints(browser, slug, url, manifest)
        if not (manifest["completed"].get("E2") and manifest["completed"].get("E6")):
            run_e2_e6_scroll_and_oracle(browser, slug, url, manifest)
        if not QUICK and not manifest["completed"].get("E3"):
            run_e3_scroll_videos(browser, slug, url, manifest)
        if not manifest["completed"].get("E4"):
            run_e4_intro_timeline(browser, slug, url, manifest)
        if not manifest["completed"].get("E5"):
            run_e5_interactions(browser, slug, url, manifest)
    except Exception as e:
        tb = traceback.format_exc()
        manifest["failures"].append(f"Unhandled error: {e}")
        save_manifest(slug, manifest)
        log(f"[{slug}] ERROR: {e}\n{tb}")
        raise

    cnt, sz = dir_stats(ref_dir(slug))
    elapsed = time.perf_counter() - t0
    manifest["summary"] = {
        "files": cnt,
        "bytes": sz,
        "elapsedSec": round(elapsed, 1),
        "finishedAt": datetime.now(timezone.utc).isoformat(),
    }
    save_manifest(slug, manifest)
    log(f"=== DONE {slug}: {cnt} files, {sz/1024/1024:.1f} MB in {elapsed:.1f}s | free={free_bytes()/1e9:.2f} GB ===")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--slugs", nargs="+", default=ALL_SLUGS)
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--quick", action="store_true", help="only E1, E4, E5 and the E6 style oracle")
    args = ap.parse_args()
    global QUICK
    QUICK = args.quick

    log(f"Worker3 capture starting for slugs={args.slugs} force={args.force}")
    with sync_playwright() as pw:
        for slug in args.slugs:
            browser = pw.chromium.launch(
                headless=True,
                args=["--autoplay-policy=no-user-gesture-required", "--disable-dev-shm-usage"],
            )
            try:
                process_template(browser, slug, force=args.force)
            except Exception:
                log(f"[{slug}] Continuing to next template after error")
            finally:
                try:
                    browser.close()
                except Exception:
                    pass
            time.sleep(2.0)
    log("Worker3 capture run finished.")


if __name__ == "__main__":
    main()
