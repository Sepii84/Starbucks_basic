# Frontend Guide

Antigravity can later build the frontend UI inside the existing Next.js files.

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

- Keep the project in JavaScript, not TypeScript.
- Do not add backend logic.
- Do not add database connections.
- Do not add authentication behavior.
- Do not add API routes.
- Do not connect Django or Python yet.

Static mock data can be adjusted for frontend display needs, but it must remain local and static until the backend stage begins.
