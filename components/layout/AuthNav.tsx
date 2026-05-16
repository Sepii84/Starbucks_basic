"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import type { PublicUser } from "@/lib/types";

export default function AuthNav() {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<PublicUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const loadUser = useCallback(async () => {
    setIsLoading(true);

    try {
      const response = await fetch("/api/auth/me", { cache: "no-store" });
      const data = await response.json();
      setUser(data.authenticated ? data.user : null);
    } catch {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUser();
  }, [loadUser, pathname]);

  useEffect(() => {
    window.addEventListener("auth-changed", loadUser);

    return () => {
      window.removeEventListener("auth-changed", loadUser);
    };
  }, [loadUser]);

  async function handleLogout() {
    setIsLoggingOut(true);

    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      window.dispatchEvent(new Event("auth-changed"));
      router.push("/");
      router.refresh();
    } finally {
      setIsLoggingOut(false);
    }
  }

  if (isLoading) {
    return <span style={{ color: "#999", fontSize: "0.85rem" }}>Checking account...</span>;
  }

  if (!user) {
    return <Link href="/login">Login</Link>;
  }

  return (
    <>
      <Link href="/account">Account Panel</Link>
      {user.role === "ADMIN" ? (
        <Link href="/admin" style={{ fontSize: "0.8rem", color: "#999" }}>
          Admin Panel
        </Link>
      ) : null}
      <button
        type="button"
        onClick={handleLogout}
        disabled={isLoggingOut}
        style={{
          border: 0,
          background: "transparent",
          color: "var(--sb-black)",
          cursor: isLoggingOut ? "not-allowed" : "pointer",
          font: "inherit",
          fontSize: "0.9rem",
          fontWeight: 600,
          padding: 0,
        }}
      >
        {isLoggingOut ? "Logging out..." : "Logout"}
      </button>
    </>
  );
}
