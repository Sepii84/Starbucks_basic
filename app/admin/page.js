import Link from "next/link";
import AdminMenuManager from "@/components/admin/AdminMenuManager";
import LogoutButton from "@/components/auth/LogoutButton";
import { getCurrentUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db/prisma";
import { serializeMenuItem } from "@/lib/serializers";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <div style={{ padding: "2rem", maxWidth: "900px", margin: "0 auto", minHeight: "80vh" }}>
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
      <div style={{ padding: "2rem", maxWidth: "900px", margin: "0 auto", minHeight: "80vh" }}>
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

  return (
    <div style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto", minHeight: "80vh" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem", paddingBottom: "1rem", borderBottom: "1px solid var(--sb-gray-dark)", gap: "1rem", flexWrap: "wrap" }}>
        <div>
          <h1 style={{ fontSize: "2rem", fontWeight: "800" }}>Admin Dashboard</h1>
          <p style={{ color: "#666" }}>Manage store data, menus, and basic submissions.</p>
        </div>
        <div style={{ display: "flex", gap: "1rem", alignItems: "center", flexWrap: "wrap" }}>
          <div style={{ background: "var(--sb-green)", color: "white", padding: "0.5rem 1rem", borderRadius: "50px", fontWeight: "bold", fontSize: "0.9rem" }}>
            Admin Mode Active
          </div>
          <LogoutButton />
        </div>
      </header>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem", marginBottom: "2rem" }}>
        {[
          { title: "Current Admin", value: user.name, icon: "Admin" },
          { title: "New Messages", value: String(contactCount), icon: "Mail" },
          { title: "Menu Items", value: String(menuItems.length), icon: "Menu" },
        ].map((stat) => (
          <div key={stat.title} style={{ background: "white", padding: "1.5rem", borderRadius: "8px", border: "1px solid var(--sb-gray-dark)", display: "flex", alignItems: "center", gap: "1rem", boxShadow: "0 2px 4px rgba(0,0,0,0.02)" }}>
            <div style={{ fontSize: "0.9rem", background: "var(--sb-gray)", width: "60px", height: "60px", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "8px", fontWeight: "700", color: "var(--sb-green)" }}>
              {stat.icon}
            </div>
            <div>
              <p style={{ color: "#666", fontSize: "0.9rem", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.05em" }}>{stat.title}</p>
              <p style={{ fontSize: "1.4rem", fontWeight: "800", color: "var(--sb-black)" }}>{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "2rem" }}>
        <div className="card">
          <AdminMenuManager initialItems={menuItems.map(serializeMenuItem)} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
          <div className="card">
            <h3 style={{ fontSize: "1.2rem", fontWeight: "700", marginBottom: "1rem" }}>Quick Actions</h3>
            <ul style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {["Manage Store Locations", "View Sales Reports", "Customer Feedback", "Promotions & Discounts"].map((action) => (
                <li key={action}>
                  <button className="button button-secondary" type="button" disabled style={{ width: "100%", textAlign: "left", padding: "0.75rem 1rem", border: "1px solid var(--sb-gray-dark)", cursor: "not-allowed", opacity: 0.65 }}>
                    {action} - coming soon
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
