import { locations } from "@/data/locations";

export default function LocationsPage() {
  return (
    <div style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
      <h1 className="section-title" style={{ fontSize: '2.5rem', borderBottom: '1px solid var(--sb-gray-dark)', paddingBottom: '1rem', marginBottom: '2rem' }}>Find a Store</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        <aside style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="input-field">
            <label htmlFor="search-location">Search by City or Zip Code</label>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input type="text" id="search-location" placeholder="e.g., Seattle, WA" style={{ flex: '1' }} />
              <button className="button button-primary" style={{ padding: '0.75rem 1rem' }}>Search</button>
            </div>
          </div>
          <div style={{ border: '1px solid var(--sb-gray-dark)', borderRadius: '8px', overflow: 'hidden' }}>
            <div style={{ background: 'var(--sb-gray)', padding: '1rem', fontWeight: '700', borderBottom: '1px solid var(--sb-gray-dark)' }}>
              Nearby Stores ({locations.length})
            </div>
            <ul style={{ maxHeight: '500px', overflowY: 'auto' }}>
              {locations.map((location) => (
                <li key={location.id} style={{ padding: '1.5rem', borderBottom: '1px solid var(--sb-gray-dark)', cursor: 'pointer', transition: 'background 0.2s ease' }} className="location-item">
                  <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '0.25rem', color: 'var(--sb-green-dark)' }}>{location.name}</h3>
                  <p style={{ color: '#555', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{location.address}</p>
                  <p style={{ color: '#777', fontSize: '0.85rem', whiteSpace: 'pre-line' }}>{location.hours}</p>
                  <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
                    <button className="button button-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>Order Here</button>
                    <button className="button" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>Directions</button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </aside>
        
        <div style={{ background: 'var(--sb-gray)', borderRadius: '8px', border: '1px solid var(--sb-gray-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '600px' }}>
          <div style={{ textAlign: 'center', color: '#999' }}>
            <span style={{ fontSize: '3rem', display: 'block', marginBottom: '1rem' }}>🗺️</span>
            <p style={{ fontSize: '1.2rem', fontWeight: '600' }}>Interactive Map Placeholder</p>
            <p style={{ fontSize: '0.9rem' }}>Google Maps or Mapbox integration goes here</p>
          </div>
        </div>
      </div>
    </div>
  );
}
