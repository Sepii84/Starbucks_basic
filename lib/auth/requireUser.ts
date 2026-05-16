import { NextResponse } from "next/server";
import { getCurrentUserFromRequest } from "@/lib/auth/session";

export async function requireUser(request: Request) {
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

  return { user, response: null };
}
