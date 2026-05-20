import Card from "@/components/ui/Card";
import OrderButton from "@/components/orders/OrderButton";

export default function MenuCard({ item }) {
  return (
    <Card>
      <div className="card-image-placeholder">
        {item?.imageUrl ? (
          <img className="card-image" src={item.imageUrl} alt={item.name} />
        ) : (
          "Image Placeholder"
        )}
      </div>
      <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', fontWeight: '700' }}>{item?.name || "Menu item placeholder"}</h3>
      <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '1.5rem', flex: '1' }}>{item?.description || "Menu card placeholder."}</p>
      <div className="responsive-actions" style={{ justifyContent: 'space-between' }}>
        <span style={{ fontWeight: '600', color: 'var(--sb-green)' }}>
          {item?.category || "Category"}
          {item?.price ? ` - $${Number(item.price).toFixed(2)}` : ""}
        </span>
        {item?.id ? <OrderButton menuItemId={item.id} /> : null}
      </div>
    </Card>
  );
}
