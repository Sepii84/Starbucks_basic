import Link from "next/link";
import { getCurrentUser } from "@/lib/auth/session";
import LogoutButton from "@/components/auth/LogoutButton";
import AccountSettingsPanel from "@/components/account/AccountSettingsPanel";
import AccountOrdersPanel from "@/components/orders/AccountOrdersPanel";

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
      <div className="page-shell" style={{ maxWidth: "800px", minHeight: "70vh" }}>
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
  const createdDate = new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(user.createdAt));

  return (
    <div className="page-shell" style={{ maxWidth: "1100px", minHeight: "70vh" }}>
      <header style={{ marginBottom: "2rem", paddingBottom: "1rem", borderBottom: "1px solid var(--sb-gray-dark)", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem", flexWrap: "wrap" }}>
        <div style={{ minWidth: 0 }}>
          <h1 style={{ fontSize: "clamp(2rem, 7vw, 2.5rem)", fontWeight: "800", color: "var(--sb-black)", marginBottom: "0.5rem" }}>Good morning, {user.name}</h1>
          <p style={{ color: "#666", fontSize: "1.1rem" }}>Welcome to your Starbucks Rewards dashboard.</p>
        </div>
        <LogoutButton />
      </header>

      <div className="two-column-layout">
        <aside style={{ background: "var(--sb-gray)", borderRadius: "8px", padding: "clamp(1.25rem, 4vw, 2rem)", textAlign: "center", border: "1px solid var(--sb-gray-dark)", minWidth: 0 }}>
          <div style={{ width: "100px", height: "100px", borderRadius: "50%", background: "var(--sb-green)", color: "white", fontSize: "2.5rem", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1rem", fontWeight: "bold" }}>
            {initials}
          </div>
          <h2 style={{ fontSize: "1.5rem", fontWeight: "700", marginBottom: "0.5rem" }}>{user.name}</h2>
          <p style={{ color: "#666", marginBottom: "0.5rem" }}>{user.email}</p>
          <p style={{ color: "#666", marginBottom: "0.5rem" }}>Role: {user.role}</p>
          <p style={{ color: "#666", marginBottom: "1.5rem" }}>Member since {createdDate}</p>

          <div style={{ padding: "1rem", background: "white", borderRadius: "8px", border: "1px solid var(--sb-gray-dark)" }}>
            <div style={{ fontSize: "2rem", fontWeight: "800", color: "var(--sb-green)" }}>0<span style={{ fontSize: "1rem" }}> Stars</span></div>
            <p style={{ fontSize: "0.9rem", color: "#666", marginTop: "0.5rem" }}>Rewards point tracking is outside the BASIC version.</p>
          </div>
        </aside>

        <div style={{ display: "flex", flexDirection: "column", gap: "2rem", minWidth: 0 }}>
          <AccountOrdersPanel />
          <AccountSettingsPanel user={user} />
        </div>
      </div>
    </div>
  );
}
