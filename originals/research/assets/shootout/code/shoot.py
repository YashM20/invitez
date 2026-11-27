"""Screenshots + mirror-wave perf for the code-drawn Rann pilot. One headless Chromium, pages run sequentially.

Run (from the repo root):
  uv run --with playwright --with pillow python originals/research/assets/shootout/code/shoot.py

Writes shots/*.png|jpg (each <= 300 KB) and perf.json next to this file.
"""

import io
import json
import pathlib
import statistics

from PIL import Image
from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).resolve().parent
SHOTS = HERE / "shots"
DEMO = (HERE / "demo.html").as_uri()
SHEET = (HERE / "sheet.html").as_uri()
LIMIT = 300 * 1024

# rAF recorder installed before any page script: every frame timestamp from navigation on
RECORDER = """
window.__frames = [];
(function tick(t){ window.__frames.push(t); requestAnimationFrame(tick); })(performance.now());
"""

CATS = [
    "devtools.timeline",
    "disabled-by-default-devtools.timeline",
    "disabled-by-default-devtools.timeline.frame",
]


def save(png: bytes, name: str) -> str:
    """Keep PNG if it fits the budget, else the best JPEG quality that does."""
    if len(png) <= LIMIT:
        (SHOTS / f"{name}.png").write_bytes(png)
        return f"{name}.png ({len(png) // 1024} KB)"
    im = Image.open(io.BytesIO(png)).convert("RGB")
    for q in (90, 86, 82, 78, 74, 70, 64, 58):
        buf = io.BytesIO()
        im.save(buf, "JPEG", quality=q, optimize=True, progressive=True)
        if buf.tell() <= LIMIT:
            (SHOTS / f"{name}.jpg").write_bytes(buf.getvalue())
            return f"{name}.jpg (q{q}, {buf.tell() // 1024} KB)"
    raise SystemExit(f"{name}: cannot fit {LIMIT} bytes")


def stats(deltas):
    if not deltas:
        raise SystemExit("no frames recorded")
    s = sorted(deltas)
    p95 = s[min(len(s) - 1, int(len(s) * 0.95))]
    dropped = sum(max(0, round(d / 16.667) - 1) for d in deltas)
    return {
        "frames": len(deltas),
        "mean_ms": round(statistics.mean(deltas), 2),
        "p50_ms": round(statistics.median(deltas), 2),
        "p95_ms": round(p95, 2),
        "max_ms": round(max(deltas), 2),
        "over_20ms": sum(1 for d in deltas if d > 20),
        "dropped_est": dropped,
    }


def trace_counts(raw: bytes, label: str):
    """Count main-thread rendering work between the console.timeStamp markers <label>-start / <label>-end."""
    ev = json.loads(raw)
    ev = ev["traceEvents"] if isinstance(ev, dict) else ev
    marks = {}
    for e in ev:
        if e.get("name") == "TimeStamp":
            msg = e.get("args", {}).get("data", {}).get("message")
            if msg in (f"{label}-start", f"{label}-end"):
                marks[msg] = e["ts"]
    if len(marks) != 2:
        raise SystemExit(f"trace markers missing for {label}: {marks}")
    t0, t1 = marks[f"{label}-start"], marks[f"{label}-end"]
    names = ["Paint", "PaintImage", "Layout", "UpdateLayoutTree", "RecalculateStyles", "Layerize", "UpdateLayer", "CompositeLayers", "RasterTask"]
    out = {n: {"count": 0, "ms": 0.0} for n in names}
    for e in ev:
        n = e.get("name")
        if n in out and t0 <= e.get("ts", 0) <= t1 and e.get("ph") in ("X", "B", "I", "i"):
            out[n]["count"] += 1
            out[n]["ms"] += e.get("dur", 0) / 1000
    out = {k: {"count": v["count"], "ms": round(v["ms"], 2)} for k, v in out.items() if v["count"]}
    out["window_ms"] = round((t1 - t0) / 1000, 1)
    return out


