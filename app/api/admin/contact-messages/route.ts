import { requireAdmin } from "@/lib/auth/requireAdmin";
import { prisma } from "@/lib/db/prisma";

export async function GET(request: Request) {
  const auth = await requireAdmin(request);

  if (auth.response) {
    return auth.response;
  }

  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
    take: 20,
  });

  return Response.json({
    success: true,
    messages: messages.map((message) => ({
      id: message.id,
      name: message.name,
      email: message.email,
      message: message.message,
      status: message.status,
      createdAt: message.createdAt.toISOString(),
    })),
  });
}
