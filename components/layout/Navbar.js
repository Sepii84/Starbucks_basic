import Link from "next/link";
import { routes } from "@/lib/routes";

export default function Navbar() {
  return (
    <nav className="site-nav" aria-label="Main navigation">
      {/* Antigravity: build the final navigation UI here. */}
      {routes.map((route) => (
        <Link key={route.path} href={route.path}>
          {route.label}
        </Link>
      ))}
    </nav>
  );
}
