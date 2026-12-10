# GhostMarketplace

GhostMarketplace is a multi-provider marketplace for eligible betting-code content. It is not a sportsbook, does not accept wagers, and does not guarantee outcomes.

## Workspace structure

- `frontend/` — public marketplace and provider workspace (Next.js, React, TypeScript).
- `admin/` — separate operations console (Next.js, React, TypeScript).
- `backend/` — API, MongoDB models, authentication, listings and moderation (Express, TypeScript).

## Technology

- Next.js 15, React 19 and TypeScript
- Tailwind CSS 4, Framer Motion and Lucide React
- Express 4, MongoDB/Mongoose 8 and Zod
- HttpOnly session cookies, bcrypt password hashing, JWT validation, AES-256-GCM encryption for private listing payloads
- Helmet, strict CORS allowlist and endpoint rate limits
- npm workspaces

## Local development

Requires Node.js 20.11+ and MongoDB.

```bash
npm install
cp backend/.env.example backend/.env
# Set MONGODB_URI and a random JWT_SECRET (32+ characters).
npm run dev
```

The frontend runs on port 3000 and API on port 4000. Start the admin separately:

```bash
npm run dev:admin
```

Validate all workspaces:

```bash
npm run typecheck
npm test
npm run build
```

Set `NEXT_PUBLIC_API_URL` in `frontend/.env.local` and `admin/.env.local` if the API is not at `http://localhost:4000`. Set `FRONTEND_URL` on the backend to a comma-separated allowlist, for example `http://localhost:3000,http://localhost:3001`.

## Initial implemented workflows

- Customer registration and sign-in with a two-hour HttpOnly session cookie.
- Explicit provider onboarding.
- Provider listing drafts and moderation submission.
- Public listing discovery, search, type filter and listing details.
- Public listing responses exclude private code content.
- Protected admin/moderator overview, listing queue and approve/reject actions.
- Order, payment-event, delivery-grant and append-only ledger data models.
- Provider-scoped sales and ledger history endpoints.
- Payment-provider adapter contract and strict amount/currency/reference reconciliation.
- Encrypted transactional email outbox created atomically with payment settlement.
- Separate Resend email worker with retry/backoff and stale-job recovery.
- Private delivery page for paid orders.
- Restricted admin commerce console for orders and email queue health.
- Guest checkout and webhook endpoints are wired but fail closed until an approved provider adapter is registered and commerce is explicitly enabled.
- Admin moderation decisions write audit-log records.
- Private admin promotion command (registered account required):

```bash
npm run admin:promote --workspace @ghostmarketplace/backend -- admin@example.com
```

Run the promotion command only from a trusted environment with database access. Never create an admin through public registration. Enable MFA and restrict the admin deployment before production.

## API overview

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `POST /api/auth/become-provider`
- `GET /api/listings`
- `GET /api/listings/:slug`
- `POST /api/listings` (provider)
- `GET /api/listings/provider/mine` (provider)
- `POST /api/listings/:id/submit` (provider)
- `GET /api/admin/overview` (admin/moderator)
- `GET /api/admin/listings` (admin/moderator)
- `PATCH /api/admin/listings/:id/moderation` (admin/moderator)
- `POST /api/checkout` (disabled until approved provider adapter is configured)
- `POST /api/payments/webhook` (provider-signed raw webhook; disabled without adapter)
- `GET /api/payments/orders/:reference/status`
- `GET /api/payments/delivery/:token` (requires high-entropy delivery token)
- `GET /api/provider-commerce/orders` (provider)
- `GET /api/provider-commerce/earnings` (provider)
- `GET /api/admin/commerce/orders` (admin only)
- `GET /api/admin/commerce/events` (admin only)
- `GET /api/admin/commerce/email-queue` (admin only)

## Security and launch status

This is an active foundation, not a production-ready marketplace. Provider-specific payment gateway integration and approval, actual email delivery configuration/monitoring, refunds, payouts, identity/age verification, MFA, full audit coverage, privacy controls, and provider verification workflows remain unfinished. Commerce endpoints are deliberately disabled by default.

Paid checkout and code delivery are intentionally disabled in the UI. Do not accept real payments or expose paid private content until the payment provider approves this exact marketplace model and server-side verification, idempotency, secure delivery, ledger and dispute workflows are implemented and tested.

For a Ghana-first launch, obtain Ghana-qualified legal advice and confirm current gaming, advertising, age, privacy and payment/payout requirements. Payment gateway technical availability is not regulatory approval.

See [plan.md](./plan.md) for the full product, security and phased delivery requirements.


### Transactional email worker

The backend queues delivery email in an encrypted MongoDB outbox during the same transaction that settles a verified payment. Run the worker as a separate Render background worker or scheduled process:

```bash
npm run worker:outbox --workspace @ghostmarketplace/backend
```

Configure `MONGODB_URI`, `CODE_ENCRYPTION_KEY`, `RESEND_API_KEY`, and `EMAIL_FROM`. The worker processes one due message per invocation, retries with exponential backoff, and marks messages failed after eight attempts. Schedule it to run frequently or deploy it as a continuously supervised worker. Never commit provider credentials.
