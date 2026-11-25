"""Shared breadth-first smoke test runner for recreated templates at 390, 1024, or 1440px.

Loads http://127.0.0.1:5199/t/<slug>?chrome=0 sequentially in ONE headless Chromium
browser and writes for each slug and width:
  verify-reports/smoke/<slug>/w<width>/top.png
  verify-reports/smoke/<slug>/w<width>/mid.png
  verify-reports/smoke/<slug>/w<width>/result.json
For width=390, also mirrors the files to verify-reports/smoke/<slug>/ to preserve
existing 390 paths.
"""

import argparse
import json
import os
import shutil
import time
from datetime import datetime, timezone
from playwright.sync_api import sync_playwright

REPO_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
TEMPLATES_ROOT = os.path.join(REPO_ROOT, "research", "missingpieceinvites", "templates")
OUT_ROOT = os.path.join(REPO_ROOT, "verify-reports", "smoke")

ALL_SLUGS = [
    "ayodhya",
    "beach",
    "city",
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

VIEWPORTS = {
    390: (390, 844),
    1024: (1024, 768),
    1440: (1440, 900),
}

UA_DESKTOP = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)
UA_MOBILE = (
    "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 "
    "(KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1"
)


def _lookup_breakpoints_height(tdir, width):
    for rel in (
        os.path.join("screenshots", "reference", "breakpoints", "breakpoints.json"),
        "breakpoints.json",
    ):
        bp_path = os.path.join(tdir, rel)
        if not os.path.exists(bp_path):
            continue
        try:
            data = json.load(open(bp_path, encoding="utf-8"))
        except Exception:
            continue
        entries = data if isinstance(data, list) else data.get("breakpoints") or data.get("viewports") or []
        if isinstance(entries, dict):
            key = str(width)
            if key in entries and isinstance(entries[key], dict):
                h = entries[key].get("scrollHeight") or entries[key].get("height")
                if isinstance(h, (int, float)) and h > 0:
                    return int(round(h)), rel.replace("\\", "/")
        elif isinstance(entries, list):
            best = None
            for item in entries:
                if not isinstance(item, dict):
                    continue
                w = item.get("width") or (item.get("viewport") or {}).get("width")
                h = item.get("scrollHeight") or item.get("height")
                if isinstance(w, (int, float)) and isinstance(h, (int, float)) and h > 0:
                    diff = abs(w - width)
                    if best is None or diff < best[0]:
                        best = (diff, int(round(h)))
            if best is not None and best[0] <= 120:
                return best[1], rel.replace("\\", "/")
    return None, None


def load_ref_info(slug, width):
    tdir = os.path.join(TEMPLATES_ROOT, slug)
    ref_dir = os.path.join(tdir, "screenshots", "reference")
    oracle_path = os.path.join(ref_dir, f"style-oracle-{width}.json")
    manifest_path = os.path.join(ref_dir, "_manifest.json")
    meta_path = os.path.join(tdir, "meta.json")

    ref_height = None
    ref_height_source = None
    ref_height_fallback = False
    leaked_footer_height = None

    if os.path.exists(oracle_path):
        d = json.load(open(oracle_path, encoding="utf-8"))
        ref_height = d.get("scrollHeight")
        ref_height_source = f"style-oracle-{width}.json"
        if slug == "meenaya-2":
            for el in d.get("elements", []):
                if el.get("name") == "Section 7":
                    bh = (el.get("bbox") or {}).get("height")
                    if isinstance(bh, (int, float)) and bh > 0:
                        leaked_footer_height = round(bh, 2)
                    break

    if ref_height is None:
        bp_h, bp_src = _lookup_breakpoints_height(tdir, width)
        if bp_h is not None:
            ref_height = bp_h
            ref_height_source = f"{bp_src} (fallback)"
            ref_height_fallback = True

    if ref_height is None and os.path.exists(meta_path):
        d = json.load(open(meta_path, encoding="utf-8"))
        if width <= 480:
            ref_height = d.get("mobileHeight") or d.get("scrollHeight")
        elif width <= 1199:
            ref_height = d.get("tabletHeight") or d.get("desktopHeight") or d.get("scrollHeight")
        else:
            ref_height = d.get("desktopHeight") or d.get("scrollHeight")
        if ref_height is not None:
            ref_height_source = "meta.json (fallback)"
            ref_height_fallback = True

    expect_music = True
    expect_slideshow = True
    expect_countdown = True
    if os.path.exists(manifest_path):
        m = json.load(open(manifest_path, encoding="utf-8"))
        e5 = m.get("completed", {}).get("E5", {})
        if e5:
            expect_music = bool(e5.get("hasMusic", False))
            expect_slideshow = bool(e5.get("hasSlideshow", False))
            expect_countdown = e5.get("countdownT0") is not None

    return {
        "refHeight": ref_height,
        "refHeightSource": ref_height_source,
        "refHeightFallback": ref_height_fallback,
        "leakedFooterHeight": leaked_footer_height,
        "expectMusic": expect_music,
        "expectSlideshow": expect_slideshow,
        "expectCountdown": expect_countdown,
    }


