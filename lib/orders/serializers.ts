import type { Order, OrderItem, MenuItem } from "@prisma/client";

type OrderWithItems = Order & {
  items: Array<
    OrderItem & {
      menuItem: Pick<MenuItem, "id" | "name" | "category" | "isAvailable">;
    }
  >;
};

export function serializeOrder(order: OrderWithItems) {
  return {
    id: order.id,
    userId: order.userId,
    status: order.status,
    total: order.total,
    createdAt: order.createdAt.toISOString(),
    updatedAt: order.updatedAt.toISOString(),
    items: order.items.map((item) => ({
      id: item.id,
      orderId: item.orderId,
      menuItemId: item.menuItemId,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      lineTotal: item.lineTotal,
      createdAt: item.createdAt.toISOString(),
      updatedAt: item.updatedAt.toISOString(),
      menuItem: {
        id: item.menuItem.id,
        name: item.menuItem.name,
        category: item.menuItem.category,
        isAvailable: item.menuItem.isAvailable,
      },
    })),
  };
}
