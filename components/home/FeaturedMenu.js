import Link from "next/link";
import { menuItems } from "@/data/menuItems";
import { getFeaturedMenuItems } from "@/lib/menu/queries";
import SectionTitle from "@/components/ui/SectionTitle";
import Card from "@/components/ui/Card";
import OrderButton from "@/components/orders/OrderButton";

export default async function FeaturedMenu() {
  let featuredItems = menuItems.slice(0, 3);

  try {
    const databaseItems = await getFeaturedMenuItems();

    if (databaseItems.length > 0) {
      featuredItems = databaseItems;
    }
  } catch {
    featuredItems = menuItems.slice(0, 3);
  }

  return (
    <section style={{ marginBottom: '4rem' }}>
      <div className="responsive-actions" style={{ justifyContent: 'space-between', marginBottom: '1rem' }}>
        <SectionTitle title="Featured Drinks" className="m-0" />
        <Link href="/menu" style={{ color: 'var(--sb-green)', fontWeight: '600' }}>See all</Link>
      </div>
      <div className="card-grid">
        {featuredItems.map(item => (
          <Card key={item.id}>
            <div className="card-image-placeholder">
              {item.imageUrl ? (
                <img className="card-image" src={item.imageUrl} alt={item.name} />
              ) : (
                "Image Placeholder"
              )}
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', fontWeight: '700' }}>{item.name}</h3>
            <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '1.5rem', flex: '1' }}>{item.description}</p>
            <div className="responsive-actions" style={{ justifyContent: 'space-between' }}>
              <span style={{ fontWeight: '600', color: 'var(--sb-green)' }}>
                {item.category}
                {item.price ? ` - $${Number(item.price).toFixed(2)}` : ""}
              </span>
              <OrderButton menuItemId={item.id} />
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
