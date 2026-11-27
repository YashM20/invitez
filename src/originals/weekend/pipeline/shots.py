"""Weekend review screenshots (one headless Chromium, sequential).

    uv run --with playwright --with pillow python src/originals/weekend/pipeline/shots.py \
        --base http://127.0.0.1:5110 --widths 390,1440 [--only hero-morning,hero-golden,hero-evening]

Writes JPEGs (<= 200 KB) to originals/plan/shots/weekend/<width>-<name>.jpg.
"""

import argparse
import io
import os
import time

from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../.."))
OUT = os.path.join(ROOT, "originals/plan/shots/weekend")

HELPERS = """
window.__at = (sel, dy = 0) => {
  const el = document.querySelector(sel);
  if (!el) throw new Error('missing ' + sel);
  return Math.max(0, el.getBoundingClientRect().top + scrollY + dy * innerHeight);
};
true;
"""

SECTION_STOPS = [
    ("welcome", "__at('#wk-welcome', -0.04)"),
    ("glance", "__at('#wk-glance', -0.04)"),
    ("events", "__at('#wk-events', -0.02)"),
    ("event-evening", "__at('#wk-event-sangeet-cocktail', -0.04)"),
    ("event-wedding", "__at('#wk-event-baraat-pheras', -0.04)"),
    ("countdown", "__at('#wk-countdown', -0.06)"),
    ("concierge", "__at('#wk-concierge', -0.04)"),
    ("story", "__at('#wk-story', -0.04)"),
    ("gallery", "__at('#wk-gallery', -0.04)"),
    ("faq", "__at('#wk-faq', -0.04)"),
    ("rsvp", "__at('#wk-rsvp', -0.04)"),
    ("footer", "__at('#wk-footer', -0.08)"),
]


TAG = ""


def save(page, name, width):
    from PIL import Image

    png = page.screenshot(type="png")
    img = Image.open(io.BytesIO(png)).convert("RGB")
    path = os.path.join(OUT, f"{width}-{name}{('-' + TAG) if TAG else ''}.jpg")
    for q in (84, 76, 68, 60, 52):
        buf = io.BytesIO()
        img.save(buf, "JPEG", quality=q, optimize=True, progressive=True)
        if buf.tell() <= 200 * 1024:
            break
    with open(path, "wb") as f:
        f.write(buf.getvalue())
    print(f"{path} {buf.tell() // 1024} KB")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", default="http://127.0.0.1:5110")
    ap.add_argument("--widths", default="390,1440")
    ap.add_argument("--only", default="")
    ap.add_argument("--query", default="")
    ap.add_argument("--tag", default="", help="file-name suffix, e.g. hi or rohan")
    args = ap.parse_args()
    global TAG
    TAG = args.tag
    os.makedirs(OUT, exist_ok=True)
    only = set(filter(None, args.only.split(",")))
    url = f"{args.base}/o/weekend" + (f"?{args.query}" if args.query else "")
    sizes = {390: (390, 844, 2), 768: (768, 1024, 1), 1440: (1440, 900, 1)}

    with sync_playwright() as pw:
        browser = pw.chromium.launch(args=["--autoplay-policy=no-user-gesture-required", "--mute-audio"])
        for width in [int(w) for w in args.widths.split(",")]:
            w, h, dpr = sizes[width]
            ctx = browser.new_context(
                viewport={"width": w, "height": h},
                device_scale_factor=dpr,
                is_mobile=width < 768,
                has_touch=width < 768,
            )
            page = ctx.new_page()
            errors = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
            page.goto(url, wait_until="networkidle")
            page.wait_for_selector("#wk-hero-title")
            page.evaluate("document.fonts.ready")
            time.sleep(2.4)
            page.evaluate(HELPERS)

            # Hero morning / golden / evening captures
            if not only or "hero-morning" in only:
                save(page, "hero-morning", width)
            if not only or "hero-golden" in only:
                page.click("[data-horizon-btn='golden']")
                time.sleep(1.7)
                save(page, "hero-golden", width)
            if not only or "hero-evening" in only:
                page.click("[data-horizon-btn='evening']")
                time.sleep(1.7)
                save(page, "hero-evening", width)
            # Reset to morning & unlock scroll-follow before capturing sections
            if not only or any(n in only for n, _ in SECTION_STOPS):
                page.click("[data-horizon-btn='morning']")
                page.click(".wk-switch__auto")
                time.sleep(0.9)

            for name, expr in SECTION_STOPS:
                if only and name not in only:
                    continue
                try:
                    y = page.evaluate(expr)
                except Exception as e:
                    print(f"skip {name}: {str(e).splitlines()[0]}")
                    continue
                page.evaluate(f"window.scrollTo(0, {y})")
                time.sleep(1.3)
                save(page, name, width)

            if errors:
                print("PAGE ERRORS:", *errors, sep="\n  ")
            ctx.close()
        browser.close()


if __name__ == "__main__":
    main()
