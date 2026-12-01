# Torisom Backend (Express + MongoDB, modular monolith)

Implements the Torisom *Backend Requirements & Architecture* spec **without Redis/BullMQ** (skipped on purpose).

## What is different because Redis/BullMQ is skipped
| Spec said | Now |
|---|---|
| Redis rate-limit counters | `express-rate-limit` in-memory (per instance) |
| BullMQ booking-expiry job | In-process sweeper (`src/jobs/bookingExpiry.ts`, every 60s). Safe with many instances: expiry is a guarded DB transition, seats release exactly once |
| BullMQ email/notification queue | `sendEmail` only logs (no SMTP yet); in-app notifications are stored in MongoDB |
| Redis cache | none |

When you add Redis later, only `middlewares/security.ts`, `jobs/` and `services/email.service.ts` change.

## Run it
```bash
cp .env.sample .env            # set the 3 secrets (see comment in the file)
docker compose up -d mongo     # replica set (needed for transactions)
npm install
npm run dev                    # http://localhost:5000/health/ready
ADMIN_EMAIL=you@example.com ADMIN_PASSWORD='a-long-password' npm run seed:admin
```
Or everything in Docker: `docker compose up --build`.

Other scripts: `npm run typecheck`, `npm test`, `npm run build`, `npm run db:indexes` (run on deploy; autoIndex is off in production), `npm run webhook:simulate -- <paymentId> [success|failed]`.

## Try the main flow (cookies are HttpOnly; use Postman or `curl -c/-b`)
1. `POST /api/v1/auth/register` -> always a **tourist** (a `role` field is ignored).
2. Tourist applies: `POST /api/v1/agencies` -> agency is `pending`.
3. Admin (seeded) logs in -> `PATCH /admin/agencies/:id/verify {"status":"verified"}` -> owner becomes role `agency`.
4. Admin: `POST /admin/destinations`.
5. Agency: `POST /agency/packages` -> `POST /agency/packages/:id/submit` -> admin `PATCH /admin/packages/:id/moderate {"decision":"approve"}`.
6. Agency: `POST /agency/departures`.
7. Tourist: `POST /bookings` with header `Idempotency-Key: <unique 8+ chars>` -> `POST /payments/checkout {"bookingId"}`.
8. Play the gateway: `npm run webhook:simulate -- <paymentId>` -> booking becomes `confirmed`.
9. Not paid within `BOOKING_HOLD_MINUTES` -> booking `expired`, seats returned once.

Money is stored as **integers in minor units** (e.g. paisa). Prices, role, ownership, payment status and seat counts are never read from the client.

## Modules (all under `/api/v1`)
auth, users, agencies (+members, guides, dashboard, revenue), destinations, packages, departures, bookings, payments (+refunds, signed webhook), guides (+assignments), reviews, wishlists, notifications, admin (dashboard, users, agencies, packages, bookings, reviews, audit logs, destination CRUD).

## Honest status
- Verified here: TypeScript compiles strictly, 12 unit tests pass (refund policy, webhook signature), app boots, env fails fast, auth/validation/404/webhook-signature paths respond correctly.
- **Not verified here:** anything that needs a live MongoDB (transactions, seat reservation under concurrency, webhook flow end to end). The sandbox has no MongoDB. Before trusting it, run the integration/concurrency tests listed in section 16 of the spec against the Docker replica set (Supertest + a test DB; k6 for the "last seats" race).
- Not built yet: coupons, Cloudinary image upload (images are `{url, publicId}` fields for now), real SMTP, a real payment gateway (only the `mock` provider; add one class implementing `PaymentProvider`, and decide currency/commission/payout rules from section 20), OpenAPI docs, CI/CD, production hardening (TLS, backups, monitoring).
- `mock` provider is blocked when `NODE_ENV=production`.
