"""Issue review screenshots (one headless Chromium, sequential).

    uv run --with playwright --with pillow python src/originals/issue/pipeline/shots.py \
        --base http://127.0.0.1:5111 --widths 390,1440

Captures the magazine cover, Cover-to-Contents fold (In This Issue), and every editorial section
present on the page. Writes JPEGs (<= 200 KB) to originals/plan/shots/issue/.
"""

import argparse
import io
import os
import time

from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../.."))
OUT = os.path.join(ROOT, "originals/plan/shots/issue")


def save(page, name, width, prefix=""):
    from PIL import Image

    png = page.screenshot(type="png", full_page=False)
    img = Image.open(io.BytesIO(png)).convert("RGB")
    fname = f"{prefix}{width}-{name}.jpg"
    path = os.path.join(OUT, fname)
    for q in (86, 78, 70, 62, 54, 46):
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
          const imgs = [...document.querySelectorAll('img')].filter(i => {
            const r = i.getBoundingClientRect();
            return r.bottom > -200 && r.top < window.innerHeight + 300;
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


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", default="http://127.0.0.1:5111")
    ap.add_argument("--widths", default="390,1440")
    ap.add_argument("--query", default="g=sharma-family&lang=en")
    ap.add_argument("--prefix", default="")
    ap.add_argument(
        "--stops",
        default="cover,contents,story,interviews,schedule,countdown,travel,gallery,rsvp,colophon",
    )
    args = ap.parse_args()
    os.makedirs(OUT, exist_ok=True)
    stops = [s.strip() for s in args.stops.split(",") if s.strip()]

    url = f"{args.base}/o/issue" + (f"?{args.query}" if args.query else "")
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
            page.wait_for_selector(".is-cover__cta")
            wait_images(page)
            time.sleep(1.8)

            if "cover" in stops:
                save(page, "00-cover", width, args.prefix)

            # Click Open Issue to exercise the Cover-to-Contents fold
            if "contents" in stops:
                page.click(".is-cover__cta")
                time.sleep(1.3)
                wait_images(page)
                save(page, "01-contents", width, args.prefix)

            section_idx = 2
            for sid in stops:
                if sid in ("cover", "contents"):
                    continue
                loc = page.locator(f"#{sid}")
                if not loc.count():
                    continue
                loc.scroll_into_view_if_needed()
                for _ in range(2):
                    page.evaluate(
                        """(id) => {
                          const el = document.getElementById(id);
                          if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
                          window.scrollBy(0, -64);
                        }""",
                        sid,
                    )
                    time.sleep(0.25)
                time.sleep(0.65)
                wait_images(page)
                save(page, f"{section_idx:02d}-{sid}", width, args.prefix)
                section_idx += 1

            if errors:
                print(f"PAGE ERRORS ({width}):", *errors, sep="\n  ")
            ctx.close()
        browser.close()


if __name__ == "__main__":
    main()
