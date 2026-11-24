"""B1 + B2: Download all missing framerusercontent.com media/fonts and fonts.gstatic.com fonts.

- Sequential polite HTTP requests (~0.4s delay, browser User-Agent)
- Template-referenced files -> templates/<slug>/assets/<type>/ + append to assets-manifest.json
- Non-template files -> framer-source/assets-extra/<type>/ + framer-source/assets-extra/assets-manifest.json
- Also copies already-captured files from other templates/site/ when needed to make every template closure 100% local.
"""
import json
import re
import shutil
import time
from collections import defaultdict
from pathlib import Path
from urllib.parse import urlparse

import requests

BASE = Path(r"D:\MyRepo\invitez\research\missingpieceinvites")
FS = BASE / "framer-source"
TPL_DIR = BASE / "templates"
EXTRA_DIR = FS / "assets-extra"

SLUGS = [
    "ayodhya", "beach", "city", "city-2", "city-3", "laavan",
    "meenaya", "meenaya-2", "mountain", "raabta", "raabta-2",
    "savethedate-city2", "thalassa", "whimsical",
]

MEDIA_RE = re.compile(r'https://framerusercontent\.com/(?:images|assets)/[A-Za-z0-9._\-/%]+')
GSTATIC_RE = re.compile(r'https://fonts\.gstatic\.com/[A-Za-z0-9._\-/%]+')

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
        "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
    ),
    "Accept": "*/*",
    "Accept-Language": "en-US,en;q=0.9",
    "Referer": "https://www.missingpieceinvites.com/",
}


def classify_type(url: str, content_type: str = "") -> str:
    path = urlparse(url).path.lower()
    if path.endswith((".woff", ".woff2", ".ttf", ".otf")) or "fonts.gstatic.com" in url:
        return "fonts"
    if path.endswith((".mp4", ".webm", ".mov")) or content_type.startswith("video/"):
        return "video"
    if path.endswith((".mp3", ".wav", ".ogg", ".m4a")) or content_type.startswith("audio/"):
        return "audio"
    if path.endswith((".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg", ".avif", ".ico")) or content_type.startswith("image/"):
        return "images"
    return "other"


def local_filename_for_url(url: str) -> str:
    parsed = urlparse(url)
    if parsed.netloc == "fonts.gstatic.com":
        p = parsed.path.lstrip("/")
        if p.startswith("s/"):
            p = p[2:]
        return "fonts_gstatic_com__" + p.replace("/", "_")
    return Path(parsed.path).name


def index_existing_local_assets():
    by_url = {}
    for manifest in BASE.rglob("assets-manifest.json"):
        try:
            data = json.loads(manifest.read_text(encoding="utf-8"))
        except Exception:
            continue
        if not isinstance(data, list):
            continue
        for item in data:
            u = item.get("url", "").split("?")[0]
            lp = item.get("local_path", "")
            if not u or not lp:
                continue
            abs_p = (manifest.parent / lp).resolve()
            if abs_p.is_file() and abs_p.stat().st_size > 0:
                if u not in by_url:
                    by_url[u] = (abs_p, item.get("content_type") or "")
    return by_url


