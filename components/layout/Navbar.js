import Link from "next/link";
import AuthNav from "./AuthNav";
import { routes } from "@/lib/routes";

export default function Navbar() {
  const leftLinks = routes.filter(r => ["Home", "Menu", "Rewards", "About", "Contact", "Locations"].includes(r.label));
  
  return (
    <nav className="site-nav" aria-label="Main navigation">
      <div className="nav-links">
        {leftLinks.map((route) => (
          <Link key={route.path} href={route.path}>
            {route.label}
          </Link>
        ))}
      </div>
      <div className="auth-links">
        <AuthNav />
      </div>
    </nav>
  );
}
