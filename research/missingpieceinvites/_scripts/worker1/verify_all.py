"""Final verification of all Worker 1 deliverables (B1, B2, B3, D1, D2, D3, D4, F1)."""
import json
import re
from pathlib import Path

BASE = Path(r"D:\MyRepo\invitez\research\missingpieceinvites")
FS = BASE / "framer-source"
TPL_DIR = BASE / "templates"

SLUGS = [
    "ayodhya", "beach", "city", "city-2", "city-3", "laavan",
    "meenaya", "meenaya-2", "mountain", "raabta", "raabta-2",
    "savethedate-city2", "thalassa", "whimsical",
]

MEDIA_RE = re.compile(r'https://framerusercontent\.com/(?:images|assets)/[A-Za-z0-9._\-/%]+')
GSTATIC_RE = re.compile(r'https://fonts\.gstatic\.com/[A-Za-z0-9._\-/%]+')


def main():
    issues = []

    # 1. Index ALL manifests across templates/, site/, and framer-source/assets-extra/
    all_local_urls = set()
    for m in BASE.rglob("assets-manifest.json"):
        data = json.loads(m.read_text(encoding="utf-8"))
        if not isinstance(data, list):
            continue
        for item in data:
            u = item.get("url", "").split("?")[0]
            lp = item.get("local_path", "")
            if u and lp and (m.parent / lp).is_file() and (m.parent / lp).stat().st_size > 0:
                all_local_urls.add(u)

    # 2. B1 + B2 global check: every framerusercontent/(images|assets) & fonts.gstatic.com in framer-source/src/**
    missing_global_media = []
    missing_global_fonts = []
    for p in sorted(FS.glob("src/**/*")):
        if not p.is_file():
            continue
        txt = p.read_text(encoding="utf-8", errors="replace")
        for u in MEDIA_RE.findall(txt):
            u = u.rstrip("\\\"',;)}]")
            if u not in all_local_urls:
                if u.lower().endswith((".woff", ".woff2", ".ttf", ".otf")):
                    missing_global_fonts.append(u)
                else:
                    missing_global_media.append(u)
        for u in GSTATIC_RE.findall(txt):
            u = u.rstrip("\\\"',;)}]")
            if u not in all_local_urls:
                missing_global_fonts.append(u)

    missing_global_media = sorted(set(missing_global_media))
    missing_global_fonts = sorted(set(missing_global_fonts))
    print(f"[B1/B2 Global] Missing media in src/**: {len(missing_global_media)} ({missing_global_media})")
    print(f"[B1/B2 Global] Missing fonts in src/**: {len(missing_global_fonts)} ({missing_global_fonts})")

    # 3. Per-template checks (B2 font-map, B3/D2 asset-map, D1 source-graph, D4 dedupe)
    for slug in SLUGS:
        troot = TPL_DIR / slug
        # source-graph.json + .md
        sg_json = troot / "rebuild" / "source-graph.json"
        sg_md = troot / "rebuild" / "source-graph.md"
        if not sg_json.is_file() or not sg_md.is_file():
            issues.append(f"{slug}: missing source-graph.json or .md")
        else:
            sg = json.loads(sg_json.read_text(encoding="utf-8"))
            if sg["summary"]["total_files"] < 10:
                issues.append(f"{slug}: unexpectedly small source-graph ({sg['summary']['total_files']})")

        # font-map.json
        fm_path = troot / "assets" / "fonts" / "font-map.json"
        if not fm_path.is_file():
            issues.append(f"{slug}: missing font-map.json")
        else:
            fm = json.loads(fm_path.read_text(encoding="utf-8"))
            for entry in fm:
                lp = entry.get("local_path")
                if not lp or not (troot / lp).is_file():
                    issues.append(f"{slug}: font-map missing local file for {entry.get('url')}")

        # asset-map.json
        am_path = troot / "rebuild" / "asset-map.json"
        if not am_path.is_file():
            issues.append(f"{slug}: missing asset-map.json")
        else:
            am = json.loads(am_path.read_text(encoding="utf-8"))
            if am["summary"]["missing_local_files"] != 0:
                issues.append(f"{slug}: asset-map has {am['summary']['missing_local_files']} missing files")
            if am["summary"]["images_smaller_than_declared"] != 0:
                issues.append(f"{slug}: asset-map has {am['summary']['images_smaller_than_declared']} smaller-than-declared images")
            for a in am["assets"]:
                lp = a.get("local_path")
                if not lp or not (troot / lp).is_file():
                    issues.append(f"{slug}: asset-map local_path missing on disk: {lp}")

        # assets-manifest.json all paths resolve on disk
        man = json.loads((troot / "assets-manifest.json").read_text(encoding="utf-8"))
        for entry in man:
            lp = entry.get("local_path", "")
            if not lp or not (troot / lp).resolve().is_file():
                issues.append(f"{slug}: assets-manifest broken local_path: {lp}")

        # D4: assets/other/js should be gone (no *.mjs, *.mjs.map, src/, js-index.json)
        js_dir = troot / "assets" / "other" / "js"
        if js_dir.exists():
            leftovers = list(js_dir.rglob("*"))
            if leftovers:
                issues.append(f"{slug}: assets/other/js still has {len(leftovers)} entries")

    # 4. D4 leftover doc references
    leftover_refs = []
    for p in sorted(TPL_DIR.rglob("*")):
        if p.is_file() and p.suffix.lower() in (".md", ".json"):
            txt = p.read_text(encoding="utf-8", errors="replace")
            if "assets/other/js" in txt or "assets\\other\\js" in txt:
                leftover_refs.append(p.relative_to(TPL_DIR).as_posix())
    print(f"[D4 Docs] Leftover 'assets/other/js' references under templates/: {len(leftover_refs)} ({leftover_refs})")
    if leftover_refs:
        issues.append(f"Leftover assets/other/js references in {leftover_refs}")

    # 5. D3 + F1 files exist
    for req in [
        FS / "SHARED_COMPONENTS.md",
        FS / "BUILD_FINGERPRINT.md",
        BASE / "_scripts" / "worker1" / "check_live.py",
    ]:
        if not req.is_file():
            issues.append(f"Missing required file: {req}")

    print(f"\nTOTAL VERIFICATION ISSUES: {len(issues)}")
    for iss in issues[:30]:
        print("  ISSUE:", iss)


if __name__ == "__main__":
    main()
