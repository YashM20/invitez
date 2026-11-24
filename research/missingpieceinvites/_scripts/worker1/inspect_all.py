import json
import re
from collections import Counter, defaultdict
from pathlib import Path

BASE = Path(r"D:\MyRepo\invitez\research\missingpieceinvites")
FS = BASE / "framer-source"
TPL_DIR = BASE / "templates"

SLUGS = [
    "ayodhya", "beach", "city", "city-2", "city-3", "laavan",
    "meenaya", "meenaya-2", "mountain", "raabta", "raabta-2",
    "savethedate-city2", "thalassa", "whimsical",
]

def main():
    files = sorted(p for p in FS.glob("src/**/*") if p.is_file())
    print(f"Total files in framer-source/src: {len(files)}")

    # Check non-framerusercontent paths
    non_fu = []
    for p in files:
        rel = p.relative_to(FS).as_posix()
        parts = rel.split("/")
        if len(parts) < 3 or parts[2] != "framerusercontent.com":
            non_fu.append(rel)
    print(f"Non-framerusercontent paths: {len(non_fu)}")
    for x in non_fu[:30]:
        print(" ", x)

    # Check import specifiers across all src files
    imp_re = re.compile(
        r'''(?:import|export)\s+(?:[^'"`;]*?\s+from\s+)?["']([^"']+)["']|import\s*\(\s*["']([^"']+)["']\s*\)'''
    )
    kinds = Counter()
    samples = defaultdict(set)
    for p in files:
        txt = p.read_text(encoding="utf-8", errors="replace")
        for m in imp_re.finditer(txt):
            spec = m.group(1) or m.group(2)
            if spec.startswith("https://framerusercontent.com/modules/"):
                k = "fu-modules"
            elif spec.startswith("#framer/local/"):
                k = "#framer/local/" + spec.split("/")[2]
            elif spec.startswith("."):
                k = "relative"
            elif spec.startswith("http"):
                k = "http-other"
            else:
                k = "pkg:" + spec
            kinds[k] += 1
            if len(samples[k]) < 5:
                samples[k].add(spec)

    print("\nImport specifier kinds:")
    for k, v in kinds.most_common():
        print(f"  {k}: {v} -> {sorted(samples[k])[:3]}")

    # Check all framerusercontent.com/(images|assets)/ URLs in framer-source/src/**
    media_re = re.compile(r'https://framerusercontent\.com/(?:images|assets)/[A-Za-z0-9._\-/%]+')
    font_gstatic_re = re.compile(r'https://fonts\.gstatic\.com/[A-Za-z0-9._\-/%]+')

    all_media_urls = defaultdict(set)
    all_gstatic_urls = defaultdict(set)
    for p in files:
        rel = p.relative_to(FS).as_posix()
        txt = p.read_text(encoding="utf-8", errors="replace")
        for u in media_re.findall(txt):
            u_clean = u.rstrip("\\\"',;)}]")
            all_media_urls[u_clean].add(rel)
        for u in font_gstatic_re.findall(txt):
            u_clean = u.rstrip("\\\"',;)}]")
            all_gstatic_urls[u_clean].add(rel)

    print(f"\nUnique framerusercontent.com/(images|assets) URLs in src/**: {len(all_media_urls)}")
    print(f"Unique fonts.gstatic.com URLs in src/**: {len(all_gstatic_urls)}")

    # Collect all URLs already in any templates/<slug>/assets-manifest.json
    downloaded_urls = defaultdict(list)
    existing_files_by_url = {}
    for slug in SLUGS:
        mpath = TPL_DIR / slug / "assets-manifest.json"
        if mpath.exists():
            data = json.loads(mpath.read_text(encoding="utf-8"))
            for item in data:
                u = item.get("url", "").split("?")[0]
                lp = TPL_DIR / slug / item.get("local_path", "")
                if lp.exists() and lp.is_file():
                    downloaded_urls[u].append((slug, item["local_path"]))
                    existing_files_by_url[u] = lp

    # Also check site/ if any assets exist there
    missing_media = sorted(u for u in all_media_urls if u not in downloaded_urls)
    missing_gstatic = sorted(u for u in all_gstatic_urls if u not in downloaded_urls)
    print(f"Missing media URLs (not in any template manifest): {len(missing_media)}")
    for u in missing_media:
        print(f"  MEDIA: {u} (refs: {len(all_media_urls[u])}, sample: {sorted(all_media_urls[u])[0]})")

    print(f"\nMissing fonts.gstatic.com URLs (not in any template manifest): {len(missing_gstatic)}")
    for u in missing_gstatic[:40]:
        print(f"  FONT: {u} (refs: {len(all_gstatic_urls[u])})")
    if len(missing_gstatic) > 40:
        print(f"  ... and {len(missing_gstatic) - 40} more")

    # Check doc references to assets/other/js under templates/
    ref_hits = []
    for p in TPL_DIR.rglob("*"):
        if p.is_file() and p.suffix.lower() in (".md", ".json"):
            if "assets\\other\\js" in str(p) or "assets/other/js" in p.as_posix():
                continue
            txt = p.read_text(encoding="utf-8", errors="replace")
            if "assets/other/js" in txt or "assets\\other\\js" in txt:
                cnt = txt.count("assets/other/js") + txt.count("assets\\other\\js")
                ref_hits.append((p.relative_to(TPL_DIR).as_posix(), cnt))
    print(f"\nDocs under templates/ referencing assets/other/js: {len(ref_hits)}")
    for path, cnt in ref_hits[:30]:
        print(f"  {path}: {cnt}")

if __name__ == "__main__":
    main()
