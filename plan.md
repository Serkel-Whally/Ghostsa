# GhostMarketplace — Product & Technical Plan

> **Tagline:** Enter the Unknown. Discover More.  
> **Business model:** Free listings + individual paid codes + optional provider subscriptions.  
> **Status:** Product specification / pre-development plan.

## 1. Executive summary

GhostMarketplace is a multi-provider marketplace where independent providers publish free betting-code listings, sell individual premium codes, and optionally offer subscription access to eligible content. Buyers can browse without an account and complete eligible purchases through guest checkout.

GhostMarketplace is a marketplace, not a bookmaker. It does not accept wagers, set odds, operate betting accounts, or guarantee outcomes. It provides discovery, listings, checkout, payment verification, secure delivery, provider tools, moderation, and customer support. This positioning does not remove the need to assess gambling-related laws and payment-provider restrictions in every market.

### Product principles

1. Marketplace first: support many independent providers.
2. Guest-friendly buying: browsing and eligible checkout do not require registration.
3. Free and paid coexist: free listings support discovery; paid listings and subscriptions support monetization.
4. Trust before growth: transparent listings, verified payments, secure delivery, clear policies, and audit trails.
5. No guaranteed outcomes: never imply a code or provider can guarantee winnings.
6. Lean launch: prove the core marketplace before building advanced features.

## 2. Vision, audience, and positioning

**Vision:** Become a recognizable marketplace for discovering betting-code content from independent providers, with transparent profiles and dependable digital delivery.

**Audiences**
- Buyers: adults legally permitted to access the service in their jurisdiction.
- Providers: eligible adults or businesses publishing betting-code content and meeting verification and policy requirements.
- Administrators and moderators: authorized staff operating the marketplace and handling reports, listings, and disputes.

**Positioning:** A dark, premium, sports-oriented marketplace—not a sportsbook or traditional bookmaker.

### Brand direction

- Name: GhostMarketplace
- Tagline: Enter the Unknown. Discover More.
- Supporting phrase: Discover. Share. Trade.
- Shadow Black: #09090D
- Blood Red: #B80025
- Phantom Purple: #6426A8
- Ghost White: #EAE5F2
- Personality: mysterious, confident, premium, modern, readable, and trustworthy.
- UX rule: gothic styling is an accent; navigation, prices, checkout, risk notices, and account controls must remain clear and accessible.

## 3. Business model

### Free listings
Providers publish free codes to build an audience and establish a track record. Listings still require accurate event details, publication time, expiry/event time where relevant, and applicable disclosures. Free listings follow the same moderation standards as paid listings.

### Individual paid listings
Providers set a price within platform limits. Buyers pay through an approved payment provider. The code is released only after the backend independently verifies payment. The platform records its disclosed commission and the provider's net proceeds.

### Provider subscriptions
Subscriptions are optional and provider-specific. A provider may offer recurring access to eligible subscriber-only content. Buyers must see the price, billing interval, renewal terms, included content, cancellation method, and refund rules before subscribing. Subscriptions must not promise profits or guaranteed wins.

### Platform revenue
- Commission on eligible completed paid sales.
- Provider subscriptions: Free, Ghost Pro, and Ghost Elite.
- Optional featured placements and promotional campaigns, subject to advertising rules.
- A possible future buyer membership only after demand and legal review.

### Illustrative provider tiers

| Plan | Audience | Potential benefits |
|---|---|---|
| Free | New and casual providers | Storefront, free and paid listings, basic sales view |
| Ghost Pro | Established providers | Advanced analytics, customization, subscriber tools, possible reduced commission |
| Ghost Elite | High-volume providers | Expanded analytics, advanced branding, priority support, promotional tools |

Exact prices, limits, commission rates, and benefits are launch decisions. Paid promotion must be clearly labeled and must never bypass moderation or safety rules.

## 4. Roles and permissions

