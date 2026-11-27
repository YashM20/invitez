"""Rann review screenshots (one headless Chromium, sequential).

  uv run --with playwright python src/originals/rann/tools/shots.py [--base URL] [--only hero|sections]
            [--widths 390,1440] [--reduced]

Writes JPEGs (<= 200 KB) to originals/plan/shots/rann/:
  hero-<w>-t<s>.jpg   the intro at t = 0, 2, 4, 6 s after it starts
  <section>-<w>.jpg   each section, scrolled into view after its entrance settles
"""

import argparse
import os
import time

from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../.."))
OUT = os.path.join(ROOT, "originals/plan/shots/rann")
HEIGHTS = {390: 844, 768: 1024, 1024: 768, 1440: 900}
SECTIONS = ["couple", "story", "events", "countdown", "venue", "gallery", "rsvp", "footer"]


def save(page, path, full=False):
    for q in (82, 72, 62, 52, 42):
        page.screenshot(path=path, type="jpeg", quality=q, full_page=full)
        if os.path.getsize(path) <= 200_000:
            return
    raise RuntimeError(f"{path} is over 200 KB even at q=42")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", default="http://127.0.0.1:5102/o/rann")
    ap.add_argument("--only", default="all")
    ap.add_argument("--widths", default="390,1440")
    ap.add_argument("--reduced", action="store_true")
    ap.add_argument("--times", default="0,2,4,6")
    args = ap.parse_args()
    os.makedirs(OUT, exist_ok=True)
    widths = [int(w) for w in args.widths.split(",")]
    errors = []
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for w in widths:
            ctx = browser.new_context(
                viewport={"width": w, "height": HEIGHTS.get(w, 900)},
                device_scale_factor=1,
                reduced_motion="reduce" if args.reduced else "no-preference",
            )
            page = ctx.new_page()
            page.set_default_navigation_timeout(120_000)
            page.on("pageerror", lambda e: errors.append(f"{w}: {e}"))
            page.on(
                "console",
                lambda m: errors.append(f"{w}: console.{m.type}: {m.text}")
                if m.type in ("error", "warning")
                else None,
            )
            suffix = "-reduced" if args.reduced else ""
            if args.only in ("all", "hero"):
                page.goto(args.base, wait_until="domcontentloaded")
                page.wait_for_selector('.rh-stage:not([data-phase="pre"])', state="attached", timeout=120_000)
                # Let the real intro reach the mirror wave, then seek every document-timeline
                # animation to each sample time (screenshots are too slow to sample live).
                time.sleep(4.2)
                for s in [float(x) for x in args.times.split(",")]:
                    page.evaluate(
                        """(t) => { for (const a of document.getAnimations()) {
                          if (a.timeline !== document.timeline) continue;
                          a.pause();
                          a.currentTime = a.animationName !== undefined ? t : t - 3300;
                        } }""",
                        s * 1000,
                    )
                    time.sleep(0.25)
                    save(page, os.path.join(OUT, f"hero-{w}-t{s:g}{suffix}.jpg"))
                page.evaluate("document.getAnimations().forEach(a => a.play())")
                time.sleep(0.5)
                page.evaluate("window.scrollTo(0, innerHeight * 0.9)")
                time.sleep(1.2)
                save(page, os.path.join(OUT, f"hero-request-{w}{suffix}.jpg"))
            if args.only in ("all", "sections"):
                page.goto(args.base, wait_until="load")
                page.wait_for_selector("#rann-footer", state="attached", timeout=120_000)
                time.sleep(1)
                for sec in SECTIONS:
                    sel = f"#rann-{sec}"
                    if page.query_selector(sel) is None:
                        errors.append(f"{w}: missing section {sel}")
                        continue
                    # walk down to the section so scroll-driven pieces and reveals run naturally
                    page.evaluate(
                        """(sel) => { const el = document.querySelector(sel);
                        const y = el.getBoundingClientRect().top + scrollY;
                        window.scrollTo(0, Math.max(0, y - 40)); }""",
                        sel,
                    )
                    time.sleep(1.6)
                    save(page, os.path.join(OUT, f"{sec}-{w}{suffix}.jpg"))
            ctx.close()
        browser.close()
    for e in errors:
        print("ERR", e)
    print("shots in", OUT)


if __name__ == "__main__":
    main()
