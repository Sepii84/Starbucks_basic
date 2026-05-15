"use client";

import { FormEvent, useMemo, useState } from "react";

type Location = {
  id: number | string;
  name: string;
  city?: string;
  state?: string;
  address?: string;
  hours?: string;
};

type LocationsClientProps = {
  locations: Location[];
};

function getDirectionsUrl(address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

export default function LocationsClient({ locations }: LocationsClientProps) {
  const [draftQuery, setDraftQuery] = useState("");
  const [query, setQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(locations[0] || null);

  const filteredLocations = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return locations;
    }

    return locations.filter((location) =>
      [location.name, location.city, location.state, location.address]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery),
    );
  }, [locations, query]);

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setQuery(draftQuery);
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "2rem" }}>
      <aside style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
        <form className="input-field" onSubmit={handleSearch}>
          <label htmlFor="search-location">Search by City or Zip Code</label>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <input
              type="text"
              id="search-location"
              placeholder="e.g., Seattle, WA"
              value={draftQuery}
              onChange={(event) => setDraftQuery(event.target.value)}
              style={{ flex: "1" }}
            />
            <button className="button button-primary" type="submit" style={{ padding: "0.75rem 1rem" }}>
              Search
            </button>
          </div>
          {query ? (
            <button
              type="button"
              onClick={() => {
                setDraftQuery("");
                setQuery("");
              }}
              style={{ border: 0, background: "transparent", color: "var(--sb-green)", cursor: "pointer", padding: 0, justifySelf: "start" }}
            >
              Clear search
            </button>
          ) : null}
        </form>
        <div style={{ border: "1px solid var(--sb-gray-dark)", borderRadius: "8px", overflow: "hidden" }}>
          <div style={{ background: "var(--sb-gray)", padding: "1rem", fontWeight: "700", borderBottom: "1px solid var(--sb-gray-dark)" }}>
            Nearby Stores ({filteredLocations.length})
          </div>
          {filteredLocations.length === 0 ? (
            <p style={{ padding: "1.5rem", color: "#666" }}>No stores match your search.</p>
          ) : (
            <ul style={{ maxHeight: "500px", overflowY: "auto" }}>
              {filteredLocations.map((location) => (
                <li
                  key={location.id}
                  style={{
                    padding: "1.5rem",
                    borderBottom: "1px solid var(--sb-gray-dark)",
                    cursor: "pointer",
                    transition: "background 0.2s ease",
                    background: selectedLocation?.id === location.id ? "var(--sb-gray)" : undefined,
                  }}
                  className="location-item"
                  onClick={() => setSelectedLocation(location)}
                >
                  <h3 style={{ fontSize: "1.1rem", fontWeight: "700", marginBottom: "0.25rem", color: "var(--sb-green-dark)" }}>{location.name}</h3>
                  <p style={{ color: "#555", fontSize: "0.9rem", marginBottom: "0.5rem" }}>{location.address || "Address coming soon"}</p>
                  <p style={{ color: "#777", fontSize: "0.85rem", whiteSpace: "pre-line" }}>{location.hours}</p>
                  <div style={{ marginTop: "1rem", display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                    <button className="button button-secondary" type="button" disabled style={{ padding: "0.4rem 0.8rem", fontSize: "0.8rem", cursor: "not-allowed", opacity: 0.65 }}>
                      Ordering coming soon
                    </button>
                    {location.address ? (
                      <a
                        className="button"
                        href={getDirectionsUrl(location.address)}
                        target="_blank"
                        rel="noreferrer"
                        style={{ padding: "0.4rem 0.8rem", fontSize: "0.8rem" }}
                        onClick={(event) => event.stopPropagation()}
                      >
                        Get Directions
                      </a>
                    ) : (
                      <button className="button" type="button" disabled style={{ padding: "0.4rem 0.8rem", fontSize: "0.8rem", cursor: "not-allowed", opacity: 0.65 }}>
                        Directions unavailable
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>

      <div style={{ background: "var(--sb-gray)", borderRadius: "8px", border: "1px solid var(--sb-gray-dark)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "600px" }}>
        <div style={{ textAlign: "center", color: "#777", padding: "2rem" }}>
          <span style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--sb-green)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Map Preview</span>
          <p style={{ fontSize: "1.2rem", fontWeight: "600", marginTop: "1rem" }}>
            {selectedLocation ? selectedLocation.name : "Select a store"}
          </p>
          <p style={{ fontSize: "0.9rem" }}>
            {selectedLocation?.address || "Interactive map integration is coming soon."}
          </p>
        </div>
      </div>
    </div>
  );
}