| Capability | Guest | Buyer | Provider | Moderator | Admin |
|---|---:|---:|---:|---:|---:|
| Browse public listings | Yes | Yes | Yes | Yes | Yes |
| View provider profiles | Yes | Yes | Yes | Yes | Yes |
| Purchase eligible listing | Yes | Yes | Yes | As permitted | Yes |
| View own order history | Secure lookup | Yes | No | No by default | Audited access |
| Save/follow providers | No | Yes | Yes | No | Yes |
| Create/manage listings | No | No | Own only | No | Yes |
| Manage storefront | No | No | Own only | No | Yes |
| Review reports | No | No | No | Yes | Yes |
| Manage payouts/settings | No | No | Own payout profile | Limited | Yes |

Use least-privilege role-based access control. Admin access must be separate from provider access, strongly authenticated, and auditable. Support staff should see only the minimum data required.

## 5. User journeys

### Guest buyer
1. Visit the public marketplace.
2. Browse free and paid listings, categories, and storefronts.
3. Review listing details, provider information, price, and risk notices.
4. Select free access or paid checkout.
5. Provide only necessary contact and payment details.
6. Complete payment through an approved provider.
7. Backend verifies payment independently.
8. Receive secure order confirmation and delivery link.
9. Optionally create an account and claim eligible past orders through verification.

Guest order access must not rely on a guessable order number. Use high-entropy access tokens, expiry, rate limiting, and contact verification where appropriate.

### Registered buyer
- Register and verify contact details.
- Browse, save listings, and follow providers.
- Purchase as a signed-in buyer or use guest checkout.
- View eligible order history and subscriptions.
- Manage notifications and privacy settings.
- Submit support requests and report listings.

### Provider
1. Register and accept provider terms.
2. Complete age, identity, business, and payout checks as required.
3. Create a storefront with display name, biography, avatar, and permitted links.
4. Submit free or paid listings.
5. Set individual prices or configure an optional subscription.
6. Track listing status, orders, sales, fees, and eligible balances.
7. Request withdrawals when eligible.
8. Respond to moderation notices and disputes.

### Admin
- Review provider applications and verification.
- Moderate listings and storefronts.
- Monitor orders, payments, refunds, disputes, and payouts.
- Review reports and suspected fraud.
- Configure categories, commissions, limits, and settings.
- Inspect audit logs and operational metrics.

## 6. Product features

### Public marketplace
- Responsive homepage with featured, recent, and popular eligible listings.
- Explore page with search, filters, sorting, and pagination.
- Separate Free Codes and Premium Codes pages.
- Sports and competition categories.
- Listing details and provider storefronts.
- Clear labels for free, paid, subscription-only, featured, and verified content.
- About, Help Centre, contact, terms, privacy, refunds, and responsible-use pages.

### Listing management
Each listing supports:
- Title and clear description.
- Sport, competition, event, and participating teams/players where applicable.
- Event date/time and timezone.
- Category and tags.
- Type: free, individual paid, or subscription-only.
- Price and currency for paid listings.
- Private code payload stored securely and delivered only to eligible buyers.
- Publication, expiry, and event status.
- Moderation status and reason.
- Disclosure of whether details are independently verified or provider-submitted.

Private code payloads must never appear in public API responses, HTML, page metadata, analytics events, search indexes, or logs. Release them only through an authorized delivery endpoint after access checks.

### Signature features

| Feature | Purpose |
|---|---|
| Ghost Stores | Customizable provider storefronts |
| Ghost Drops | Scheduled or special listing releases |
| Phantom Deals | Time-limited promotions with clear terms |
| SafeTrade | Payment verification, secure delivery, dispute workflow |
| Ghost Vault | Saved listings and eligible purchase history |
| Ghost Pass | Subscription access to a provider's eligible content |
| Ghost Alerts | Opt-in listing, order, and subscription notifications |
| Ghost Analytics | Provider sales and audience analytics |
| Ghost Verification | Provider identity/status indicators |
| Ghost Rankings | Evidence-based provider statistics |

