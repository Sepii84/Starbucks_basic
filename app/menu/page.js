import MenuCategory from "@/components/menu/MenuCategory";
import { menuItems } from "@/data/menuItems";

export default function MenuPage() {
  const categories = [...new Set(menuItems.map(item => item.category))];
  
  return (
    <div style={{ padding: '2rem' }}>
      <h1 className="section-title" style={{ fontSize: '2.5rem', borderBottom: '1px solid var(--sb-gray-dark)', paddingBottom: '1rem' }}>Menu</h1>
      <div style={{ display: 'flex', gap: '2rem', marginTop: '2rem' }}>
        <aside style={{ width: '250px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '1rem' }}>Drinks</h3>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: '#666' }}>
            <li><a href="#" style={{ color: 'var(--sb-green)', fontWeight: '600' }}>All Drinks</a></li>
            <li><a href="#">Hot Coffees</a></li>
            <li><a href="#">Cold Coffees</a></li>
            <li><a href="#">Frappuccino® Blended Beverages</a></li>
          </ul>
        </aside>
        <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '4rem' }}>
          {categories.map(category => (
            <MenuCategory key={category} title={category} items={menuItems.filter(item => item.category === category)} />
          ))}
        </div>
      </div>
    </div>
  );
}
