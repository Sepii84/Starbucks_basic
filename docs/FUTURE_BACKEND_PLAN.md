# Future Backend Plan

The BASIC backend is now implemented inside the Next.js project with Prisma and SQLite.

## Current Backend

- Next.js route handlers
- Prisma ORM
- SQLite local database
- Signed httpOnly cookie sessions
- bcrypt password hashing
- Zod validation

## Later Stages

Future work may include:

- Migrating from SQLite to PostgreSQL
- Adding a database-backed session table if longer-lived session management is needed
- Expanding admin contact message management
- Adding richer account/profile editing
- Adding order history and rewards data models
- Adding production email delivery for contact messages
- Considering Django only if the project grows beyond the BASIC Next.js backend scope

## Still Out of Scope

- Payment systems
- External email services
- Complex production infrastructure
- Real Starbucks integrations
