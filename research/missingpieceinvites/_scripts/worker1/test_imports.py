import json
import re
from collections import Counter, defaultdict
from pathlib import Path

BASE = Path(r"D:\MyRepo\invitez\research\missingpieceinvites")
FS = BASE / "framer-source"

# Robust ES module import/export-from regex (handles minified code with no spaces)
IMPORT_RE = re.compile(
    r'''(?:^|[;\n\r{}()\]])\s*(?:import|export)\s*(?:(?:\*\s*as\s+[A-Za-z_$][\w$]*|\{[^}]*\}|[A-Za-z_$][\w$]*(?:\s*,\s*(?:\{[^}]*\}|\*\s*as\s+[A-Za-z_$][\w$]*))?)\s*from\s*)?["']([^"']+)["']'''
    r'''|import\s*\(\s*["']([^"']+)["']\s*\)'''
)
# Also match `from"..."` or `from'...'` broadly to be 100% sure we don't miss anything
FROM_RE = re.compile(r'''\bfrom\s*["']([^"']+)["']''')

def main():
    files = sorted(p for p in FS.glob("src/**/*") if p.is_file())

    # Build index of all files under src/
    # Path format: src/<chunk>/framerusercontent.com/modules/<mod_id>/<ver>/<file>.js
    # Or src/<chunk>/<other...>
    by_mod_ver_name = defaultdict(list)
    by_mod_name = defaultdict(list)
    by_filename = defaultdict(list)
    by_stem = defaultdict(list)
    by_chunk = defaultdict(list)

    for p in files:
        rel = p.relative_to(FS).as_posix()
        parts = rel.split("/")
        chunk = parts[1]
        by_chunk[chunk].append(rel)
        by_filename[p.name].append(rel)
        by_stem[p.stem].append(rel)
        if len(parts) >= 7 and parts[2] == "framerusercontent.com" and parts[3] == "modules":
            mod_id, ver = parts[4], parts[5]
            name = "/".join(parts[6:])
            by_mod_ver_name[(mod_id, ver, name)].append(rel)
            by_mod_name[(mod_id, name)].append(rel)

    # Extract all imports from all 381 files
    all_specs = Counter()
    spec_samples = {}
    for p in files:
        txt = p.read_text(encoding="utf-8", errors="replace")
        found = set()
        for m in IMPORT_RE.finditer(txt):
            s = m.group(1) or m.group(2)
            if s:
                found.add(s)
        for m in FROM_RE.finditer(txt):
            s = m.group(1)
            # filter out false positives in strings like "from '...'"
            if s.startswith(("https://", "http://", "#framer/", ".", "react", "framer", "lenis", "@motionone", "vaul")):
                found.add(s)
        for s in found:
            all_specs[s] += 1
            spec_samples.setdefault(s, p.relative_to(FS).as_posix())

    # Categorize
    cats = Counter()
    cat_examples = defaultdict(list)
    for s, cnt in all_specs.items():
        if s.startswith("https://framerusercontent.com/modules/"):
            cat = "fu-modules"
        elif s.startswith("#framer/local/"):
            cat = "#framer/local/" + s.split("/")[2]
        elif s.startswith("."):
            cat = "relative"
        elif s.startswith("http"):
            cat = "http-other"
        else:
            cat = "pkg:" + s
        cats[cat] += 1
        if len(cat_examples[cat]) < 6:
            cat_examples[cat].append(s)

    print("Unique specifiers by category:")
    for c, n in cats.most_common():
        print(f"  {c}: {n} unique (examples: {cat_examples[c][:3]})")

    # Test resolving all specs from the 14 demo templates
    routes = json.loads((FS / "routes.json").read_text(encoding="utf-8"))
    demo_routes = [r for r in routes if r["path"].startswith("/demos/")]
    print(f"\nDemo routes found: {len(demo_routes)}")

    # Check how each #framer/local/* resolves
    local_specs = [s for s in all_specs if s.startswith("#framer/local/")]
    print(f"\nTesting {len(local_specs)} unique #framer/local/* specifiers:")
    unresolved_local = []
    for s in sorted(local_specs):
        parts = s.split("/")
        # e.g. #framer/local/canvasComponent/KHQgVYK_f/KHQgVYK_f.js
        kind = parts[2]
        comp_id = parts[3] if len(parts) > 3 else ""
        fname = parts[-1]
        matches = by_filename.get(fname, []) or by_stem.get(comp_id, [])
        if not matches:
            unresolved_local.append((s, spec_samples[s]))
    print(f"  Unresolved #framer/local/* across ALL 381 files: {len(unresolved_local)}")
    for s, src in unresolved_local[:20]:
        print(f"    UNRESOLVED: {s} (in {src})")

    # Check site/ assets
    site_assets = list((BASE / "site").rglob("*")) if (BASE / "site").exists() else []
    print(f"\nFiles under site/: {sum(1 for p in site_assets if p.is_file())}")
    # Check what asset manifests exist under site/
    for m in BASE.rglob("*manifest*.json"):
        print("  manifest:", m.relative_to(BASE).as_posix())

if __name__ == "__main__":
    main()
