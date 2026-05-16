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

export async function GET(request: Request) {
  const auth = await requireUser(request);

  if (auth.response) {
    return auth.response;
  }

  const orders = await prisma.order.findMany({
    where: { userId: auth.user.id },
    include: orderInclude,
    orderBy: { updatedAt: "desc" },
  });
  const activeCart = orders.find((order) => order.status === "CART") ?? null;

  return Response.json({
    success: true,
    activeCart: activeCart ? serializeOrder(activeCart) : null,
    orders: orders.map(serializeOrder),
  });
}
