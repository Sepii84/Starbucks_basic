"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LogoutButton() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  async function handleLogout() {
    setIsLoading(true);

    try {
      await fetch("/api/auth/logout", { method: "POST" });
      window.dispatchEvent(new Event("auth-changed"));
      router.push("/");
      router.refresh();
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <button
      className="button button-secondary"
      type="button"
      onClick={handleLogout}
      disabled={isLoading}
      style={{ padding: "0.5rem 1rem", fontSize: "0.9rem" }}
    >
      {isLoading ? "Signing out..." : "Sign Out"}
    </button>
  );
}