Do not launch rankings until performance data is consistently collected and validated. Display sample size, date range, methodology, and limitations. Never rank providers solely by claimed win rates.

## 7. Pages and application areas

### Public frontend
- / — Home
- /explore — All eligible listings
- /free-codes — Free listings
- /premium-codes — Individual paid listings
- /categories — Sports and competition categories
- /listing/[slug] — Listing details
- /providers — Provider directory
- /provider/[slug] — Public storefront
- /checkout/[listingId] — Guest or signed-in checkout
- /order/[secureToken] — Secure confirmation and delivery
- /order-lookup — Order retrieval
- /help and /about
- /policies/terms
- /policies/privacy
- /policies/refunds
- /responsible-use

### Buyer account
- /account — Overview
- /account/orders — Orders
- /account/saved — Saved listings
- /account/following — Followed providers
- /account/subscriptions — Provider subscriptions
- /account/notifications — Preferences
- /account/settings — Profile, security, privacy

Buyer accounts are optional for browsing and eligible checkout.

### Provider workspace
- /provider-dashboard — Overview
- /provider-dashboard/listings — Listings
- /provider-dashboard/listings/new — Create listing
- /provider-dashboard/orders — Sales and orders
- /provider-dashboard/store — Storefront settings
- /provider-dashboard/subscriptions — Plans and subscribers
- /provider-dashboard/earnings — Ledger and balances
- /provider-dashboard/withdrawals — Payout requests/history
- /provider-dashboard/analytics — Performance
- /provider-dashboard/verification — Verification status
- /provider-dashboard/settings — Account and security

### Admin application
The admin application should be separate or isolated from public frontend routes and protected by role-based access control.

- Dashboard and operational overview.
- Users and providers.
- Provider verification.
- Listings and moderation queue.
- Categories and sports metadata.
- Orders and payment events.
- Refunds and disputes.
- Provider balances and payouts.
- Subscription administration.
- Promotions and featured placements.
- Reports and support cases.
- Roles and permissions.
- Platform configuration.
- Audit logs.

## 8. Payments, orders, and secure delivery

### Paid purchase flow
1. Backend validates listing status, price, currency, availability, and buyer eligibility.
2. Backend creates a pending order with unique reference and immutable price snapshot.
3. Backend creates a payment session with an approved payment provider.
4. Buyer completes hosted or approved checkout.
5. Backend receives a signed webhook and/or performs server-side verification.
6. Backend validates signature, amount, currency, reference, and final status.
7. An idempotent transaction marks the order paid exactly once.
8. Secure delivery access is created for the purchased code.
9. A ledger entry records gross amount, fees, commission, provider net, and applicable taxes.
10. Buyer and provider receive appropriate notifications.

A frontend redirect is not proof of payment. Never release a paid code based only on a browser success page.

### Free listing flow
- Validate that the listing is active and free.
- Apply eligibility, age, jurisdiction, and access rules.
- Create an access record if needed for abuse prevention and analytics.
- Deliver through a controlled endpoint.
- Rate-limit access to prevent scraping and bulk harvesting.

### Suggested order states
- pending_payment
- payment_processing
- paid
- delivery_available
- refunded
- partially_refunded
- disputed
- cancelled
- expired

### Suggested payout states
- pending
- under_review
- approved
- processing
- paid
- failed
- reversed
- held

Maintain an append-only financial ledger. Do not calculate balances from mutable frontend totals. Reconcile payment settlements and payout records regularly.

### Refunds and disputes
Publish clear eligibility and timelines before launch. Support duplicate charges, failed delivery, inaccessible/invalid codes, provider misconduct, and payment disputes. Preserve evidence and audit events. Do not promise refunds that conflict with law or payment-provider requirements.

### Payouts
Use a provider that explicitly supports this business model, launch country, provider onboarding, and payout flows. If split payments or marketplace payouts are unsupported, use a compliant alternative reviewed by legal and finance specialists. Do not hold customer funds or operate an informal wallet without confirming regulatory requirements.

## 9. Initial data model

