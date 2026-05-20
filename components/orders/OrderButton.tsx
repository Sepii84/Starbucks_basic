"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import type { PublicUser } from "@/lib/types";

type OrderButtonProps = {
  menuItemId: string;
};

export default function OrderButton({ menuItemId }: OrderButtonProps) {
  const [user, setUser] = useState<PublicUser | null>(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadUser() {
      try {
        const response = await fetch("/api/auth/me", { cache: "no-store" });
        const data = await response.json();

        if (isMounted) {
          setUser(data.authenticated ? data.user : null);
        }
      } catch {
        if (isMounted) {
          setUser(null);
        }
      } finally {
        if (isMounted) {
          setIsCheckingAuth(false);
        }
      }
    }

    loadUser();

    return () => {
      isMounted = false;
    };
  }, []);

  async function addToOrder() {
    setIsAdding(true);
    setMessage("");
    setError("");

    try {
      const response = await fetch("/api/orders/items", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          menuItemId,
          quantity: 1,
        }),
      });
      const data = await response.json();

      if (response.status === 401) {
        setUser(null);
        setError("Please sign in to order.");
        return;
      }

      if (!response.ok) {
        setError(data.details?.[0]?.message || data.error || "Unable to add item.");
        return;
      }

      setMessage(data.message || "Added to your order.");
      window.dispatchEvent(new Event("order-changed"));
    } catch {
      setError("Unable to reach the server. Please try again.");
    } finally {
      setIsAdding(false);
    }
  }

  if (isCheckingAuth) {
    return (
      <Button variant="primary" disabled style={{ padding: "0.5rem 1rem", fontSize: "0.85rem" }}>
        Checking...
      </Button>
    );
  }

  if (!user) {
    return (
      <div style={{ display: "grid", gap: "0.35rem", justifyItems: "end", minWidth: 0 }}>
        <Link href="/login" className="button button-primary mobile-full" style={{ padding: "0.5rem 1rem", fontSize: "0.85rem" }}>
          Login to order
        </Link>
        {error ? <span style={{ color: "#b00020", fontSize: "0.8rem" }}>{error}</span> : null}
      </div>
    );
  }

  return (
    <div style={{ display: "grid", gap: "0.35rem", justifyItems: "end", minWidth: 0 }}>
      <Button
        variant="primary"
        type="button"
        onClick={addToOrder}
        disabled={isAdding}
        className="mobile-full"
        style={{ padding: "0.5rem 1rem", fontSize: "0.85rem" }}
      >
        {isAdding ? "Adding..." : "Add to order"}
      </Button>
      {message ? <span style={{ color: "var(--sb-green)", fontSize: "0.8rem", fontWeight: 600 }}>{message}</span> : null}
      {error ? <span style={{ color: "#b00020", fontSize: "0.8rem" }}>{error}</span> : null}
    </div>
  );
}
