process.env.DATABASE_URL = "file:./test.db";
process.env.AUTH_SECRET = "test-auth-secret-at-least-thirty-two-characters";

const { PrismaClient } = await import("@prisma/client");
const prisma = new PrismaClient();

await prisma.$executeRawUnsafe(`DROP TABLE IF EXISTS "ContactMessage";`);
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

await prisma.$disconnect();

export {};
