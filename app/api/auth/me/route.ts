import { getCurrentUserFromRequest } from "@/lib/auth/session";

export async function GET(request: Request) {
  const user = await getCurrentUserFromRequest(request);

  return Response.json({
    authenticated: Boolean(user),
    user,
  });
}
