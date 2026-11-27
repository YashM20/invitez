"""Constellation review screenshots (one headless Chromium, sequential).

    uv run --with playwright --with pillow python src/originals/constellation/pipeline/shots.py \
        --base http://127.0.0.1:5105 --widths 390,1440 [--only gate,hero,hero-mid,hero-merged]

Writes JPEGs (<= 200 KB) to originals/plan/shots/constellation/<width>-<name>.jpg.
"""

import argparse
import io
import os
import time

from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../.."))
OUT = os.path.join(ROOT, "originals/plan/shots/constellation")

HELPERS = """
window.__p = (sel, f) => {
  const el = document.querySelector(sel);
  if (!el) throw new Error('missing ' + sel);
  const top = el.getBoundingClientRect().top + scrollY;
  return top + f * Math.max(0, el.offsetHeight - innerHeight);
};
window.__at = (sel, dy = 0) => {
  const el = document.querySelector(sel);
  if (!el) throw new Error('missing ' + sel);
  return el.getBoundingClientRect().top + scrollY + dy * innerHeight;
};
true;
"""

STOPS = [
    ("hero", "0"),
    ("hero-mid", "__p('#cs-hero', 0.45)"),
    ("hero-merged", "__p('#cs-hero', 0.96)"),
    ("story", "__at('#cs-story', 0.05)"),
    ("events", "__at('#cs-events', 0.05)"),
    ("countdown", "__at('#cs-countdown', 0.05)"),
    ("gallery", "__at('#cs-gallery', 0.05)"),
    ("travel", "__at('#cs-travel', 0.05)"),
    ("rsvp", "__at('#cs-rsvp', 0.05)"),
    ("footer", "__at('#cs-footer', 0.05)"),
]


def save(page, name, width):
    from PIL import Image

    png = page.screenshot(type="png")
    img = Image.open(io.BytesIO(png)).convert("RGB")
    path = os.path.join(OUT, f"{width}-{name}.jpg")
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
    ap.add_argument("--base", default="http://localhost:5105")
    ap.add_argument("--widths", default="390,1440")
    ap.add_argument("--only", default="")
    ap.add_argument("--query", default="")
    ap.add_argument("--wait", type=float, default=4.8)
    args = ap.parse_args()
    os.makedirs(OUT, exist_ok=True)
    only = set(filter(None, args.only.split(",")))
    url = f"{args.base}/o/constellation" + (f"?{args.query}" if args.query else "")
    sizes = {390: (390, 844, 2), 768: (768, 1024, 1), 1024: (1024, 768, 1), 1440: (1440, 900, 1)}

    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            args=[
                "--autoplay-policy=no-user-gesture-required",
                "--mute-audio",
            ]
        )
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
            page.wait_for_selector(".cs-gate__button")
            page.evaluate("document.fonts.ready")
            time.sleep(0.8)
            if not only or "gate" in only:
                save(page, "gate", width)
            page.click(".cs-gate__button")
            time.sleep(args.wait)
            page.evaluate(HELPERS)
            for name, expr in STOPS:
                if only and name not in only:
                    continue
                try:
                    y = page.evaluate(expr)
                except Exception as e:
                    print(f"skip {name}: {str(e).splitlines()[0]}")
                    continue
                page.evaluate(f"window.scrollTo(0, {y})")
                time.sleep(1.2)
                save(page, name, width)
            if errors:
                print("PAGE ERRORS:", *errors, sep="\n  ")
            ctx.close()
        browser.close()


if __name__ == "__main__":
    main()
