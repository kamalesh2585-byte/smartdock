# Reference repository review

Reviewed on 7 December 2026 from shallow checkouts in the adjacent `reference-research` directory. This is a bounded static review, not a security audit or a claim that upstream test suites were run. No source or UI was copied. File links below are pinned to the reviewed commits.

## Warp Tools

Commit `0646e7491771b7f5ddd2934fcac6e8ecb566c7fd` · MIT.

Inspected ARCHITECTURE.md, package structure, carrier-management database/schema/migration paths, UI component paths and [carrier API route](https://github.com/wearewarp/warp-tools/blob/0646e7491771b7f5ddd2934fcac6e8ecb566c7fd/apps/carrier-management/src/app/api/carriers/route.ts). Turborepo groups independently runnable Next.js logistics apps with shared UI/config/domain packages. Carrier storage uses Drizzle with SQLite migrations; the route uses Zod, search parameters and sorting. Reusable StatusBadge, Toast and sidebar components are separate files. The inspected GET route has independent search and sort branches; such patterns require combined-filter tests rather than assuming composability. No dock reservation algorithm was established from these files. Adopt domain separation and migration discipline; retain one Vite app and Supabase/Postgres rather than copying the monorepo or SQLite architecture. Tests were not executed.

## OpenWMS

Commit `9d263bf65ec75301e0302539ae7bf581412742b8` · Apache-2.0.

Inspected [pom.xml](https://github.com/openwms/org.openwms/blob/9d263bf65ec75301e0302539ae7bf581412742b8/pom.xml), LICENSE and doc/src/05_building_block_view.adoc. The root is a Maven POM project using parent version 28.0, with PostgreSQL/H2 profiles. Its architecture describes WMS, TMS, COMMON and CORE responsibilities and synchronous/asynchronous communication. This root repository is not a self-contained source implementation of every referenced service; concrete booking validation, API errors, models and tests were not verified here. Adopt explicit responsibility boundaries and architecture documentation. Do not introduce its microservice infrastructure into the MVP.

## Appointment System

Commit `5ff3f98b684bccc44a61d5bc42ea6b5eaee65810` · package.json declares **UNLICENSED**; no reuse authorized.

Inspected [appointments.service.ts](https://github.com/LowellLim/appointment-system/blob/5ff3f98b684bccc44a61d5bc42ea6b5eaee65810/src/appointments/appointments.service.ts), scheduling/availability.service.ts, scheduling/domain/slot-generator.ts, package.json and test file inventory. NestJS modules use MikroORM/PostgreSQL; availability parses warehouse-local dates through Luxon and rejects malformed calendar dates. Slot generation has explicit operating windows, day-off dates and recurring/date-specific unavailable periods. Appointment operations use transactional callbacks and pessimistic locks, with explicit conflict/unauthorized/not-found errors; cancellation-token helpers include generation, hashing and matching. Unit specs and test/app.e2e-spec.ts exist; they were not run. Adopt concepts only: pure slot logic, explicit errors, transaction-time revalidation and cancellation authorization. None of this establishes that a frontend preview can prevent production races.

## TreeMendous

Commit `5ddd6ff2f055e876261e531c7a6855e9a2aef1dd` · BSD-3-Clause.

Inspected [README](https://github.com/josephjohncox/TreeMendous/blob/5ddd6ff2f055e876261e531c7a6855e9a2aef1dd/README.md), treemendous/protocols.py, LICENSE and test inventory. Python/C++ range-set library with a protocol separating implementations and first-fit/allocation APIs. It defines exact half-open integer spans, specialized native batches and process-local application engines; multidimensional APIs are labeled experimental. It is not a warehouse database, authentication layer or distributed booking service. Tests span allocation/application edge cases but were not executed. Adopt `[start,end)` boundary reasoning and compatibility predicates. Use Postgres exclusion constraints for distributed reservation integrity instead of adding this Python dependency.

## Simple WMS

Commit `d0b1cbe76ea5dc1ba0ebb68ac444522263cd075f` · MIT.

Inspected [api/README.md](https://github.com/q7-technology/simple-wms/blob/d0b1cbe76ea5dc1ba0ebb68ac444522263cd075f/api/README.md), api/wms/services/access.py, api/wms/api/envelope.py, Alembic migration inventory and LICENSE. FastAPI routes, SQLAlchemy model modules, service layer, PostgreSQL tests, queue worker and Alembic migrations are separated. The inbound envelope uses strict Pydantic fields and a message_id; access helpers generate opaque API keys and retain hashes, with warehouse/scope fields. The README describes a backoff event worker and a ledger service as the exclusive stock-ledger writer. Inventory includes session/operator-role, receipts, deliveries and two-factor migrations. No dock scheduling algorithm was verified. Adopt strict command contracts, warehouse scoping, one authorized mutation path and a future database outbox; do not introduce inventory-ledger scope. Tests were not run.

## SmartDock decisions

Original React components and design; no upstream code or visual assets embedded. Phase 1 implements repository contracts, pure data-shaped mocks and command validation. Later phases must provide backend isolation, atomic scheduling, QR replay protection and outbox guarantees before those features can be described as operational. Reference research checkouts are outside the deliverable project.
