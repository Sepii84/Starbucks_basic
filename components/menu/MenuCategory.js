import MenuCard from "./MenuCard";
import SectionTitle from "@/components/ui/SectionTitle";

/**
 * @param {{ title?: string, items?: Array<Record<string, unknown>> }} props
 */
export default function MenuCategory({ title = "Menu Category", items = [] }) {
  const sectionId = String(title).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  return (
    <section className="menu-category" id={sectionId}>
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
