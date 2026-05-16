process.env.DATABASE_URL = "file:./test.db";
process.env.AUTH_SECRET = "test-auth-secret-at-least-thirty-two-characters";

const { PrismaClient } = await import("@prisma/client");
const prisma = new PrismaClient();

await prisma.$executeRawUnsafe(`DROP TABLE IF EXISTS "ContactMessage";`);
await prisma.$executeRawUnsafe(`DROP TABLE IF EXISTS "OrderItem";`);
await prisma.$executeRawUnsafe(`DROP TABLE IF EXISTS "Order";`);
await prisma.$executeRawUnsafe(`DROP TABLE IF EXISTS "MenuItem";`);
await prisma.$executeRawUnsafe(`DROP TABLE IF EXISTS "User";`);

await prisma.$executeRawUnsafe(`
  CREATE TABLE "User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'USER',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
  );
`);

await prisma.$executeRawUnsafe(`
  CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
`);

await prisma.$executeRawUnsafe(`
  CREATE TABLE "MenuItem" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "price" REAL NOT NULL,
    "category" TEXT NOT NULL,
    "imageUrl" TEXT,
    "isAvailable" BOOLEAN NOT NULL DEFAULT true,
    "isFeatured" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
  );
`);

await prisma.$executeRawUnsafe(`
  CREATE TABLE "ContactMessage" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'NEW',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
`);

await prisma.$executeRawUnsafe(`
  CREATE TABLE "Order" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'CART',
    "total" REAL NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Order_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
  );
`);

await prisma.$executeRawUnsafe(`
  CREATE INDEX "Order_userId_status_idx" ON "Order"("userId", "status");
`);

await prisma.$executeRawUnsafe(`
  CREATE TABLE "OrderItem" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "orderId" TEXT NOT NULL,
    "menuItemId" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL,
    "unitPrice" REAL NOT NULL,
    "lineTotal" REAL NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "OrderItem_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "Order" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "OrderItem_menuItemId_fkey" FOREIGN KEY ("menuItemId") REFERENCES "MenuItem" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
  );
`);

await prisma.$executeRawUnsafe(`
  CREATE UNIQUE INDEX "OrderItem_orderId_menuItemId_key" ON "OrderItem"("orderId", "menuItemId");
`);

await prisma.$executeRawUnsafe(`
  CREATE INDEX "OrderItem_menuItemId_idx" ON "OrderItem"("menuItemId");
`);

await prisma.$disconnect();

export {};
