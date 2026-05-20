import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="footer-logo">Starbucks Basic</Link>
            <p className="footer-description">
              A polished BASIC demo coffee shop experience with menu browsing,
              account ordering, contact messages, and admin menu management.
            </p>
            <p className="footer-meta">Demo project only. Not affiliated with Starbucks Corporation.</p>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/menu">Menu</Link></li>
              <li><Link href="/rewards">Rewards</Link></li>
              <li><Link href="/about">About</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Customer</h4>
            <ul>
              <li><Link href="/login">Sign In</Link></li>
              <li><Link href="/account">Account</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/locations">Locations</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Visit</h4>
            <ul>
              <li>Seattle-inspired demo shop</li>
              <li>Open daily for sample ordering</li>
              <li><Link href="/privacy">Privacy Policy</Link></li>
              <li><Link href="/terms">Terms of Use</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>Copyright {new Date().getFullYear()} Starbucks Basic. All rights reserved.</p>
          <div className="footer-legal">
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