def run_case(browser, width, height, dpr, cpu, shots, tag):
    ctx = browser.new_context(viewport={"width": width, "height": height}, device_scale_factor=dpr)
    ctx.add_init_script(RECORDER)
    pg = ctx.new_page()
    errors = []
    pg.on("pageerror", lambda e: errors.append(str(e)))
    pg.on("console", lambda m: m.type == "error" and errors.append(m.text))
    cdp = ctx.new_cdp_session(pg)
    cdp.send("Emulation.setCPUThrottlingRate", {"rate": cpu})
    pg.goto(DEMO)
    pg.evaluate("window.__rann.ready")
    intro = pg.evaluate("(() => { const f = window.__frames; return f.slice(1).map((t, i) => t - f[i]); })()")
    if shots:
        out = [save(pg.screenshot(), f"hero-{width}")]
        if width == 390:
            pg.goto(DEMO)
            pg.wait_for_timeout(2300)
            out.append(save(pg.screenshot(), "hero-390-intro"))
            pg.evaluate("window.__rann.ready")
    else:
        out = []
    # mirror wave, traced
    pg.wait_for_timeout(500)
    browser.start_tracing(page=pg, categories=CATS)
    wave = pg.evaluate(
        """async () => {
          const f0 = window.__frames.length;
          console.timeStamp('wave-start');
          await window.__rann.wave();
          console.timeStamp('wave-end');
          const f = window.__frames.slice(f0);
          return f.slice(1).map((t, i) => t - f[i]);
        }"""
    )
    # idle baseline of the same length (sway, halo breathing, shimmer drift, random glints)
    idle = pg.evaluate(
        """async () => {
          const f0 = window.__frames.length;
          console.timeStamp('idle-start');
          await new Promise(r => setTimeout(r, 3600));
          console.timeStamp('idle-end');
          const f = window.__frames.slice(f0);
          return f.slice(1).map((t, i) => t - f[i]);
        }"""
    )
    raw = browser.stop_tracing()
    if shots:
        pg.evaluate("window.__rann.wave()")
        pg.wait_for_timeout(420)
        out.append(save(pg.screenshot(), f"hero-{width}-wave"))
    mirrors = pg.evaluate("window.__rann.mirrors")
    ctx.close()
    if errors:
        raise SystemExit(f"page errors: {errors}")
    return {
        "renderer": tag,
        "viewport": f"{width}x{height}@{dpr}x",
        "cpu_throttle": cpu,
        "mirrors": mirrors,
        "intro_frames": stats(intro),
        "wave_frames": stats(wave),
        "wave_trace": trace_counts(raw, "wave"),
        "idle_frames": stats(idle),
        "idle_trace": trace_counts(raw, "idle"),
    }, out


def gpu_name(browser):
    pg = browser.new_page()
    name = pg.evaluate(
        "(() => { const c = document.createElement('canvas').getContext('webgl'); if (!c) return 'no webgl';"
        " const e = c.getExtension('WEBGL_debug_renderer_info'); return e ? c.getParameter(e.UNMASKED_RENDERER_WEBGL) : '?'; })()"
    )
    pg.close()
    return name


def main():
    SHOTS.mkdir(exist_ok=True)
    results, files = [], []
    with sync_playwright() as p:
        # 1) GPU-composited headless Chromium (full build, D3D11 via ANGLE on this machine's Intel HD 520)
        browser = p.chromium.launch(channel="chromium", args=["--enable-gpu", "--ignore-gpu-blocklist", "--use-angle=d3d11"])
        renderer = gpu_name(browser)
        results.append(run_case(browser, 390, 844, 2, 1, True, renderer))
        results.append(run_case(browser, 390, 844, 2, 4, False, renderer))
        results.append(run_case(browser, 1440, 900, 1, 1, True, renderer))
        ctx = browser.new_context(viewport={"width": 1480, "height": 900})
        pg = ctx.new_page()
        pg.goto(SHEET)
        pg.wait_for_timeout(3500)
        files.append(save(pg.screenshot(full_page=True), "elements-1440"))
        ctx.close()
        browser.close()
        # 2) worst case: the default headless shell, software compositing (SwiftShader)
        browser = p.chromium.launch()
        results.append(run_case(browser, 390, 844, 2, 1, False, gpu_name(browser)))
        browser.close()
    perf = [r for r, _ in results]
    for _, f in results:
        files.extend(f)
    (HERE / "perf.json").write_text(json.dumps({"cases": perf}, indent=2), encoding="utf-8")
    print("\n".join(files))
    print(json.dumps(perf, indent=1))


if __name__ == "__main__":
    main()
