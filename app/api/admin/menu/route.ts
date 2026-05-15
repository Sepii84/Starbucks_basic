import { requireAdmin } from "@/lib/auth/requireAdmin";
import { prisma } from "@/lib/db/prisma";
import { serializeMenuItem } from "@/lib/serializers";
import { createMenuItemSchema } from "@/lib/validators/menu";
import { validationErrorResponse } from "@/lib/api/responses";

export async function POST(request: Request) {
  const auth = await requireAdmin(request);

  if (auth.response) {
    return auth.response;
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ success: false, error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = createMenuItemSchema.safeParse(body);

  if (!parsed.success) {
    return validationErrorResponse(parsed.error);
  }

  const item = await prisma.menuItem.create({
    data: parsed.data,
  });

  return Response.json(
    {
      success: true,
      item: serializeMenuItem(item),
    },
    { status: 201 },
  );
}
