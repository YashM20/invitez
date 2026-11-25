"""Shared breadth-first smoke test runner for recreated templates at 390x844.

Loads http://127.0.0.1:5199/t/<slug>?chrome=0 sequentially in ONE headless Chromium
browser and writes for each slug:
  verify-reports/smoke/<slug>/top.png
  verify-reports/smoke/<slug>/mid.png
  verify-reports/smoke/<slug>/result.json
"""

import argparse
import json
import os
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

UA_MOBILE = (
    "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 "
    "(KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1"
)


def load_ref_info(slug):
    ref_dir = os.path.join(TEMPLATES_ROOT, slug, "screenshots", "reference")
    oracle_path = os.path.join(ref_dir, "style-oracle-390.json")
    manifest_path = os.path.join(ref_dir, "_manifest.json")
    meta_path = os.path.join(TEMPLATES_ROOT, slug, "meta.json")

    ref_height = None
    if os.path.exists(oracle_path):
        d = json.load(open(oracle_path, encoding="utf-8"))
        ref_height = d.get("scrollHeight")
    elif os.path.exists(meta_path):
        d = json.load(open(meta_path, encoding="utf-8"))
        ref_height = d.get("mobileHeight") or d.get("scrollHeight")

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
        "expectMusic": expect_music,
        "expectSlideshow": expect_slideshow,
        "expectCountdown": expect_countdown,
    }


def smoke_one(browser, base_url, slug):
    ref = load_ref_info(slug)
    url = f"{base_url.rstrip('/')}/t/{slug}?chrome=0"
    tpl_out = os.path.join(OUT_ROOT, slug)
    os.makedirs(tpl_out, exist_ok=True)

    ctx = browser.new_context(
        viewport={"width": 390, "height": 844},
        device_scale_factor=1,
        is_mobile=True,
        has_touch=True,
        user_agent=UA_MOBILE,
        locale="en-IN",
    )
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

        mid_y = max(0, (metrics["scrollHeight"] // 2) - 422)
        page.evaluate(f"window.scrollTo({{top: {mid_y}, behavior: 'instant'}})")
        try:
            page.evaluate(
                """() => {
                  const imgs = Array.from(document.querySelectorAll('img')).filter(img => {
                    const r = img.getBoundingClientRect();
                    return r.bottom > -200 && r.top < window.innerHeight + 200;
                  });
                  return Promise.race([
                    Promise.all(imgs.map(i => i.decode().catch(() => {}))),
                    new Promise(r => setTimeout(r, 3000)),
                  ]);
                }"""
            )
        except Exception:
            pass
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
    has_countdown = metrics["hasCountdown"]

    music_ok = (not ref["expectMusic"]) or has_audio
    slideshow_ok = (not ref["expectSlideshow"]) or has_slideshow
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
        reasons.append("missing slideshow")
    if not countdown_ok:
        reasons.append("missing countdown")
    if after_mid["broken"]:
        reasons.append(f"{len(after_mid['broken'])} broken img(s)")
    if after_mid["remote"]:
        reasons.append(f"{len(after_mid['remote'])} remote img(s)")

    result = {
        "slug": slug,
        "url": url,
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "errors": errors[:20],
        "pageHeight": page_h,
        "refHeight": ref_h,
        "heightDeltaPct": height_delta_pct,
        "hasAudio": has_audio,
        "hasSlideshow": has_slideshow,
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
            "countdownText": metrics["countdownText"],
            "canvasCount": metrics["canvasCount"],
            "brokenImgs": after_mid["broken"],
            "remoteImgs": after_mid["remote"],
            "reasons": reasons,
        },
    }

    with open(os.path.join(tpl_out, "result.json"), "w", encoding="utf-8") as f:
        json.dump(result, f, indent=2, ensure_ascii=False)

    return result


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--base-url", default="http://127.0.0.1:5199")
    ap.add_argument("slugs", nargs="*", default=ALL_SLUGS)
    args = ap.parse_args()
    slugs = args.slugs if args.slugs else ALL_SLUGS

    os.makedirs(OUT_ROOT, exist_ok=True)
    results = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            headless=True,
            args=["--autoplay-policy=no-user-gesture-required", "--disable-dev-shm-usage"],
        )
        try:
            for slug in slugs:
                res = smoke_one(browser, args.base_url, slug)
                results.append(res)
                status = "PASS" if res["pass"] else "FAIL"
                dh = f"{res['heightDeltaPct']:+.1f}%" if res["heightDeltaPct"] is not None else "?"
                note = "; ".join(res["details"]["reasons"]) if res["details"]["reasons"] else "ok"
                print(
                    f"[smoke] {slug:18s} {status}  h={res['pageHeight']}/{res['refHeight']} ({dh})  "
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