def await_visible_images(page, timeout_ms=15000):
    """Wait until all in-viewport <img> elements and CSS background-image layers have decoded."""
    t0 = time.perf_counter()
    try:
        page.evaluate(
            """() => {
              window.__smokeImgDone = false;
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
                for (const m of bg.matchAll(/url\\(["']?([^"')]+)["']?\\)/g)) {
                  if (m[1] && !m[1].startsWith('data:')) bgUrlSet.add(m[1]);
                }
              }
              const waitImg = (img) => {
                const loadP = img.complete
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
              Promise.all([...imgs.map(waitImg), ...Array.from(bgUrlSet).map(waitBg)]).finally(() => {
                window.__smokeImgDone = true;
              });
            }"""
        )
        page.wait_for_function("() => window.__smokeImgDone === true", timeout=timeout_ms)
        return {"timedOut": False, "waitedMs": round((time.perf_counter() - t0) * 1000)}
    except Exception:
        return {"timedOut": True, "waitedMs": round((time.perf_counter() - t0) * 1000)}


def smoke_one(browser, base_url, slug, width):
    vp_w, vp_h = VIEWPORTS[width]
    is_mob = width < 810
    ref = load_ref_info(slug, width)
    url = f"{base_url.rstrip('/')}/t/{slug}?chrome=0"
    slug_root = os.path.join(OUT_ROOT, slug)
    tpl_out = os.path.join(slug_root, f"w{width}")
    os.makedirs(tpl_out, exist_ok=True)

    ctx_kwargs = {
        "viewport": {"width": vp_w, "height": vp_h},
        "device_scale_factor": 1,
        "user_agent": UA_MOBILE if is_mob else UA_DESKTOP,
        "locale": "en-IN",
    }
    if is_mob:
        ctx_kwargs["is_mobile"] = True
        ctx_kwargs["has_touch"] = True
    ctx = browser.new_context(**ctx_kwargs)
    errors = []

    t0 = time.perf_counter()
    try:
        page = ctx.new_page()
        page.on("console", lambda msg: errors.append(f"console.error: {msg.text}") if msg.type == "error" else None)
        page.on("pageerror", lambda err: errors.append(f"pageerror: {err}"))
        page.on(
            "requestfailed",
            lambda req: errors.append(f"requestfailed: {req.url} ({req.failure})")
            if "ERR_ABORTED" not in str(req.failure)
            else None,
        )

        page.goto(url, wait_until="domcontentloaded", timeout=30000)
        try:
            page.wait_for_load_state("networkidle", timeout=10000)
        except Exception:
            pass
        try:
            page.evaluate("() => document.fonts ? document.fonts.ready : Promise.resolve()")
        except Exception:
            pass
        page.wait_for_timeout(2000)
        top_decode = await_visible_images(page, timeout_ms=15000)

        top_path = os.path.join(tpl_out, "top.png")
        page.screenshot(path=top_path, type="png")

        metrics = page.evaluate(
            """() => {
              const sh = document.documentElement.scrollHeight;
              const main = document.getElementById('main');
              const namedCount = document.querySelectorAll('[data-framer-name]').length;
              const imgEls = Array.from(document.querySelectorAll('img'));
              const loadedImgs = imgEls.filter(i => i.complete && i.naturalWidth > 0).length;
              const hasAudio = Boolean(document.querySelector('audio') || document.querySelector('.framer-audio-icon'));
              const audioSrc = document.querySelector('audio')?.getAttribute('src') || null;
              const hasSlideshow = Boolean(document.querySelector('.framer--slideshow-controls'));
              const slideshowDots = document.querySelectorAll('.framer--slideshow-controls button[aria-label^="Scroll to page"]').length;
              const countdownEl = document.querySelector('p[style*="tabular-nums"]');
              const hasCountdown = Boolean(countdownEl);
              const countdownText = countdownEl ? countdownEl.innerText : null;
              const canvasCount = document.querySelectorAll('canvas').length;
              const textLen = (main?.innerText || document.body.innerText || '').trim().length;
              return {
                scrollHeight: sh,
                namedCount,
                imgCount: imgEls.length,
                loadedImgs,
                hasAudio,
                audioSrc,
                hasSlideshow,
                slideshowDots,
                hasCountdown,
                countdownText,
                canvasCount,
                textLen,
              };
            }"""
        )

        mid_y = max(0, (metrics["scrollHeight"] // 2) - (vp_h // 2))
        page.evaluate(f"window.scrollTo({{top: {mid_y}, behavior: 'instant'}})")
        mid_decode = await_visible_images(page, timeout_ms=15000)
        page.wait_for_timeout(800)

        mid_path = os.path.join(tpl_out, "mid.png")
        page.screenshot(path=mid_path, type="png")

        after_mid = page.evaluate(
            """() => {
              const imgEls = Array.from(document.querySelectorAll('img'));
              const broken = imgEls.filter(i => i.complete && i.naturalWidth === 0).map(i => i.currentSrc || i.src);
              const remote = imgEls.filter(i => /^https?:\\/\\/framerusercontent\\.com/i.test(i.currentSrc || i.src)).map(i => i.currentSrc || i.src);
              return { broken: broken.slice(0, 10), remote: remote.slice(0, 10) };
            }"""
        )

        # Verify slideshow is actually visible (not stuck at OPACITY_0 = 0.001)
        slideshow_check = {"visible": None, "opacity": None, "visibleSlides": 0}
        if metrics["hasSlideshow"]:
            page.evaluate(
                """() => {
                  const ctrl = document.querySelector('.framer--slideshow-controls');
                  const sec = ctrl?.closest('section') || ctrl?.parentElement;
                  if (sec) sec.scrollIntoView({ behavior: 'instant', block: 'center' });
                }"""
            )
            page.wait_for_timeout(400)
            slideshow_check = page.evaluate(
                """() => {
                  const ctrl = document.querySelector('.framer--slideshow-controls');
                  const sec = ctrl?.closest('section') || ctrl?.parentElement;
                  if (!sec) return { visible: false, opacity: 0, visibleSlides: 0 };
                  const op = parseFloat(getComputedStyle(sec).opacity || '0');
                  const vw = window.innerWidth;
                  const vh = window.innerHeight;
                  // Slideshow wraps each slide in <li style="display:contents">, so measure its direct element children
                  const slideEls = Array.from(sec.querySelectorAll('ul > li > *, ul > :not(li)'));
                  let visibleSlides = 0;
                  for (const el of slideEls) {
                    const cs = getComputedStyle(el);
                    if (cs.visibility === 'hidden' || parseFloat(cs.opacity || '1') <= 0.01) continue;
                    const r = el.getBoundingClientRect();
                    if (r.width > 1 && r.height > 1 && r.bottom > 0 && r.top < vh && r.right > 0 && r.left < vw) {
                      visibleSlides++;
                    }
                  }
                  return {
                    visible: op > 0.5 && visibleSlides > 0,
                    opacity: Number.isFinite(op) ? Math.round(op * 1000) / 1000 : 0,
                    visibleSlides,
                  };
                }"""
            )
    finally:
        ctx.close()

    elapsed = round(time.perf_counter() - t0, 2)
    ref_h = ref["refHeight"]
    page_h = metrics["scrollHeight"]
    height_delta_pct = (
        round(((page_h - ref_h) / ref_h) * 100.0, 2) if (ref_h and ref_h > 0) else None
    )
    height_ok = height_delta_pct is None or abs(height_delta_pct) <= 10.0

    has_audio = metrics["hasAudio"]
    has_slideshow = metrics["hasSlideshow"]
    slideshow_visible = slideshow_check["visible"]
    has_countdown = metrics["hasCountdown"]

    music_ok = (not ref["expectMusic"]) or has_audio
    slideshow_ok = (not ref["expectSlideshow"]) or (has_slideshow and bool(slideshow_visible))
    if has_slideshow and slideshow_visible is False:
        slideshow_ok = False
    countdown_ok = (not ref["expectCountdown"]) or has_countdown
    rendered_ok = metrics["namedCount"] > 5 and page_h > 500 and metrics["textLen"] > 10
    errors_ok = len(errors) == 0

    passed = (
        rendered_ok
        and errors_ok
        and height_ok
        and music_ok
        and slideshow_ok
        and countdown_ok
    )

    reasons = []
    if not rendered_ok:
        reasons.append(f"blank/partial render (named={metrics['namedCount']}, h={page_h}, text={metrics['textLen']})")
    if errors:
        reasons.append(f"{len(errors)} error(s)")
    if not height_ok:
        reasons.append(f"height delta {height_delta_pct:+.1f}% ({page_h} vs {ref_h})")
    if not music_ok:
        reasons.append("missing audio")
    if not slideshow_ok:
        if not has_slideshow:
            reasons.append("missing slideshow")
        else:
            reasons.append(
                f"invisible slideshow (opacity={slideshow_check['opacity']}, visibleSlides={slideshow_check['visibleSlides']})"
            )
    if not countdown_ok:
        reasons.append("missing countdown")
    if after_mid["broken"]:
        reasons.append(f"{len(after_mid['broken'])} broken img(s)")
    if after_mid["remote"]:
        reasons.append(f"{len(after_mid['remote'])} remote img(s)")

    result = {
        "slug": slug,
        "width": width,
        "viewportHeight": vp_h,
        "url": url,
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "errors": errors[:20],
        "pageHeight": page_h,
        "refHeight": ref_h,
        "refHeightSource": ref["refHeightSource"],
        "refHeightFallback": ref["refHeightFallback"],
        "heightDeltaPct": height_delta_pct,
        "hasAudio": has_audio,
        "hasSlideshow": has_slideshow,
        "slideshowVisible": slideshow_visible,
        "hasCountdown": has_countdown,
        "pass": passed,
        "expect": {
            "audio": ref["expectMusic"],
            "slideshow": ref["expectSlideshow"],
            "countdown": ref["expectCountdown"],
        },
        "details": {
            "elapsedSec": elapsed,
            "namedCount": metrics["namedCount"],
            "textLen": metrics["textLen"],
            "imgCount": metrics["imgCount"],
            "loadedImgs": metrics["loadedImgs"],
            "audioSrc": metrics["audioSrc"],
            "slideshowDots": metrics["slideshowDots"],
            "slideshowOpacity": slideshow_check["opacity"],
            "visibleSlides": slideshow_check["visibleSlides"],
            "countdownText": metrics["countdownText"],
            "canvasCount": metrics["canvasCount"],
            "brokenImgs": after_mid["broken"],
            "remoteImgs": after_mid["remote"],
            "imageDecodeTimeouts": [
                k for k, d in (("top", top_decode), ("mid", mid_decode)) if d.get("timedOut")
            ],
            "reasons": reasons,
            **(
                {"leakedFooterHeight": ref["leakedFooterHeight"]}
                if ref["leakedFooterHeight"] is not None
                else {}
            ),
        },
    }

    result_path = os.path.join(tpl_out, "result.json")
    with open(result_path, "w", encoding="utf-8") as f:
        json.dump(result, f, indent=2, ensure_ascii=False)

    # Preserve legacy 390 paths at verify-reports/smoke/<slug>/ alongside w390/
    if width == 390:
        shutil.copy2(top_path, os.path.join(slug_root, "top.png"))
        shutil.copy2(mid_path, os.path.join(slug_root, "mid.png"))
        shutil.copy2(result_path, os.path.join(slug_root, "result.json"))

    return result


def parse_widths(raw_widths):
    if not raw_widths:
        return [390]
    out = []
    for item in raw_widths:
        for part in str(item).split(","):
            part = part.strip()
            if not part:
                continue
            try:
                w = int(part)
            except ValueError:
                raise SystemExit(f"Invalid --width '{part}'. Allowed: 390, 1024, 1440.")
            if w not in VIEWPORTS:
                raise SystemExit(f"Unsupported --width {w}. Allowed: 390, 1024, 1440.")
            if w not in out:
                out.append(w)
    return out or [390]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--base-url", default="http://127.0.0.1:5199")
    ap.add_argument(
        "--width",
        action="append",
        dest="widths",
        help="Viewport width: 390, 1024, or 1440 (repeatable or comma-separated; default 390).",
    )
    ap.add_argument("slugs", nargs="*", default=ALL_SLUGS)
    args = ap.parse_args()
    widths = parse_widths(args.widths)
    slugs = args.slugs if args.slugs else ALL_SLUGS

    os.makedirs(OUT_ROOT, exist_ok=True)
    results = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            headless=True,
            args=["--autoplay-policy=no-user-gesture-required", "--disable-dev-shm-usage"],
        )
        try:
            for width in widths:
                for slug in slugs:
                    res = smoke_one(browser, args.base_url, slug, width)
                    results.append(res)
                    status = "PASS" if res["pass"] else "FAIL"
                    dh = f"{res['heightDeltaPct']:+.1f}%" if res["heightDeltaPct"] is not None else "?"
                    note = "; ".join(res["details"]["reasons"]) if res["details"]["reasons"] else "ok"
                    print(
                        f"[smoke w={width:4d}] {slug:18s} {status}  h={res['pageHeight']}/{res['refHeight']} ({dh})  "
                        f"A={int(res['hasAudio'])} S={int(res['hasSlideshow'])} C={int(res['hasCountdown'])}  "
                        f"err={len(res['errors'])}  ({res['details']['elapsedSec']}s)  {note}",
                        flush=True,
                    )
        finally:
            browser.close()

    passed_n = sum(1 for r in results if r["pass"])
    print(f"\n[smoke] {passed_n}/{len(results)} passed", flush=True)


if __name__ == "__main__":
    main()
