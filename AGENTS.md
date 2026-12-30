# AGENTS.md — Kova Lab (`01-retra-labs`)

- **Independence**: Keep this app completely self-contained. Never import from sibling folders or add a root workspace install.
- **Stack**: Next.js `16.5.3` (App Router, Turbopack), React `19.3.1`, TypeScript `5.9.3` strict (`<6.1.0` for `eslint-config-next`), Tailwind CSS `4.3.5`, GSAP `3.15.1` + `@gsap/react`, `better-sqlite3`, `bcryptjs`, `pdf-lib`, `zod` v4.
- **Conventions**:
  - Default to Server Components; isolate interactive state in `"use client"` modules under `src/features/` or `src/components/`.
  - All money is stored and computed in **integer paise** via `src/lib/money.ts`.
  - Keep cookies (`kova_lab_session`) and localStorage (`kova_lab_v1_*`) namespaced to this app.
  - Never reset `./data/kova-lab.sqlite` on startup; migrations and seeds are idempotent/non-destructive.
  - All downloaded sample PDFs must remain clearly watermarked until replaced with real verified records.
  - Keep `APP_MODE=live` guarding demo payments and COD.
- **Verification**: Run `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd test`, and `npm.cmd run build`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
