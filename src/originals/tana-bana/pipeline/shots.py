"""Tana Bana review screenshots (one headless Chromium, sequential).

    uv run --with playwright --with pillow python src/originals/tana-bana/pipeline/shots.py \
        --base http://127.0.0.1:5106 --widths 390,1440 [--only gate,hero] [--query "g=sharma-family"]

Writes JPEGs (<= 200 KB) to originals/plan/shots/tana-bana/<width>-<name>.jpg.
"""

import argparse
import io
import os
import time

from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../.."))
OUT = os.path.join(ROOT, "originals/plan/shots/tana-bana")

HELPERS = """
window.__at = (sel, dy = 0) => {
  const el = document.querySelector(sel);
  if (!el) throw new Error('missing ' + sel);
  return Math.max(0, el.getBoundingClientRect().top + scrollY + dy * innerHeight);
};
true;
"""

STOPS = [
    ("hero", "0"),
    ("families", "__at('#tb-families', 0.16)"),
    ("story", "__at('#tb-story', 0)"),
    ("events", "__at('#tb-events', 0)"),
    ("countdown", "__at('#tb-countdown', 0)"),
    ("venue", "__at('#tb-venue', 0)"),
    ("gallery", "__at('#tb-gallery', 0)"),
    ("wishes", "__at('#tb-wishes', 0)"),
    ("rsvp", "__at('#tb-rsvp', 0)"),
    ("footer", "__at('#tb-footer', 0)"),
]


def save(page, name, width, prefix=""):
    from PIL import Image

    png = page.screenshot(type="png")
    img = Image.open(io.BytesIO(png)).convert("RGB")
    fname = f"{prefix}{width}-{name}.jpg" if prefix else f"{width}-{name}.jpg"
    path = os.path.join(OUT, fname)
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
    ap.add_argument("--base", default="http://127.0.0.1:5106")
    ap.add_argument("--widths", default="390,1440")
    ap.add_argument("--only", default="")
    ap.add_argument("--query", default="")
    ap.add_argument("--prefix", default="")
    ap.add_argument("--wait", type=float, default=6.2)
    args = ap.parse_args()
    os.makedirs(OUT, exist_ok=True)
    only = set(filter(None, args.only.split(",")))
    url = f"{args.base}/o/tana-bana" + (f"?{args.query}" if args.query else "")
    sizes = {390: (390, 844, 2), 768: (768, 1024, 1), 1024: (1024, 768, 1), 1440: (1440, 900, 1)}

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
            page.goto(url, wait_until="networkidle")
            page.wait_for_selector(".tb-gate__unfold")
            page.evaluate("document.fonts.ready")
            time.sleep(1.0)
            if not only or "gate" in only:
                save(page, "gate", width, args.prefix)
            page.click(".tb-gate__unfold")
            if not only or "hero-mid" in only:
                time.sleep(2.1)
                save(page, "hero-mid", width, args.prefix)
                time.sleep(max(0.5, args.wait - 2.1))
            else:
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
                time.sleep(0.5)
                page.evaluate(
                    """async () => {
                      const imgs = [...document.querySelectorAll('img')].filter(i => {
                        const r = i.getBoundingClientRect();
                        return r.bottom > -300 && r.top < innerHeight + 300;
                      });
                      await Promise.all(imgs.map(i => {
                        if (i.complete && i.naturalWidth > 0) return i.decode?.().catch(() => {});
                        return new Promise(res => {
                          const done = () => res();
                          i.addEventListener('load', done, { once: true });
                          i.addEventListener('error', done, { once: true });
                          setTimeout(done, 3000);
                        });
                      }));
                    }"""
                )
                time.sleep(1.2)
                save(page, name, width, args.prefix)
            if errors:
                print("PAGE ERRORS:", *errors, sep="\n  ")
            ctx.close()
        browser.close()


if __name__ == "__main__":
    main()
