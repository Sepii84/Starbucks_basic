import { locations } from "@/data/locations";

export default function LocationsPage() {
  return (
    <section className="page-shell">
      {/* Antigravity: build the final store locations page UI here. */}
      <h1>Store Locations Page</h1>
      <p>UI will be built later by Antigravity.</p>
      <ul>
        {locations.map((location) => (
          <li key={location.id}>{location.name}</li>
        ))}
      </ul>
    </section>
  );
}
