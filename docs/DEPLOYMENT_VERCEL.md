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
DIRECT_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public"
AUTH_SECRET="a-secure-random-secret-at-least-32-characters"
SESSION_MAX_AGE_SECONDS="604800"
REMEMBER_ME_SESSION_MAX_AGE_SECONDS="2592000"
```

If your database provider gives both pooled and direct URLs, use the pooled URL
for `DATABASE_URL` and the direct URL for `DIRECT_URL`.

For admin menu image uploads, also add:

```bash
SUPABASE_URL="https://YOUR_PROJECT.supabase.co"
SUPABASE_SERVICE_ROLE_KEY="server-only-service-role-key"
SUPABASE_STORAGE_BUCKET="menu-images"
```

Create a public Supabase Storage bucket named `menu-images`, or set
`SUPABASE_STORAGE_BUCKET` to your bucket name. Keep `SUPABASE_SERVICE_ROLE_KEY`
server-only. Do not use `NEXT_PUBLIC_` for the service role key.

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
- Account profile and password updates
- Contact form storage
- Header auth state
- Admin image upload with Supabase Storage configured
- Terms and Privacy footer links

## Notes

- Real `.env` values must not be committed.
- SQLite `dev.db` files are local artifacts and are not used by the PostgreSQL Prisma schema.
- Payments, delivery, discounts, and external email services remain out of scope for the BASIC version.
