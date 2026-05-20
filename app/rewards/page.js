import Link from "next/link";
import { getCurrentUser } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export default async function RewardsPage() {
  const user = await getCurrentUser();
  const joinHref = user ? "/account" : "/login";

  return (
    <div>
      <section style={{ background: "var(--sb-green-dark)", color: "var(--sb-white)", padding: "4rem 2rem", textAlign: "center" }}>
        <h1 style={{ fontSize: "clamp(2rem, 8vw, 3rem)", fontWeight: "800", marginBottom: "1rem", textTransform: "uppercase" }}>Starbucks Rewards</h1>
        <p style={{ fontSize: "1.2rem", marginBottom: "2rem", opacity: 0.9 }}>Join today and start earning Stars for free food and drinks.</p>
        <Link href={joinHref} className="button button-light">
          {user ? "View Account" : "Join Now"}
        </Link>
      </section>

      <section className="page-shell" style={{ textAlign: "center", padding: "4rem 2rem" }}>
        <h2 className="section-title">Getting started is easy</h2>
        <p style={{ color: "#666", marginBottom: "3rem" }}>Earn Stars and get rewarded in a few easy steps.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "3rem", maxWidth: "1000px", margin: "0 auto" }}>
          <div>
            <div style={{ width: "48px", height: "48px", borderRadius: "50%", border: "2px solid var(--sb-green)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", fontWeight: "bold", color: "var(--sb-green)", margin: "0 auto 1.5rem" }}>1</div>
            <h3 style={{ fontSize: "1.2rem", fontWeight: "700", marginBottom: "1rem" }}>Create an account</h3>
            <p style={{ color: "#666", fontSize: "0.95rem" }}>Join with a local demo account to access the basic account dashboard.</p>
          </div>
          <div>
            <div style={{ width: "48px", height: "48px", borderRadius: "50%", border: "2px solid var(--sb-green)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", fontWeight: "bold", color: "var(--sb-green)", margin: "0 auto 1.5rem" }}>2</div>
            <h3 style={{ fontSize: "1.2rem", fontWeight: "700", marginBottom: "1rem" }}>Browse the menu</h3>
            <p style={{ color: "#666", fontSize: "0.95rem" }}>Add available menu items to your account order. Payments remain outside the BASIC version.</p>
          </div>
          <div>
            <div style={{ width: "48px", height: "48px", borderRadius: "50%", border: "2px solid var(--sb-green)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", fontWeight: "bold", color: "var(--sb-green)", margin: "0 auto 1.5rem" }}>3</div>
            <h3 style={{ fontSize: "1.2rem", fontWeight: "700", marginBottom: "1rem" }}>Track future rewards</h3>
            <p style={{ color: "#666", fontSize: "0.95rem" }}>Rewards points and redemption logic remain outside this BASIC version.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
