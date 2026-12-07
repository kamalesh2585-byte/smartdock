# Security boundaries

Phase 1 contains no authentication or authorization. Its routes are deliberately public demo routes and its data is fictitious. No QR token, credentials or email are collected. Never put personal or operational information into this demo.

Future Supabase Auth will manage passwords, verification, reset and session expiry. Store only the project URL and public anon/publishable key in browser configuration. Never ship service-role keys. Warehouse membership policies and authorized RPCs must enforce scope independently of route guards. Users cannot select administrative roles at registration.

Gate tokens must be random opaque, expiring, stored hashed and consumed transactionally by authorized staff. Audit each transition. Add database tests for tenant isolation, direct-table bypasses, status transitions, concurrency, idempotency and token replay before production deployment. Current in-memory tests establish none of those backend guarantees.

CSV fields are quoted and leading formula characters neutralized. Future exports must also be authorized and warehouse scoped.
