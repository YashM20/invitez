# Developer & Agent Guidelines

> Editing this file: keep it short and clear. Write lasting rules only; leave out file paths, names, tables and lists that change with the code.

A small Vite app that recreates the missingpieceinvites.com wedding-invite templates **pixel-exactly, with their full animation**, for personal use. Templates only: no marketing site, editor, payments or backend.

## Principles

- **Fidelity over taste:** the live original is the spec. Never "improve" a template's look, timing or layout. Every difference from the reference captures is a bug unless the plan lists it as deliberately dropped (the watermark and the Buy pill).
- **Port, don't paraphrase:** recreate templates from the recovered Framer source and our `framer` shim. Hand-written approximations are allowed only where the plan says so.
- **Fail loud:** no swallowed errors, silent fallbacks or placeholder assets. A missing asset or an unimplemented shim API throws in dev.
- **Performance is a feature:** no regression in bundle size, LCP, CLS or frame time without a written reason. Templates are code-split per route; heavy effects are lazy and respect reduced motion.
- **Personal use only:** the original illustrations, photos, copy and music are copyrighted. Never deploy publicly or push them to a public remote.

## Checks

- `bun run check` (oxlint + oxfmt check + tsc) passes on every change. Judge it by its exit code.
- A template change is done only when its visual diff against the reference captures passes at 390, 1024 and 1440 and its intro timeline matches.
- **Small change:** run only the checks and diffs for what you touched. **Shim change:** re-run the diffs for every ported template.

## Agent workflow

- Read the binding plan in `docs/plan/` before starting, and update its status section when a phase moves.
- Check what already exists (branches, running servers, status notes) before creating anything. Claim a template before porting it.
- Do not start nested subagents; this machine handles at most 2–3 agents at once. Run browsers one at a time.
- Search first, then read only the slices you need. The research folder is several GB; never read whole raw HTML, source maps or bundles.
- Write multi-line text (commit messages, scripts) to a file and pass the file.
- Run long commands in the background and wait for them. Don't poll with sleep.
- Lint only the files you changed.
- Treat `research/` as read-only reference data. The app copies what it needs through the asset pipeline and never imports from `research/` at runtime.
