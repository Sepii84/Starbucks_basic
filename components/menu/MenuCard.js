import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export default function MenuCard({ item }) {
  return (
    <Card>
      <div className="card-image-placeholder">Image Placeholder</div>
      <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', fontWeight: '700' }}>{item?.name || "Menu item placeholder"}</h3>
      <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '1.5rem', flex: '1' }}>{item?.description || "Menu card placeholder."}</p>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontWeight: '600', color: 'var(--sb-green)' }}>
          {item?.category || "Category"}
          {item?.price ? ` - $${Number(item.price).toFixed(2)}` : ""}
        </span>
        <Button variant="primary" disabled style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>Ordering coming soon</Button>
      </div>
    </Card>
  );
}
