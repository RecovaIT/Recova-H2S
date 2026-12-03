# Recova codebase audit

Audit date: 3 December 2026

Repository audited: `recova-h2s`, branch `main`, commit `b311faf`

## Scope

The checkout contains one unified platform rather than separate doctor and patient repositories:

- `backend/`: FastAPI, PostgreSQL, six-agent engine, auth, RBAC, referrals, notifications, FHIR, HIE adapters, queue, migrations and tests.
- `frontend/`: Next.js portal, clinical dashboard, admin, authority, Core, Loop, Neuro and WorkSafe workspaces.
- `legacy/brain/`: earlier standalone Brain prototype. It is not the current production path.
- `deploy/`, `docker-compose.vps.yml`, scripts and documentation.

There are no separate doctor or patient repositories in the checked-out Git history. The doctor/centre/admin surfaces are implemented inside the unified frontend and backend.

## Fresh checks performed

- Git working tree: clean on `main`.
- Python source compilation: passed with `python -m compileall -q backend/app backend/tests`.
- Frontend dependency installation: not reproducible in this Windows environment. `npm ci` fails with `ENOTEMPTY` while removing package directories under `node_modules`, and the current machine uses Node 24/npm 11 while the repository targets Node 20/22 and the Docker image uses Node 22.
- Because the frontend install did not complete, a fresh TypeScript, Vitest, ESLint or production-build result cannot be claimed for this checkout.
- Historical release validation in `docs/release-validation-2026-11-19.json` reports 37 backend tests, 22 frontend tests, typecheck, ESLint, build and browser checks. Those results are dated evidence, not a fresh audit result.

## What is implemented

- Tenant-scoped auth, session cookies, CSRF, RBAC and invitation flows.
- Six-agent pipeline with deterministic Gate 2 emergency bypass and Agent 4 scoring.
- Honest `provider_not_configured` handling for Agent 5 when no LLM is configured.
- PostgreSQL-backed job queue with retries, stale-job recovery and a separate worker.
- PostgreSQL LISTEN/NOTIFY support for cross-process pipeline events.
- Patient portal with enrolment-scoped check-ins, consents, wearable CSV import, cognitive sessions, notices, care details and referral views.
- Clinical dashboard, review/signature flows, referral tracking, FHIR bundle construction and WorkSafe k-anonymity logic.
- Production VPS compose file with HTTPS defaults, dedicated worker and automatic Alembic migration in the backend image.

## Remaining work by engine

### Release and deployment engine

1. Pin and document the supported Node/npm versions, repair the Windows clean-install path, and prove `npm ci`, typecheck, Vitest, ESLint and production build in CI.
2. Run the VPS compose stack from a clean checkout with PostgreSQL, API, worker and frontend together.
3. Initialize the first operator through `/operator/setup`, then run authenticated smoke tests on the public host.
4. Verify the worker can process a queued pipeline, notification retry and scheduled SLA job while the API is serving requests.
5. Add deployment checks for database migration head, secret presence, HTTPS cookie settings and trusted origins.

### Shared clinical engine

1. Run the benchmark suite against the live PostgreSQL runner and retain the resulting benchmark rows and artifacts.
2. Test API-to-worker SSE delivery in the deployed topology, including an emergency bypass. The code supports PostgreSQL LISTEN/NOTIFY, but this topology is not freshly load-tested here.
3. Reconcile the Python scoring implementation with the legacy TypeScript scoring prototype and explicitly version the agreed statistical definition.
4. Obtain clinical review of baselines, thresholds, emergency rules, confounder adjustments and DECIDE-AI governance.
5. Verify that consent revocation, emergency-only processing and clinician sign-off behave correctly under queued and retried runs.

### Patient portal engine

1. Complete live patient invitation and staff provisioning for real facilities. Seeded accounts remain synthetic test fixtures.
2. Configure and validate Apple Health, Fitbit and Garmin/device OAuth or an approved export bridge. The UI correctly leaves these unavailable until configured.
3. Test assessment assignment, full assessment history, consent evidence, wearable provenance and duplicate/idempotency behavior across mobile and desktop.
4. Verify real email, SMS/WhatsApp and patient notification delivery using sandbox credentials and provider receipts.
5. Complete Arabic clinical copy review and RTL review with a qualified reviewer.

### Clinician, centre and admin engine

1. Run a fresh browser walkthrough of patient search, chart review, emergency queue, clinical signature, referrals, reports and FHIR export.
2. Validate metric definitions and denominators for risk counters, active-patient percentages, sleep summaries, recovery duration, SLA states and appointment states.
3. Test the full referral lifecycle, including booking, missed appointment, escalation, acknowledgement, closure and idempotent retries.
4. Verify clinician licence capture, signature hashing, audit-event persistence and permission enforcement with multiple tenants and roles.
5. Confirm exports, downloads, report filters and error states in the deployed environment.

### WorkSafe engine

1. Exercise the k-anonymity boundary at fewer than five, exactly five and more than five workers.
2. Verify that supervisors cannot obtain identifiable worker data through alternate endpoints, exports or browser requests.
3. Test Occupational Health Director views, interventions, heat-index calculations and emergency heat bypass with real persisted records.

### Integrations and governance engine

1. Configure and test SMTP, Twilio, Malaffi and Sahatna in sandbox or approved test environments. Unconfigured integrations are intentionally honest but are not delivery evidence.
2. Confirm dedicated production `FIELD_ENCRYPTION_KEY`, secret rotation, backup/restore, log redaction and retention policy.
3. Complete UAE/FCT/Lagos regulatory, privacy, clinical-safety and data-processing review appropriate to the deployment jurisdiction.
4. Record a data-protection impact assessment, incident response procedure, access-review schedule and clinical escalation contacts.

### Product and validation engine

1. Run iOS Safari, Android Chrome, desktop Chrome/Edge and responsive checks for all four tracks.
2. Verify keyboard navigation, screen-reader labels, focus management, Arabic RTL layout and error announcements.
3. Produce a judge/customer walkthrough using persistent, resettable synthetic cases and clearly separate benchmark performance from clinical validation.
4. Archive or clearly label `legacy/brain` as non-production so it is not confused with the unified path.

## Historical findings that must be rechecked

The October functional audit recorded issues such as mobile sleep defaults, centre task/report-history routes, journal mood rendering, filters, scheduling placeholders and recovery-duration discrepancies. The current unified branch has different route structure and a new portal implementation, so those findings are not automatically current defects. Re-run them in the current deployed build before closing or reopening them.

## Highest-priority order

1. Reproducible clean install and CI checks.
2. Production compose startup and authenticated smoke tests.
3. Live worker/SSE/emergency pipeline test.
4. Patient invitation and provider-delivery verification.
5. Clinical metric and governance sign-off.
6. Device integrations, Arabic/RTL review and cross-browser accessibility.

The codebase is substantial and functionally broad, but it should not be described as production-complete until these runtime, clinical, integration and deployment checks have evidence from the current commit.
