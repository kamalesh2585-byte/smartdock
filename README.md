# SmartDock

Phase 1: an original warehouse appointment frontend built with React, strict TypeScript and Vite. **Demo only. No Supabase backend, authentication, durable bookings, secure gate passes, realtime or email delivery is connected.** Data lives in memory and resets on reload. The fixed sample operating day is 7 December 2026, displayed in Asia/Kolkata.

## Run

Use Node 24 LTS or newer supported by Vite.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:5173. No environment values or account are needed.

```sh
npm run typecheck
npm run lint
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

## Implemented

- Responsive operations overview, dark mode, dock cards and sample-data-derived metrics.
- Appointment search, status filters, pagination, detail dialog and confirmed-booking cancellation.
- Three-step booking wizard with preserved values, Zod validation, in-memory dock compatibility/overlap checks and confirmation reference.
- Warehouse directory, multi-vehicle registration, driver landing view, illustrative queue, in-app notifications and operation chart.
- CSV export with quoting and spreadsheet-formula neutralization.
- Repository and service interfaces for later adapters. No mock role switch is represented as authorization.

## Project map

`src/app` composes providers/router; `components` contains UI/layout; `features` contains screens; `hooks` wraps Query caching; `services` validates commands; `repositories` provides contracts and the session-only adapter; `types` contains domain models. Unneeded folders and backend placeholders are intentionally omitted until implemented. See [architecture](docs/architecture.md), [reference review](docs/repository-analysis.md) and [roadmap](docs/development-roadmap.md).

Phase 2 is intentionally not implemented. Database-level security, concurrency, idempotency and authorization tests cannot pass meaningfully against this frontend and are scheduled with the corresponding backend phases. Do not deploy this prototype for real warehouse operations.