Use MongoDB collections or equivalent relational tables. Final schemas and indexes must be validated during implementation.

| Entity | Important fields |
|---|---|
| User | email/phone, auth credentials, roles, status, verification, createdAt |
| ProviderProfile | userId, slug, displayName, bio, avatar, verificationStatus, storeSettings |
| Listing | providerId, slug, title, description, sport, event, type, price, currency, privateCodeRef, status, expiresAt |
| Category | name, slug, sport, active |
| Order | reference, buyerContact, buyerId?, listingId, providerId, priceSnapshot, currency, status |
| Payment | orderId, provider, providerReference, amount, currency, status, verifiedAt |
| DeliveryGrant | orderId, secureTokenHash, expiresAt, accessedAt, revokedAt |
| SubscriptionPlan | providerId, name, price, currency, billingInterval, entitlements, status |
| Subscription | buyerId/contact, providerId, planId, paymentStatus, periodStart, periodEnd, cancelAtPeriodEnd |
| LedgerEntry | accountId, orderId, type, amount, currency, reference, createdAt |
| Payout | providerId, amount, currency, destinationRef, status, providerReference |
| Review | buyerId, providerId/listingId, orderId?, rating, body, moderationStatus |
| Report | reporterId?, targetType, targetId, reason, status, resolution |
| Notification | userId/contact, type, payload, readAt, sentAt |
| SupportCase | orderId?, userId?, category, status, assignedTo, messages |
| AuditLog | actorId, action, targetType, targetId, metadata, timestamp |

### Data integrity rules
- Enforce unique order references and payment-provider references.
- Use idempotency keys for payment, webhook, refund, and payout processing.
- Snapshot listing price, currency, and provider at order creation.
- Store private code payloads encrypted or in protected storage; store references rather than public URLs.
- Hash secure delivery tokens at rest.
- Apply retention and deletion policies to personal data.
- Keep ledger records immutable; use reversal entries instead of editing history.
- Index listing status/category/date, provider slug, order reference, providerId, and payment reference.

## 10. API outline

All endpoints require input validation, authorization where applicable, rate limits, and consistent error formats. Exact schemas are implementation decisions.

### Public
- GET /api/listings
- GET /api/listings/:slug
- GET /api/categories
- GET /api/providers
- GET /api/providers/:slug
- GET /api/providers/:slug/listings

### Authentication and buyer
- POST /api/auth/register
- POST /api/auth/login
- POST /api/auth/logout
- POST /api/auth/verify-contact
- GET /api/me
- GET /api/me/orders
- POST /api/me/saved
- POST /api/me/following

### Checkout and delivery
- POST /api/checkout
- GET /api/orders/:reference/status
- POST /api/orders/lookup
- GET /api/delivery/:token
- POST /api/payments/webhook/:provider

### Provider
- GET /api/provider/dashboard
- POST /api/provider/listings
- PATCH /api/provider/listings/:id
- POST /api/provider/listings/:id/submit
- GET /api/provider/orders
- GET /api/provider/earnings
- POST /api/provider/withdrawals
- GET /api/provider/analytics
- PATCH /api/provider/store

### Subscriptions
- GET /api/providers/:slug/plans
- POST /api/subscriptions/checkout
- GET /api/me/subscriptions
- POST /api/subscriptions/:id/cancel
- POST /api/subscriptions/webhook/:provider

### Admin
- GET /api/admin/dashboard
- GET /api/admin/providers
- PATCH /api/admin/providers/:id/status
- GET /api/admin/listings
- PATCH /api/admin/listings/:id/moderation
- GET /api/admin/orders
- POST /api/admin/refunds
- GET /api/admin/payouts
- PATCH /api/admin/payouts/:id
- GET /api/admin/reports
- GET /api/admin/audit-logs

Never expose admin or provider mutation endpoints to unauthenticated users. Validate ownership on every provider resource request to prevent insecure direct object references.

## 11. Recommended technology and deployment

