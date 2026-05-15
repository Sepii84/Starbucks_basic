import Link from "next/link";
import { menuItems } from "@/data/menuItems";
import SectionTitle from "@/components/ui/SectionTitle";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export default function FeaturedMenu() {
  return (
    <section style={{ marginBottom: '4rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <SectionTitle title="Featured Drinks" className="m-0" />
        <Link href="/menu" style={{ color: 'var(--sb-green)', fontWeight: '600' }}>See all</Link>
      </div>
      <div className="card-grid">
        {menuItems.slice(0, 3).map(item => (
          <Card key={item.id}>
            <div className="card-image-placeholder">Image Placeholder</div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', fontWeight: '700' }}>{item.name}</h3>
            <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '1.5rem', flex: '1' }}>{item.description}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: '600', color: 'var(--sb-green)' }}>{item.category}</span>
              <Button variant="primary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>Add to Order</Button>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
