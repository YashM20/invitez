# 07 — Quality pass Q2 brief (shared by all workers)

Owners: build-lead = city, city-2, meenaya, raabta, savethedate-city2 (cluster A) · worker-neon-2 = city-3, meenaya-2, raabta-2, mountain, whimsical (B+D) · worker-opus = ayodhya, beach, laavan, thalassa (C+E).

QUALITY PASS Q2: pixel fidelity per template. Breadth is done (docs/plan/06-breadth-report.md): all 14 templates pass smoke at 390, 1024 and 1440 with exact heights.

The verify tool is now deterministic (db15d29). It has a Playwright clock, a seeded RNG, the reference autoplay policy, an image-decode wait, and masks for the watermark, Buy pill, petals and meenaya-2 footer. City went from 17.8/64.4/54.1% to 5.7/0.75/0.68% avg masked at 390/1024/1440. Run `bun run scripts/verify.ts --help`, and read verify-reports/city-q1/report.md for an example.

GOAL per template (AGENTS.md "done"): masked diff ≤0.5% per settled frame at 390, 1024 and 1440, the intro timeline matching, and interactions OK (music, slideshow incl. dot click, countdown). Work biggest gap first.

1. Baseline: run verify for each of your templates at one width at a time, in the background, with stride ≥2 while iterating. Save to verify-reports/<slug>-q2-base/.
2. Read the compare_*.jpg images of the worst frames. Find the root cause in the ported source or the shim. Don't nudge pixels.
3. Fix, then re-verify only what you touched. Use stride=1 only for each template's final run, saved to verify-reports/<slug>-q2/.
4. Known nondeterminism to ignore, don't chase:
   - the slideshow phase vs the reference's wall-clock phase;
   - idle-loop phase fringes (~0.05–0.3%);
   - WebM blur in intro reference frames;
   - unseeded petals (masked).
     If a frame is above 0.5% only because of these, note it as "nondeterministic" rather than failing it.
5. If one gap resists for more than ~30 min, record it in verify-reports/<slug>-q2/notes.md and move on.

SHARED CHECKOUT (3 agents at once; strict):

- The dev server runs at http://127.0.0.1:5199 as a detached process. Don't start or kill one.
- Own only your templates. Never git add -A, `git add .`, stash, reset, checkout -- or clean.
- Commit right after each fix: git add <specific paths>, then git commit -F <msgfile>.
- Shim (src/framer-shim) and shared src/framer-modules edits:
  - before editing, run `git log -3 -- <file>` and `git diff <file>`;
  - keep the change minimal, faithful to the Framer runtime (framer-source/runtime/pretty/), and marked `// PORT:`;
  - commit it ALONE with a message naming the cause;
  - then run `bun run scripts/smoke.ts <all 14 slugs> --width 390` to catch regressions in other people's templates.
- Never re-run port.ts --force on templates you don't own. Hand edits carry `// PORT:`.
- Don't edit scripts/verify*.ts/py or scripts/smoke*. They're the lead's; tell the coordinator in your reply if they need a change.
- Don't edit docs/plan/STATUS.md. The coordinator compiles results.
- Browser: one headless browser at a time for you, with long runs in the background. The machine is shared with 2 other agents, so keep runs lean.
- research/ is read-only. Search it, and read slices only.
- Do NOT start subagents.

FINAL REPLY: commits (SHA plus one line each); per template, avg/max masked % at 390/1024/1440 before→after, intro t6000 %, and interactions; shim changes; what's left and why.
