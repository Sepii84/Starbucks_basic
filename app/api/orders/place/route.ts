import { requireUser } from "@/lib/auth/requireUser";
import { prisma } from "@/lib/db/prisma";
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

export async function POST(request: Request) {
  const auth = await requireUser(request);

  if (auth.response) {
    return auth.response;
  }

  const cart = await prisma.order.findFirst({
    where: {
      userId: auth.user.id,
      status: "CART",
    },
    include: orderInclude,
  });

  if (!cart || cart.items.length === 0) {
    return Response.json(
      { success: false, error: "No active cart to place." },
      { status: 400 },
    );
  }

  const order = await prisma.order.update({
    where: { id: cart.id },
    data: { status: "PLACED" },
    include: orderInclude,
  });

  return Response.json({
    success: true,
    message: "Order placed.",
    order: serializeOrder(order),
  });
}
