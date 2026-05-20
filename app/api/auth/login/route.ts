import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { verifyPassword } from "@/lib/auth/password";
import { setSessionCookie } from "@/lib/auth/session";
import { serializeUser } from "@/lib/serializers";
import { loginSchema } from "@/lib/validators/auth";
import { validationErrorResponse } from "@/lib/api/responses";
import type { UserRole } from "@/lib/types";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = loginSchema.safeParse(body);

  if (!parsed.success) {
    return validationErrorResponse(parsed.error);
  }

  const user = await prisma.user.findUnique({
    where: { email: parsed.data.email },
  });

  if (!user || !(await verifyPassword(parsed.data.password, user.passwordHash))) {
    return NextResponse.json(
      { success: false, error: "Invalid email or password." },
      { status: 401 },
    );
  }

  const response = NextResponse.json({ success: true, user: serializeUser(user) });
  setSessionCookie(response, user.id, user.role as UserRole, {
    rememberMe: parsed.data.rememberMe,
  });

  return response;
}
