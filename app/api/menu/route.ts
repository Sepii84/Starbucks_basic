import { prisma } from "@/lib/db/prisma";
import { serializeMenuItem } from "@/lib/serializers";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const featuredOnly = searchParams.get("featured") === "true";
  const includeUnavailable = searchParams.get("includeUnavailable") === "true";

  const items = await prisma.menuItem.findMany({
    where: {
      ...(includeUnavailable ? {} : { isAvailable: true }),
      ...(featuredOnly ? { isFeatured: true } : {}),
    },
    orderBy: [{ category: "asc" }, { name: "asc" }],
  });

  return Response.json({
    success: true,
    items: items.map(serializeMenuItem),
  });
}
