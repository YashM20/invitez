"""D4: Verify byte-identity, rewrite template doc references, and delete duplicate assets/other/js/ copies.

Run with --dry-run to preview, or --execute to rewrite docs and delete verified duplicates.
"""
import argparse
import hashlib
import json
import shutil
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


def json_index_equal(p1: Path, p2: Path) -> bool:
    try:
        a = json.loads(p1.read_text(encoding="utf-8"))
        b = json.loads(p2.read_text(encoding="utf-8"))
        if isinstance(a, list) and isinstance(b, list):
            return sorted(a, key=lambda x: x.get("file", "")) == sorted(b, key=lambda x: x.get("file", ""))
        return a == b
    except Exception:
        return False


def rewrite_doc_references(execute: bool) -> dict:
    updated_files = []
    total_replacements = 0

    for p in sorted(TPL_DIR.rglob("*")):
        if not p.is_file() or p.suffix.lower() not in (".md", ".json"):
            continue
        if "assets/other/js" in p.as_posix():
            continue

        orig = p.read_text(encoding="utf-8", errors="replace")
        if "assets/other/js" not in orig and "assets\\other\\js" not in orig and "other/js" not in orig:
            continue

        rel = p.relative_to(TPL_DIR).as_posix()
        depth = len(Path(rel).parts) - 1  # 0 = templates/_*.md, 1 = templates/<slug>/*, 2 = templates/<slug>/rebuild/*

        txt = orig
        if depth == 0:
            # templates/_groupA_summary.md, _groupB_summary.md, _schema.md
            txt = txt.replace("assets/other/js/", "../framer-source/")
            txt = txt.replace("assets\\other\\js\\", "../framer-source/")
            txt = txt.replace("assets/{images,audio,fonts,other/js}", "assets/{images,audio,fonts}` (Framer JS consolidated in `../framer-source/")
            # Fix double backtick if created
            txt = txt.replace("`assets/{images,audio,fonts}` (Framer JS consolidated in `../framer-source/`", "`assets/{images,audio,fonts}` (Framer JS consolidated in `../framer-source/`)")
        elif depth == 1:
            # templates/<slug>/analysis.md, templates/<slug>/assets-manifest.json
            txt = txt.replace("assets/other/js/", "../../framer-source/")
            txt = txt.replace("assets\\other\\js\\", "../../framer-source/")
        else:
            # templates/<slug>/rebuild/*
            txt = txt.replace("../assets/other/js/", "../../../framer-source/")
            txt = txt.replace("..\\assets\\other\\js\\", "../../../framer-source/")
            txt = txt.replace("assets/other/js/", "../../framer-source/")
            txt = txt.replace("assets\\other\\js\\", "../../framer-source/")

        if txt != orig:
            # Count replacements roughly by diff of occurrences
            old_cnt = orig.count("assets/other/js") + orig.count("assets\\other\\js") + orig.count("other/js")
            new_cnt = txt.count("assets/other/js") + txt.count("assets\\other\\js")
            if p.suffix.lower() == ".json":
                # Validate valid JSON before writing
                json.loads(txt)
            if execute:
                p.write_text(txt, encoding="utf-8")
            updated_files.append({
                "file": rel,
                "remaining_refs": new_cnt,
            })
            total_replacements += max(1, old_cnt - new_cnt)

    return {
        "files_updated": len(updated_files),
        "approx_replacements": total_replacements,
        "details": updated_files,
    }


