import { requireAdmin } from "@/lib/auth/requireAdmin";
import { prisma } from "@/lib/db/prisma";
import { serializeMenuItem } from "@/lib/serializers";
import { updateMenuItemSchema } from "@/lib/validators/menu";
import { validationErrorResponse } from "@/lib/api/responses";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdmin(request);

  if (auth.response) {
    return auth.response;
  }

  const { id } = await context.params;
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ success: false, error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = updateMenuItemSchema.safeParse(body);

  if (!parsed.success) {
    return validationErrorResponse(parsed.error);
  }

  try {
    const item = await prisma.menuItem.update({
      where: { id },
      data: parsed.data,
    });

    return Response.json({
      success: true,
      item: serializeMenuItem(item),
    });
  } catch {
    return Response.json({ success: false, error: "Menu item not found." }, { status: 404 });
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdmin(request);

  if (auth.response) {
    return auth.response;
  }

  const { id } = await context.params;

  try {
    await prisma.menuItem.delete({
      where: { id },
    });

    return Response.json({ success: true });
  } catch {
    return Response.json({ success: false, error: "Menu item not found." }, { status: 404 });
  }
}
