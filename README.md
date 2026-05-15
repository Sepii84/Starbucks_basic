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
- Contact message API
- Prisma SQLite database
- Basic backend tests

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
