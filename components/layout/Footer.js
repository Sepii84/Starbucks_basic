import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content" style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "2rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "2rem", textAlign: "left" }}>
          <div>
            <h4 style={{ color: "var(--sb-black)", marginBottom: "1rem", fontSize: "1rem" }}>About Us</h4>
            <ul style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <li><Link href="/about" style={{ color: "#666" }}>Our Heritage</Link></li>
              <li><Link href="/about" style={{ color: "#666" }}>Coffeehouse</Link></li>
              <li><Link href="/about" style={{ color: "#666" }}>Our Company</Link></li>
            </ul>
          </div>
          <div>
            <h4 style={{ color: "var(--sb-black)", marginBottom: "1rem", fontSize: "1rem" }}>Customer Service</h4>
            <ul style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <li><Link href="/contact" style={{ color: "#666" }}>Contact Us</Link></li>
              <li><Link href="/locations" style={{ color: "#666" }}>Find a Store</Link></li>
            </ul>
          </div>
          <div>
            <h4 style={{ color: "var(--sb-black)", marginBottom: "1rem", fontSize: "1rem" }}>Quick Links</h4>
            <ul style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <li><Link href="/menu" style={{ color: "#666" }}>Menu</Link></li>
              <li><Link href="/rewards" style={{ color: "#666" }}>Rewards</Link></li>
            </ul>
          </div>
        </div>
        <div style={{ borderTop: "1px solid var(--sb-gray-dark)", paddingTop: "2rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <p>Copyright {new Date().getFullYear()} Starbucks Basic. All rights reserved.</p>
          <div style={{ display: "flex", gap: "1rem" }}>
            <span style={{ color: "#888" }}>Privacy Policy coming soon</span>
            <span style={{ color: "#ccc" }}>|</span>
            <span style={{ color: "#888" }}>Terms of Use coming soon</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
