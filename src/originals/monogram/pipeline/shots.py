"""Monogram review screenshots (one headless Chromium, sequential).

    uv run --with playwright --with pillow python src/originals/monogram/pipeline/shots.py \
        --base http://127.0.0.1:5109 --widths 390,1440 [--only hero] [--sheet]

Writes JPEGs (<= 200 KB) to originals/plan/shots/monogram/<width>-<name>.jpg.
"""

import argparse
import io
import os
import time

from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../.."))
OUT = os.path.join(ROOT, "originals/plan/shots/monogram")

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
    ("hero-start", "0"),
    ("hero-mid", "__p('#mg-hero', 0.45)"),
    ("hero-locked", "__p('#mg-hero', 0.94)"),
    ("couple", "__at('#mg-couple', 0)"),
    ("houses", "__at('#mg-houses', 0)"),
    ("story", "__at('#mg-story', 0)"),
    ("events-1", "__at('#mg-events .mg-edition:nth-child(1)', 0)"),
    ("events-2", "__at('#mg-events .mg-edition:nth-child(2)', 0)"),
    ("events-4", "__at('#mg-events .mg-edition:nth-child(4)', 0)"),
    ("countdown", "__at('#mg-countdown', 0)"),
    ("concierge", "__at('#mg-concierge', 0)"),
    ("gallery", "__at('#mg-gallery', 0)"),
    ("rsvp", "__at('#mg-rsvp', 0)"),
    ("keepsake", "__at('#mg-keepsake', 0)"),
    ("footer", "document.documentElement.scrollHeight"),
]


SUFFIX = ""


def save(page, name, width, full_page=False):
    from PIL import Image

    png = page.screenshot(type="png", full_page=full_page)
    img = Image.open(io.BytesIO(png)).convert("RGB")
    if full_page and img.height > 2600:
        ratio = 2600 / img.height
        img = img.resize((int(img.width * ratio), 2600), Image.Resampling.LANCZOS)
    path = os.path.join(OUT, f"{width}-{name}{SUFFIX}.jpg")
    for q in (84, 76, 68, 60, 52, 44):
        buf = io.BytesIO()
        img.save(buf, "JPEG", quality=q, optimize=True, progressive=True)
        if buf.tell() <= 200 * 1024:
            break
    with open(path, "wb") as f:
        f.write(buf.getvalue())
    print(f"{path} {buf.tell() // 1024} KB")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", default="http://127.0.0.1:5109")
    ap.add_argument("--widths", default="390,1440")
    ap.add_argument("--only", default="")
    ap.add_argument("--query", default="")
    ap.add_argument("--sheet", action="store_true")
    ap.add_argument("--suffix", default="", help="appended to file names, e.g. -hi")
    args = ap.parse_args()
    global SUFFIX
    SUFFIX = args.suffix
    os.makedirs(OUT, exist_ok=True)
    only = set(filter(None, args.only.split(",")))
    sizes = {390: (390, 844, 2), 768: (768, 1024, 1), 1440: (1440, 900, 1)}

    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            args=["--autoplay-policy=no-user-gesture-required", "--mute-audio"]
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

            if args.sheet or "sheet" in only:
                sheet_url = f"{args.base}/o/monogram?sheet=1"
                page.goto(sheet_url, wait_until="load", timeout=90000)
                page.evaluate("document.fonts.ready")
                time.sleep(0.8)
                save(page, "monogram-sheet", width, full_page=True)

            if not (args.sheet and not only):
                url = f"{args.base}/o/monogram" + (f"?{args.query}" if args.query else "")
                page.goto(url, wait_until="load", timeout=90000)
                page.wait_for_selector(".mg-gate__enter")
                page.evaluate("document.fonts.ready")
                time.sleep(0.8)
                if not only or "gate" in only:
                    save(page, "gate", width)
                page.click(".mg-gate__enter")
                time.sleep(1.2)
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
                    time.sleep(1.6)
                    save(page, name, width)

            if errors:
                print("PAGE ERRORS:", *errors, sep="\n  ")
            ctx.close()
        browser.close()


if __name__ == "__main__":
    main()
