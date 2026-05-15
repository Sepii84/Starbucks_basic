import Link from "next/link";
import MenuList from "@/components/menu/MenuList";
import { menuItems } from "@/data/menuItems";

export default function MenuPage() {
  return (
    <div style={{ padding: "2rem" }}>
      <h1 className="section-title" style={{ fontSize: "2.5rem", borderBottom: "1px solid var(--sb-gray-dark)", paddingBottom: "1rem" }}>Menu</h1>
      <div style={{ display: "flex", gap: "2rem", marginTop: "2rem" }}>
        <aside style={{ width: "250px", display: "flex", flexDirection: "column", gap: "1rem" }}>
          <h3 style={{ fontSize: "1.2rem", fontWeight: "700", marginBottom: "1rem" }}>Drinks</h3>
          <ul style={{ display: "flex", flexDirection: "column", gap: "1rem", color: "#666" }}>
            <li><Link href="/menu" style={{ color: "var(--sb-green)", fontWeight: "600" }}>All Drinks</Link></li>
            <li><Link href="#coffee">Hot Coffees</Link></li>
            <li><Link href="#cold-drinks">Cold Coffees</Link></li>
            <li><span style={{ color: "#888" }}>Frappuccino Blended Beverages - coming soon</span></li>
          </ul>
        </aside>
        <div style={{ flex: "1", display: "flex", flexDirection: "column", gap: "4rem" }}>
          <MenuList fallbackItems={menuItems} />
        </div>
      </div>
    </div>
  );
}
