"""Atelier review screenshots (one headless Chromium, sequential).

    uv run --with playwright --with pillow python src/originals/atelier/pipeline/shots.py \
        --base http://127.0.0.1:5112 --widths 390,1440

Captures viewport-sized JPEGs (<= 200 KB) of the entrance, gallery walk plates, and every
exhibition section into originals/plan/shots/atelier/.
"""

import argparse
import io
import os
import time

from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../.."))
OUT = os.path.join(ROOT, "originals/plan/shots/atelier")


def save(page, name, width, prefix=""):
    from PIL import Image

    png = page.screenshot(type="png", full_page=False)
    img = Image.open(io.BytesIO(png)).convert("RGB")
    fname = f"{prefix}{width}-{name}.jpg"
    path = os.path.join(OUT, fname)
    for q in (84, 76, 68, 60, 52, 44):
        buf = io.BytesIO()
        img.save(buf, "JPEG", quality=q, optimize=True, progressive=True)
        if buf.tell() <= 200 * 1024:
            break
    with open(path, "wb") as f:
        f.write(buf.getvalue())
    print(f"{fname} {buf.tell() // 1024} KB")


def wait_images(page):
    page.evaluate(
        """async () => {
          await document.fonts.ready;
          const imgs = [...document.querySelectorAll('img')].filter(img => {
            const r = img.getBoundingClientRect();
            return r.bottom > -200 && r.top < window.innerHeight + 200;
          });
          await Promise.all(imgs.map(i => {
            if (i.complete && i.naturalWidth > 0) return i.decode?.().catch(() => {});
            return new Promise(res => {
              const done = () => res();
              i.addEventListener('load', done, { once: true });
              i.addEventListener('error', done, { once: true });
              setTimeout(done, 3500);
            });
          }));
        }"""
    )


def scroll_to_selector(page, selector, offset=-76):
    loc = page.locator(selector).first
    if loc.count() == 0:
        return False
    page.evaluate(
        """([sel, off]) => {
          const el = document.querySelector(sel);
          if (!el) return;
          const top = el.getBoundingClientRect().top + window.scrollY + off;
          window.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
        }""",
        [selector, offset],
    )
    time.sleep(0.55)
    wait_images(page)
    time.sleep(0.25)
    return True


STOPS = [
    ("01-entrance", None, 0),
    ("02-walk-plate2", '[data-plate="rooftop"]', -90),
    ("03-walk-plate3", '[data-plate="unposed"]', -90),
    ("04-statement", "#exhibition-statement", -68),
    ("05-patrons", "#patrons", -68),
    ("06-rooms", "#exhibition-rooms", -68),
    ("07-room-sangeet", '[data-room="sangeet-cocktail"]', -76),
    ("08-opening-night", "#opening-night", -68),
    ("09-visitor-info", "#visitor-info", -68),
    ("10-collection", "#permanent-collection", -68),
    ("11-guest-book", "#guest-book", -68),
    ("12-colophon", "#colophon", -68),
]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", default="http://127.0.0.1:5112")
    ap.add_argument("--widths", default="390,1440")
    ap.add_argument("--query", default="g=sharma-family&lang=en")
    ap.add_argument("--prefix", default="")
    ap.add_argument("--lightbox", action="store_true", help="also capture dark viewing room lightbox")
    args = ap.parse_args()
    os.makedirs(OUT, exist_ok=True)

    url = f"{args.base}/o/atelier" + (f"?{args.query}" if args.query else "")
    sizes = {390: (390, 844, 2), 768: (768, 1024, 1), 1440: (1440, 900, 1)}

    with sync_playwright() as pw:
        browser = pw.chromium.launch()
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
            page.wait_for_selector(".at-pv-card__names")
            page.evaluate("() => window.dispatchEvent(new Event('scroll'))")
            page.wait_for_selector("#colophon", timeout=5000)
            wait_images(page)
            time.sleep(0.9)

            for name, selector, offset in STOPS:
                if selector is None:
                    page.evaluate("() => window.scrollTo(0, 0)")
                    time.sleep(0.35)
                    wait_images(page)
                    save(page, name, width, args.prefix)
                else:
                    if scroll_to_selector(page, selector, offset):
                        save(page, name, width, args.prefix)

            if args.lightbox and scroll_to_selector(page, "#permanent-collection", -68):
                btn = page.locator(".at-salon__trigger").first
                if btn.count():
                    btn.click()
                    time.sleep(0.5)
                    wait_images(page)
                    save(page, "10b-lightbox", width, args.prefix)
                    page.keyboard.press("Escape")
                    time.sleep(0.25)

            if errors:
                print(f"PAGE ERRORS ({width}):", *errors, sep="\n  ")
            ctx.close()
        browser.close()


if __name__ == "__main__":
    main()
