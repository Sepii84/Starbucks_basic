"use client";

import { useEffect, useMemo, useState } from "react";
import MenuCategory from "@/components/menu/MenuCategory";
import type { PublicMenuItem } from "@/lib/types";

type MenuListProps = {
  fallbackItems: PublicMenuItem[];
};

export default function MenuList({ fallbackItems }: MenuListProps) {
  const [items, setItems] = useState<PublicMenuItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadMenu() {
      try {
        const response = await fetch("/api/menu");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Unable to load menu.");
        }

        if (isMounted && Array.isArray(data.items)) {
          setItems(data.items);
        }
      } catch {
        if (isMounted) {
          setItems(fallbackItems);
          setError("Showing fallback menu while the database menu is unavailable.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadMenu();

    return () => {
      isMounted = false;
    };
  }, []);

  const categories = useMemo(() => [...new Set(items.map((item) => item.category))], [items]);

  return (
    <>
      {isLoading ? <p style={{ color: "#666" }}>Loading menu...</p> : null}
      {error ? <p style={{ color: "#8a5a00", fontWeight: "600" }}>{error}</p> : null}
      {!isLoading && items.length === 0 ? (
        <p style={{ color: "#666" }}>No menu items are available yet.</p>
      ) : null}
      {categories.map((category) => (
        <MenuCategory
          key={category}
          title={category}
          items={items.filter((item) => item.category === category)}
        />
      ))}
    </>
  );
}
