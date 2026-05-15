# Database Schema

The BASIC app uses Prisma with SQLite for local development. The schema is intentionally simple and can later be moved to PostgreSQL by changing the datasource and running migrations.

## User

Fields:

- `id`: string primary key
- `name`: display name
- `email`: unique login email
- `passwordHash`: bcrypt password hash
- `role`: string role, either `USER` or `ADMIN`
- `createdAt`: created timestamp
- `updatedAt`: updated timestamp

Rules:

- Emails are unique.
- Plain passwords are never stored.
- Admin behavior is protected by the server-side `role` value.

## MenuItem

Fields:

- `id`: string primary key
- `name`: item name
- `description`: item description
- `price`: local basic price number
- `category`: `Coffee`, `Cold Drinks`, `Tea`, `Bakery`, `Snacks`, or `Seasonal`
- `imageUrl`: optional image URL
- `isAvailable`: whether public menu should show it
- `isFeatured`: whether it can appear on the home page
- `createdAt`: created timestamp
- `updatedAt`: updated timestamp

## ContactMessage

Fields:

- `id`: string primary key
- `name`: sender name
- `email`: sender email
- `message`: saved message body
- `status`: `NEW`, `READ`, or `ARCHIVED`
- `createdAt`: created timestamp

## Seed Data

`prisma/seed.ts` creates:

- Local admin user
- Example menu items across the supported categories

Default local admin credentials:

- Email: `admin@starbucks.local`
- Password: `Admin12345!`

These are for local development only and should be changed before any production-like deployment.
