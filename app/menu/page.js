import MenuCategory from "@/components/menu/MenuCategory";
import { menuItems } from "@/data/menuItems";

export default function MenuPage() {
  return (
    <section className="page-shell">
      {/* Antigravity: build the final menu page UI here. */}
      <h1>Menu Page</h1>
      <p>UI will be built later by Antigravity.</p>
      <MenuCategory title="Example Menu Items" items={menuItems} />
    </section>
  );
}
