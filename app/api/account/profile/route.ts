import { requireUser } from "@/lib/auth/requireUser";
import { prisma } from "@/lib/db/prisma";
import { serializeUser } from "@/lib/serializers";
import { validationErrorResponse } from "@/lib/api/responses";
import { updateProfileSchema } from "@/lib/validators/account";

export async function PATCH(request: Request) {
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

  const parsed = updateProfileSchema.safeParse(body);

  if (!parsed.success) {
    return validationErrorResponse(parsed.error);
  }

  const user = await prisma.user.update({
    where: { id: auth.user.id },
    data: { name: parsed.data.name },
  });

  return Response.json({
    success: true,
    user: serializeUser(user),
  });
}
