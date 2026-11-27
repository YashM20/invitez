"""Opening Credits review screenshots (one headless Chromium, sequential).

    uv run --with playwright python src/originals/opening-credits/pipeline/shots.py \
        --base http://127.0.0.1:5103 --widths 390,1440 [--only hero] [--query "g=sharma-family"]

Writes JPEGs (<= 200 KB) to originals/plan/shots/opening-credits/<width>-<name>.jpg.
"""

import argparse
import io
import os
import time

from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../.."))
OUT = os.path.join(ROOT, "originals/plan/shots/opening-credits")

# name -> JS returning the scrollY to capture at. `p(sel, f)` = pinned progress f through `sel`.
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
    ("hero-dive-25", "__p('.oc-hero', 0.25)"),
    ("hero-dive-45", "__p('.oc-hero', 0.45)"),
    ("hero-dive-60", "__p('.oc-hero', 0.6)"),
    ("hero-full", "__p('.oc-hero', 0.95)"),
    ("starring", "__at('#oc-starring', 0.05)"),
    ("story", "__p('#oc-story', 0.3)"),
    ("story-late", "__p('#oc-story', 0.8)"),
    ("scenes", "__at('#oc-scenes .oc-scene', 0)"),
    ("scene-3", "__at('#oc-scenes .oc-scene:nth-child(3)', 0)"),
    ("premiere", "__at('#oc-premiere', 0)"),
    ("locations", "__at('#oc-locations', 0)"),
    ("contact", "__at('#oc-contact', 0)"),
    ("callsheet", "__at('#oc-callsheet', 0)"),
    ("credits", "__p('#oc-credits', 0.35)"),
    ("credits-end", "__p('#oc-credits', 1)"),
]


def save(page, name, width):
    from PIL import Image

    png = page.screenshot(type="png")
    img = Image.open(io.BytesIO(png)).convert("RGB")
    path = os.path.join(OUT, f"{width}-{name}.jpg")
    for q in (82, 74, 66, 58, 50):
        buf = io.BytesIO()
        img.save(buf, "JPEG", quality=q, optimize=True, progressive=True)
        if buf.tell() <= 200 * 1024:
            break
    with open(path, "wb") as f:
        f.write(buf.getvalue())
    print(f"{path} {buf.tell() // 1024} KB")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", default="http://127.0.0.1:5103")
    ap.add_argument("--widths", default="390,1440")
    ap.add_argument("--only", default="")
    ap.add_argument("--query", default="")
    ap.add_argument("--wait", type=float, default=6.5)
    args = ap.parse_args()
    os.makedirs(OUT, exist_ok=True)
    only = set(filter(None, args.only.split(",")))
    url = f"{args.base}/o/opening-credits" + (f"?{args.query}" if args.query else "")
    sizes = {390: (390, 844, 2), 768: (768, 1024, 1), 1024: (1024, 768, 1), 1440: (1440, 900, 1)}

    with sync_playwright() as pw:
        browser = pw.chromium.launch(args=["--autoplay-policy=no-user-gesture-required", "--mute-audio"])
        for width in [int(w) for w in args.widths.split(",")]:
            w, h, dpr = sizes[width]
            ctx = browser.new_context(viewport={"width": w, "height": h}, device_scale_factor=dpr, is_mobile=width < 768, has_touch=width < 768)
            page = ctx.new_page()
            errors = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
            page.goto(url, wait_until="networkidle")
            page.wait_for_selector(".oc-gate__begin")
            page.evaluate("document.fonts.ready")
            time.sleep(1.6)
            if not only or "gate" in only:
                save(page, "gate", width)
            page.click(".oc-gate__begin")
            time.sleep(args.wait)
            page.evaluate(HELPERS)
            for name, expr in STOPS:
                if only and name not in only:
                    continue
                try:
                    y = page.evaluate(expr)
                except Exception as e:  # section not built yet
                    print(f"skip {name}: {str(e).splitlines()[0]}")
                    continue
                page.evaluate(f"window.scrollTo(0, {y})")
                time.sleep(1.4)
                save(page, name, width)
            if errors:
                print("PAGE ERRORS:", *errors, sep="\n  ")
            ctx.close()
        browser.close()


if __name__ == "__main__":
    main()
