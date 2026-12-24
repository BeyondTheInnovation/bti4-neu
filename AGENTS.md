# Neu

A neumorphic component library distributed as a shadcn registry (not an npm package), with a documentation and playground site built on the same components.

## Stack

Bun, Next.js static export, TypeScript, Tailwind 4, shadcn CLI registry, Fumadocs. `docs/STRUCTURE.md` maps the tree and the registry pipeline.

## Commands

- `bun run registry:build` regenerates `public/r/` from `registry.json`.
- `bun run test` is Playwright, not `bun test`; install the browser once with `bunx playwright install chromium`.
- `bun run scorecard:measure` needs a running dev server (`--base`, default `http://localhost:3000`) and Google Chrome. It writes the figures behind the README accessibility table.
- Before pushing: `bun run lint`, `bun run format:check`, `bun run typecheck`, `bun run test` and `bun run build`.

## Conventions

- Read `docs/FOUNDATION.md` before touching the shadow tokens; every component derives its shadows from the shared `--neu-*` variables.
- A new component needs a `registry.json` item, a `lib/catalog.ts` entry, an example mapped in `lib/examples.tsx`, and an MDX page listed in `content/docs/components/meta.json`. Internal primitives (`neu-knob`, `neu-sliding-key`, `neu-menu`, `neu-press-label`) need only the registry item.
- A key that sinks on press wraps its content with `withPressLabel` (and lists `neu-press-label` in its registry dependencies) so the label rides the face down.
- The theme CSS exists twice: `registry/neu/neu-theme/neu-theme.css` and the `neu-theme` item's `css` field in `registry.json`. Change both together.
- Sign off every commit (`git commit -s`): the DCO check on pull requests into `main` fails without it.

## Gotchas

- Next.js here may differ from your training data; read `node_modules/next/dist/docs/` before relying on an API.
- `public/r/` is tracked build output: commit it with any registry change, or CI fails.

## Deployment

`main` deploys the static export to a Cloudflare Worker through Workers Builds; `development` deploys nothing. `DEPLOYMENT.md` has the build, URL and health rules.

- Every route must prerender: no request-time APIs, and a route handler needs `export const dynamic = "force-static"`.
- Build the export on Linux. A Windows build misnames the router's prefetch files.

<!-- >>> native-project (managed by Native — refresh with `native sync`; edit the project's record in Native, not here) >>> -->
<!-- native-project: BTI4 · 1ebf50e4bcc3 · rendered 2026-12-22 -->

This checkout is a Beyond The Innovation project and its code is `BTI4`. Tasks are `BTI4-<n>`; branches are `type/bti4-<n>-short-slug` and commits `BTI4-<n>: imperative description`, with no AI or tool attribution.

The project's name, client, status, deployment and ops notes live on the Native record, not here, since they change: `native call projects.fetch id=BTI4 include_metadata=true`.

How we work: `~/.native/TEAM.md`, installed by `/native:resync`.

<!-- <<< native-project <<< -->
