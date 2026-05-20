import Link from "next/link";
import AdminMenuManager from "@/components/admin/AdminMenuManager";
import AdminQuickActions from "@/components/admin/AdminQuickActions";
import LogoutButton from "@/components/auth/LogoutButton";
import { getCurrentUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db/prisma";
import { serializeMenuItem } from "@/lib/serializers";

export const dynamic = "force-dynamic";

function formatCurrency(value) {
  return `$${Number(value).toFixed(2)}`;
}

function formatDate(value) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

export default async function AdminPage() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <div className="page-shell" style={{ maxWidth: "900px", minHeight: "80vh" }}>
        <section className="card" style={{ gap: "1rem" }}>
          <h1 style={{ fontSize: "2rem", fontWeight: "800" }}>Admin Dashboard</h1>
          <p style={{ color: "#666" }}>Please sign in with an admin account to manage menu items.</p>
          <Link href="/login" className="button button-primary" style={{ alignSelf: "flex-start" }}>
            Sign In
          </Link>
        </section>
      </div>
    );
  }

  if (user.role !== "ADMIN") {
    return (
      <div className="page-shell" style={{ maxWidth: "900px", minHeight: "80vh" }}>
        <section className="card" style={{ gap: "1rem" }}>
          <h1 style={{ fontSize: "2rem", fontWeight: "800" }}>Admin Dashboard</h1>
          <p style={{ color: "#666" }}>Your account does not have permission to access this page.</p>
          <Link href="/account" className="button button-secondary" style={{ alignSelf: "flex-start" }}>
            Back to Account
          </Link>
        </section>
      </div>
    );
  }

  const menuItems = await prisma.menuItem.findMany({
    orderBy: [{ category: "asc" }, { name: "asc" }],
  });
  const contactCount = await prisma.contactMessage.count({
    where: { status: "NEW" },
  });
  const orderCount = await prisma.order.count({
    where: { status: { not: "CART" } },
  });
  const featuredCount = menuItems.filter((item) => item.isFeatured).length;
  const recentOrders = await prisma.order.findMany({
    where: { status: { not: "CART" } },
    include: {
      user: {
        select: {
          name: true,
          email: true,
        },
      },
      items: {
        include: {
          menuItem: {
            select: {
              name: true,
            },
          },
        },
      },
    },
    orderBy: { updatedAt: "desc" },
    take: 5,
  });
  const recentMessages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
    take: 5,
  });

  return (
    <div className="page-shell" style={{ minHeight: "80vh" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem", paddingBottom: "1rem", borderBottom: "1px solid var(--sb-gray-dark)", gap: "1rem", flexWrap: "wrap" }}>
        <div style={{ minWidth: 0 }}>
          <h1 style={{ fontSize: "2rem", fontWeight: "800" }}>Admin Dashboard</h1>
          <p style={{ color: "#666" }}>Manage store data, menus, and basic submissions.</p>
        </div>
        <div className="responsive-actions">
          <div style={{ background: "var(--sb-green)", color: "white", padding: "0.5rem 1rem", borderRadius: "50px", fontWeight: "bold", fontSize: "0.9rem" }}>
            Admin Mode Active
          </div>
          <LogoutButton />
        </div>
      </header>

      <div className="admin-stat-grid">
        {[
          { title: "Current Admin", value: user.name, icon: "Admin" },
          { title: "New Messages", value: String(contactCount), icon: "Mail" },
          { title: "Menu Items", value: String(menuItems.length), icon: "Menu" },
          { title: "Placed Orders", value: String(orderCount), icon: "Orders" },
        ].map((stat) => (
          <div key={stat.title} style={{ background: "white", padding: "1.25rem", borderRadius: "8px", border: "1px solid var(--sb-gray-dark)", display: "flex", alignItems: "center", gap: "1rem", boxShadow: "0 2px 4px rgba(0,0,0,0.02)", minWidth: 0 }}>
            <div style={{ fontSize: "0.8rem", background: "var(--sb-gray)", width: "56px", height: "56px", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "8px", fontWeight: "700", color: "var(--sb-green)", flex: "0 0 auto" }}>
              {stat.icon}
            </div>
            <div style={{ minWidth: 0 }}>
              <p style={{ color: "#666", fontSize: "0.9rem", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.05em" }}>{stat.title}</p>
              <p style={{ fontSize: "1.4rem", fontWeight: "800", color: "var(--sb-black)" }}>{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="admin-main-grid">
        <div className="card">
          <AdminMenuManager initialItems={menuItems.map(serializeMenuItem)} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
          <div className="card">
            <h3 style={{ fontSize: "1.2rem", fontWeight: "700", marginBottom: "1rem" }}>Quick Actions</h3>
            <AdminQuickActions
              orderCount={orderCount}
              messageCount={contactCount}
              featuredCount={featuredCount}
            />
          </div>

          <section id="admin-orders" className="card">
            <h3 style={{ fontSize: "1.2rem", fontWeight: "700", marginBottom: "1rem" }}>Recent Orders</h3>
            {recentOrders.length > 0 ? (
              <div className="admin-summary-list">
                {recentOrders.map((order) => (
                  <article key={order.id} className="admin-summary-item">
                    <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap" }}>
                      <strong>#{order.id.slice(0, 8)}</strong>
                      <span style={{ color: "var(--sb-green)", fontWeight: 800 }}>{formatCurrency(order.total)}</span>
                    </div>
                    <p style={{ color: "#666", fontSize: "0.9rem" }}>
                      {order.user.name} - {order.status} - {formatDate(order.updatedAt)}
                    </p>
                    <p style={{ color: "#666", fontSize: "0.9rem" }}>
                      {order.items.map((item) => `${item.quantity}x ${item.menuItem.name}`).join(", ") || "No items"}
                    </p>
                  </article>
                ))}
              </div>
            ) : (
              <p style={{ color: "#666" }}>No placed orders yet.</p>
            )}
          </section>

          <section id="admin-contact-messages" className="card">
            <h3 style={{ fontSize: "1.2rem", fontWeight: "700", marginBottom: "1rem" }}>Contact Messages</h3>
            {recentMessages.length > 0 ? (
              <div className="admin-summary-list">
                {recentMessages.map((message) => (
                  <article key={message.id} className="admin-summary-item">
                    <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap" }}>
                      <strong>{message.name}</strong>
                      <span style={{ color: message.status === "NEW" ? "var(--sb-green)" : "#666", fontWeight: 800 }}>
                        {message.status}
                      </span>
                    </div>
                    <p style={{ color: "#666", fontSize: "0.9rem" }}>{message.email}</p>
                    <p style={{ color: "#444", fontSize: "0.9rem" }}>
                      {message.message.length > 120 ? `${message.message.slice(0, 120)}...` : message.message}
                    </p>
                    <p style={{ color: "#777", fontSize: "0.8rem" }}>{formatDate(message.createdAt)}</p>
                  </article>
                ))}
              </div>
            ) : (
              <p style={{ color: "#666" }}>No contact messages yet.</p>
            )}
          </section>
          </div>
      </div>
    </div>
  );
}