def append_manifest_entry(manifest_path: Path, entry: dict):
    if manifest_path.exists():
        data = json.loads(manifest_path.read_text(encoding="utf-8"))
    else:
        data = []
    # Dedupe by stripped URL
    existing_urls = {item.get("url", "").split("?")[0] for item in data}
    if entry["url"].split("?")[0] not in existing_urls:
        data.append(entry)
        manifest_path.write_text(json.dumps(data, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
        return True
    return False


def main():
    existing = index_existing_local_assets()
    print(f"Indexed {len(existing)} already-downloaded unique URLs across repo.")

    # Map each source file -> referencing template slugs (from D1 source-graph.json)
    file_to_tpls = defaultdict(set)
    tpl_closure_urls = defaultdict(set)
    for slug in SLUGS:
        sg = json.loads((TPL_DIR / slug / "rebuild" / "source-graph.json").read_text(encoding="utf-8"))
        for f in sg["files"]:
            file_to_tpls[f["file"]].add(slug)
            txt = (FS / f["file"]).read_text(encoding="utf-8", errors="replace")
            for u in MEDIA_RE.findall(txt) + GSTATIC_RE.findall(txt):
                tpl_closure_urls[slug].add(u.rstrip("\\\"',;)}]"))
        # Also include fonts from raw/demo.html <style data-framer-font-css>
        html = (TPL_DIR / slug / "raw" / "demo.html").read_text(encoding="utf-8", errors="replace")
        for block in re.findall(r'<style[^>]*data-framer-font-css[^>]*>(.*?)</style>', html, re.S):
            for u in GSTATIC_RE.findall(block) + MEDIA_RE.findall(block):
                tpl_closure_urls[slug].add(u.rstrip("\\\"',;)}]"))

    # Scan ALL files under framer-source/src/** for every framerusercontent media/font + gstatic font
    all_src_urls = defaultdict(set)  # url -> set of src rel paths
    for p in sorted(FS.glob("src/**/*")):
        if not p.is_file():
            continue
        rel = p.relative_to(FS).as_posix()
        txt = p.read_text(encoding="utf-8", errors="replace")
        for u in MEDIA_RE.findall(txt) + GSTATIC_RE.findall(txt):
            all_src_urls[u.rstrip("\\\"',;)}]")].add(rel)

    # Union of all URLs we want local: every URL in src/** + every font in demo.html
    all_needed_urls = set(all_src_urls.keys())
    for slug, urls in tpl_closure_urls.items():
        all_needed_urls.update(urls)

    # Determine which templates need each URL
    url_to_tpls = defaultdict(set)
    for slug, urls in tpl_closure_urls.items():
        for u in urls:
            url_to_tpls[u].add(slug)

    # Step 1: Download every URL not present anywhere on disk
    to_download = sorted(u for u in all_needed_urls if u not in existing)
    print(f"URLs missing everywhere (to download via HTTP): {len(to_download)}")

    downloaded_cache = {}  # url -> (bytes_data, content_type)
    failures = []
    session = requests.Session()
    session.headers.update(HEADERS)

    for i, url in enumerate(to_download, 1):
        try:
            resp = session.get(url, timeout=30)
            if resp.status_code == 200 and len(resp.content) > 0:
                ct = resp.headers.get("Content-Type", "").split(";")[0].strip()
                downloaded_cache[url] = (resp.content, ct)
                print(f"  [{i:2d}/{len(to_download)}] OK   {len(resp.content):10,d} B  {ct:20s}  {url}")
            else:
                failures.append({"url": url, "status": resp.status_code, "error": f"HTTP {resp.status_code}, {len(resp.content)} bytes"})
                print(f"  [{i:2d}/{len(to_download)}] FAIL HTTP {resp.status_code}  {url}")
        except Exception as exc:
            failures.append({"url": url, "status": None, "error": str(exc)})
            print(f"  [{i:2d}/{len(to_download)}] ERR  {exc}  {url}")
        if i < len(to_download):
            time.sleep(0.4)

    # Step 2: Save downloaded files into templates or framer-source/assets-extra/
    saved_to_templates = 0
    saved_to_extra = 0
    extra_manifest_path = EXTRA_DIR / "assets-manifest.json"

    for url, (content, ct) in downloaded_cache.items():
        atype = classify_type(url, ct)
        fname = local_filename_for_url(url)
        tpls = sorted(url_to_tpls.get(url, set()))
        src_refs = sorted(all_src_urls.get(url, set()))

        if tpls:
            for slug in tpls:
                dest_dir = TPL_DIR / slug / "assets" / atype
                dest_dir.mkdir(parents=True, exist_ok=True)
                dest_file = dest_dir / fname
                dest_file.write_bytes(content)
                rel_local = f"assets/{atype}/{fname}"
                entry = {
                    "url": url,
                    "local_path": rel_local,
                    "type": atype,
                    "bytes": len(content),
                    "content_type": ct or None,
                    "used_on": "demo",
                    "context": f"source-closure download ({Path(src_refs[0]).name if src_refs else 'demo.html'})",
                }
                append_manifest_entry(TPL_DIR / slug / "assets-manifest.json", entry)
                saved_to_templates += 1
        else:
            dest_dir = EXTRA_DIR / atype
            dest_dir.mkdir(parents=True, exist_ok=True)
            dest_file = dest_dir / fname
            dest_file.write_bytes(content)
            rel_local = f"{atype}/{fname}"
            entry = {
                "url": url,
                "local_path": rel_local,
                "type": atype,
                "bytes": len(content),
                "content_type": ct or None,
                "used_on": "non-template",
                "context": f"non-template source ref ({src_refs[0] if src_refs else 'unknown'})",
            }
            append_manifest_entry(extra_manifest_path, entry)
            saved_to_extra += 1

    # Step 3: Ensure every template has ALL its closure URLs in its own assets/ + assets-manifest.json
    # (for URLs that already existed in site/ or another template)
    copied_local = 0
    for slug in SLUGS:
        mpath = TPL_DIR / slug / "assets-manifest.json"
        mdata = json.loads(mpath.read_text(encoding="utf-8"))
        own_urls = {item["url"].split("?")[0] for item in mdata if (TPL_DIR / slug / item["local_path"]).is_file()}
        for url in sorted(tpl_closure_urls[slug]):
            if url in own_urls:
                continue
            if url in existing:
                src_abs, ct = existing[url]
                atype = classify_type(url, ct)
                fname = local_filename_for_url(url)
                dest_dir = TPL_DIR / slug / "assets" / atype
                dest_dir.mkdir(parents=True, exist_ok=True)
                dest_file = dest_dir / fname
                if not dest_file.exists():
                    shutil.copy2(src_abs, dest_file)
                rel_local = f"assets/{atype}/{fname}"
                entry = {
                    "url": url,
                    "local_path": rel_local,
                    "type": atype,
                    "bytes": dest_file.stat().st_size,
                    "content_type": ct or None,
                    "used_on": "demo",
                    "context": "source-closure (copied from existing local capture)",
                }
                if append_manifest_entry(mpath, entry):
                    copied_local += 1

    summary = {
        "attempted_downloads": len(to_download),
        "succeeded_downloads": len(downloaded_cache),
        "failed_downloads": failures,
        "template_manifest_entries_from_download": saved_to_templates,
        "extra_files_saved": saved_to_extra,
        "copied_from_existing_captures": copied_local,
    }
    report_path = BASE / "_scripts" / "worker1" / "download_report.json"
    report_path.write_text(json.dumps(summary, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    print("\n=== B1 + B2 DOWNLOAD SUMMARY ===")
    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
