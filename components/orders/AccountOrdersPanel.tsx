"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import Button from "@/components/ui/Button";

type OrderItem = {
  id: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
  menuItem: {
    name: string;
    category: string;
  };
};

type Order = {
  id: string;
  status: string;
  total: number;
  createdAt: string;
  updatedAt: string;
  items: OrderItem[];
};

function formatCurrency(value: number) {
  return `$${value.toFixed(2)}`;
}

export default function AccountOrdersPanel() {
  const [activeCart, setActiveCart] = useState<Order | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isPlacing, setIsPlacing] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadOrders = useCallback(async () => {
    setError("");

    try {
      const response = await fetch("/api/orders/me", { cache: "no-store" });
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Unable to load orders.");
        return;
      }

      setActiveCart(data.activeCart || null);
      setOrders(Array.isArray(data.orders) ? data.orders : []);
    } catch {
      setError("Unable to reach the server. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadOrders();
    window.addEventListener("order-changed", loadOrders);

    return () => {
      window.removeEventListener("order-changed", loadOrders);
    };
  }, [loadOrders]);

  async function placeOrder() {
    setIsPlacing(true);
    setMessage("");
    setError("");

    try {
      const response = await fetch("/api/orders/place", { method: "POST" });
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Unable to place order.");
        return;
      }

      setMessage("Order placed.");
      await loadOrders();
    } catch {
      setError("Unable to reach the server. Please try again.");
    } finally {
      setIsPlacing(false);
    }
  }

  const placedOrders = orders.filter((order) => order.status !== "CART");

  if (isLoading) {
    return (
      <section className="card">
        <h3 style={{ fontSize: "1.2rem", fontWeight: "700", marginBottom: "1.5rem", paddingBottom: "0.5rem", borderBottom: "1px solid var(--sb-gray-dark)" }}>Orders</h3>
        <p style={{ color: "#666" }}>Loading your orders...</p>
      </section>
    );
  }

  return (
    <section className="card">
      <h3 style={{ fontSize: "1.2rem", fontWeight: "700", marginBottom: "1.5rem", paddingBottom: "0.5rem", borderBottom: "1px solid var(--sb-gray-dark)" }}>Current Order</h3>

      {error ? <p style={{ color: "#b00020", fontWeight: "600", marginBottom: "1rem" }}>{error}</p> : null}
      {message ? <p style={{ color: "var(--sb-green)", fontWeight: "600", marginBottom: "1rem" }}>{message}</p> : null}

      {activeCart && activeCart.items.length > 0 ? (
        <div style={{ display: "grid", gap: "1rem" }}>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
              <thead>
                <tr style={{ background: "var(--sb-gray)" }}>
                  <th style={{ padding: "0.75rem" }}>Item</th>
                  <th style={{ padding: "0.75rem" }}>Qty</th>
                  <th style={{ padding: "0.75rem" }}>Price</th>
                  <th style={{ padding: "0.75rem" }}>Total</th>
                </tr>
              </thead>
              <tbody>
                {activeCart.items.map((item) => (
                  <tr key={item.id} style={{ borderBottom: "1px solid var(--sb-gray-dark)" }}>
                    <td style={{ padding: "0.75rem", fontWeight: 600 }}>{item.menuItem.name}</td>
                    <td style={{ padding: "0.75rem" }}>{item.quantity}</td>
                    <td style={{ padding: "0.75rem" }}>{formatCurrency(item.unitPrice)}</td>
                    <td style={{ padding: "0.75rem" }}>{formatCurrency(item.lineTotal)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
            <strong>Total: {formatCurrency(activeCart.total)}</strong>
            <Button variant="primary" type="button" onClick={placeOrder} disabled={isPlacing}>
              {isPlacing ? "Placing..." : "Place Order"}
            </Button>
          </div>
        </div>
      ) : (
        <div style={{ color: "#666", padding: "2rem 0", textAlign: "center", background: "var(--sb-gray)", borderRadius: "8px" }}>
          <span style={{ fontSize: "2rem", display: "block", marginBottom: "0.5rem" }}>Orders</span>
          <p>You have no items in your order yet.</p>
          <Link href="/menu" className="button button-primary" style={{ marginTop: "1rem" }}>Browse Menu</Link>
        </div>
      )}

      <h3 style={{ fontSize: "1.2rem", fontWeight: "700", margin: "2rem 0 1rem", paddingBottom: "0.5rem", borderBottom: "1px solid var(--sb-gray-dark)" }}>Recent Orders</h3>
      {placedOrders.length > 0 ? (
        <div style={{ display: "grid", gap: "1rem" }}>
          {placedOrders.map((order) => (
            <div key={order.id} style={{ border: "1px solid var(--sb-gray-dark)", borderRadius: "8px", padding: "1rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap", marginBottom: "0.75rem" }}>
                <strong>Order #{order.id.slice(0, 8)}</strong>
                <span>{order.status} - {formatCurrency(order.total)}</span>
              </div>
              <ul style={{ display: "grid", gap: "0.4rem", color: "#666" }}>
                {order.items.map((item) => (
                  <li key={item.id}>
                    {item.quantity}x {item.menuItem.name} - {formatCurrency(item.lineTotal)}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : (
        <p style={{ color: "#666" }}>You have no placed orders yet.</p>
      )}
    </section>
  );
}
