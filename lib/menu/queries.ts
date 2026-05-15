import { prisma } from "@/lib/db/prisma";
import { serializeMenuItem } from "@/lib/serializers";

export async function getAvailableMenuItems() {
  const items = await prisma.menuItem.findMany({
    where: { isAvailable: true },
    orderBy: [{ category: "asc" }, { name: "asc" }],
  });

  return items.map(serializeMenuItem);
}

export async function getFeaturedMenuItems() {
  const items = await prisma.menuItem.findMany({
    where: {
      isAvailable: true,
      isFeatured: true,
    },
    orderBy: [{ category: "asc" }, { name: "asc" }],
    take: 3,
  });

  return items.map(serializeMenuItem);
}
