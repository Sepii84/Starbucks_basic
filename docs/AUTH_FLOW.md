# Auth Flow

This BASIC version uses signed httpOnly cookies for session handling. User and role data are stored in PostgreSQL through Prisma.

## Registration

1. The login page can switch to account creation mode.
2. The client posts `name`, `email`, and `password` to `/api/auth/register`.
3. The server validates input with Zod.
4. The server hashes the password with bcrypt.
5. The server creates a `USER` account.
6. The server sets an httpOnly session cookie and returns a public user object.

## Login

1. The client posts `email`, `password`, and optional `rememberMe` to `/api/auth/login`.
2. The server validates input.
3. The server finds the user by email.
4. The password is compared with the stored bcrypt hash.
5. On success, the server sets a signed httpOnly cookie.

## Session Duration

- Normal login uses `SESSION_MAX_AGE_SECONDS`, defaulting to 7 days.
- `Keep me signed in` uses `REMEMBER_ME_SESSION_MAX_AGE_SECONDS`, defaulting to 30 days.
- Both modes use the same signed httpOnly cookie mechanism.
- Sensitive auth data is not stored in localStorage.

## Logout

1. The client posts to `/api/auth/logout`.
2. The server clears the session cookie.
3. The client redirects to `/`.
4. Auth-aware navigation refreshes and shows `Login` again.

## Session Checking

- `/api/auth/me` returns the current public user when the cookie is valid.
- `app/account/page.js` reads the session on the server and shows account content only for authenticated users.
- Invalid or expired cookies are treated as logged out.

## Admin Protection

- `app/admin/page.js` checks the current server-side user.
- Admin API routes call `requireAdmin`.
- Unauthenticated requests receive `401`.
- Authenticated non-admin users receive `403`.
- Client-provided role values are ignored for auth decisions.

## Header Navigation

The header uses a small client component, `components/layout/AuthNav.tsx`, to call `/api/auth/me`.

Logged out:

- Shows `Login`
- Hides `Account Panel`
- Hides `Admin Panel`

Logged in as `USER`:

- Hides `Login`
- Shows `Account Panel`
- Hides `Admin Panel`
- Shows `Logout`

Logged in as `ADMIN`:

- Hides `Login`
- Shows `Account Panel`
- Shows `Admin Panel`
- Shows `Logout`

The backend still enforces all protected routes and admin APIs. Header visibility is only a UI convenience.

## Local Development Admin

The seed script creates idempotent local accounts:

- Email: `admin@starbucks.local`
- Password: `Admin12345!`
- Email: `user@starbucks.local`
- Password: `User12345!`

Passwords are hashed before they are stored in PostgreSQL. These credentials are for local development only.

## Security Notes

- Password hashes are never returned by API responses.
- Session cookies are httpOnly and SameSite=Lax.
- `AUTH_SECRET` signs session cookies and must be set to a strong value.
- Sensitive data is not stored in localStorage.
- API inputs are validated with Zod.
