"""B2 (part 2) + B3/D2: Build per-template font-map.json and asset-map.json.

Outputs per template <slug>:
  1. templates/<slug>/assets/fonts/font-map.json:
     [{family, weight, style, unicode_range, url, local_path, source, subset_comment?}]
     Derived from:
       - templates/<slug>/raw/demo.html <style data-framer-font-css> @font-face rules
       - addFonts(...) declarations across the template's source closure (source-graph.json)
  2. templates/<slug>/rebuild/asset-map.json:
     Every media URL in the template's source closure -> local_path, bytes, actual image dimensions
     (for PNG/JPEG/WEBP/GIF/SVG), source-declared intrinsic/pixel dimensions, full-res check,
     referencing source files, and every distinct ?scale-down-to / srcSet width variant used.
"""
import json
import re
import struct
from collections import defaultdict
from pathlib import Path
from urllib.parse import parse_qs, urlparse

BASE = Path(r"D:\MyRepo\invitez\research\missingpieceinvites")
FS = BASE / "framer-source"
TPL_DIR = BASE / "templates"

SLUGS = [
    "ayodhya", "beach", "city", "city-2", "city-3", "laavan",
    "meenaya", "meenaya-2", "mountain", "raabta", "raabta-2",
    "savethedate-city2", "thalassa", "whimsical",
]

FULL_MEDIA_URL_RE = re.compile(r'https://framerusercontent\.com/(?:images|assets)/[A-Za-z0-9._\-/%]+(?:\?[A-Za-z0-9._\-=&%+]*)?')
SRCSET_PAIR_RE = re.compile(r'(https://framerusercontent\.com/(?:images|assets)/[A-Za-z0-9._\-/%]+(?:\?[A-Za-z0-9._\-=&%+]*)?)\s+(\d+w)')


def get_image_dimensions(path: Path):
    """Lightweight pure-Python header parser for PNG, JPEG, WEBP, GIF dimensions."""
    if not path.is_file():
        return None
    data = path.read_bytes()
    if len(data) < 24:
        return None
    # PNG
    if data[:8] == b"\x89PNG\r\n\x1a\n" and data[12:16] == b"IHDR":
        w, h = struct.unpack(">II", data[16:24])
        return {"width": w, "height": h}
    # GIF
    if data[:6] in (b"GIF87a", b"GIF89a"):
        w, h = struct.unpack("<HH", data[6:10])
        return {"width": w, "height": h}
    # WEBP
    if data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        chunk = data[12:16]
        if chunk == b"VP8X" and len(data) >= 30:
            w = 1 + int.from_bytes(data[24:27], "little")
            h = 1 + int.from_bytes(data[27:30], "little")
            return {"width": w, "height": h}
        if chunk == b"VP8 " and len(data) >= 30:
            w, h = struct.unpack("<HH", data[26:30])
            return {"width": w & 0x3FFF, "height": h & 0x3FFF}
        if chunk == b"VP8L" and len(data) >= 25:
            bits = int.from_bytes(data[21:25], "little")
            w = (bits & 0x3FFF) + 1
            h = ((bits >> 14) & 0x3FFF) + 1
            return {"width": w, "height": h}
    # JPEG
    if data[:2] == b"\xff\xd8":
        i = 2
        n = len(data)
        while i < n:
            while i < n and data[i] != 0xFF:
                i += 1
            while i < n and data[i] == 0xFF:
                i += 1
            if i >= n:
                break
            marker = data[i]
            i += 1
            if marker in (0xD8, 0xD9, 0x01) or (0xD0 <= marker <= 0xD7):
                continue
            if i + 2 > n:
                break
            seg_len = struct.unpack(">H", data[i:i + 2])[0]
            if marker in (0xC0, 0xC1, 0xC2, 0xC3, 0xC5, 0xC6, 0xC7, 0xC9, 0xCA, 0xCB, 0xCD, 0xCE, 0xCF):
                if i + 7 <= n:
                    h, w = struct.unpack(">HH", data[i + 3:i + 7])
                    return {"width": w, "height": h}
                break
            i += seg_len
    return None


