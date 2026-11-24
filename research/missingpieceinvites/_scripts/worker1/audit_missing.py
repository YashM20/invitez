import json
import re
from collections import defaultdict
from pathlib import Path

BASE = Path(r"D:\MyRepo\invitez\research\missingpieceinvites")
FS = BASE / "framer-source"
TPL_DIR = BASE / "templates"
SITE_DIR = BASE / "site"

SLUGS = [
    "ayodhya", "beach", "city", "city-2", "city-3", "laavan",
    "meenaya", "meenaya-2", "mountain", "raabta", "raabta-2",
    "savethedate-city2", "thalassa", "whimsical",
]

MEDIA_RE = re.compile(r'https://framerusercontent\.com/(?:images|assets)/[A-Za-z0-9._\-/%]+')
GSTATIC_RE = re.compile(r'https://fonts\.gstatic\.com/[A-Za-z0-9._\-/%]+')

def index_existing_local_assets():
    """Index every URL already downloaded anywhere under templates/ or site/."""
    # url (stripped) -> list of (owner_kind, owner, abs_path, entry)
    by_url = defaultdict(list)
    for manifest in BASE.rglob("assets-manifest.json"):
        if "assets-extra" in str(manifest):
            continue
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
                rel_m = manifest.relative_to(BASE).as_posix()
                by_url[u].append((rel_m, abs_p, item))
    return by_url

def main():
    existing = index_existing_local_assets()
    print(f"Total unique URLs already downloaded anywhere (templates/ + site/): {len(existing)}")

    # Map each file in framer-source/src/** to which template closures reference it
    file_to_tpls = defaultdict(set)
    for slug in SLUGS:
        sg = json.loads((TPL_DIR / slug / "rebuild" / "source-graph.json").read_text(encoding="utf-8"))
        for f in sg["files"]:
            file_to_tpls[f["file"]].add(slug)

    # Scan ALL files in framer-source/src/**
    all_fu_urls = defaultdict(set)      # url -> set of src rel paths
    all_gstatic_urls = defaultdict(set) # url -> set of src rel paths
    for p in sorted(FS.glob("src/**/*")):
        if not p.is_file():
            continue
        rel = p.relative_to(FS).as_posix()
        txt = p.read_text(encoding="utf-8", errors="replace")
        for u in MEDIA_RE.findall(txt):
            u = u.rstrip("\\\"',;)}]")
            all_fu_urls[u].add(rel)
        for u in GSTATIC_RE.findall(txt):
            u = u.rstrip("\\\"',;)}]")
            all_gstatic_urls[u].add(rel)

    # Also scan templates/<slug>/raw/demo.html <style data-framer-font-css> for font URLs
    demo_html_fonts = defaultdict(set)  # url -> set of slugs
    for slug in SLUGS:
        html = (TPL_DIR / slug / "raw" / "demo.html").read_text(encoding="utf-8", errors="replace")
        for block in re.findall(r'<style[^>]*data-framer-font-css[^>]*>(.*?)</style>', html, re.S):
            for u in GSTATIC_RE.findall(block) + MEDIA_RE.findall(block):
                u = u.rstrip("\\\"',;)}]")
                demo_html_fonts[u].add(slug)

    # Split framerusercontent URLs into fonts (.woff/.woff2) vs media
    fu_fonts = {u: refs for u, refs in all_fu_urls.items() if u.lower().endswith((".woff", ".woff2", ".ttf", ".otf"))}
    fu_media = {u: refs for u, refs in all_fu_urls.items() if u not in fu_fonts}

    missing_media_anywhere = sorted(u for u in fu_media if u not in existing)
    missing_fu_fonts_anywhere = sorted(u for u in fu_fonts if u not in existing)
    missing_gstatic_anywhere = sorted(u for u in (set(all_gstatic_urls) | {u for u in demo_html_fonts if "fonts.gstatic.com" in u}) if u not in existing)

    print(f"\n--- GLOBAL MISSING (not downloaded ANYWHERE in templates/ or site/) ---")
    print(f"Missing framerusercontent media: {len(missing_media_anywhere)}")
    for u in missing_media_anywhere:
        tpls = sorted({t for r in fu_media[u] for t in file_to_tpls[r]})
        print(f"  [tpls={tpls}] {u} (sample: {sorted(fu_media[u])[0]})")

    print(f"\nMissing framerusercontent fonts (.woff/.woff2): {len(missing_fu_fonts_anywhere)}")
    for u in missing_fu_fonts_anywhere:
        tpls = sorted({t for r in fu_fonts[u] for t in file_to_tpls[r]} | demo_html_fonts.get(u, set()))
        print(f"  [tpls={tpls}] {u}")

    print(f"\nMissing fonts.gstatic.com fonts: {len(missing_gstatic_anywhere)}")
    for u in missing_gstatic_anywhere:
        tpls = sorted({t for r in all_gstatic_urls.get(u, set()) for t in file_to_tpls[r]} | demo_html_fonts.get(u, set()))
        print(f"  [tpls={tpls}] {u}")

    # Also check per-template completeness (URLs in a template's source closure or demo.html font CSS that are NOT in that template's own assets-manifest.json)
    print(f"\n--- PER-TEMPLATE MISSING FROM OWN assets-manifest.json ---")
    for slug in SLUGS:
        mdata = json.loads((TPL_DIR / slug / "assets-manifest.json").read_text(encoding="utf-8"))
        own_urls = {item["url"].split("?")[0] for item in mdata if (TPL_DIR / slug / item["local_path"]).is_file()}
        sg = json.loads((TPL_DIR / slug / "rebuild" / "source-graph.json").read_text(encoding="utf-8"))
        closure_media = set()
        closure_fonts = set()
        for f in sg["files"]:
            txt = (FS / f["file"]).read_text(encoding="utf-8", errors="replace")
            for u in MEDIA_RE.findall(txt):
                u = u.rstrip("\\\"',;)}]")
                if u.lower().endswith((".woff", ".woff2", ".ttf", ".otf")):
                    closure_fonts.add(u)
                else:
                    closure_media.add(u)
            for u in GSTATIC_RE.findall(txt):
                closure_fonts.add(u.rstrip("\\\"',;)}]") )
        for u, sls in demo_html_fonts.items():
            if slug in sls:
                closure_fonts.add(u)
        miss_m = sorted(closure_media - own_urls)
        miss_f = sorted(closure_fonts - own_urls)
        print(f"  {slug:18s}: closure_media={len(closure_media):3d} (missing_own={len(miss_m):2d}), closure_fonts={len(closure_fonts):3d} (missing_own={len(miss_f):2d})")
        if miss_m:
            print(f"    missing media: {miss_m}")

if __name__ == "__main__":
    main()
