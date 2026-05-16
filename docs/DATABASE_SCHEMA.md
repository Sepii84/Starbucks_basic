# Database Schema

The BASIC app uses Prisma with PostgreSQL. This is the deployment-ready database target for Vercel-compatible hosted providers such as Prisma Postgres, Neon, Supabase Postgres, or another PostgreSQL provider.

SQLite is no longer the Prisma datasource. Existing local SQLite `dev.db` data is not automatically transferred to PostgreSQL. Recreate baseline data with `npm run prisma:seed`.

## Provider

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

`DIRECT_URL` is not used by the current Prisma schema. If a provider requires a separate direct, non-pooled URL for migrations, run migration commands with that direct URL as `DATABASE_URL` or extend the schema deliberately.

## User

Fields:

- `id`: string primary key, `cuid()`
- `name`: display name
- `email`: unique login email
- `passwordHash`: bcrypt password hash
- `role`: string role, either `USER` or `ADMIN`
- `createdAt`: created timestamp
- `updatedAt`: updated timestamp

Relationships:

- Has many `Order` records

Rules:

- Emails are unique.
- Plain passwords are never stored.
- Admin behavior is protected by the server-side `role` value.

## MenuItem

Fields:

- `id`: string primary key, `cuid()`
- `name`: item name
- `description`: item description
- `price`: basic price number stored as Prisma `Float` / PostgreSQL `DOUBLE PRECISION`
- `category`: `Coffee`, `Cold Drinks`, `Tea`, `Bakery`, `Snacks`, or `Seasonal`
- `imageUrl`: optional image URL
- `isAvailable`: whether public menu should show it
- `isFeatured`: whether it can appear on the home page
- `createdAt`: created timestamp
- `updatedAt`: updated timestamp

Relationships:

- Has many `OrderItem` records

Price note:

- Prices remain `Float` to preserve the current frontend/API number format. For production commerce, migrate money fields to `Decimal` or integer cents before accepting real payments.

## ContactMessage

Fields:

- `id`: string primary key, `cuid()`
- `name`: sender name
- `email`: sender email
- `message`: saved message body
- `status`: `NEW`, `READ`, or `ARCHIVED`
- `createdAt`: created timestamp

## Order

Fields:

- `id`: string primary key, `cuid()`
- `userId`: owner user id
- `status`: `CART`, `PLACED`, or `CANCELLED`
- `total`: calculated order total as `Float`
- `createdAt`: created timestamp
- `updatedAt`: updated timestamp

Relationships:

- Belongs to one `User`
- Has many `OrderItem` records

Rules:

- Users can only view and place their own orders.
- Admin role does not bypass user ownership for `/api/orders/me`.
- No payment data is stored in this BASIC version.

## OrderItem

Fields:

- `id`: string primary key, `cuid()`
- `orderId`: parent order id
- `menuItemId`: ordered menu item id
- `quantity`: item quantity
- `unitPrice`: copied from database `MenuItem.price` when ordered
- `lineTotal`: `quantity * unitPrice`
- `createdAt`: created timestamp
- `updatedAt`: updated timestamp

Relationships:

- Belongs to one `Order`
- References one `MenuItem`

Rules:

- The same menu item appears once per cart order and quantity is increased when re-added.
- Client-provided prices are ignored.
- Unavailable menu items cannot be ordered.

## Seed Data

`prisma/seed.ts` creates idempotently:

- Local admin user
- Local normal user
- Example menu items across the supported categories

Default local admin credentials:

- Email: `admin@starbucks.local`
- Password: `Admin12345!`

Default local user credentials:

- Email: `user@starbucks.local`
- Password: `User12345!`

These are for local development only and should be changed before any production-like deployment.
