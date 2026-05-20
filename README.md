# Starbucks Basic

This is the BASIC full-stack version of a Starbucks-inspired coffee shop website built with Next.js App Router, React, Prisma, and PostgreSQL.

The UI was created first and has been preserved. Backend/database/auth behavior lives inside the existing Next.js project. Django, payment systems, external email services, and production infrastructure are intentionally not part of this BASIC version.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a local environment file from `.env.example`:

```bash
copy .env.example .env
```

On macOS/Linux:

```bash
cp .env.example .env
```

3. Set a PostgreSQL connection string:

```bash
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public"
DIRECT_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public"
AUTH_SECRET="replace-this-with-a-secure-random-secret-minimum-32-characters"
```

Use a hosted PostgreSQL provider such as Prisma Postgres, Neon, Supabase Postgres, or another Vercel-supported provider. Do not commit real `.env` values.

4. Run migrations and seed data:

```bash
npm run prisma:migrate
npm run prisma:seed
```

Default local admin:

- Email: `admin@starbucks.local`
- Password: `Admin12345!`

Default local user:

- Email: `user@starbucks.local`
- Password: `User12345!`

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

Database integration tests require a PostgreSQL test database:

```bash
$env:TEST_DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/TEST_DATABASE?schema=public"
npm test
```

Without `TEST_DATABASE_URL`, the database tests are skipped with a clear message.

## Prisma Commands

```bash
npm run prisma:generate
npm run prisma:migrate
npm run prisma:deploy
npm run prisma:seed
npm run db:studio
npm run db:reset
```

Use `npm run prisma:deploy` or `npx prisma migrate deploy` for production migrations. The normal `build` script does not run migrations automatically.

## Current Features

- User registration/login/logout
- Signed httpOnly cookie sessions
- Optional `Keep me signed in` longer session
- Protected account page
- Account profile name update and password change
- Admin-only admin page
- Public menu API
- Admin menu create/update/delete API
- Admin menu availability/featured toggles
- Admin menu image upload through Supabase Storage
- Admin quick actions for menu, orders, messages, refresh, and featured items
- Basic cart/order API
- Menu item ordering for logged-in users
- Account page active cart and recent orders
- Contact message API
- Terms of Use and Privacy Policy pages
- Prisma PostgreSQL database
- Basic backend tests

## Supabase Storage For Menu Images

Admin image upload uses a server-only API route, `POST /api/admin/upload`,
which uploads files to Supabase Storage and stores the returned public URL on
the menu item. The route requires an authenticated admin.

Required environment variables:

```bash
SUPABASE_URL="https://YOUR_PROJECT.supabase.co"
SUPABASE_SERVICE_ROLE_KEY="server-only-service-role-key"
SUPABASE_STORAGE_BUCKET="menu-images"
```

Create a public Supabase Storage bucket named `menu-images` or set
`SUPABASE_STORAGE_BUCKET` to the bucket you created. Do not expose the service
role key to the browser and do not prefix it with `NEXT_PUBLIC_`.

## Ordering Flow

Logged-out visitors see `Login to order` on menu items and are sent to `/login`.

Logged-in users can click `Add to order`. This creates or updates their active `CART` order. Re-adding the same item increases quantity. The account page shows the current cart with item name, quantity, unit price, line total, and order total.

The account page has a `Place Order` button that changes the active cart from `CART` to `PLACED`. No payments, delivery, discounts, or checkout integrations are included in this BASIC version.

To test locally:

1. Run `npm run prisma:seed`.
2. Sign in with the local admin or local user account.
3. Visit `/menu`.
4. Click `Add to order`.
5. Visit `/account`.
6. Click `Place Order`.

## Functional Buttons

- Header, footer, home CTA, rewards join, login/account/admin, menu, contact, and location navigation links route to real pages.
- Login, register, keep-me-signed-in, logout, account profile/password updates, contact submission, ordering, admin menu create/update/delete/toggle, admin upload, and quick actions call real API routes or scroll/link to real dashboard sections.
- Location `Get Directions` buttons open Google Maps in a new tab using each store address.

## BASIC Version Scope Limits

- Payments, checkout, discounts, and delivery are not implemented.
- Rewards points/redemption logic is a placeholder.
- Email changes are read-only in account settings.

Antigravity should continue to own frontend visual refinement. Codex should handle backend/database/auth/API work in later stages.