def parse_font_css(css_text: str):
    """Parse @font-face rules (and optional preceding /* subset */ comments) from data-framer-font-css."""
    entries = []
    # Match optional /* comment */ followed by @font-face { ... }
    pattern = re.compile(r'(?:/\*\s*([^*]+?)\s*\*/\s*)?@font-face\s*\{([^}]+)\}', re.S)
    for m in pattern.finditer(css_text):
        comment = m.group(1).strip() if m.group(1) else None
        body = m.group(2)
        url_m = re.search(r'url\(\s*["\']?(https://[^"\')\s]+)["\']?\s*\)', body)
        if not url_m:
            continue  # Skip local() placeholder @font-face rules
        url = url_m.group(1).split("?")[0]
        fam_m = re.search(r'font-family\s*:\s*["\']?([^;"\']+)["\']?', body)
        wt_m = re.search(r'font-weight\s*:\s*([^;}\s]+)', body)
        st_m = re.search(r'font-style\s*:\s*([^;}\s]+)', body)
        ur_m = re.search(r'unicode-range\s*:\s*([^;]+)', body)
        entries.append({
            "family": fam_m.group(1).strip() if fam_m else None,
            "weight": wt_m.group(1).strip() if wt_m else "400",
            "style": st_m.group(1).strip() if st_m else "normal",
            "unicode_range": ur_m.group(1).strip() if ur_m else None,
            "url": url,
            "subset": comment,
            "source": "demo.html",
        })
    return entries


def parse_addfonts_calls(js_text: str):
    """Extract font descriptors from addFonts(...) and fontStore.loadFonts(...) objects in Framer source."""
    entries = []
    # Framer emits objects inside addFonts like:
    # {cssFamilyName:"Cormorant Upright",source:"google",style:"normal",uiFamilyName:"Cormorant Upright",url:"https://...",weight:"400"}
    # or {family:"Inter",source:"framer",style:"normal",unicodeRange:"...",url:"https://...",weight:"400"}
    obj_re = re.compile(r'\{[^{}]{10,1200}url\s*:\s*["\'](https://(?:fonts\.gstatic\.com|framerusercontent\.com/assets)/[^"\']+\.woff2?)["\'][^{}]{0,600}\}')
    for m in obj_re.finditer(js_text):
        blk = m.group(0)
        url = m.group(1).split("?")[0]
        fam = None
        for key in ("cssFamilyName", "family", "uiFamilyName"):
            fm = re.search(rf'\b{key}\s*:\s*["\']([^"\']+)["\']', blk)
            if fm:
                fam = fm.group(1).strip()
                break
        wt_m = re.search(r'\bweight\s*:\s*["\']?([^"\',}]+)["\']?', blk)
        st_m = re.search(r'\bstyle\s*:\s*["\']([^"\']+)["\']', blk)
        ur_m = re.search(r'\bunicodeRange\s*:\s*["\']([^"\']+)["\']', blk)
        entries.append({
            "family": fam,
            "weight": wt_m.group(1).strip() if wt_m else "400",
            "style": st_m.group(1).strip() if st_m else "normal",
            "unicode_range": ur_m.group(1).strip() if ur_m else None,
            "url": url,
            "subset": None,
            "source": "addFonts",
        })
    return entries