| Layer | Recommendation |
|---|---|
| Public/provider frontend | Next.js + TypeScript |
| UI | Tailwind CSS and accessible component primitives |
| Backend | Node.js + TypeScript |
| API | REST with schema validation and OpenAPI docs |
| Database | MongoDB, with indexes and transactions where supported |
| Authentication | Secure server-managed sessions or carefully implemented token architecture |
| Payments | Approved gateway with server-side verification and webhook support |
| File/media storage | Private object storage for protected assets; CDN for public media |
| Email | Transactional email provider |
| Hosting | Vercel for frontend; Render or equivalent for API and workers |
| Monitoring | Structured logs, error tracking, uptime and payment reconciliation alerts |

Suggested monorepo layout:

    ghostmarketplace/
      apps/
        web/                 # Public marketplace and provider workspace
        admin/               # Separate protected admin application
      packages/
        api-client/          # Typed API client
        shared/              # Shared types and validation
        ui/                  # Shared accessible UI components
      services/
        backend/             # API, domain logic, webhooks
        worker/              # Email, notifications, scheduled jobs
      docs/
        plan.md
        architecture.md
        api.md
        security.md
      README.md

This is a proposed structure, not a claim about existing repository files.

## 12. Security, privacy, and reliability

- Enforce HTTPS and secure cookies.
- Use strong password hashing, rate limits, and account lockout protections.
- Require multi-factor authentication for administrators; strongly encourage it for providers.
- Use role-based authorization and resource ownership checks.
- Validate all input server-side and encode output.
- Protect against CSRF, XSS, injection, SSRF, replay, and enumeration.
- Verify webhook signatures and process events idempotently.
- Keep secrets in environment/secret management, never in source control.
- Encrypt sensitive data in transit and at rest.
- Keep private codes out of logs, analytics, public APIs, and client bundles.
- Use short-lived, high-entropy delivery links and revoke them when needed.
- Back up data and test restoration.
- Monitor failed payments, webhook failures, unusual access, payout anomalies, and moderation queues.
- Maintain incident response and audit trails.

## 13. Legal, regulatory, and responsible-use launch gate

This is a betting-adjacent product. The marketplace model does not automatically make it unregulated. Before enabling public listings, paid transactions, subscriptions, or advertising:

1. Obtain qualified legal advice for each target jurisdiction.
2. Determine whether listing, selling, distributing, or promoting betting codes is regulated gambling activity or advertising.
3. Confirm age restrictions, identity checks, provider eligibility, consumer disclosures, and recordkeeping obligations.
4. Obtain confirmation that payment providers permit the exact business model and transaction flows.
5. Confirm tax, marketplace, payout, and customer-funds obligations.
6. Define prohibited jurisdictions and enforce restrictions where legally required.
7. Publish terms, privacy, refund, dispute, provider, advertising, and responsible-use policies.
8. Provide reporting, takedown, and appeal mechanisms.
9. Prohibit guaranteed-win claims, fabricated performance, impersonation, stolen content, and deceptive promotions.
10. Avoid targeting minors and exclude youth-oriented marketing.

For a Ghana-first launch, seek advice from Ghana-qualified counsel and confirm current requirements with relevant gaming and financial/payment authorities. Payment-gateway availability does not mean the business model is approved.

## 14. Analytics and success measures

Track operational and marketplace metrics without collecting unnecessary personal data:
- Active and verified providers.
- Active listings by type.
- Free listing views and engagement.
- Paid checkout conversion.
- Gross merchandise value (GMV).
- Net platform revenue.
- Provider net earnings and payout time.
- Repeat buyer rate.
- Subscription starts, renewals, cancellations, and churn.
- Delivery success rate.
- Refund, dispute, and chargeback rates.
- Listing rejection and report resolution times.
- Payment webhook and reconciliation failures.

Do not use unverified win-rate claims as a primary success metric.

## 15. Phased delivery roadmap

