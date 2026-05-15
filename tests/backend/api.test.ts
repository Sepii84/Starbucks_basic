import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { prisma } from "@/lib/db/prisma";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { POST as loginPost } from "@/app/api/auth/login/route";
import { GET as menuGet } from "@/app/api/menu/route";
import { POST as adminMenuPost } from "@/app/api/admin/menu/route";
import { POST as contactPost } from "@/app/api/contact/route";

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

beforeEach(async () => {
  await prisma.contactMessage.deleteMany();
  await prisma.menuItem.deleteMany();
  await prisma.user.deleteMany();
});

afterAll(async () => {
  await prisma.$disconnect();
});

describe("backend behavior", () => {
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
});
