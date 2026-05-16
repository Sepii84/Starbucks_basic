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

## Order

Fields:

- `id`: string primary key
- `userId`: owner user id
- `status`: `CART`, `PLACED`, or `CANCELLED`
- `total`: calculated order total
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

- `id`: string primary key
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

`prisma/seed.ts` creates:

- Local admin user
- Example menu items across the supported categories

Default local admin credentials:

- Email: `admin@starbucks.local`
- Password: `Admin12345!`

These are for local development only and should be changed before any production-like deployment.