### Phase 0 — Validation and compliance
- Validate buyer/provider demand.
- Confirm launch geography and legal position.
- Obtain payment-provider approval for the exact model.
- Define provider verification and content policies.
- Finalize commission, refund, and payout rules.

**Exit criteria:** Legal/compliance review completed for launch market; payment route confirmed; policies approved.

### Phase 1 — Marketplace foundation
- Responsive public homepage and navigation.
- Explore, search, categories, filters, and listing details.
- Free and paid listing types.
- Provider registration and profile.
- Provider storefront.
- Provider listing creation and management.
- Basic protected admin app and moderation.
- Core database, API, validation, and authorization.

**Exit criteria:** Providers can submit listings; moderators can approve/reject them; visitors see only approved active listings.

### Phase 2 — Commerce and secure delivery
- Guest checkout.
- Payment integration and server-side verification.
- Idempotent webhooks.
- Order state machine.
- Secure code delivery.
- Provider ledger and commission accounting.
- Order lookup and customer support.
- Refund and dispute workflows.

**Exit criteria:** Test transactions reconcile; duplicate webhooks cannot duplicate orders or balances; codes are inaccessible before verified payment.

### Phase 3 — Monetization
- Provider subscription plans.
- Buyer subscriptions to providers.
- Recurring billing and cancellation.
- Featured placements and Phantom Deals.
- Commission and plan configuration.
- Payout operations.

**Exit criteria:** Entitlements follow verified billing state; cancellations and failed renewals are handled correctly; payout controls are tested.

### Phase 4 — Trust and community
- Provider verification indicators.
- Verified-purchase reviews where appropriate.
- Reporting and moderation workflows.
- Ghost Alerts.
- Ghost Vault.
- Performance reporting with methodology and limitations.

**Exit criteria:** Abuse reports are actionable; reviews are tied to eligible experiences; performance claims are evidence-based.

### Phase 5 — Growth and optimization
- Ghost Analytics.
- Carefully governed Ghost Rankings.
- Multi-currency and localization.
- Mobile performance improvements.
- More payment methods where approved.
- International expansion after jurisdiction review.

**Exit criteria:** Reliability, compliance, support capacity, and unit economics support expansion.

## 16. MVP acceptance criteria

- [ ] Guests can browse approved free and paid listings.
- [ ] Guests can view provider storefronts and listing details.
- [ ] Eligible guests can purchase without creating an account.
- [ ] Providers can register and complete required verification.
- [ ] Providers can create, edit, submit, and manage free and paid listings.
- [ ] Moderators can approve, reject, suspend, and remove listings with recorded reasons.
- [ ] Public responses never reveal private code payloads.
- [ ] Paid code delivery requires verified payment.
- [ ] Payment webhooks are signature-checked and idempotent.
- [ ] Orders, fees, commissions, and provider balances reconcile.
- [ ] Secure order lookup cannot be exploited through reference guessing.
- [ ] Admin and provider routes enforce role and ownership checks.
- [ ] Refund, dispute, support, privacy, and responsible-use policies are published.
- [ ] Mobile, tablet, and desktop layouts are usable and accessible.
- [ ] Automated tests cover authentication, authorization, listing visibility, checkout, webhooks, delivery, and ledger calculations.
- [ ] Production secrets, backups, monitoring, and incident procedures are configured.
- [ ] Legal and payment-provider launch gates are satisfied for the target market.

## 17. Out of scope for the initial MVP

- Operating a sportsbook or accepting bets.
- Setting odds or holding wagers.
- Guaranteeing or implying guaranteed betting outcomes.
- Automated betting or bet placement.
- Native mobile applications.
- Complex social feeds or chat.
- Global launch before jurisdiction approval.
- Unverified provider leaderboards.
- Cryptocurrency payments unless separately reviewed and approved.

## 18. Open decisions before implementation

