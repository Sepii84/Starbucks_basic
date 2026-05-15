# Project Structure

This project is a basic Next.js JavaScript scaffold for a Starbucks-inspired website.

## Folders

- `app/` contains App Router pages, the shared root layout, and global CSS.
- `components/layout/` contains shared layout placeholders such as the header, footer, and navigation.
- `components/ui/` contains reusable UI placeholders such as buttons, cards, inputs, and section titles.
- `components/menu/` contains menu-related placeholder components.
- `components/home/` contains home page section placeholders.
- `data/` contains static fallback arrays used when database data is unavailable.
- `lib/` contains shared constants and route definitions.
- `lib/auth/` contains password and session helpers.
- `lib/db/` contains centralized Prisma access.
- `lib/validators/` contains Zod request schemas.
- `app/api/` contains backend route handlers.
- `prisma/` contains the Prisma schema, migrations, and seed script.
- `tests/` contains backend tests.
- `styles/` contains minimal neutral CSS files.
- `docs/` contains project guidance for current and future stages.
- `future-backend/` contains placeholders for later backend planning.

## Current Boundary

This stage now includes the BASIC backend. It intentionally avoids Django, external services, payments, and production infrastructure.
