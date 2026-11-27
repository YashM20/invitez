"""Stories review screenshots (one headless Chromium, sequential).

    uv run --with playwright --with pillow python src/originals/stories/pipeline/shots.py \
        --base http://127.0.0.1:5108 --widths 390,1440

Walks every chapter (story beats included, gallery frames once), then the four bottom sheets
and the elder one-page view. Writes JPEGs (<= 200 KB) to originals/plan/shots/stories/.
"""

import argparse
import io
import os
import time

from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../.."))
OUT = os.path.join(ROOT, "originals/plan/shots/stories")


def save(page, name, width, prefix="", full=False):
    from PIL import Image

    png = page.screenshot(type="png", full_page=full)
    img = Image.open(io.BytesIO(png)).convert("RGB")
    if full and img.height > 6000:
        img = img.crop((0, 0, img.width, 6000))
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
          const imgs = [...document.querySelectorAll('.st-slide.is-active img, .st-sheet img')];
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


def slug(text):
    s = "".join(c if c.isascii() and c.isalnum() else "-" for c in text.lower())
    while "--" in s:
        s = s.replace("--", "-")
    return s.strip("-")[:22] or "chapter"


def open_chapter(page, chapter_id):
    """Jump to a chapter via ArrowRight until its slide is active."""
    for _ in range(40):
        if page.locator(f'.st-slide.is-active[data-chapter="{chapter_id}"]').count():
            return
        page.keyboard.press("ArrowRight")
        time.sleep(0.12)
    raise RuntimeError(f"chapter {chapter_id} not reached")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", default="http://127.0.0.1:5108")
    ap.add_argument("--widths", default="390,1440")
    ap.add_argument("--query", default="g=sharma-family&lang=en")
    ap.add_argument("--prefix", default="")
    ap.add_argument("--only", default="", help="comma list: chapters,sheets,page")
    args = ap.parse_args()
    os.makedirs(OUT, exist_ok=True)
    only = set(filter(None, args.only.split(","))) or {"chapters", "sheets", "page"}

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
            if "chapters" in only:
                save(page, "00-cover", width, args.prefix)

            page.click(".st-cover__cta")
            time.sleep(0.3)
            # Freeze auto-advance so each capture is deterministic.
            page.click(".st-topbar__controls .st-icon-pill")
            time.sleep(0.5)

            if "chapters" in only:
                seen = set()
                step = 1
                for _ in range(60):
                    wait_images(page)
                    time.sleep(0.7)
                    chapter = page.locator(".st-slide.is-active").get_attribute("data-chapter")
                    key = chapter if chapter != "story" else f"story-{step}"
                    if key not in seen:
                        seen.add(key)
                        save(page, f"{step:02d}-{slug(chapter)}", width, args.prefix)
                        step += 1
                    if chapter == "rsvp":
                        break
                    if chapter == "gallery":
                        # Skip the remaining gallery frames.
                        while page.locator('.st-slide.is-active[data-chapter="gallery"]').count():
                            page.keyboard.press("ArrowRight")
                            time.sleep(0.12)
                        continue
                    page.keyboard.press("ArrowRight")
                    time.sleep(0.35)

            if "sheets" in only:
                page.goto(url, wait_until="networkidle")
                page.click(".st-cover__cta")
                time.sleep(0.3)
                page.click(".st-topbar__controls .st-icon-pill")
                for chapter, trigger, name in [
                    ("event-sangeet-cocktail", ".st-slide.is-active .st-qpill--accent", "sheet-event"),
                    ("travel", ".st-slide.is-active .st-travel__actions .st-btn--gold", "sheet-travel"),
                    ("gallery", ".st-slide.is-active .st-qpill--accent", "sheet-gallery"),
                    ("rsvp", ".st-slide.is-active .st-finale__actions .st-btn--primary", "sheet-rsvp"),
                ]:
                    open_chapter(page, chapter)
                    time.sleep(0.4)
                    page.eval_on_selector(trigger, "el => el.click()")
                    page.wait_for_selector(".st-sheet")
                    time.sleep(0.6)
                    wait_images(page)
                    save(page, name, width, args.prefix)
                    page.keyboard.press("Escape")
                    time.sleep(0.4)

            if "page" in only:
                page.goto(url, wait_until="networkidle")
                page.click(".st-cover__elder")
                page.wait_for_selector(".st-page__names")
                time.sleep(0.6)
                page.evaluate("() => window.scrollTo(0, 0)")
                save(page, "elder-page", width, args.prefix)

            if errors:
                print(f"PAGE ERRORS ({width}):", *errors, sep="\n  ")
            ctx.close()
        browser.close()


if __name__ == "__main__":
    main()
