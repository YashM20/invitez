import hashlib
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

# Parse ES module imports & re-exports (handles minified JS)
IMPORT_STMT_RE = re.compile(
    r'''(?:^|[;\n\r{}()\]])\s*(import|export)\s*([^;'"\n]*?)\s*from\s*["']([^"']+)["']'''
)
BARE_IMPORT_RE = re.compile(
    r'''(?:^|[;\n\r{}()\]])\s*import\s*["']([^"']+)["']'''
)
DYN_IMPORT_RE = re.compile(
    r'''import\s*\(\s*["']([^"']+)["']\s*\)'''
)

def sha256_file(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()

def parse_imports(text: str):
    """Return list of dicts: {kind, specifier, bindings, named_bindings}."""
    results = []
    seen = set()

    for m in IMPORT_STMT_RE.finditer(text):
        stmt_kind, clause, spec = m.group(1), m.group(2).strip(), m.group(3)
        # Skip false matches inside string literals by checking clause sanity
        if len(clause) > 4000:
            continue
        named = []
        # Extract { a, b as c } bindings
        brace_m = re.search(r"\{([^}]*)\}", clause)
        if brace_m:
            for item in brace_m.group(1).split(","):
                item = item.strip()
                if not item:
                    continue
                # "Image as Image1" -> "Image"
                orig = re.split(r"\s+as\s+", item)[0].strip()
                if orig:
                    named.append(orig)
        key = (stmt_kind, spec, tuple(named))
        if key not in seen:
            seen.add(key)
            results.append({
                "kind": stmt_kind,
                "specifier": spec,
                "clause": clause[:200],
                "named": named,
            })

    for m in BARE_IMPORT_RE.finditer(text):
        spec = m.group(1)
        key = ("bare-import", spec, ())
        if key not in seen:
            seen.add(key)
            results.append({"kind": "bare-import", "specifier": spec, "clause": "", "named": []})

    for m in DYN_IMPORT_RE.finditer(text):
        spec = m.group(1)
        key = ("dynamic-import", spec, ())
        if key not in seen:
            seen.add(key)
            results.append({"kind": "dynamic-import", "specifier": spec, "clause": "", "named": []})

    return results

def build_source_index():
    files = sorted(p for p in FS.glob("src/**/*") if p.is_file())
    idx = {
        "all": [],
        "by_mod_ver_name": defaultdict(list),
        "by_mod_name": defaultdict(list),
        "by_filename": defaultdict(list),
        "by_stem": defaultdict(list),
        "by_framer_m": defaultdict(list),
        "by_jspm": defaultdict(list),
        "by_chunk": defaultdict(list),
        "hashes": {},
    }
    for p in files:
        rel = p.relative_to(FS).as_posix()
        idx["all"].append(rel)
        idx["hashes"][rel] = sha256_file(p)
        parts = rel.split("/")
        chunk = parts[1]
        idx["by_chunk"][chunk].append(rel)
        idx["by_filename"][p.name].append(rel)
        idx["by_stem"][p.stem].append(rel)
        if len(parts) >= 7 and parts[2] == "framerusercontent.com" and parts[3] == "modules":
            mod_id, ver = parts[4], parts[5]
            name = "/".join(parts[6:])
            idx["by_mod_ver_name"][(mod_id, ver, name)].append(rel)
            idx["by_mod_name"][(mod_id, name)].append(rel)
        elif len(parts) >= 4 and parts[2] == "framer.com" and parts[3] == "m":
            tail = "/".join(parts[4:])
            # Normalize: remove trailing .js if duplicated like foo.js@ver.js -> foo.js@ver
            idx["by_framer_m"][tail].append(rel)
            if tail.endswith(".js"):
                idx["by_framer_m"][tail[:-3]].append(rel)
        elif len(parts) >= 4 and parts[2] == "ga.jspm.io":
            # e.g. src/SmoothScroll_Prod/ga.jspm.io/npm_lenis@1.1.9/dist/lenis.mjs
            pkg_part = parts[3]  # npm_lenis@1.1.9 or npm_@motionone
            if pkg_part.startswith("npm_@"):
                pkg_name = pkg_part[4:] + "/" + parts[4].split("@")[0]
            elif pkg_part.startswith("npm_"):
                pkg_name = pkg_part[4:].split("@")[0]
            else:
                pkg_name = pkg_part
            idx["by_jspm"][pkg_name].append(rel)
    return idx

def pick_best(candidates, current_file_rel, hashes):
    """Pick preferred candidate (same chunk first) and report duplicates/variants."""
    if not candidates:
        return None, []
    cur_chunk = current_file_rel.split("/")[1]
    same_chunk = [c for c in candidates if c.split("/")[1] == cur_chunk]
    chosen = same_chunk[0] if same_chunk else sorted(candidates)[0]
    others = [c for c in sorted(candidates) if c != chosen]
    # Check if all copies are byte-identical
    unique_hashes = {hashes[c] for c in candidates}
    return chosen, {
        "other_copies": others,
        "all_identical": len(unique_hashes) == 1,
    }

def resolve_specifier(spec: str, current_file_rel: str, idx: dict):
    """Resolve an import specifier to a file under framer-source/src/ or classify as external package."""
    # 1. Standard npm / runtime packages
    if spec in ("react", "react-dom", "react/jsx-runtime", "framer", "framer-motion"):
        return {"type": "runtime-package", "resolved": None, "package": spec}

    # Check if vendored in ga.jspm.io (like lenis, @motionone/*, hey-listen, tslib)
    if not spec.startswith((".", "/", "#", "http://", "https://")):
        # Could be lenis, @motionone/dom, etc.
        if spec in idx["by_jspm"]:
            chosen, meta = pick_best(idx["by_jspm"][spec], current_file_rel, idx["hashes"])
            return {
                "type": "vendored-npm",
                "resolved": chosen,
                "package": spec,
                "match_method": "ga.jspm.io",
                **meta,
            }
        return {"type": "external-package", "resolved": None, "package": spec}

    # 2. https://framerusercontent.com/modules/<mod_id>/<ver>/<name>
    m = re.match(r"^https://framerusercontent\.com/modules/([^/]+)/([^/]+)/(.+)$", spec)
    if m:
        mod_id, ver, name = m.group(1), m.group(2), m.group(3)
        cands = idx["by_mod_ver_name"].get((mod_id, ver, name), [])
        if cands:
            chosen, meta = pick_best(cands, current_file_rel, idx["hashes"])
            return {
                "type": "framer-module",
                "resolved": chosen,
                "module_id": mod_id,
                "version": ver,
                "name": name,
                "match_method": "exact-mod-ver-name",
                **meta,
            }
        # Fallback: same mod_id and name, different version
        cands2 = idx["by_mod_name"].get((mod_id, name), [])
        if cands2:
            chosen, meta = pick_best(cands2, current_file_rel, idx["hashes"])
            return {
                "type": "framer-module",
                "resolved": chosen,
                "module_id": mod_id,
                "version": ver,
                "name": name,
                "match_method": "mod-name-version-mismatch",
                "warning": f"Requested version {ver} not found; resolved to another version",
                **meta,
            }
        return {
            "type": "unresolved",
            "resolved": None,
            "module_id": mod_id,
            "version": ver,
            "name": name,
            "reason": "Module not found in framer-source/src",
        }

    # 3. https://framer.com/m/...
    m = re.match(r"^https://framer\.com/m/(.+)$", spec)
    if m:
        tail = m.group(1)
        cands = idx["by_framer_m"].get(tail, [])
        if cands:
            chosen, meta = pick_best(cands, current_file_rel, idx["hashes"])
            return {
                "type": "framer-m-module",
                "resolved": chosen,
                "match_method": "framer.com/m",
                **meta,
            }
        return {"type": "unresolved", "resolved": None, "reason": f"framer.com/m/{tail} not found"}

    # 4. #framer/local/<kind>/<id>/<file>
    m = re.match(r"^#framer/local/([^/]+)/([^/]+)/(.+)$", spec)
    if m:
        kind, comp_id, fname = m.group(1), m.group(2), m.group(3)
        cands = idx["by_filename"].get(fname, [])
        if not cands:
            cands = idx["by_stem"].get(comp_id, [])
        if cands:
            # Prefer a chunk named comp_id if it exists, else same chunk
            chunk_named = [c for c in cands if c.split("/")[1] == comp_id]
            if chunk_named:
                chosen, meta = pick_best(chunk_named, current_file_rel, idx["hashes"])
                meta["other_copies"] = [c for c in sorted(cands) if c != chosen]
                meta["all_identical"] = len({idx["hashes"][c] for c in cands}) == 1
            else:
                chosen, meta = pick_best(cands, current_file_rel, idx["hashes"])
            return {
                "type": f"framer-local-{kind}",
                "resolved": chosen,
                "local_kind": kind,
                "local_id": comp_id,
                "match_method": "filename/id",
                **meta,
            }
        return {
            "type": "unresolved",
            "resolved": None,
            "local_kind": kind,
            "local_id": comp_id,
            "reason": f"#framer/local/{kind}/{comp_id}/{fname} not found in src/",
        }

    # 5. Relative imports (./foo.js, ../bar.js)
    if spec.startswith("."):
        cur_path = (FS / current_file_rel).parent
        target = (cur_path / spec).resolve()
        try:
            rel = target.relative_to(FS.resolve()).as_posix()
            if (FS / rel).is_file():
                return {"type": "relative", "resolved": rel, "match_method": "relative-path"}
        except ValueError:
            pass
        # Fallback: search by basename (e.g. ./chunk.YXhckCOx.mjs -> chunk.B3RYC8bk.mjs? or exact)
        fname = Path(spec).name
        cands = idx["by_filename"].get(fname, [])
        if cands:
            chosen, meta = pick_best(cands, current_file_rel, idx["hashes"])
            return {"type": "relative", "resolved": chosen, "match_method": "basename-fallback", **meta}
        return {"type": "unresolved", "resolved": None, "reason": f"Relative import {spec} not found"}

    return {"type": "unresolved", "resolved": None, "reason": f"Unhandled specifier: {spec}"}

def classify_role(rel_path: str, text: str, incoming_kinds: set, is_entry: bool) -> str:
    if is_entry:
        return "page"
    if "framer-local-webPageMetadata" in incoming_kinds or "framer-local-siteMetadata" in incoming_kinds:
        return "metadata"
    if "framer-local-css" in incoming_kinds:
        return "css"
    if "ga.jspm.io" in rel_path:
        return "vendor"
    fname = Path(rel_path).name
    # Check if CSS-only shared style module (exports css, className, fonts, no JSX)
    if ("export const css=" in text or "export const className=" in text) and "_jsx" not in text and "createElement" not in text:
        return "css"
    # Check if metadata
    if "export default function metadata(" in text or "function metadata(" in text:
        return "metadata"
    # Check if generated canvas component vs hand-written code component vs util
    if "// Generated by Framer" in text[:120]:
        if "withCSS(" in text or "useVariantState(" in text or "ComponentViewportProvider" in text:
            return "canvas_component"
        if "addFonts(" in text or "fontStore" in text:
            return "css"
        return "canvas_component"
    # Hand-written code components vs utils
    if "addPropertyControls(" in text or "_jsx" in text or "createElement" in text or "forwardRef" in text:
        return "code_component"
    return "util"

def extract_component_display_name(rel_path: str, text: str, is_entry: bool = False) -> str:
    if is_entry:
        return Path(rel_path).stem
    # Look for Framer's Component.displayName = "..." (usually near the end of file)
    matches = re.findall(r'Framer\w+\.displayName\s*=\s*["\']([^"\']+)["\']', text)
    if matches:
        return matches[-1]
    matches2 = re.findall(r'\.displayName\s*=\s*["\']([^"\']+)["\']', text)
    if matches2:
        return matches2[-1]
    m = re.search(r'export\s+default\s+function\s+([A-Za-z_$][\w$]*)', text)
    if m:
        return m.group(1)
    m = re.search(r'export\s+function\s+([A-Za-z_$][\w$]*)', text)
    if m:
        return m.group(1)
    return Path(rel_path).stem

def detect_demo_only_flags(rel_path: str, text: str, local_name: str, imported_as: set) -> dict:
    """Detect demo-only components, nodes, and links to strip in step 2."""
    reasons = []
    demo_nodes = []
    demo_links = []
    editor_only_mentions = []

    fname = Path(rel_path).name
    stem = Path(rel_path).stem
    lower_name = (local_name + " " + " ".join(imported_as) + " " + fname).lower()

    is_whole_file_demo_only = False
    if stem == "KHQgVYK_f" or "watermark" in lower_name:
        is_whole_file_demo_only = True
        reasons.append("Watermark component (Missingpiece® overlay)")
    if stem == "LpQMHSxlP" or "floatingbutton" in lower_name or "floating button" in lower_name:
        is_whole_file_demo_only = True
        reasons.append("Buy-now floating pill button (demo CTA)")
    if stem == "uPJGykgEo" or "location_currency" in lower_name or "geopricing" in lower_name or "price" in fname.lower():
        is_whole_file_demo_only = True
        reasons.append("GeoPricing / Location_Currency (IP-based pricing for Buy pill)")
    if "siteMetadata" in rel_path or "webPageMetadata" in lower_name:
        reasons.append("Demo SEO/OG metadata (replace with personal invite metadata)")

    # Strip addPropertyControls(...) block when scanning for *rendered* demo links
    prop_ctrl_idx = text.find("addPropertyControls(")
    rendered_text = text[:prop_ctrl_idx] if prop_ctrl_idx != -1 else text
    editor_text = text[prop_ctrl_idx:] if prop_ctrl_idx != -1 else ""

    # Find demo-only data-framer-name / nodeId references inside rendered JSX
    for m in re.finditer(r'"data-framer-name"\s*:\s*"([^"]+)"', rendered_text):
        dname = m.group(1)
        dl = dname.lower()
        if any(k in dl for k in ("watermark", "buy button", "buy now", "floating button", "missingpiece", "geopricing", "location_currency")):
            ctx = rendered_text[max(0, m.start() - 120):min(len(rendered_text), m.end() + 300)]
            cls_m = re.search(r'className\s*:\s*"([^"]+)"', ctx)
            nid_m = re.search(r'nodeId\s*:\s*"([^"]+)"', ctx)
            demo_nodes.append({
                "data_framer_name": dname,
                "className": cls_m.group(1) if cls_m else None,
                "nodeId": nid_m.group(1) if nid_m else None,
            })

    # Find Container nodeIds rendering Watermark or FloatingButton directly
    for comp_var in ("Watermark", "FloatingButton", "GeoPricing", "Location_Currency"):
        for m in re.finditer(rf'_jsx\({comp_var}\s*,\s*\{{([^}}]{{0,400}})\}}', rendered_text):
            props_str = m.group(1)
            id_m = re.search(r'id\s*:\s*"([^"]+)"', props_str)
            demo_nodes.append({
                "component": comp_var,
                "nodeId": id_m.group(1) if id_m else None,
                "props_snippet": props_str[:160],
            })

    # Find rendered links to missingpieceinvites.com or rzp.io (Razorpay checkout)
    link_re = re.compile(r'https?://(?:www\.)?(?:missingpieceinvites\.com|rzp\.io)[^\s"\'<>`]*|missingpieceinvites\.com[^\s"\'<>`]*', re.I)
    for u in sorted(set(link_re.findall(rendered_text))):
        u_clean = u.rstrip("\\\"',;)}]")
        demo_links.append(u_clean)
    for u in sorted(set(link_re.findall(editor_text))):
        u_clean = u.rstrip("\\\"',;)}]")
        if u_clean not in demo_links:
            editor_only_mentions.append(u_clean)

    # Dedupe demo_nodes
    dedup_nodes = []
    seen_n = set()
    for n in demo_nodes:
        k = json.dumps(n, sort_keys=True)
        if k not in seen_n:
            seen_n.add(k)
            dedup_nodes.append(n)

    return {
        "is_demo_only_file": is_whole_file_demo_only,
        "reasons": reasons,
        "demo_only_nodes": dedup_nodes,
        "demo_only_links": demo_links,
        "editor_only_mentions": editor_only_mentions,
    }

def main():
    idx = build_source_index()
    routes = json.loads((FS / "routes.json").read_text(encoding="utf-8"))
    demo_by_slug = {}
    for r in routes:
        if r["path"].startswith("/demos/"):
            slug = r["path"].split("/demos/")[1]
            demo_by_slug[slug] = r

    assert sorted(demo_by_slug.keys()) == sorted(SLUGS), f"Mismatch: {sorted(demo_by_slug.keys())}"

    # Track component usage across templates for D3
    # Canonical key for a source file:
    # - For framerusercontent.com/modules/<mod_id>/<ver>/<name>: canonical by content sha256 AND (mod_id, ver, name)
    # - Note: same component might have different mod_id/ver across templates (e.g. per-template EventCard vs shared Watermark)
    file_to_templates = defaultdict(set)          # rel_path -> set(slug)
    hash_to_files = defaultdict(set)              # sha256 -> set(rel_path)
    hash_to_templates = defaultdict(set)          # sha256 -> set(slug)
    stem_to_entries = defaultdict(list)           # stem -> list of (slug, rel_path, sha256, role, display_name, mod_id, ver)
    all_template_graphs = {}

    for slug in SLUGS:
        route = demo_by_slug[slug]
        entry_rel = route["page_source"]
        assert (FS / entry_rel).is_file(), f"Missing entry for {slug}: {entry_rel}"

        # BFS traversal
        visited = {}         # rel_path -> node dict
        queue = [entry_rel]
        incoming_kinds = defaultdict(set)
        imported_as = defaultdict(set)
        edges = []
        unresolved = []
        external_packages = defaultdict(set)  # pkg -> set of named imports (or *)

        while queue:
            cur = queue.pop(0)
            if cur in visited:
                continue
            p = FS / cur
            txt = p.read_text(encoding="utf-8", errors="replace")
            imps = parse_imports(txt)
            framer_apis = set()
            file_edges = []

            for imp in imps:
                spec = imp["specifier"]
                res = resolve_specifier(spec, cur, idx)

                # Extract local alias/variable name from import clause
                local_var = imp["clause"].split(",")[0].strip() if imp["clause"] else ""

                if res["type"] in ("runtime-package", "external-package"):
                    pkg = res["package"]
                    if pkg == "framer":
                        framer_apis.update(imp["named"])
                    external_packages[pkg].update(imp["named"] if imp["named"] else ["*"])
                    continue

                if res["resolved"]:
                    target = res["resolved"]
                    incoming_kinds[target].add(res["type"])
                    if local_var and not local_var.startswith("{"):
                        imported_as[target].add(local_var)
                    edge = {
                        "from": cur,
                        "to": target,
                        "specifier": spec,
                        "resolution_type": res["type"],
                        "match_method": res.get("match_method"),
                    }
                    if res.get("module_id"):
                        edge["module_id"] = res["module_id"]
                        edge["version"] = res["version"]
                    if res.get("other_copies"):
                        edge["other_copies_count"] = len(res["other_copies"])
                        edge["all_copies_identical"] = res.get("all_identical")
                    if res.get("warning"):
                        edge["warning"] = res["warning"]
                    edges.append(edge)
                    file_edges.append(target)
                    if target not in visited:
                        queue.append(target)
                else:
                    unresolved.append({
                        "from": cur,
                        "specifier": spec,
                        "reason": res.get("reason", "unknown"),
                    })

            # Parse module_id / version from path if applicable
            parts = cur.split("/")
            mod_id = parts[4] if len(parts) >= 7 and parts[2] == "framerusercontent.com" and parts[3] == "modules" else None
            ver = parts[5] if mod_id else None

            display_name = extract_component_display_name(cur, txt, is_entry=(cur == entry_rel))
            role = classify_role(cur, txt, incoming_kinds[cur], cur == entry_rel)
            demo_flags = detect_demo_only_flags(cur, txt, display_name, imported_as[cur])
            file_hash = idx["hashes"][cur]

            node = {
                "file": cur,
                "filename": Path(cur).name,
                "stem": Path(cur).stem,
                "display_name": display_name,
                "imported_as": sorted(imported_as[cur]),
                "role": role,
                "bytes": p.stat().st_size,
                "sha256": file_hash,
                "module_id": mod_id,
                "version": ver,
                "framer_apis": sorted(framer_apis),
                "imports_resolved": sorted(set(file_edges)),
                "demo_only": demo_flags,
            }
            visited[cur] = node

            file_to_templates[cur].add(slug)
            hash_to_files[file_hash].add(cur)
            hash_to_templates[file_hash].add(slug)
            stem_to_entries[Path(cur).stem].append({
                "slug": slug,
                "file": cur,
                "sha256": file_hash,
                "role": role,
                "display_name": display_name,
                "imported_as": sorted(imported_as[cur]),
                "module_id": mod_id,
                "version": ver,
                "is_demo_only": demo_flags["is_demo_only_file"],
            })

        # Second pass: update role/imported_as in case incoming_kinds was populated after visiting
        for cur, node in visited.items():
            txt = (FS / cur).read_text(encoding="utf-8", errors="replace")
            node["imported_as"] = sorted(imported_as[cur])
            node["role"] = classify_role(cur, txt, incoming_kinds[cur], cur == entry_rel)
            node["demo_only"] = detect_demo_only_flags(cur, txt, node["display_name"], imported_as[cur])

        # Aggregate stats
        all_framer_apis = sorted({api for n in visited.values() for api in n["framer_apis"]})
        files_to_port = [n for n in visited.values() if not n["demo_only"]["is_demo_only_file"]]
        demo_only_files = [n for n in visited.values() if n["demo_only"]["is_demo_only_file"]]
        files_with_demo_nodes = [
            {
                "file": n["file"],
                "role": n["role"],
                "reasons": n["demo_only"]["reasons"],
                "demo_only_nodes": n["demo_only"]["demo_only_nodes"],
                "demo_only_links": n["demo_only"]["demo_only_links"],
            }
            for n in visited.values()
            if n["demo_only"]["is_demo_only_file"]
            or n["demo_only"]["demo_only_nodes"]
            or n["demo_only"]["demo_only_links"]
        ]

        graph_obj = {
            "slug": slug,
            "route_path": route["path"],
            "route_id": route["route_id"],
            "chunk": route["chunk"],
            "entry_file": entry_rel,
            "summary": {
                "total_files": len(visited),
                "files_to_port": len(files_to_port),
                "demo_only_files": len(demo_only_files),
                "unresolved_imports": len(unresolved),
                "by_role": dict(Counter(n["role"] for n in visited.values())),
                "framer_api_count": len(all_framer_apis),
            },
            "framer_apis": all_framer_apis,
            "external_packages": {k: sorted(v) for k, v in sorted(external_packages.items())},
            "demo_only_strip_list": files_with_demo_nodes,
            "unresolved_imports": unresolved,
            "files": sorted(visited.values(), key=lambda x: (0 if x["role"] == "page" else 1, x["role"], x["filename"])),
            "edges": edges,
        }
        all_template_graphs[slug] = graph_obj

        # Write templates/<slug>/rebuild/source-graph.json
        rebuild_dir = TPL_DIR / slug / "rebuild"
        rebuild_dir.mkdir(parents=True, exist_ok=True)
        (rebuild_dir / "source-graph.json").write_text(
            json.dumps(graph_obj, indent=2, ensure_ascii=False) + "\n",
            encoding="utf-8",
        )

        # Write templates/<slug>/rebuild/source-graph.md
        md_lines = [
            f"# {slug} — Source Import Graph",
            "",
            f"- **Route**: `{route['path']}` (`route_id`: `{route['route_id']}`)",
            f"- **Chunk**: `framer-source/{route['chunk']}`",
            f"- **Entry source**: `framer-source/{entry_rel}`",
            f"- **Total resolved files**: {len(visited)} (**{len(files_to_port)} to port**, **{len(demo_only_files)} demo-only to strip**)",
            f"- **Unresolved imports**: {len(unresolved)}",
            f"- **Framer APIs used ({len(all_framer_apis)})**: " + ", ".join(f"`{a}`" for a in all_framer_apis),
            "",
            "## Files in Source Closure",
            "",
            "| Role | Name / Imported As | File (under `framer-source/`) | Module ID / Version | Size | Demo-only? |",
            "|---|---|---|---|---:|---|",
        ]
        for n in graph_obj["files"]:
            imp_names = ", ".join(n["imported_as"]) if n["imported_as"] else n["display_name"]
            if n["display_name"] and n["display_name"] not in imp_names:
                label = f"{n['display_name']} ({imp_names})" if imp_names else n["display_name"]
            else:
                label = imp_names or n["filename"]
            mod_ver = f"`{n['module_id']}` / `{n['version']}`" if n["module_id"] else "—"
            size_kb = f"{n['bytes'] / 1024:.1f} KB"
            demo_tag = "**STRIP FILE**" if n["demo_only"]["is_demo_only_file"] else (
                f"strip {len(n['demo_only']['demo_only_nodes'])} nodes / {len(n['demo_only']['demo_only_links'])} links"
                if (n["demo_only"]["demo_only_nodes"] or n["demo_only"]["demo_only_links"]) else "no"
            )
            md_lines.append(f"| `{n['role']}` | {label} | `{n['file']}` | {mod_ver} | {size_kb} | {demo_tag} |")

        md_lines += ["", "## Demo-Only Items to Strip", ""]
        if not files_with_demo_nodes:
            md_lines.append("None detected.")
        else:
            for item in files_with_demo_nodes:
                md_lines.append(f"### `{item['file']}` (`{item['role']}`)")
                if item["reasons"]:
                    for r in item["reasons"]:
                        md_lines.append(f"- **Reason**: {r}")
                if item["demo_only_nodes"]:
                    md_lines.append(f"- **Demo-only nodes ({len(item['demo_only_nodes'])})**:")
                    for dn in item["demo_only_nodes"]:
                        parts_s = []
                        if dn.get("data_framer_name"):
                            parts_s.append(f"`data-framer-name=\"{dn['data_framer_name']}\"`")
                        if dn.get("component"):
                            parts_s.append(f"component `{dn['component']}`")
                        if dn.get("nodeId"):
                            parts_s.append(f"`nodeId=\"{dn['nodeId']}\"`")
                        if dn.get("className"):
                            parts_s.append(f"`className=\"{dn['className']}\"`")
                        md_lines.append("  - " + ", ".join(parts_s))
                if item["demo_only_links"]:
                    md_lines.append("- **Demo-only links**: " + ", ".join(f"`{u}`" for u in item["demo_only_links"]))
                md_lines.append("")

        md_lines += ["## Framer APIs by File", ""]
        for n in graph_obj["files"]:
            if n["framer_apis"]:
                md_lines.append(f"- `{n['filename']}` ({n['role']}): " + ", ".join(f"`{a}`" for a in n["framer_apis"]))

        if unresolved:
            md_lines += ["", "## Unresolved Imports", ""]
            for u in unresolved:
                note = ""
                if "lodash.js@0.3.0" in u["specifier"]:
                    note = " *(tree-shaken/external Framer stdlib helper used only by `Slider.js` `throttle`; trivial to inline or use `lodash-es/throttle` in step 2; `Audio.js` has `showTrack: false` on all templates)*"
                elif "detectAutoSizingAxis.js" in u["specifier"]:
                    note = " *(re-exported by `default-utils/index.js` barrel but unused by any template component, so Rolldown tree-shook it out of the published sourcemap)*"
                md_lines.append(f"- From `{u['from']}`: `{u['specifier']}` — {u['reason']}{note}")
        else:
            md_lines += ["", "## Unresolved Imports", "", "None (100% resolved)."]

        (rebuild_dir / "source-graph.md").write_text("\n".join(md_lines) + "\n", encoding="utf-8")

    # ---- Build D3: framer-source/SHARED_COMPONENTS.md ----
    # Group non-page files by content hash (exact byte-identical modules) AND also analyze same-stem variants
    exact_groups = []
    for h, slugs in hash_to_templates.items():
        files_with_h = sorted(hash_to_files[h])
        # Get metadata from first occurrence
        sample_slug = sorted(slugs)[0]
        sample_node = next(n for n in all_template_graphs[sample_slug]["files"] if n["sha256"] == h)
        if sample_node["role"] == "page":
            continue
        all_imp_names = sorted({
            name
            for s in slugs
            for n in all_template_graphs[s]["files"]
            if n["sha256"] == h
            for name in n["imported_as"]
        })
        exact_groups.append({
            "sha256": h,
            "role": sample_node["role"],
            "filename": sample_node["filename"],
            "stem": sample_node["stem"],
            "display_name": sample_node["display_name"],
            "imported_as": all_imp_names,
            "is_demo_only": sample_node["demo_only"]["is_demo_only_file"],
            "templates": sorted(slugs),
            "count": len(slugs),
            "canonical_file": files_with_h[0],
            "all_files": files_with_h,
            "bytes": sample_node["bytes"],
        })

    shared_exact = sorted([g for g in exact_groups if g["count"] > 1], key=lambda x: (-x["count"], x["role"], x["filename"]))
    unique_exact = sorted([g for g in exact_groups if g["count"] == 1], key=lambda x: (x["templates"][0], x["role"], x["filename"]))

    # Also find "same logical component stem, different code variants" (e.g., WI5oxQl6s.js EventCard customized per template)
    stem_variants = []
    for stem, entries in sorted(stem_to_entries.items()):
        # Skip pages, metadata, and generic vendor bundles (ga.jspm.io index.js / index.es.js)
        if stem in ("index", "index.es"):
            continue
        non_page = [e for e in entries if e["role"] not in ("page", "metadata", "vendor")]
        if not non_page:
            continue
        unique_hashes = {e["sha256"] for e in non_page}
        unique_slugs = sorted({e["slug"] for e in non_page})
        if len(unique_hashes) > 1:
            by_hash = defaultdict(list)
            for e in non_page:
                by_hash[e["sha256"]].append(e)
            stem_variants.append({
                "stem": stem,
                "role": non_page[0]["role"],
                "display_names": sorted({e["display_name"] for e in non_page} | {n for e in non_page for n in e["imported_as"]}),
                "total_templates": len(unique_slugs),
                "variant_count": len(unique_hashes),
                "variants": [
                    {
                        "sha256_short": h[:10],
                        "templates": sorted({e["slug"] for e in es}),
                        "sample_file": es[0]["file"],
                    }
                    for h, es in sorted(by_hash.items(), key=lambda kv: -len({e["slug"] for e in kv[1]}))
                ],
            })

    # Union of Framer APIs across all 14 templates
    global_framer_apis = Counter()
    for slug, g in all_template_graphs.items():
        for api in g["framer_apis"]:
            global_framer_apis[api] += 1

    sc_lines = [
        "# Shared vs Unique Components Across the 14 Templates",
        "",
        "Generated from recursive import-graph resolution of all 14 `/demos/<slug>` template closures in `framer-source/src/`.",
        "",
        "> **Demo-only note**: Every `/demos/<slug>` template imports `KHQgVYK_f.js` (`Watermark`) and `LpQMHSxlP.js` (`FloatingButton` Buy-now pill), both of which should be stripped in step 2 along with demo `missingpieceinvites.com` / `rzp.io` links. `GeoPricing` / `Location_Currency` (`uPJGykgEo`) is only imported on marketing/product-card pages, not on any `/demos/<slug>` template page.",
        "",
        "## Summary",
        "",
        f"- **Templates analyzed**: {len(SLUGS)}",
        f"- **Byte-identical shared modules (used by ≥2 templates)**: {len(shared_exact)} (of which {sum(1 for g in shared_exact if not g['is_demo_only'])} to port, {sum(1 for g in shared_exact if g['is_demo_only'])} demo-only to strip)",
        f"- **Template-unique modules (used by 1 template, excl. page entry)**: {len(unique_exact)}",
        f"- **Multi-variant component stems (same Framer component ID/name, customized per template or template family)**: {len(stem_variants)}",
        f"- **Total distinct `framer` runtime APIs across all 14 template closures**: {len(global_framer_apis)}",
        "",
        "## 1. Byte-Identical Shared Modules (Port Once, Reuse Everywhere)",
        "",
        "These modules have identical SHA-256 content across multiple templates. Port each non-demo-only module **once** into a shared location (e.g. `src/components/shared/`) and import it from every template that uses it.",
        "",
        "| # | Component / Imported As | Role | Templates | Port / Strip | Canonical File (under `framer-source/`) |",
        "|---:|---|---|---:|---|---|",
    ]
    for i, g in enumerate(shared_exact, 1):
        names = ", ".join(g["imported_as"]) if g["imported_as"] else g["display_name"]
        if g["display_name"] and g["display_name"] not in names:
            label = f"`{g['filename']}` — {g['display_name']} ({names})"
        else:
            label = f"`{g['filename']}` — {names}"
        action = "**STRIP (demo-only)**" if g["is_demo_only"] else "Port once"
        tpls_str = "ALL 14" if g["count"] == 14 else ", ".join(g["templates"])
        sc_lines.append(f"| {i} | {label} | `{g['role']}` | {g['count']} ({tpls_str}) | {action} | `{g['canonical_file']}` |")

    sc_lines += [
        "",
        "## 2. Multi-Variant Components (Same Filename/Stem, Different Implementations by Template/Family)",
        "",
        "Framer assigns the same component filename (e.g., `WI5oxQl6s.js` for `EventCard`) when templates were forked from a common base, but each template (or family) has a different module ID / version with its own fonts, colors, or layout tweaks. Each distinct SHA-256 variant must be ported separately (or parameterized cleanly if verified pixel-identical).",
        "",
    ]
    for sv in sorted(stem_variants, key=lambda x: (-x["total_templates"], x["stem"])):
        names = ", ".join(sv["display_names"][:5])
        sc_lines.append(f"### `{sv['stem']}.js` — {names} ({sv['variant_count']} variants across {sv['total_templates']} templates)")
        for v in sv["variants"]:
            sc_lines.append(f"- `{v['sha256_short']}` ({len(v['templates'])} templates: {', '.join(v['templates'])}): `{v['sample_file']}`")
        sc_lines.append("")

    sc_lines += [
        "## 3. Template-Unique Non-Page Modules (Used by Only 1 Template)",
        "",
        "| Template | Role | Component / Imported As | File (under `framer-source/`) | Size |",
        "|---|---|---|---|---:|",
    ]
    for g in unique_exact:
        names = ", ".join(g["imported_as"]) if g["imported_as"] else g["display_name"]
        sc_lines.append(f"| `{g['templates'][0]}` | `{g['role']}` | `{g['filename']}` ({names}) | `{g['canonical_file']}` | {g['bytes']/1024:.1f} KB |")

    sc_lines += [
        "",
        "## 4. Per-Template Summary Matrix",
        "",
        "| Template | Total Files | To Port | Demo-Only Files | Unresolved | Framer APIs |",
        "|---|---:|---:|---:|---:|---:|",
    ]
    for slug in SLUGS:
        s = all_template_graphs[slug]["summary"]
        sc_lines.append(
            f"| `{slug}` | {s['total_files']} | {s['files_to_port']} | {s['demo_only_files']} | {s['unresolved_imports']} | {s['framer_api_count']} |"
        )

    sc_lines += [
        "",
        "## 5. `framer` Runtime APIs Used Across the 14 Template Closures",
        "",
        "| API | Templates Using It |",
        "|---|---:|",
    ]
    for api, cnt in global_framer_apis.most_common():
        sc_lines.append(f"| `{api}` | {cnt}/14 |")

    (FS / "SHARED_COMPONENTS.md").write_text("\n".join(sc_lines) + "\n", encoding="utf-8")

    # Print concise report
    print("=== D1 + D3 COMPLETE ===")
    total_unresolved = 0
    for slug in SLUGS:
        s = all_template_graphs[slug]["summary"]
        total_unresolved += s["unresolved_imports"]
        print(f"  {slug:18s}: total={s['total_files']:2d}, port={s['files_to_port']:2d}, demo_only={s['demo_only_files']:2d}, unresolved={s['unresolved_imports']}, apis={s['framer_api_count']}, roles={s['by_role']}")
    print(f"Total unresolved across 14 templates: {total_unresolved}")
    if total_unresolved:
        for slug in SLUGS:
            for u in all_template_graphs[slug]["unresolved_imports"]:
                print(f"  UNRESOLVED [{slug}]: {u['from']} -> {u['specifier']} ({u['reason']})")
    print(f"Shared byte-identical modules: {len(shared_exact)}, Unique modules: {len(unique_exact)}, Multi-variant stems: {len(stem_variants)}")
    print(f"Total distinct framer APIs in templates: {len(global_framer_apis)}")

if __name__ == "__main__":
    main()
