# Kova Lab — Standalone Editorial Storefront (Port 3001)

Independent Next.js App Router storefront demo for India (INR pricing, fictional inventory, watermarked sample batch PDFs, local payment simulator, and SQLite persistence).

## Commands (Windows PowerShell)

```powershell
npm.cmd ci
npm.cmd run setup         # Creates .env (if missing), migrates & seeds SQLite non-destructively, builds WebP pack art
npm.cmd run create-admin  # Creates or upgrades a local admin account (no public default password)
npm.cmd run dev           # Starts on http://127.0.0.1:3001
npm.cmd run lint          # ESLint CLI
npm.cmd run typecheck     # tsc --noEmit
npm.cmd test              # Node test runner on isolated SQLite DBs
npm.cmd run build         # Production build
npm.cmd start             # Serve production build on http://127.0.0.1:3001
```

## Editing Guide

| What to change | File path |
| --- | --- |
| Working name, wordmark, nav, footer, notice gate, pricing/GST/shipping rules, contact placeholders | `src/config/site.ts` |
| Palette tokens & base typography | `src/app/globals.css` |
| Fonts (`Space Grotesk`, `Inter`, `IBM Plex Mono`) | `src/app/layout.tsx` |
| Hero copy, 3-step quality story, support tabs, FAQs, journal articles, policy drafts | `src/content/site-content.ts` |
| Original packaging artwork generator & output WebP assets | `scripts/generate-assets.ts`, `public/images/`, `public/brand/` |
| GSAP timing constants & reduced-motion hook | `src/lib/motion/index.ts` |
| Seeded demo products, variants & batch docs | `src/server/seed-data.ts` (never overwrites admin edits) |
| Live products, stock, orders, batch docs & enquiries | Edit directly in `/admin` (persisted in `data/kova-lab.sqlite`) |
| Payment / mail / delivery adapters | `src/server/providers/payment.ts`, `mail.ts`, `delivery.ts` |

## Required Environment Variable Names (no secrets)

- `APP_MODE` (`demo` or `live`)
- `SITE_URL` (`http://127.0.0.1:3001`)
- `COOKIE_PREFIX` (`kova_lab`)
- `DATABASE_PATH` (`./data/kova-lab.sqlite`)
- `OUTBOX_DIR` (`./storage/outbox`)
- `DOCUMENTS_DIR` (`./storage/documents`)
- `APP_SECRET` (auto-generated random hex by `npm run setup`)
- `ENABLE_DEMO_PAYMENT`, `ENABLE_COD`, `ENABLE_AGE_GATE`, `DISABLE_FEES_FOR_TEST`
- Optional live keys (unconfigured in demo): `PAYMENT_KEY_ID`, `PAYMENT_KEY_SECRET`, `PAYMENT_WEBHOOK_SECRET`, `SMTP_*`, `WHATSAPP_URL`, `INSTAGRAM_URL`

## Persistent Storage Note

For future hosting, mount persistent disk volumes for `./data/` (SQLite WAL files) and `./storage/` (outbox previews/documents), and set `APP_MODE=live` to automatically disable test payment simulators and demo COD.
