# Vercel Deployment

This project is PostgreSQL-ready but is not deployed yet.

## 1. Push To GitHub

Push the project to a GitHub repository. Do not commit `.env` or real secrets.

## 2. Import Into Vercel

Create a new Vercel project and import the GitHub repository.

## 3. Create Or Connect PostgreSQL

Use a Vercel-compatible PostgreSQL provider such as:

- Prisma Postgres from the Vercel Marketplace
- Neon
- Supabase Postgres
- Another hosted PostgreSQL provider

## 4. Add Environment Variables

In Vercel project settings, add:

```bash
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public"
AUTH_SECRET="a-secure-random-secret-at-least-32-characters"
```

`DIRECT_URL` is not used by the current Prisma schema. If your database provider gives both pooled and direct URLs, use a migration-safe direct URL when running migration commands, or update the schema deliberately to include `directUrl`.

## 5. Run Migrations

Run this against the production PostgreSQL database before or during release:

```bash
npx prisma migrate deploy
```

Do not rely on `npm run build` to run production migrations automatically.

## 6. Seed If Needed

For demo/basic data:

```bash
npx prisma db seed
```

Seeded local/demo accounts:

- Admin: `admin@starbucks.local` / `Admin12345!`
- User: `user@starbucks.local` / `User12345!`

Change or remove these for real production use.

## 7. Deploy

Deploy from Vercel after environment variables and migrations are ready.

## 8. Test After Deploy

Verify:

- Login and logout
- Admin page access
- Admin menu management
- Public menu loading
- Ordering flow
- Account cart/order display
- Contact form storage
- Header auth state

## Notes

- Real `.env` values must not be committed.
- SQLite `dev.db` files are local artifacts and are not used by the PostgreSQL Prisma schema.
- Payments, delivery, discounts, and external email services remain out of scope for the BASIC version.
