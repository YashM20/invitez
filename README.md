# invitez

A small Vite + React app of animated wedding-invite templates.

- **`src/templates/`**: pixel-exact recreations of the missingpieceinvites.com templates, ported from
  their recovered Framer source through a local `framer` shim, with the full intro and scroll animation.
- **`originals/`** and **`src/originals/`**: our own invite templates, built from scratch with original
  concepts, art, copy and motion.

> The recreated templates' illustrations, photos, copy and music belong to their original authors and
> are included for personal study only. They are not licensed for reuse.

See [`GOAL.md`](GOAL.md) for scope, [`DESIGN.md`](DESIGN.md) for design notes and [`docs/plan/`](docs/plan/)
for the build plan.

## Getting started

```sh
bun install
bun run dev      # start the dev server
bun run build    # production build
bun run check    # oxlint + oxfmt check + tsc
bun run verify   # visual diffs against the reference captures
```
