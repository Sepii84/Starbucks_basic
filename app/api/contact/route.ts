import { prisma } from "@/lib/db/prisma";
import { contactSchema } from "@/lib/validators/contact";
import { validationErrorResponse } from "@/lib/api/responses";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ success: false, error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return validationErrorResponse(parsed.error);
  }

  const message = parsed.data.subject
    ? `Subject: ${parsed.data.subject}\n\n${parsed.data.message}`
    : parsed.data.message;

  const contactMessage = await prisma.contactMessage.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      message,
      status: "NEW",
    },
  });

  return Response.json(
    {
      success: true,
      messageId: contactMessage.id,
    },
    { status: 201 },
  );
}
