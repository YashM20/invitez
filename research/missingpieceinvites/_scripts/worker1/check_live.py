"""Check whether https://www.missingpieceinvites.com/ still serves the captured Framer build.

Usage:
    python -I check_live.py [--url https://www.missingpieceinvites.com/] [--check-hashes]

Exit codes:
    0  Unchanged (live chunk filenames match captured build)
    2  Changed (one or more chunk filenames or hashes differ)
    1  Error fetching or parsing live page
"""
import argparse
import hashlib
import json
import re
import sys
import time
from pathlib import Path

import requests

EXPECTED = {
    "site_id": "3bR6R2YrHoycodLqL6z8ep",
    "captured_date": "2026-11-24",
    "published_comment": "Nov 17, 2026, 11:32 AM UTC",
    "generator": "Framer 559aa4d",
    "chunks": {
        "script_main": {
            "file": "script_main.dJOktoGP.mjs",
            "sha256": "11c2907fd87b06ccf646f47ed09c023224e51b4175c5a480842a5904db86c80a",
        },
        "framer": {
            "file": "framer.CkRZfaDr.mjs",
            "sha256": "544c5b49c7e13e4d87a14a0650166fa9a333968feb02b2c857eb93b99c1a87a6",
        },
        "motion": {
            "file": "motion.DWIk71gU.mjs",
            "sha256": "279998b848c0a0522a7007f574c084b7f77e23e746b301806ffdd6fffcf932da",
        },
        "react": {
            "file": "react.BaQrxSvd.mjs",
            "sha256": "a85a2bfe766d6dfa8ef2f5dd1d6da29862313088b3cf0fcd0899d183007f4fcb",
        },
        "rolldown-runtime": {
            "file": "rolldown-runtime.Bi-D_2cA.mjs",
            "sha256": "7d48d4b615c3c358e8f680a9f3c18dbde02e565848e8986462f8259b8f7c7daa",
        },
        "toplevel-deps": {
            "file": "toplevel-deps.D9ZY1xlT.mjs",
            "sha256": "6a21df8b7163a42cd36f5c09af1f2cb5ab54bdd3c19d6a2d4357be2e9f761e20",
        },
    },
}

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
        "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
    ),
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
}


def extract_live_chunks(html: str) -> dict:
    # Match https://framerusercontent.com/sites/<site_id>/<chunk_name>.mjs
    urls = re.findall(
        r"https://framerusercontent\.com/sites/([A-Za-z0-9_-]+)/([A-Za-z0-9._@-]+\.mjs)",
        html,
    )
    site_ids = sorted({sid for sid, _ in urls})
    found = {}
    for sid, fname in urls:
        for key in EXPECTED["chunks"]:
            if fname.startswith(f"{key}."):
                found[key] = {
                    "file": fname,
                    "url": f"https://framerusercontent.com/sites/{sid}/{fname}",
                }
    pub_m = re.search(r"<!--\s*Published\s+([^-]+?)\s*-->", html)
    gen_m = re.search(r'<meta\s+name="generator"\s+content="([^"]+)"', html)
    return {
        "site_ids": site_ids,
        "published_comment": pub_m.group(1).strip() if pub_m else None,
        "generator": gen_m.group(1).strip() if gen_m else None,
        "chunks": found,
    }


def main():
    parser = argparse.ArgumentParser(description="Verify live missingpieceinvites.com Framer build fingerprint.")
    parser.add_argument("--url", default="https://www.missingpieceinvites.com/", help="URL to fetch")
    parser.add_argument("--check-hashes", action="store_true", help="Also fetch script_main & framer chunks and compare SHA-256")
    parser.add_argument("--json", action="store_true", help="Emit machine-readable JSON output")
    args = parser.parse_args()

    try:
        resp = requests.get(args.url, headers=HEADERS, timeout=20)
        resp.raise_for_status()
    except Exception as exc:
        print(f"ERROR fetching {args.url}: {exc}", file=sys.stderr)
        sys.exit(1)

    live = extract_live_chunks(resp.text)
    diffs = []

    if EXPECTED["site_id"] not in live["site_ids"]:
        diffs.append(f"site_id changed: expected {EXPECTED['site_id']}, got {live['site_ids']}")

    for key in ("script_main", "framer", "motion", "react", "rolldown-runtime", "toplevel-deps"):
        exp_file = EXPECTED["chunks"][key]["file"]
        got_info = live["chunks"].get(key)
        got_file = got_info["file"] if got_info else None
        if got_file != exp_file:
            diffs.append(f"{key}: expected {exp_file}, live has {got_file}")

    if args.check_hashes:
        for key in ("script_main", "framer"):
            got_info = live["chunks"].get(key)
            if not got_info:
                continue
            time.sleep(0.4)
            try:
                r2 = requests.get(got_info["url"], headers=HEADERS, timeout=20)
                r2.raise_for_status()
                digest = hashlib.sha256(r2.content).hexdigest()
                got_info["sha256"] = digest
                exp_sha = EXPECTED["chunks"][key]["sha256"]
                if digest != exp_sha:
                    diffs.append(f"{key} sha256 mismatch: expected {exp_sha}, got {digest}")
            except Exception as exc:
                diffs.append(f"{key} hash check failed: {exc}")

    report = {
        "url": args.url,
        "status": "CHANGED" if diffs else "UNCHANGED",
        "captured_date": EXPECTED["captured_date"],
        "live_published_comment": live["published_comment"],
        "live_generator": live["generator"],
        "live_site_ids": live["site_ids"],
        "chunks": {
            k: {
                "expected": EXPECTED["chunks"][k]["file"],
                "live": live["chunks"].get(k, {}).get("file"),
                "match": live["chunks"].get(k, {}).get("file") == EXPECTED["chunks"][k]["file"],
                **({"live_sha256": live["chunks"][k]["sha256"]} if k in live["chunks"] and "sha256" in live["chunks"][k] else {}),
            }
            for k in EXPECTED["chunks"]
        },
        "diffs": diffs,
    }

    if args.json:
        print(json.dumps(report, indent=2))
    else:
        print(f"Live build check for {args.url}")
        print(f"  Captured date   : {EXPECTED['captured_date']}")
        print(f"  Live published  : {live['published_comment']}")
        print(f"  Live generator  : {live['generator']}")
        print(f"  Live site id(s) : {', '.join(live['site_ids']) or '(none)'}")
        for k, info in report["chunks"].items():
            mark = "OK" if info["match"] else "CHANGED"
            extra = f" sha256={info['live_sha256'][:12]}..." if "live_sha256" in info else ""
            print(f"  [{mark:7s}] {k:17s} expected={info['expected']}  live={info['live']}{extra}")
        if diffs:
            print("\nRESULT: CHANGED")
            for d in diffs:
                print(f"  - {d}")
        else:
            print("\nRESULT: UNCHANGED (live site matches captured build)")

    sys.exit(2 if diffs else 0)


if __name__ == "__main__":
    main()