def verify_and_delete(execute: bool) -> dict:
    # Hash canonical framer-source files
    fs_hashes = {}
    for p in FS.rglob("*"):
        if not p.is_file():
            continue
        rel = p.relative_to(FS).as_posix()
        if rel.startswith(("runtime/", "assets-extra/")):
            continue
        fs_hashes[rel] = (p.stat().st_size, sha256_file(p))

    verified_files = 0
    verified_bytes = 0
    deleted_files = 0
    deleted_bytes = 0
    unverified = []
    per_template = {}

    for slug in SLUGS:
        js_dir = TPL_DIR / slug / "assets" / "other" / "js"
        if not js_dir.exists():
            per_template[slug] = {"status": "already_absent", "files": 0, "bytes": 0}
            continue

        tpl_files = []
        tpl_bytes = 0
        tpl_bad = []
        for p in sorted(js_dir.rglob("*")):
            if not p.is_file():
                continue
            rel = p.relative_to(js_dir).as_posix()
            sz = p.stat().st_size
            # Check allowed target categories: *.mjs, *.mjs.map, src/*, js-index.json
            allowed = (
                rel == "js-index.json"
                or rel.startswith("src/")
                or rel.endswith(".mjs")
                or rel.endswith(".mjs.map")
            )
            if not allowed:
                tpl_bad.append((rel, "unexpected file type"))
                continue
            if rel not in fs_hashes:
                tpl_bad.append((rel, "missing in framer-source"))
                continue
            fs_sz, fs_h = fs_hashes[rel]
            if sz == fs_sz and sha256_file(p) == fs_h:
                tpl_files.append((p, sz))
                tpl_bytes += sz
            elif rel == "js-index.json" and json_index_equal(p, FS / rel):
                tpl_files.append((p, sz))
                tpl_bytes += sz
            else:
                tpl_bad.append((rel, "hash mismatch"))

        if tpl_bad:
            unverified.extend([(slug, r, reason) for r, reason in tpl_bad])
            per_template[slug] = {"status": "ABORTED_MISMATCH", "bad": tpl_bad}
            continue

        verified_files += len(tpl_files)
        verified_bytes += tpl_bytes

        if execute:
            # Delete *.mjs, *.mjs.map, js-index.json, and src/
            for child in list(js_dir.iterdir()):
                if child.is_dir() and child.name == "src":
                    shutil.rmtree(child)
                elif child.is_file() and (
                    child.name == "js-index.json"
                    or child.name.endswith(".mjs")
                    or child.name.endswith(".mjs.map")
                ):
                    child.unlink()
            # Remove js/ directory if empty
            if not any(js_dir.iterdir()):
                js_dir.rmdir()
            deleted_files += len(tpl_files)
            deleted_bytes += tpl_bytes

        per_template[slug] = {
            "status": "deleted" if execute else "verified_ready",
            "files": len(tpl_files),
            "bytes": tpl_bytes,
        }

    return {
        "verified_files": verified_files,
        "verified_bytes": verified_bytes,
        "deleted_files": deleted_files,
        "deleted_bytes": deleted_bytes,
        "deleted_mb": round(deleted_bytes / 1048576, 2),
        "unverified": unverified,
        "per_template": per_template,
    }


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--execute", action="store_true", help="Actually rewrite docs and delete verified duplicate JS files")
    args = parser.parse_args()

    print(f"=== D4 DEDUPLICATION (mode={'EXECUTE' if args.execute else 'DRY-RUN'}) ===")
    doc_res = rewrite_doc_references(args.execute)
    print(f"Doc references: {doc_res['files_updated']} files updated (~{doc_res['approx_replacements']} refs)")
    leftover = [d for d in doc_res["details"] if d["remaining_refs"] > 0]
    if leftover:
        print(f"  WARNING: {len(leftover)} files still have refs: {leftover}")

    del_res = verify_and_delete(args.execute)
    print(f"Verified files: {del_res['verified_files']} ({del_res['verified_bytes']:,d} bytes / {del_res['verified_bytes']/1048576:.2f} MB)")
    if args.execute:
        print(f"Deleted files : {del_res['deleted_files']} ({del_res['deleted_bytes']:,d} bytes / {del_res['deleted_mb']} MB freed)")
    if del_res["unverified"]:
        print(f"UNVERIFIED: {del_res['unverified']}")

    report = {"mode": "execute" if args.execute else "dry-run", "docs": doc_res, "dedupe": del_res}
    (BASE / "_scripts" / "worker1" / "dedupe_report.json").write_text(
        json.dumps(report, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )


if __name__ == "__main__":
    main()
