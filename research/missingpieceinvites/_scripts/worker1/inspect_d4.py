import hashlib
import json
import re
from collections import defaultdict
from pathlib import Path

BASE = Path(r"D:\MyRepo\invitez\research\missingpieceinvites")
FS = BASE / "framer-source"
TPL_DIR = BASE / "templates"

SLUGS = [
    "ayodhya", "beach", "city", "city-2", "city-3", "laavan",
    "meenaya", "meenaya-2", "mountain", "raabta", "raabta-2",
    "savethedate-city2", "thalassa", "whimsical",
]

def sha256_file(p: Path) -> str:
    h = hashlib.sha256()
    with p.open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()

def main():
    # 1. Hash framer-source files
    fs_hashes = {}
    for p in FS.rglob("*"):
        if not p.is_file():
            continue
        rel = p.relative_to(FS).as_posix()
        # Exclude worker2 runtime/ or our own docs
        if rel.startswith("runtime/") or rel.startswith("assets-extra/"):
            continue
        fs_hashes[rel] = (p.stat().st_size, sha256_file(p))
    print(f"Hashed {len(fs_hashes)} files in framer-source/")

    # 2. Verify every template's assets/other/js/
    total_bytes = 0
    total_files = 0
    mismatches = []
    extras = []
    for slug in SLUGS:
        js_dir = TPL_DIR / slug / "assets" / "other" / "js"
        if not js_dir.exists():
            print(f"  {slug}: NO assets/other/js/")
            continue
        cnt = 0
        b = 0
        mm = 0
        ex = 0
        for p in js_dir.rglob("*"):
            if not p.is_file():
                continue
            rel = p.relative_to(js_dir).as_posix()
            sz = p.stat().st_size
            cnt += 1
            b += sz
            if rel not in fs_hashes:
                ex += 1
                extras.append((slug, rel, sz))
            else:
                fs_sz, fs_h = fs_hashes[rel]
                if sz != fs_sz or sha256_file(p) != fs_h:
                    mm += 1
                    mismatches.append((slug, rel, sz, fs_sz))
        total_files += cnt
        total_bytes += b
        print(f"  {slug:18s}: files={cnt:4d}, bytes={b:10,d} ({b/1048576:5.2f} MB), mismatches={mm}, extras={ex}")

    print(f"TOTAL across 14 templates: {total_files} files, {total_bytes:,d} bytes ({total_bytes/1048576:.2f} MB)")
    if mismatches:
        print(f"MISMATCHES ({len(mismatches)}):")
        for x in mismatches[:20]:
            print(" ", x)
    if extras:
        print(f"EXTRAS not in framer-source ({len(extras)}):")
        for x in extras[:20]:
            print(" ", x)

    # 3. Sample every distinct pattern of assets/other/js reference in docs under templates/
    pat = re.compile(r'[^\s"\'`<>()]*assets[/\\]other[/\\]js[^\s"\'`<>()]*')
    by_file_type = defaultdict(list)
    for p in sorted(TPL_DIR.rglob("*")):
        if not p.is_file() or p.suffix.lower() not in (".md", ".json"):
            continue
        if "assets/other/js" in p.as_posix():
            continue
        txt = p.read_text(encoding="utf-8", errors="replace")
        matches = pat.findall(txt)
        if matches:
            rel = p.relative_to(TPL_DIR).as_posix()
            by_file_type[p.name].append((rel, len(matches), matches[:2]))

    print("\nReference patterns by filename:")
    for fname, entries in sorted(by_file_type.items()):
        print(f"  {fname} ({len(entries)} files, e.g. {entries[0][0]}): samples = {entries[0][2]}")

if __name__ == "__main__":
    main()
