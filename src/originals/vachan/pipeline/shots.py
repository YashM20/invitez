"""Vachan review screenshots (one headless Chromium, sequential).

    uv run --with playwright --with pillow python src/originals/vachan/pipeline/shots.py \
        --base http://127.0.0.1:5107 --widths 390,1440 [--only gate,hero] [--query "g=sharma-family"]

Writes JPEGs (<= 200 KB) to originals/plan/shots/vachan/<width>-<name>.jpg.
"""

import argparse
import io
import os
import time

from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../.."))
OUT = os.path.join(ROOT, "originals/plan/shots/vachan")

HELPERS = """
window.__at = (sel, dy = 0) => {
  const el = document.querySelector(sel);
  if (!el) throw new Error('missing ' + sel);
  return Math.max(0, el.getBoundingClientRect().top + scrollY + dy * innerHeight);
};
true;
"""

STOPS = [
    ("hero", "#vc-hero"),
    ("vows", "#vc-vows"),
    ("couple", "#vc-couple"),
    ("story", "#vc-story"),
    ("elders", "#vc-elders"),
    ("events", "#vc-events"),
    ("countdown", "#vc-countdown"),
    ("venue", "#vc-venue"),
    ("gallery", "#vc-gallery"),
    ("rsvp", "#vc-rsvp"),
    ("keepsake", "#vc-keepsake"),
    ("footer", "#vc-footer"),
]


def save(page, name, width, prefix=""):
    from PIL import Image

    png = page.screenshot(type="png")
    img = Image.open(io.BytesIO(png)).convert("RGB")
    fname = f"{width}-{prefix}{name}.jpg"
    path = os.path.join(OUT, fname)
    buf = io.BytesIO()
    for q in (84, 76, 68, 60, 52):
        buf = io.BytesIO()
        img.save(buf, "JPEG", quality=q, optimize=True, progressive=True)
        if buf.tell() <= 200 * 1024:
            break
    with open(path, "wb") as f:
        f.write(buf.getvalue())
    print(f"{fname}  {buf.tell() // 1024} KB")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", default="http://127.0.0.1:5107")
    ap.add_argument("--widths", default="390,1440")
    ap.add_argument("--only", default="")
    ap.add_argument("--query", default="")
    ap.add_argument("--prefix", default="")
    ap.add_argument("--quiet", action="store_true", help="Click Enter Quietly instead of Hear Their Promise")
    ap.add_argument("--wait", type=float, default=4.8)
    args = ap.parse_args()
    os.makedirs(OUT, exist_ok=True)
    only = set(filter(None, args.only.split(",")))
    url = f"{args.base}/o/vachan" + (f"?{args.query}" if args.query else "")
    sizes = {
        390: (390, 844, 2),
        768: (768, 1024, 1),
        1024: (1024, 768, 1),
        1440: (1440, 900, 1),
    }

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
            errors: list[str] = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
            page.goto(url, wait_until="networkidle")
            btn = ".vc-gate__secondary" if args.quiet else ".vc-gate__primary"
            page.wait_for_selector(btn)
            page.evaluate("document.fonts.ready")
            time.sleep(1.2)
            if not only or "gate" in only:
                save(page, "gate", width, args.prefix)
            page.click(btn)
            time.sleep(args.wait)
            page.wait_for_selector("#vc-footer", timeout=6000)
            overflow = page.evaluate("document.documentElement.scrollWidth - window.innerWidth")
            if overflow > 1:
                print(f"OVERFLOW WARNING ({width}): +{overflow}px")
            page.evaluate(HELPERS)
            for name, sel in STOPS:
                if only and name not in only:
                    continue
                ok = page.evaluate(
                    """(s) => {
                      const el = document.querySelector(s);
                      if (!el) return false;
                      el.scrollIntoView({ behavior: 'instant', block: 'start' });
                      return true;
                    }""",
                    sel,
                )
                if not ok:
                    print(f"skip {name}: missing {sel}")
                    continue
                time.sleep(0.25)
                # Second pass after content-visibility: auto expands upstream sections
                page.evaluate(
                    "(s) => document.querySelector(s)?.scrollIntoView({ behavior: 'instant', block: 'start' })",
                    sel,
                )
                page.evaluate(
                    """() => Promise.all(
                      [...document.images]
                        .filter((img) => {
                          const r = img.getBoundingClientRect();
                          return r.bottom > -200 && r.top < innerHeight + 400;
                        })
                        .map((img) => {
                          img.loading = 'eager';
                          if (img.complete && img.naturalWidth > 0) return img.decode().catch(() => {});
                          return new Promise((res) => {
                            img.addEventListener('load', () => img.decode().catch(() => {}).finally(res), { once: true });
                            img.addEventListener('error', res, { once: true });
                            setTimeout(res, 2500);
                          });
                        })
                    )"""
                )
                time.sleep(1.1)
                save(page, name, width, args.prefix)
            if errors:
                print(f"PAGE ERRORS ({width}):", *errors, sep="\n  ")
            ctx.close()
        browser.close()


if __name__ == "__main__":
    main()
