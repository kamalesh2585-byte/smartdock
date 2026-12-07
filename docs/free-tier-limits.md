# Free-tier operating assumptions

Phase 1 uses no hosted database, paid API or metered AI service. Local use requires only Node and a browser. Production free-tier eligibility, quotas and pricing must be checked against provider documentation at deployment time; no quota amounts are assumed here.

For later Supabase and Cloudflare use, measure database size, egress, Auth traffic, realtime connections/messages and build limits. Use warehouse-scoped subscriptions, pagination, cached availability and visibility-aware refresh. Avoid constant polling and replace realtime with conservative polling only when required. Disable outbound email unless a provider is explicitly configured. Maintain backups/export plans and do not assume a free plan includes production SLA or indefinite retention.
