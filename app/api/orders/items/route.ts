import { requireUser } from "@/lib/auth/requireUser";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db/prisma";
import { validationErrorResponse } from "@/lib/api/responses";
import { addOrderItemSchema } from "@/lib/validators/order";
import { serializeOrder } from "@/lib/orders/serializers";

const orderInclude = {
  items: {
    include: {
      menuItem: {
        select: {
          id: true,
          name: true,
          category: true,
          isAvailable: true,
        },
      },
    },
    orderBy: { createdAt: "asc" as const },
  },
};

async function recalculateOrderTotal(tx: Prisma.TransactionClient, orderId: string) {
  const aggregate = await tx.orderItem.aggregate({
    where: { orderId },
    _sum: { lineTotal: true },
  });

  return tx.order.update({
    where: { id: orderId },
    data: { total: aggregate._sum.lineTotal ?? 0 },
    include: orderInclude,
  });
}

export async function POST(request: Request) {
  const auth = await requireUser(request);

  if (auth.response) {
    return auth.response;
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ success: false, error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = addOrderItemSchema.safeParse(body);

  if (!parsed.success) {
    return validationErrorResponse(parsed.error);
  }

  const order = await prisma.$transaction(async (tx) => {
    const menuItem = await tx.menuItem.findUnique({
      where: { id: parsed.data.menuItemId },
    });

    if (!menuItem || !menuItem.isAvailable) {
      throw new Error("MENU_ITEM_UNAVAILABLE");
    }

    let cart = await tx.order.findFirst({
      where: {
        userId: auth.user.id,
        status: "CART",
      },
    });

    cart ??= await tx.order.create({
      data: {
        userId: auth.user.id,
        status: "CART",
        total: 0,
      },
    });

    const existingItem = await tx.orderItem.findUnique({
      where: {
        orderId_menuItemId: {
          orderId: cart.id,
          menuItemId: menuItem.id,
        },
      },
    });

    const nextQuantity = (existingItem?.quantity ?? 0) + parsed.data.quantity;
    const unitPrice = menuItem.price;

    await tx.orderItem.upsert({
      where: {
        orderId_menuItemId: {
          orderId: cart.id,
          menuItemId: menuItem.id,
        },
      },
      update: {
        quantity: nextQuantity,
        unitPrice,
        lineTotal: nextQuantity * unitPrice,
      },
      create: {
        orderId: cart.id,
        menuItemId: menuItem.id,
        quantity: parsed.data.quantity,
        unitPrice,
        lineTotal: parsed.data.quantity * unitPrice,
      },
    });

    return recalculateOrderTotal(tx, cart.id);
  }).catch((error) => {
    if (error instanceof Error && error.message === "MENU_ITEM_UNAVAILABLE") {
      return null;
    }

    throw error;
  });

  if (!order) {
    return Response.json(
      { success: false, error: "This menu item is unavailable." },
      { status: 400 },
    );
  }

  return Response.json(
    {
      success: true,
      message: "Added to your order.",
      order: serializeOrder(order),
    },
    { status: 201 },
  );
}
