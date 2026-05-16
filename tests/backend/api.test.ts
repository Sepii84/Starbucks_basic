import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { prisma } from "@/lib/db/prisma";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { POST as loginPost } from "@/app/api/auth/login/route";
import { GET as menuGet } from "@/app/api/menu/route";
import { POST as adminMenuPost } from "@/app/api/admin/menu/route";
import { POST as contactPost } from "@/app/api/contact/route";
import { POST as addOrderItemPost } from "@/app/api/orders/items/route";
import { GET as myOrdersGet } from "@/app/api/orders/me/route";
import { createSessionToken, SESSION_COOKIE_NAME } from "@/lib/auth/session";

const describeDatabase = process.env.SKIP_DB_TESTS === "true" ? describe.skip : describe;

function jsonRequest(url: string, body: unknown, cookie?: string) {
  return new Request(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(cookie ? { cookie } : {}),
    },
    body: JSON.stringify(body),
  });
}

function sessionCookie(userId: string, role = "USER") {
  return `${SESSION_COOKIE_NAME}=${createSessionToken(userId, role as "USER" | "ADMIN")}`;
}

describeDatabase("backend behavior", () => {
  beforeEach(async () => {
    await prisma.contactMessage.deleteMany();
    await prisma.orderItem.deleteMany();
    await prisma.order.deleteMany();
    await prisma.menuItem.deleteMany();
    await prisma.user.deleteMany();
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  it("hashes passwords without storing the plain password", async () => {
    const password = "SecretPass123!";
    const passwordHash = await hashPassword(password);

    expect(passwordHash).not.toBe(password);
    expect(await verifyPassword(password, passwordHash)).toBe(true);
  });

  it("rejects login with the wrong password", async () => {
    await prisma.user.create({
      data: {
        name: "Test User",
        email: "user@example.com",
        passwordHash: await hashPassword("CorrectPass123!"),
        role: "USER",
      },
    });

    const response = await loginPost(
      jsonRequest("http://localhost/api/auth/login", {
        email: "user@example.com",
        password: "WrongPass123!",
      }),
    );

    expect(response.status).toBe(401);
    expect(response.headers.get("set-cookie")).toBeNull();
  });

  it("returns available public menu items", async () => {
    await prisma.menuItem.createMany({
      data: [
        {
          name: "Visible Latte",
          description: "Available public item.",
          price: 4.5,
          category: "Coffee",
          isAvailable: true,
          isFeatured: false,
        },
        {
          name: "Hidden Seasonal Drink",
          description: "Unavailable item.",
          price: 5.5,
          category: "Seasonal",
          isAvailable: false,
          isFeatured: false,
        },
      ],
    });

    const response = await menuGet(new Request("http://localhost/api/menu"));
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.items).toHaveLength(1);
    expect(data.items[0].name).toBe("Visible Latte");
  });

  it("blocks admin menu creation without admin authentication", async () => {
    const response = await adminMenuPost(
      jsonRequest("http://localhost/api/admin/menu", {
        name: "Admin Only Latte",
        description: "Should not be created without an admin session.",
        price: 4.25,
        category: "Coffee",
      }),
    );

    expect(response.status).toBe(401);
    expect(await prisma.menuItem.count()).toBe(0);
  });

  it("rejects contact messages with an invalid email", async () => {
    const response = await contactPost(
      jsonRequest("http://localhost/api/contact", {
        name: "Test Sender",
        email: "not-an-email",
        message: "This message is long enough.",
      }),
    );

    expect(response.status).toBe(400);
    expect(await prisma.contactMessage.count()).toBe(0);
  });

  it("creates a contact message with valid input", async () => {
    const response = await contactPost(
      jsonRequest("http://localhost/api/contact", {
        name: "Test Sender",
        email: "sender@example.com",
        subject: "Question",
        message: "This is a valid contact message.",
      }),
    );
    const data = await response.json();

    expect(response.status).toBe(201);
    expect(data.success).toBe(true);

    const saved = await prisma.contactMessage.findUnique({
      where: { id: data.messageId },
    });

    expect(saved?.email).toBe("sender@example.com");
    expect(saved?.status).toBe("NEW");
    expect(saved?.message).toContain("This is a valid contact message.");
  });

  it("blocks unauthenticated users from creating an order", async () => {
    const response = await addOrderItemPost(
      jsonRequest("http://localhost/api/orders/items", {
        menuItemId: "missing",
        quantity: 1,
      }),
    );

    expect(response.status).toBe(401);
  });

  it("lets a logged-in user add an available menu item and increments quantity", async () => {
    const user = await prisma.user.create({
      data: {
        name: "Order User",
        email: "order@example.com",
        passwordHash: await hashPassword("CorrectPass123!"),
        role: "USER",
      },
    });
    const menuItem = await prisma.menuItem.create({
      data: {
        name: "Order Latte",
        description: "Available order item.",
        price: 4,
        category: "Coffee",
        isAvailable: true,
      },
    });
    const cookie = sessionCookie(user.id);

    const first = await addOrderItemPost(
      jsonRequest("http://localhost/api/orders/items", {
        menuItemId: menuItem.id,
        quantity: 1,
      }, cookie),
    );
    const second = await addOrderItemPost(
      jsonRequest("http://localhost/api/orders/items", {
        menuItemId: menuItem.id,
        quantity: 1,
      }, cookie),
    );
    const data = await second.json();

    expect(first.status).toBe(201);
    expect(second.status).toBe(201);
    expect(data.order.items[0].quantity).toBe(2);
    expect(data.order.total).toBe(8);
  });

  it("prevents ordering unavailable menu items", async () => {
    const user = await prisma.user.create({
      data: {
        name: "Order User",
        email: "unavailable-order@example.com",
        passwordHash: await hashPassword("CorrectPass123!"),
        role: "USER",
      },
    });
    const menuItem = await prisma.menuItem.create({
      data: {
        name: "Unavailable Latte",
        description: "Unavailable order item.",
        price: 4,
        category: "Coffee",
        isAvailable: false,
      },
    });

    const response = await addOrderItemPost(
      jsonRequest("http://localhost/api/orders/items", {
        menuItemId: menuItem.id,
        quantity: 1,
      }, sessionCookie(user.id)),
    );

    expect(response.status).toBe(400);
    expect(await prisma.order.count()).toBe(0);
  });

  it("returns only the current user's orders", async () => {
    const firstUser = await prisma.user.create({
      data: {
        name: "First User",
        email: "first-orders@example.com",
        passwordHash: await hashPassword("CorrectPass123!"),
        role: "USER",
      },
    });
    const secondUser = await prisma.user.create({
      data: {
        name: "Second User",
        email: "second-orders@example.com",
        passwordHash: await hashPassword("CorrectPass123!"),
        role: "USER",
      },
    });

    await prisma.order.create({
      data: {
        userId: firstUser.id,
        status: "PLACED",
        total: 10,
      },
    });
    await prisma.order.create({
      data: {
        userId: secondUser.id,
        status: "PLACED",
        total: 20,
      },
    });

    const response = await myOrdersGet(
      new Request("http://localhost/api/orders/me", {
        headers: { cookie: sessionCookie(firstUser.id) },
      }),
    );
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.orders).toHaveLength(1);
    expect(data.orders[0].userId).toBe(firstUser.id);
  });
});
