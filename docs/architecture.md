# Architecture

One frontend, with replaceable adapters. TanStack Query owns server-shaped cached state; React Hook Form owns wizard state; Zod validates booking commands before repository access. Lucide supplies icons, Recharts visualizes the current dataset, and Tailwind is integrated alongside application design tokens in CSS. Versions are resolved in package-lock.json; use npm ci for reproducibility.

```mermaid
flowchart LR
  Routes[React Router screens] --> Hooks[Query hooks]
  Routes --> Services[Validated command services]
  Hooks --> Services
  Services --> Contract[Repository interface]
  Contract --> Mock[In-memory demo adapter]
  Contract -. Phase 2 onward .-> Supabase[Supabase Auth / RPC / RLS]
```

The deterministic mock chooses the first compatible non-maintenance dock without overlapping active reservations. Times use half-open intervals. This is a UI demonstration, not the final scheduling engine: holidays, handling buffers, cargo catalogs, multiple time zones, server locks and capacity rules remain future work. Screens do not decide dock allocations. Mock bookings are not idempotent and do not offer cross-tab coordination.

The initial sample uses Chennai and Bengaluru (both Asia/Kolkata). Mock data is explicitly separate from future connected data; no automatic fallback may substitute fabricated operational data when a real backend fails.

Authentication, gate and notification-provider interfaces are contracts only. No secret credentials, privilege simulations or fake successful logins are implemented. A later composition root must explicitly select a connected repository.
