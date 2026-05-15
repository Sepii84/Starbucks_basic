import Link from "next/link";
import { routes } from "@/lib/routes";

export default function Navbar() {
  const leftLinks = routes.filter(r => ["Home", "Menu", "Rewards", "About"].includes(r.label));
  const rightLinks = routes.filter(r => ["Locations", "Login", "Account"].includes(r.label));
  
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
        {rightLinks.map((route) => (
          <Link key={route.path} href={route.path}>
            {route.label}
          </Link>
        ))}
        <Link href="/admin" style={{ fontSize: '0.8rem', color: '#999' }}>Admin</Link>
      </div>
    </nav>
  );
}
