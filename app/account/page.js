import Link from "next/link";
import { getCurrentUser } from "@/lib/auth/session";
import LogoutButton from "@/components/auth/LogoutButton";

export const dynamic = "force-dynamic";

function getInitials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export default async function AccountPage() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <div style={{ padding: "3rem 2rem", maxWidth: "800px", margin: "0 auto", minHeight: "70vh" }}>
        <section className="card" style={{ gap: "1rem" }}>
          <h1 style={{ fontSize: "2rem", fontWeight: "800" }}>Account Access</h1>
          <p style={{ color: "#666" }}>Please sign in to view your profile and rewards dashboard.</p>
          <Link href="/login" className="button button-primary" style={{ alignSelf: "flex-start" }}>
            Sign In
          </Link>
        </section>
      </div>
    );
  }

  const initials = getInitials(user.name) || "SB";
  const memberSince = new Date(user.createdAt).getFullYear();

  return (
    <div style={{ padding: "3rem 2rem", maxWidth: "1000px", margin: "0 auto", minHeight: "70vh" }}>
      <header style={{ marginBottom: "2rem", paddingBottom: "1rem", borderBottom: "1px solid var(--sb-gray-dark)", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem", flexWrap: "wrap" }}>
        <div>
          <h1 style={{ fontSize: "2.5rem", fontWeight: "800", color: "var(--sb-black)", marginBottom: "0.5rem" }}>Good morning, {user.name}</h1>
          <p style={{ color: "#666", fontSize: "1.1rem" }}>Welcome to your Starbucks Rewards dashboard.</p>
        </div>
        <LogoutButton />
      </header>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "2rem", alignItems: "start" }}>
        <aside style={{ background: "var(--sb-gray)", borderRadius: "12px", padding: "2rem", textAlign: "center", border: "1px solid var(--sb-gray-dark)" }}>
          <div style={{ width: "100px", height: "100px", borderRadius: "50%", background: "var(--sb-green)", color: "white", fontSize: "2.5rem", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1rem", fontWeight: "bold" }}>
            {initials}
          </div>
          <h2 style={{ fontSize: "1.5rem", fontWeight: "700", marginBottom: "0.5rem" }}>{user.name}</h2>
          <p style={{ color: "#666", marginBottom: "0.5rem" }}>{user.email}</p>
          <p style={{ color: "#666", marginBottom: "0.5rem" }}>Role: {user.role}</p>
          <p style={{ color: "#666", marginBottom: "1.5rem" }}>Member since {memberSince}</p>

          <div style={{ padding: "1rem", background: "white", borderRadius: "8px", border: "1px solid var(--sb-gray-dark)" }}>
            <div style={{ fontSize: "2rem", fontWeight: "800", color: "var(--sb-green)" }}>0<span style={{ fontSize: "1rem" }}> Stars</span></div>
            <p style={{ fontSize: "0.9rem", color: "#666", marginTop: "0.5rem" }}>Rewards data can be added in a later stage.</p>
          </div>
        </aside>

        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
          <section className="card">
            <h3 style={{ fontSize: "1.2rem", fontWeight: "700", marginBottom: "1.5rem", paddingBottom: "0.5rem", borderBottom: "1px solid var(--sb-gray-dark)" }}>Recent Orders</h3>
            <div style={{ color: "#666", padding: "2rem 0", textAlign: "center", background: "var(--sb-gray)", borderRadius: "8px" }}>
              <span style={{ fontSize: "2rem", display: "block", marginBottom: "0.5rem" }}>Orders</span>
              <p>You haven't placed any orders recently.</p>
              <Link href="/menu" className="button button-primary" style={{ marginTop: "1rem" }}>Browse Menu</Link>
            </div>
          </section>

          <section className="card">
            <h3 style={{ fontSize: "1.2rem", fontWeight: "700", marginBottom: "1.5rem", paddingBottom: "0.5rem", borderBottom: "1px solid var(--sb-gray-dark)" }}>Account Settings</h3>
            <ul style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {["Personal Info", "Payment Methods", "Order History", "Communication Preferences"].map((setting) => (
                <li key={setting} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "1rem", borderBottom: "1px solid var(--sb-gray-dark)" }}>
                  <span style={{ fontWeight: "600", color: "var(--sb-black)" }}>{setting}</span>
                  <button className="button button-secondary" type="button" disabled style={{ padding: "0.25rem 0.75rem", fontSize: "0.85rem", cursor: "not-allowed", opacity: 0.65 }}>Coming soon</button>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
