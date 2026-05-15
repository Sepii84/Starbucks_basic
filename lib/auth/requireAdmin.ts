import { NextResponse } from "next/server";
import { getCurrentUserFromRequest } from "@/lib/auth/session";

export async function requireAdmin(request: Request) {
  const user = await getCurrentUserFromRequest(request);

  if (!user) {
    return {
      user: null,
      response: NextResponse.json(
        { success: false, error: "Authentication required." },
        { status: 401 },
      ),
    };
  }

  if (user.role !== "ADMIN") {
    return {
      user: null,
      response: NextResponse.json(
        { success: false, error: "Admin access required." },
        { status: 403 },
      ),
    };
  }

  return { user, response: null };
}
