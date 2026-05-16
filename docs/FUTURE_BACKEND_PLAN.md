# Future Backend Plan

The BASIC backend is implemented inside the Next.js project with Prisma and PostgreSQL.

## Current Backend

- Next.js route handlers
- Prisma ORM
- PostgreSQL database via `DATABASE_URL`
- Signed httpOnly cookie sessions
- bcrypt password hashing
- Zod validation
- Basic cart/order flow

## Later Stages

Future work may include:

- Moving session state into a database-backed session table if longer-lived session management is needed
- Expanding admin contact message management
- Adding richer account/profile editing
- Adding rewards data models
- Migrating money fields from `Float` to `Decimal` or integer cents before real commerce
- Adding production email delivery for contact messages
- Considering Django only if the project grows beyond the BASIC Next.js backend scope

## Still Out of Scope

- Payment systems
- External email services
- Complex production infrastructure
- Real Starbucks integrations
