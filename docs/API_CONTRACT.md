# API Contract

All responses are JSON. Endpoints are unchanged after the PostgreSQL migration; data is stored through Prisma using the `DATABASE_URL` environment variable. Error responses use:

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
  "password": "Password123!",
  "rememberMe": true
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

### PATCH `/api/account/profile`

Auth required: USER or ADMIN

Request:

```json
{
  "name": "Jane Doe"
}
```

Success `200` returns `{ "success": true, "user": { ... } }`.

Rules: users can update only their own display name. Role and email are not accepted.

Errors: `400` validation/invalid JSON, `401` authentication required.

### PATCH `/api/account/password`

Auth required: USER or ADMIN

Request:

```json
{
  "currentPassword": "OldPassword123!",
  "newPassword": "NewPassword123!",
  "confirmPassword": "NewPassword123!"
}
```

Success `200`:

```json
{
  "success": true,
  "message": "Password updated."
}
```

Errors: `400` validation/current password mismatch, `401` authentication required.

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

### POST `/api/admin/upload`

Auth required: ADMIN

Request: `multipart/form-data` with an `image` file.

Rules:

- Allows JPG, PNG, and WEBP images.
- Maximum file size is 5MB.
- Uploads through the server using `SUPABASE_SERVICE_ROLE_KEY`.
- Returns a public Supabase Storage URL for the configured bucket.

Success `200`:

```json
{
  "success": true,
  "imageUrl": "https://YOUR_PROJECT.supabase.co/storage/v1/object/public/menu-images/admin/file.jpg"
}
```

Errors: `400` invalid file, `401`, `403`, `500` storage env missing, `502` storage upload failed.

### GET `/api/admin/orders`

Auth required: ADMIN

Returns the 20 most recent placed orders with user and item summaries.

Errors: `401`, `403`.

### GET `/api/admin/contact-messages`

Auth required: ADMIN

Returns the 20 most recent contact messages.

Errors: `401`, `403`.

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

## Orders

### POST `/api/orders/items`

Purpose: add a menu item to the current user's active cart order.

Auth required: USER or ADMIN

Request:

```json
{
  "menuItemId": "menu_id",
  "quantity": 1
}
```

Rules:

- Creates a `CART` order if the user does not already have one.
- If the menu item is already in the cart, increases quantity.
- Reads price from the database; client prices are ignored.
- Rejects unavailable menu items.

Success `201`:

```json
{
  "success": true,
  "message": "Added to your order.",
  "order": {
    "id": "order_id",
    "userId": "user_id",
    "status": "CART",
    "total": 9.9,
    "items": [
      {
        "id": "order_item_id",
        "menuItemId": "menu_id",
        "quantity": 2,
        "unitPrice": 4.95,
        "lineTotal": 9.9,
        "menuItem": {
          "id": "menu_id",
          "name": "Caffe Latte",
          "category": "Coffee",
          "isAvailable": true
        }
      }
    ]
  }
}
```

Errors: `400` validation/unavailable item, `401` authentication required.

### GET `/api/orders/me`

Purpose: return the current user's active cart and order history.

Auth required: USER or ADMIN

Success `200`:

```json
{
  "success": true,
  "activeCart": {
    "id": "order_id",
    "status": "CART",
    "total": 4.95,
    "items": []
  },
  "orders": []
}
```

Rules:

- Returns only orders owned by the current user.
- Does not expose other users' orders.

Errors: `401` authentication required.

### POST `/api/orders/place`

Purpose: convert the current user's non-empty `CART` order into a `PLACED` order.

Auth required: USER or ADMIN

Request: no body required.

Success `200`:

```json
{
  "success": true,
  "message": "Order placed.",
  "order": {
    "id": "order_id",
    "status": "PLACED",
    "total": 4.95,
    "items": []
  }
}
```

Errors: `400` no active cart, `401` authentication required.
