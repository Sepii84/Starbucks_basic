# API Contract

All responses are JSON. Error responses use:

```json
{
  "success": false,
  "error": "Safe client-facing message."
}
```

Validation errors also include a `details` array with field paths and messages.

## Auth

### POST `/api/auth/register`

Auth required: No

Request:

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "Password123!"
}
```

Success `201`:

```json
{
  "success": true,
  "user": {
    "id": "user_id",
    "name": "Jane Doe",
    "email": "jane@example.com",
    "role": "USER",
    "createdAt": "2026-05-15T00:00:00.000Z",
    "updatedAt": "2026-05-15T00:00:00.000Z"
  }
}
```

Errors: `400` validation/invalid JSON, `409` email already registered.

### POST `/api/auth/login`

Auth required: No

Request:

```json
{
  "email": "jane@example.com",
  "password": "Password123!"
}
```

Success `200`:

```json
{
  "success": true,
  "user": {
    "id": "user_id",
    "name": "Jane Doe",
    "email": "jane@example.com",
    "role": "USER",
    "createdAt": "2026-05-15T00:00:00.000Z",
    "updatedAt": "2026-05-15T00:00:00.000Z"
  }
}
```

Errors: `400` validation/invalid JSON, `401` invalid email or password.

### POST `/api/auth/logout`

Auth required: No

Success `200`:

```json
{
  "success": true
}
```

### GET `/api/auth/me`

Auth required: No

Success `200` when authenticated:

```json
{
  "authenticated": true,
  "user": {
    "id": "user_id",
    "name": "Jane Doe",
    "email": "jane@example.com",
    "role": "USER",
    "createdAt": "2026-05-15T00:00:00.000Z",
    "updatedAt": "2026-05-15T00:00:00.000Z"
  }
}
```

Success `200` when not authenticated:

```json
{
  "authenticated": false,
  "user": null
}
```

## Menu

### GET `/api/menu`

Auth required: No

Query params:

- `featured=true` returns featured available items.
- `includeUnavailable=true` includes unavailable items.

Success `200`:

```json
{
  "success": true,
  "items": [
    {
      "id": "menu_id",
      "name": "Caffe Latte",
      "description": "Espresso with steamed milk.",
      "price": 4.95,
      "category": "Coffee",
      "imageUrl": null,
      "isAvailable": true,
      "isFeatured": true,
      "createdAt": "2026-05-15T00:00:00.000Z",
      "updatedAt": "2026-05-15T00:00:00.000Z"
    }
  ]
}
```

### GET `/api/menu/:id`

Auth required: No

Success `200`:

```json
{
  "success": true,
  "item": {
    "id": "menu_id",
    "name": "Caffe Latte",
    "description": "Espresso with steamed milk.",
    "price": 4.95,
    "category": "Coffee",
    "imageUrl": null,
    "isAvailable": true,
    "isFeatured": true,
    "createdAt": "2026-05-15T00:00:00.000Z",
    "updatedAt": "2026-05-15T00:00:00.000Z"
  }
}
```

Errors: `404` item not found or unavailable.

### POST `/api/admin/menu`

Auth required: ADMIN

Local development admin:

- Email: `admin@starbucks.local`
- Password: `Admin12345!`

Request:

```json
{
  "name": "Caffe Latte",
  "description": "Espresso with steamed milk.",
  "price": 4.95,
  "category": "Coffee",
  "imageUrl": "https://example.com/latte.jpg",
  "isAvailable": true,
  "isFeatured": true
}
```

Success `201` returns `{ "success": true, "item": { ... } }`.

Errors: `400` validation/invalid JSON, `401` authentication required, `403` admin access required.

### PATCH `/api/admin/menu/:id`

Auth required: ADMIN

Request: any non-empty subset of menu fields.

Success `200` returns `{ "success": true, "item": { ... } }`.

Errors: `400` validation/invalid JSON, `401`, `403`, `404`.

### DELETE `/api/admin/menu/:id`

Auth required: ADMIN

Success `200`:

```json
{
  "success": true
}
```

Errors: `401`, `403`, `404`.

## Contact

### POST `/api/contact`

Auth required: No

Request:

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "subject": "Question",
  "message": "I have a question about your menu."
}
```

Success `201`:

```json
{
  "success": true,
  "messageId": "contact_message_id"
}
```

Errors: `400` validation/invalid JSON.
