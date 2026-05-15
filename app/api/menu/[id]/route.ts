import { prisma } from "@/lib/db/prisma";
import { serializeMenuItem } from "@/lib/serializers";

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;

  const item = await prisma.menuItem.findFirst({
    where: {
      id,
      isAvailable: true,
    },
  });

  if (!item) {
    return Response.json({ success: false, error: "Menu item not found." }, { status: 404 });
  }

  return Response.json({
    success: true,
    item: serializeMenuItem(item),
  });
}
