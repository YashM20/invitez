"""Stories review screenshots (one headless Chromium, sequential).

    uv run --with playwright --with pillow python src/originals/stories/pipeline/shots.py \
        --base http://127.0.0.1:5108 --widths 390,1440

Writes JPEGs (<= 200 KB) to originals/plan/shots/stories/<prefix><width>-<name>.jpg.
"""

import argparse
import io
import os
import time

from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../.."))
OUT = os.path.join(ROOT, "originals/plan/shots/stories")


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


def wait_images(page):
    page.evaluate(
        """async () => {
          await document.fonts.ready;
          const imgs = [...document.querySelectorAll('img')];
          await Promise.all(imgs.map(i => {
            if (i.complete && i.naturalWidth > 0) return i.decode?.().catch(() => {});
            return new Promise(res => {
              const done = () => res();
              i.addEventListener('load', done, { once: true });
              i.addEventListener('error', done, { once: true });
              setTimeout(done, 2500);
            });
          }));
        }"""
    )


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", default="http://127.0.0.1:5108")
    ap.add_argument("--widths", default="390,1440")
    ap.add_argument("--query", default="g=sharma-family&lang=en")
    ap.add_argument("--prefix", default="")
    ap.add_argument("--all-chapters", action="store_true")
    args = ap.parse_args()
    os.makedirs(OUT, exist_ok=True)

    url = f"{args.base}/o/stories" + (f"?{args.query}" if args.query else "")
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

            page.goto(url, wait_until="networkidle")
            page.wait_for_selector(".st-cover__cta")
            wait_images(page)
            time.sleep(0.6)
            save(page, "00-cover", width, args.prefix)

            # Tap Open Invitation
            page.click(".st-cover__cta")
            time.sleep(0.7)
            wait_images(page)

            if args.all_chapters:
                # Walk every chapter by inspecting progress segments count
                total = page.locator(".st-progress__seg").count()
                for idx in range(1, total):
                    wait_images(page)
                    time.sleep(0.55)
                    label = page.locator(".st-topbar__label").inner_text().strip().lower()
                    slug = "".join(c if c.isalnum() else "-" for c in label).strip("-")[:24]
                    save(page, f"{idx:02d}-{slug}", width, args.prefix)
                    if idx < total - 1:
                        page.keyboard.press("ArrowRight")
                        time.sleep(0.35)
            else:
                # Checkpoint 1: Cover -> Finale -> RSVP Sheet -> One-Page Elder Mode
                save(page, "01-finale", width, args.prefix)
                page.click(".st-finale__actions .st-btn--primary")
                time.sleep(0.5)
                save(page, "02-rsvp-sheet", width, args.prefix)
                page.keyboard.press("Escape")
                time.sleep(0.3)

            # Capture One-Page Elder Mode
            page.click(".st-pill--elder")
            page.wait_for_selector(".st-page__names")
            wait_images(page)
            time.sleep(0.5)
            save(page, "elder-page", width, args.prefix)

            if errors:
                print(f"PAGE ERRORS ({width}):", *errors, sep="\n  ")
            ctx.close()
        browser.close()


if __name__ == "__main__":
    main()
