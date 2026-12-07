# Database design — planned Phase 2

No migrations have been applied or generated in Phase 1. The following is a design target, not an implemented schema.

```mermaid
erDiagram
  organizations ||--o{ warehouses : owns
  warehouses ||--o{ warehouse_memberships : scopes
  profiles ||--o{ warehouse_memberships : assigned
  profiles ||--o{ vehicles : owns
  warehouses ||--o{ docks : contains
  warehouses ||--o{ operating_hours : opens
  warehouses ||--o{ warehouse_holidays : closes
  docks ||--o{ dock_unavailability : blocks
  docks ||--o{ appointments : reserves
  vehicles ||--o{ appointments : visits
  appointments ||--o{ appointment_status_history : changes
  appointments ||--o{ queue_entries : queues
  appointments ||--o{ qr_passes : authorizes
  profiles ||--o{ notifications : receives
  notifications ||--o{ notification_outbox : delivers
  profiles ||--o{ audit_logs : acts
```

Use UUID keys, foreign keys, UTC timestamptz, server defaults, checks, ownership indexes and warehouse-scoped RLS. profiles references auth.users; staff assignment must be privileged. Preserve cancelled appointments and append status history with actor and timestamp.

Plan a GiST exclusion constraint for active dock reservation ranges using `[)` boundaries and btree_gist. Atomic booking/reschedule RPCs must validate operating hours, holidays, buffers, vehicle compatibility and membership under locks, then write reservation, audit and notification events together. A caller-scoped unique idempotency key must return the original response on retry. Test with two independent authenticated database connections; frontend tests cannot verify this guarantee.
