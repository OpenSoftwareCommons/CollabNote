# CollabNote

CollabNote is a collaborative note-taking app built with **Next.js 16**, **React 19**, and **Stripe**. It supports real-time-ish collaboration via presence, public sharing, and subscription plans (Starter, Pro, Business, Student).

## Features

- Authentication with scrypt password hashing and signed session cookies.
- Workspaces and notes with optimistic concurrency (versioning).
- Real-time presence per note (30s TTL).
- Public share links for notes.
- Subscription billing via Stripe (Checkout + Customer Portal + Webhooks).
- Plan-based feature gating (SSO, audit logs, note limits).

## Plans

| Plan | Price | Highlights |
|------|-------|------------|
| Starter | $0 | 5 notes, 1 workspace, basic sharing |
| Pro | $12/mo | Unlimited notes/workspaces, real-time collab, priority support |
| Business | $49/mo | SSO, audit logs, admin controls, dedicated support |
| Student | $6/mo | Unlimited notes/workspaces, student discount |

## Getting Started

### Prerequisites

- Node.js 20+
- (Optional) A Neon Postgres database for production persistence.

### Install

```bash
npm install
```

### Environment Variables

Copy `.env.example` to `.env.local` and fill in the values:

```bash
cp .env.example .env.local
```

Key variables:

- `SESSION_SECRET` — secret for signing session cookies.
- `NEXT_PUBLIC_APP_URL` — public app URL (e.g. `http://localhost:3000`).
- `STRIPE_SECRET_KEY` — Stripe secret key.
- `STRIPE_WEBHOOK_SECRET` — Stripe webhook signing secret.
- `STRIPE_PRICE_PRO`, `STRIPE_PRICE_BUSINESS`, `STRIPE_PRICE_STUDENT` — Stripe Price IDs.
- `DATABASE_URL` — (optional) Neon Postgres connection string. Falls back to a local JSON store (`data/store.json`) when unset.

### Run (dev)

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build

```bash
npm run build
npm run start
```

## Persistence

By default CollabNote stores data in `data/store.json` with a serial lock (dev-friendly). Set `DATABASE_URL` to use Neon Postgres in production/multi-instance deployments; the schema is created automatically.

## Stripe Webhooks

Configure a webhook endpoint pointing to `/api/stripe/webhook` and set `STRIPE_WEBHOOK_SECRET`. Handled events:

- `checkout.session.completed` — persists the user's plan and Stripe customer/subscription IDs.
- `customer.subscription.deleted` — reverts the user to the Starter plan.

## Project Structure

```
src/
  app/
    api/            # Route handlers (auth, notes, stripe, audit, sso)
    pricing/        # Pricing page
    dashboard/      # Dashboard
    notes/[id]/    # Note editor
  lib/
    auth.ts        # Session + password hashing
    db.ts          # DB dispatcher (JSON or Neon)
    db.json.ts     # JSON file backend
    db.neon.ts     # Neon Postgres backend
    plans.ts       # Plan features & limits
    plan-guard.ts  # Feature gating helper
    stripe.ts      # Stripe client + PLANS
    types.ts       # Shared types
```

## License

MIT
