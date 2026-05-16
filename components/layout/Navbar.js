import Link from "next/link";
import AuthNav from "./AuthNav";
import { routes } from "@/lib/routes";

export default function Navbar() {
  const leftLinks = routes.filter(r => ["Home", "Menu", "Rewards", "About", "Contact", "Locations"].includes(r.label));
  
  return (
    <nav className="site-nav" aria-label="Main navigation" style={{ width: '100%', display: 'flex', justifyContent: 'space-between', marginLeft: '2rem' }}>
      <div style={{ display: 'flex', gap: '1.5rem' }}>
        {leftLinks.map((route) => (
          <Link key={route.path} href={route.path}>
            {route.label}
          </Link>
        ))}
      </div>
      <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
        <AuthNav />
      </div>
    </nav>
  );
}
