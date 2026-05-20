import LocationsClient from "@/components/locations/LocationsClient";
import { locations } from "@/data/locations";

export default function LocationsPage() {
  return (
    <div className="page-shell">
      <h1 className="section-title" style={{ fontSize: "2.5rem", borderBottom: "1px solid var(--sb-gray-dark)", paddingBottom: "1rem", marginBottom: "2rem" }}>Find a Store</h1>
      <LocationsClient locations={locations} />
    </div>
  );
}
