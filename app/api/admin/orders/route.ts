import { requireAdmin } from "@/lib/auth/requireAdmin";
import { prisma } from "@/lib/db/prisma";

export async function GET(request: Request) {
  const auth = await requireAdmin(request);

  if (auth.response) {
    return auth.response;
  }

  const orders = await prisma.order.findMany({
    where: { status: { not: "CART" } },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      items: {
        include: {
          menuItem: {
            select: {
              id: true,
              name: true,
              category: true,
            },
          },
        },
      },
    },
    orderBy: { updatedAt: "desc" },
    take: 20,
  });

  return Response.json({
    success: true,
    orders: orders.map((order) => ({
      id: order.id,
      status: order.status,
      total: order.total,
      createdAt: order.createdAt.toISOString(),
      updatedAt: order.updatedAt.toISOString(),
      user: order.user,
      items: order.items.map((item) => ({
        id: item.id,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        lineTotal: item.lineTotal,
        menuItem: item.menuItem,
      })),
    })),
  });
}
