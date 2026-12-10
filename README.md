# GhostMarketplace

GhostMarketplace is a multi-provider marketplace for eligible betting-code content. It is not a sportsbook and does not accept wagers or guarantee outcomes.

## Workspace structure

- `frontend/` — public customer marketplace (Next.js, React, TypeScript, Tailwind CSS).
- `admin/` — isolated operations console (Next.js, React, TypeScript).
- `backend/` — API (Express, TypeScript, MongoDB/Mongoose).

## Stack

The structure follows the proven separation used in the CelluLite Data / Hkup repository, with a consistent TypeScript foundation and modernized frontend tooling:

- Next.js 15 + React 19 + TypeScript
- Tailwind CSS 4
- Framer Motion for purposeful interface animation
- Lucide React for consistent icons
- Express 4 + MongoDB/Mongoose 8
- Zod for request validation; Helmet, CORS and rate limiting for API hardening
- npm workspaces for the three independently deployable apps

## Development

Requires Node.js 20.11+.

```bash
npm install
npm run dev
```

The public frontend runs on port 3000 and the API on port 4000. Run the admin separately with `npm run dev:admin` on port 3001.

## Important status

This commit creates the three application workspaces and initial UI/API foundations. It is not a complete marketplace yet. Authentication, database models, listings, provider onboarding, payment integration, secure code delivery, admin authorization, audit logs, tests and deployment configuration remain to be implemented. Do not use real payments or publish the admin app until those controls are implemented and verified.

See [plan.md](./plan.md) for product requirements and launch safeguards.
