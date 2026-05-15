# Frontend Guide

Antigravity can later refine the frontend UI inside the existing Next.js files.

## Allowed Frontend Areas

- `app/**/page.js`
- `app/layout.js`
- `app/globals.css`
- `components/**/*.js`
- `styles/**/*.css`
- `data/menuItems.js`
- `data/locations.js`
- `lib/constants.js`
- `lib/routes.js`

## Current Rules

- Keep visual/frontend files close to the existing JavaScript structure unless a small typed integration component is useful.
- Preserve backend integration points when changing forms or page data loading.
- Do not remove calls to `/api/auth/*`, `/api/menu`, `/api/admin/menu`, or `/api/contact`.
- Do not store sensitive data in localStorage.
- Do not change backend route contracts without updating `docs/API_CONTRACT.md`.
- Do not connect Django or Python unless a future backend phase explicitly asks for it.

Static mock data can still be adjusted for fallback display needs.