1. Initial launch country/countries and permitted audience.
2. Approved payment gateway and marketplace/payout capabilities.
3. Commission percentage and provider subscription pricing.
4. Supported currencies and minimum/maximum listing prices.
5. Provider verification requirements.
6. Buyer account features at launch.
7. Refund rules for invalid, expired, or inaccessible codes.
8. Listing expiry and event-status rules.
9. Whether subscriptions are included in the first public release or follow Phase 2.
10. Hosting, operational budget, and support coverage.

---

## Product direction

Build GhostMarketplace as a **trust-centered, multi-provider marketplace for free and paid betting-code content**. Launch with discovery, provider storefronts, moderation, guest checkout, verified payment, and secure delivery. Add subscriptions and advanced signature features only after the legal, payment, and operational foundations are proven.

**Guiding rule:** Never trade buyer safety, provider fairness, or legal compliance for faster marketplace growth.


## Implementation progress (December 2026)

The initial repository foundation and first Phase 1 workflows have been scaffolded:

- [x] Separate frontend, admin, and backend workspaces.
- [x] Public marketplace explore and listing detail screens.
- [x] Buyer registration/login using HttpOnly session cookies.
- [x] Provider opt-in and listing draft/submission workflow.
- [x] Public listing APIs that exclude private code fields.
- [x] AES-256-GCM encryption for private listing payloads at rest.
- [x] Protected admin overview and listing moderation endpoints.
- [x] Audit records for listing moderation decisions.
- [x] Initial workspace CI workflow for typecheck, tests, and builds.

Still not implemented or verified: production provider identity/age verification, admin MFA and full audit coverage, payment gateway approval/integration, verified webhooks, order state machine, secure delivery grants, ledger, refunds, payouts, subscription billing, complete policy pages, and production deployment. The UI intentionally keeps checkout disabled until the commerce controls are complete.


## Phase 2 progress (December 2026)

Commerce foundation added, with live payments intentionally disabled:

- [x] Immutable order price snapshots and order state model.
- [x] Payment event records with provider/event idempotency index.
- [x] Explicit payment-provider adapter contract (no provider is selected or registered yet).
- [x] Strict reconciliation of order reference, amount, currency, event identifiers, and expected order state.
- [x] Transactional settlement service that writes payment event, order state, ledger entries, and a hashed expiring delivery grant together.
- [x] Append-only gross/commission/provider-net ledger entries; provider proceeds are not withdrawable.
- [x] Hashed delivery token lookup and private-code decryption endpoint with no-store response headers.
- [x] Guest checkout route, signed-webhook adapter hook, provider order and earnings endpoints.
- [x] Commerce remains fail-closed unless a reviewed provider adapter is registered and `MARKETPLACE_COMMERCE_ENABLED=true` is explicitly configured.
- [x] Unit tests for payment reconciliation rules.

Still required before real transactions: select a gateway and obtain written approval for this exact marketplace business model and Ghana launch, implement and test that gateway's official checkout/signature verification adapter, configure secure webhook delivery, implement transactional email/outbox delivery of the private order token, add refund/reversal and settlement reconciliation flows, payout controls, age/identity/jurisdiction checks, fraud controls, and production security review. MongoDB transactions require a replica set or compatible managed cluster. Do not enable commerce until these gates are complete.


## Phase 2 continuation (December 2026)

Post-payment delivery and operations visibility have been added:

- [x] Encrypted transactional outbox record created inside the verified payment transaction.
- [x] Separate Resend-based worker sends delivery links and retries transient failures with exponential backoff.
- [x] Delivery token is never returned by the payment webhook response; it is stored encrypted in the outbox and hashed in the delivery-grant collection.
- [x] Buyer delivery page fetches private content only from the protected API endpoint.
- [x] Admin-only read endpoints for orders, payment events, and email queue status.
- [x] Admin commerce page shows order and email delivery operations; no manual paid/refund/payout action is exposed.

Remaining before launch: configure and monitor the email worker in production; select and obtain written approval for a payment provider; implement its official adapter and signature verification; add refund/reversal and reconciliation operations; add payout controls; complete legal, identity/age, fraud and security reviews. Live commerce remains disabled by default.
