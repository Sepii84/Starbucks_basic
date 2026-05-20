import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { serializeUser } from "@/lib/serializers";
import type { PublicUser, UserRole } from "@/lib/types";

export const SESSION_COOKIE_NAME = "sb_basic_session";
const DEFAULT_SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;
const DEFAULT_REMEMBER_ME_MAX_AGE_SECONDS = 60 * 60 * 24 * 30;

type SessionPayload = {
  userId: string;
  role: UserRole;
  expiresAt: number;
};

function getAuthSecret() {
  const secret = process.env.AUTH_SECRET;

  if (secret && secret.length >= 32) {
    return secret;
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error("AUTH_SECRET must be set to a secure value in production.");
  }

  return "dev-only-insecure-auth-secret-change-before-production";
}

function getConfiguredMaxAgeSeconds(name: string, fallback: number) {
  const configured = Number(process.env[name]);
  return Number.isFinite(configured) && configured > 0
    ? configured
    : fallback;
}

function getSessionMaxAgeSeconds(rememberMe = false) {
  return rememberMe
    ? getConfiguredMaxAgeSeconds(
        "REMEMBER_ME_SESSION_MAX_AGE_SECONDS",
        DEFAULT_REMEMBER_ME_MAX_AGE_SECONDS,
      )
    : getConfiguredMaxAgeSeconds("SESSION_MAX_AGE_SECONDS", DEFAULT_SESSION_MAX_AGE_SECONDS);
}

function base64UrlEncode(value: string) {
  return Buffer.from(value).toString("base64url");
}

function base64UrlDecode(value: string) {
  return Buffer.from(value, "base64url").toString("utf8");
}

function sign(value: string) {
  return createHmac("sha256", getAuthSecret()).update(value).digest("base64url");
}

function safeEqual(a: string, b: string) {
  const aBuffer = Buffer.from(a);
  const bBuffer = Buffer.from(b);

  if (aBuffer.length !== bBuffer.length) {
    return false;
  }

  return timingSafeEqual(aBuffer, bBuffer);
}

export function createSessionToken(userId: string, role: UserRole, rememberMe = false) {
  const maxAgeSeconds = getSessionMaxAgeSeconds(rememberMe);
  const payload: SessionPayload = {
    userId,
    role,
    expiresAt: Date.now() + maxAgeSeconds * 1000,
  };

  const encodedPayload = base64UrlEncode(JSON.stringify(payload));
  return `${encodedPayload}.${sign(encodedPayload)}`;
}

export function verifySessionToken(token: string | undefined | null) {
  if (!token) {
    return null;
  }

  const [encodedPayload, signature] = token.split(".");

  if (!encodedPayload || !signature || !safeEqual(signature, sign(encodedPayload))) {
    return null;
  }

  try {
    const payload = JSON.parse(base64UrlDecode(encodedPayload)) as SessionPayload;

    if (!payload.userId || !payload.role || Date.now() > payload.expiresAt) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}

export function setSessionCookie(
  response: NextResponse,
  userId: string,
  role: UserRole,
  options: { rememberMe?: boolean } = {},
) {
  const maxAge = getSessionMaxAgeSeconds(Boolean(options.rememberMe));

  response.cookies.set({
    name: SESSION_COOKIE_NAME,
    value: createSessionToken(userId, role, Boolean(options.rememberMe)),
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge,
  });
}

export function clearSessionCookie(response: NextResponse) {
  response.cookies.set({
    name: SESSION_COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}

function getCookieFromHeader(cookieHeader: string | null, name: string) {
  if (!cookieHeader) {
    return null;
  }

  const cookiesByName = new Map(
    cookieHeader.split(";").map((cookie) => {
      const [cookieName, ...valueParts] = cookie.trim().split("=");
      return [cookieName, valueParts.join("=")];
    }),
  );

  return cookiesByName.get(name) ?? null;
}

async function getUserFromSessionPayload(payload: SessionPayload | null) {
  if (!payload) {
    return null;
  }

  const user = await prisma.user.findUnique({
    where: { id: payload.userId },
  });

  if (!user) {
    return null;
  }

  return serializeUser(user);
}

export async function getCurrentUserFromRequest(request: Request): Promise<PublicUser | null> {
  const token = getCookieFromHeader(request.headers.get("cookie"), SESSION_COOKIE_NAME);
  return getUserFromSessionPayload(verifySessionToken(token));
}

export async function getCurrentUser(): Promise<PublicUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return getUserFromSessionPayload(verifySessionToken(token));
}
