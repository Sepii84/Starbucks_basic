import Link from "next/link";
import MenuList from "@/components/menu/MenuList";
import { menuItems } from "@/data/menuItems";

export default function MenuPage() {
  return (
    <div className="page-shell">
      <h1 className="section-title" style={{ fontSize: "2.5rem", borderBottom: "1px solid var(--sb-gray-dark)", paddingBottom: "1rem" }}>Menu</h1>
      <div className="menu-layout" style={{ display: "grid", gridTemplateColumns: "minmax(180px, 250px) minmax(0, 1fr)", gap: "2rem", marginTop: "2rem" }}>
        <aside className="surface" style={{ display: "flex", flexDirection: "column", gap: "1rem", padding: "1.25rem", alignSelf: "start" }}>
          <h3 style={{ fontSize: "1.2rem", fontWeight: "700", marginBottom: "1rem" }}>Drinks</h3>
          <ul style={{ display: "flex", flexDirection: "column", gap: "1rem", color: "#666" }}>
            <li><Link href="/menu" style={{ color: "var(--sb-green)", fontWeight: "600" }}>All Drinks</Link></li>
            <li><Link href="#coffee">Coffee</Link></li>
            <li><Link href="#cold-drinks">Cold Drinks</Link></li>
            <li><Link href="#tea">Tea</Link></li>
            <li><Link href="#bakery">Bakery</Link></li>
          </ul>
        </aside>
        <div style={{ minWidth: 0, display: "flex", flexDirection: "column", gap: "4rem" }}>
          <MenuList fallbackItems={menuItems} />
        </div>
      </div>
    </div>
  );
}