def build_for_template(slug: str):
    tpl_root = TPL_DIR / slug
    manifest_data = json.loads((tpl_root / "assets-manifest.json").read_text(encoding="utf-8"))
    url_to_manifest = {}
    for item in manifest_data:
        u = item.get("url", "").split("?")[0]
        lp = item.get("local_path", "")
        if u and lp and (tpl_root / lp).is_file():
            url_to_manifest[u] = item

    sg = json.loads((tpl_root / "rebuild" / "source-graph.json").read_text(encoding="utf-8"))

    # ---- 1. Build font-map.json ----
    html = (tpl_root / "raw" / "demo.html").read_text(encoding="utf-8", errors="replace")
    font_entries = []
    for block in re.findall(r'<style[^>]*data-framer-font-css[^>]*>(.*?)</style>', html, re.S):
        font_entries.extend(parse_font_css(block))

    for fnode in sg["files"]:
        txt = (FS / fnode["file"]).read_text(encoding="utf-8", errors="replace")
        for fe in parse_addfonts_calls(txt):
            fe["source_file"] = fnode["file"]
            font_entries.append(fe)

    # Deduplicate by (family, weight, style, unicode_range, url), preserving demo.html metadata & merging sources
    merged_fonts = {}
    for fe in font_entries:
        key = (fe["family"], str(fe["weight"]), fe["style"], fe["unicode_range"], fe["url"])
        m_item = url_to_manifest.get(fe["url"])
        local_path = m_item["local_path"] if m_item else None
        if key not in merged_fonts:
            merged_fonts[key] = {
                "family": fe["family"],
                "weight": str(fe["weight"]),
                "style": fe["style"],
                "unicode_range": fe["unicode_range"],
                "url": fe["url"],
                "local_path": local_path,
                "subset": fe.get("subset"),
                "sources": [fe["source"]],
            }
        else:
            if fe["source"] not in merged_fonts[key]["sources"]:
                merged_fonts[key]["sources"].append(fe["source"])
            if not merged_fonts[key]["subset"] and fe.get("subset"):
                merged_fonts[key]["subset"] = fe["subset"]

    font_map = sorted(
        merged_fonts.values(),
        key=lambda x: ((x["family"] or ""), x["style"], str(x["weight"]), x["unicode_range"] or "", x["url"]),
    )
    missing_font_files = [f for f in font_map if not f["local_path"]]

    fonts_dir = tpl_root / "assets" / "fonts"
    fonts_dir.mkdir(parents=True, exist_ok=True)
    (fonts_dir / "font-map.json").write_text(
        json.dumps(font_map, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )

    # ---- 2. Build rebuild/asset-map.json ----
    media_records = {}  # base_url -> dict
    for fnode in sg["files"]:
        rel = fnode["file"]
        is_demo_only = fnode["demo_only"]["is_demo_only_file"]
        txt = (FS / rel).read_text(encoding="utf-8", errors="replace")

        # First collect srcSet pairs (url + width descriptor like 512w)
        srcset_by_base = defaultdict(set)
        for full_u, w_desc in SRCSET_PAIR_RE.findall(txt):
            base_u = full_u.split("?")[0]
            if base_u.lower().endswith((".woff", ".woff2", ".ttf", ".otf")):
                continue
            qs = parse_qs(urlparse(full_u).query)
            sd = int(qs["scale-down-to"][0]) if "scale-down-to" in qs and qs["scale-down-to"][0].isdigit() else None
            srcset_by_base[base_u].add((w_desc, sd, full_u))

        # Collect all media URL occurrences (with or without query string)
        for full_u in FULL_MEDIA_URL_RE.findall(txt):
            full_u = full_u.rstrip("\\\"',;)}]")
            base_u = full_u.split("?")[0]
            if base_u.lower().endswith((".woff", ".woff2", ".ttf", ".otf")):
                continue
            qs = parse_qs(urlparse(full_u).query)
            sd = int(qs["scale-down-to"][0]) if "scale-down-to" in qs and qs["scale-down-to"][0].isdigit() else None
            decl_w = int(qs["width"][0]) if "width" in qs and qs["width"][0].isdigit() else None
            decl_h = int(qs["height"][0]) if "height" in qs and qs["height"][0].isdigit() else None

            if base_u not in media_records:
                m_item = url_to_manifest.get(base_u)
                lp = m_item["local_path"] if m_item else None
                abs_p = (tpl_root / lp) if lp else None
                dims = get_image_dimensions(abs_p) if abs_p else None
                media_records[base_u] = {
                    "url": base_u,
                    "local_path": lp,
                    "type": m_item.get("type") if m_item else None,
                    "bytes": abs_p.stat().st_size if (abs_p and abs_p.is_file()) else None,
                    "local_dimensions": dims,
                    "source_declared_dimensions": None,
                    "is_full_resolution": None,
                    "demo_only_ref_only": True,
                    "referenced_by": set(),
                    "scale_down_to_values": set(),
                    "srcset_widths": set(),
                    "srcset_variants": {},  # (w_desc, sd) -> full_u
                    "raw_urls": set(),
                }

            rec = media_records[base_u]
            rec["referenced_by"].add(rel)
            if not is_demo_only:
                rec["demo_only_ref_only"] = False
            rec["raw_urls"].add(full_u)
            if sd is not None:
                rec["scale_down_to_values"].add(sd)
            if decl_w and decl_h and rec["source_declared_dimensions"] is None:
                rec["source_declared_dimensions"] = {"width": decl_w, "height": decl_h}

        for base_u, pairs in srcset_by_base.items():
            if base_u in media_records:
                rec = media_records[base_u]
                for w_desc, sd, full_u in pairs:
                    rec["srcset_widths"].add(w_desc)
                    if sd is not None:
                        rec["scale_down_to_values"].add(sd)
                    rec["srcset_variants"][(w_desc, sd)] = full_u

    # Finalize asset-map entries
    assets_list = []
    missing_media = 0
    full_res_ok = 0
    full_res_mismatch = 0
    for base_u in sorted(media_records):
        rec = media_records[base_u]
        if not rec["local_path"]:
            missing_media += 1
        dims = rec["local_dimensions"]
        decl = rec["source_declared_dimensions"]
        if dims and decl:
            is_full = (dims["width"] >= decl["width"] and dims["height"] >= decl["height"])
            rec["is_full_resolution"] = is_full
            if is_full:
                full_res_ok += 1
            else:
                full_res_mismatch += 1
        elif dims:
            rec["is_full_resolution"] = True
            full_res_ok += 1

        variants_list = [
            {
                "descriptor": w_desc,
                "width_px": int(w_desc[:-1]) if w_desc.endswith("w") else None,
                "scale_down_to": sd,
                "url": full_u,
            }
            for (w_desc, sd), full_u in sorted(
                rec["srcset_variants"].items(),
                key=lambda kv: (int(kv[0][0][:-1]) if kv[0][0].endswith("w") else 0, kv[0][1] or 0),
            )
        ]

        assets_list.append({
            "url": rec["url"],
            "local_path": rec["local_path"],
            "type": rec["type"],
            "bytes": rec["bytes"],
            "local_dimensions": rec["local_dimensions"],
            "source_declared_dimensions": rec["source_declared_dimensions"],
            "is_full_resolution": rec["is_full_resolution"],
            "demo_only_ref_only": rec["demo_only_ref_only"],
            "scale_down_to": sorted(rec["scale_down_to_values"]),
            "srcset_widths": sorted(rec["srcset_widths"], key=lambda w: int(w[:-1]) if w.endswith("w") else 0),
            "srcset_variants": variants_list,
            "referenced_by": sorted(rec["referenced_by"]),
        })

    asset_map_obj = {
        "slug": slug,
        "summary": {
            "total_media_assets": len(assets_list),
            "missing_local_files": missing_media,
            "images_verified_full_res": full_res_ok,
            "images_smaller_than_declared": full_res_mismatch,
            "distinct_scale_down_to_values": sorted({v for a in assets_list for v in a["scale_down_to"]}),
            "total_srcset_variants": sum(len(a["srcset_variants"]) for a in assets_list),
        },
        "assets": assets_list,
    }
    (tpl_root / "rebuild" / "asset-map.json").write_text(
        json.dumps(asset_map_obj, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )

    return {
        "slug": slug,
        "fonts_entries": len(font_map),
        "fonts_unique_urls": len({f["url"] for f in font_map}),
        "fonts_missing": len(missing_font_files),
        "media_total": len(assets_list),
        "media_missing": missing_media,
        "full_res_ok": full_res_ok,
        "full_res_mismatch": full_res_mismatch,
        "scale_down_vals": asset_map_obj["summary"]["distinct_scale_down_to_values"],
    }


def main():
    print("=== BUILDING font-map.json & asset-map.json FOR ALL 14 TEMPLATES ===")
    totals = defaultdict(int)
    for slug in SLUGS:
        r = build_for_template(slug)
        totals["fonts_missing"] += r["fonts_missing"]
        totals["media_missing"] += r["media_missing"]
        totals["full_res_mismatch"] += r["full_res_mismatch"]
        print(
            f"  {slug:18s}: fonts={r['fonts_entries']:3d} ({r['fonts_unique_urls']:3d} urls, miss={r['fonts_missing']}) | "
            f"media={r['media_total']:2d} (miss={r['media_missing']}, full_res_ok={r['full_res_ok']:2d}, smaller={r['full_res_mismatch']}) | "
            f"scale_down={r['scale_down_vals']}"
        )
    print(f"TOTAL missing fonts: {totals['fonts_missing']}, missing media: {totals['media_missing']}, smaller-than-declared images: {totals['full_res_mismatch']}")


if __name__ == "__main__":
    main()
