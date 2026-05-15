import MenuCard from "./MenuCard";
import SectionTitle from "@/components/ui/SectionTitle";

export default function MenuCategory({ title = "Menu Category", items = [] }) {
  return (
    <section className="menu-category">
      {/* Antigravity: build the final menu category UI here. */}
      <SectionTitle title={title} />
      <div className="card-grid">
        {items.map((item) => (
          <MenuCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
