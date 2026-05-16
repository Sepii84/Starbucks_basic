# Starbucks Basic

This is the BASIC full-stack version of a Starbucks-inspired coffee shop website built with Next.js App Router, React, Prisma, and SQLite.

The UI was created first and has been preserved. Backend/database/auth behavior now lives inside the existing Next.js project. Django, payment systems, external email services, and production infrastructure are intentionally not part of this BASIC version.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a local environment file from `.env.example` and set safe local values:

```bash
copy .env.example .env
```

On macOS/Linux:

```bash
cp .env.example .env
```

Required values:

```bash
DATABASE_URL="file:./dev.db"
AUTH_SECRET="replace-this-with-a-secure-random-secret-minimum-32-characters"
```

3. Create the SQLite database:

```bash
npm run prisma:migrate
```

4. Seed local data:

```bash
npm run prisma:seed
```

Default local admin:

- Email: `admin@starbucks.local`
- Password: `Admin12345!`

## Run

```bash
npm run dev
```

The local dev server runs at `http://127.0.0.1:3010`.

## Build

```bash
npm run build
```

## Tests

```bash
npm test
```

## Prisma Commands

```bash
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run db:reset
```

## Current Features

- User registration/login/logout
- Signed httpOnly cookie sessions
- Protected account page
- Admin-only admin page
- Public menu API
- Admin menu create/update/delete API
- Admin menu availability/featured toggles
- Basic cart/order API
- Menu item ordering for logged-in users
- Account page active cart and recent orders
- Contact message API
- Prisma SQLite database
- Basic backend tests

## Ordering Flow

Logged-out visitors see `Login to order` on menu items and are sent to `/login`.

Logged-in users can click `Add to order`. This creates or updates their active `CART` order. Re-adding the same item increases quantity. The account page shows the current cart with item name, quantity, unit price, line total, and order total.

The account page has a `Place Order` button that changes the active cart from `CART` to `PLACED`. No payments, delivery, discounts, or checkout integrations are included in this BASIC version.

To test locally:

1. Run `npm run prisma:seed`.
2. Sign in with the local admin account or create a new user from `/login`.
3. Visit `/menu`.
4. Click `Add to order`.
5. Visit `/account`.
6. Click `Place Order`.

## Functional Buttons

- Header, footer, home CTA, rewards join, login/account/admin, menu, contact, and location navigation links route to real pages.
- Login, register, logout, contact submission, and admin menu create/update/delete/toggle actions call real API routes.
- Location `Get Directions` buttons open Google Maps in a new tab using each store address.

## BASIC Version Coming Soon

- Ordering/cart/payment buttons are disabled and marked as coming soon.
- Rewards points/redemption logic is a placeholder.
- Account setting edit buttons are disabled and marked as coming soon.
- Admin quick actions outside menu management are disabled and marked as coming soon.
- Privacy Policy and Terms pages are marked as coming soon.

Antigravity should continue to own frontend visual refinement. Codex should handle backend/database/auth/API work in later stages.
