# Development roadmap

1. Frontend foundation (this phase): routes, layout, models, mock repository, service contracts, booking demonstration and frontend checks.
2. Database: normalized schema, constraints, migrations, RLS and isolation tests.
3. Authentication: Supabase Auth, verification/reset, sessions, warehouse roles and protected routes.
4. Resource management: warehouse/dock editing, operating hours, holidays, profile management and production vehicle ownership.
5. Booking: atomic create/reschedule, buffers, full compatibility, idempotency, explicit backend lifecycle and concurrent reservation tests.
6. Operations: secure QR generation/scanning, manual reference verification, gate transitions, eligibility-aware queue and realtime.
7. Notifications: persisted in-app events, outbox, bounded retries and optional local email testing/provider integration.
8. Reporting/security/deployment: authorized reports, historical metrics, date-range analytics, end-to-end security verification and Cloudflare Pages deployment.

Await user instruction before Phase 2. Missing calendar/timeline, rescheduling, profiles, staff administration, gate operation and all connected features belong to subsequent phases; no disabled placeholder buttons pretend these are implemented.
