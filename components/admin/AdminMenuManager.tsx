"use client";

import { ChangeEvent, FormEvent, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import type { PublicMenuItem } from "@/lib/types";

type AdminMenuManagerProps = {
  initialItems: PublicMenuItem[];
};

const categories = ["Coffee", "Cold Drinks", "Tea", "Bakery", "Snacks", "Seasonal"];

const emptyForm = {
  id: "",
  name: "",
  description: "",
  price: "",
  category: "Coffee",
  imageUrl: "",
  isAvailable: true,
  isFeatured: false,
};

export default function AdminMenuManager({ initialItems }: AdminMenuManagerProps) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement | null>(null);
  const [items, setItems] = useState(initialItems);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const isEditing = Boolean(form.id);

  function updateForm(name: string, value: string | boolean) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  function editItem(item: PublicMenuItem) {
    setForm({
      id: item.id,
      name: item.name,
      description: item.description,
      price: String(item.price),
      category: item.category,
      imageUrl: item.imageUrl || "",
      isAvailable: item.isAvailable,
      isFeatured: item.isFeatured,
    });
    setMessage("");
    setError("");
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function startNewItem() {
    setForm(emptyForm);
    setMessage("Fill out the form below to create a new menu item.");
    setError("");
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function refreshMenu() {
    const response = await fetch("/api/menu?includeUnavailable=true");
    const data = await response.json();

    if (response.ok && Array.isArray(data.items)) {
      setItems(data.items);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setMessage("");
    setError("");

    const endpoint = isEditing ? `/api/admin/menu/${form.id}` : "/api/admin/menu";
    const method = isEditing ? "PATCH" : "POST";

    try {
      const response = await fetch(endpoint, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          description: form.description,
          price: form.price,
          category: form.category,
          imageUrl: form.imageUrl,
          isAvailable: form.isAvailable,
          isFeatured: form.isFeatured,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.details?.[0]?.message || data.error || "Unable to save menu item.");
        return;
      }

      setMessage(isEditing ? "Menu item updated." : "Menu item created.");
      setForm(emptyForm);
      await refreshMenu();
      router.refresh();
    } catch {
      setError("Unable to reach the server. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  async function deleteItem(id: string) {
    const item = items.find((menuItem) => menuItem.id === id);
    const confirmed = window.confirm(
      `Delete ${item?.name || "this menu item"}? This cannot be undone.`,
    );

    if (!confirmed) {
      return;
    }

    setIsLoading(true);
    setMessage("");
    setError("");

    try {
      const response = await fetch(`/api/admin/menu/${id}`, {
        method: "DELETE",
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Unable to delete menu item.");
        return;
      }

      setMessage("Menu item deleted.");
      await refreshMenu();
      router.refresh();
    } catch {
      setError("Unable to reach the server. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  async function toggleItem(
    item: PublicMenuItem,
    field: "isAvailable" | "isFeatured",
  ) {
    setIsLoading(true);
    setMessage("");
    setError("");

    try {
      const response = await fetch(`/api/admin/menu/${item.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ [field]: !item[field] }),
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.details?.[0]?.message || data.error || "Unable to update menu item.");
        return;
      }

      setMessage(`${item.name} updated.`);
      await refreshMenu();
      router.refresh();
    } catch {
      setError("Unable to reach the server. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem", gap: "1rem", flexWrap: "wrap" }}>
        <h2 style={{ fontSize: "1.5rem", fontWeight: "700" }}>Menu Management</h2>
        <Button
          variant="secondary"
          type="button"
          onClick={startNewItem}
          style={{ padding: "0.5rem 1rem" }}
        >
          + Add Item
        </Button>
      </div>

      <form ref={formRef} onSubmit={handleSubmit} style={{ display: "grid", gap: "1rem", marginBottom: "1.5rem", padding: "1rem", background: "var(--sb-gray)", borderRadius: "8px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1rem" }}>
          <Input
            label="Name"
            id="admin-menu-name"
            value={form.name}
            onChange={(event: ChangeEvent<HTMLInputElement>) => updateForm("name", event.target.value)}
            required
          />
          <Input
            label="Price"
            id="admin-menu-price"
            type="number"
            min="0"
            step="0.01"
            value={form.price}
            onChange={(event: ChangeEvent<HTMLInputElement>) => updateForm("price", event.target.value)}
            required
          />
          <label className="input-field">
            <span style={{ fontWeight: 600, fontSize: "0.9rem" }}>Category</span>
            <select
              value={form.category}
              onChange={(event: ChangeEvent<HTMLSelectElement>) => updateForm("category", event.target.value)}
              style={{ border: "1px solid #ccc", borderRadius: "4px", font: "inherit", padding: "0.75rem", width: "100%" }}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
        </div>
        <Input
          label="Description"
          id="admin-menu-description"
          value={form.description}
          onChange={(event: ChangeEvent<HTMLInputElement>) => updateForm("description", event.target.value)}
          required
        />
        <Input
          label="Image URL"
          id="admin-menu-image"
          type="url"
          value={form.imageUrl}
          onChange={(event: ChangeEvent<HTMLInputElement>) => updateForm("imageUrl", event.target.value)}
          placeholder="Optional"
        />
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <label style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <input
              type="checkbox"
              checked={form.isAvailable}
              onChange={(event: ChangeEvent<HTMLInputElement>) => updateForm("isAvailable", event.target.checked)}
            />
            Available
          </label>
          <label style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <input
              type="checkbox"
              checked={form.isFeatured}
              onChange={(event: ChangeEvent<HTMLInputElement>) => updateForm("isFeatured", event.target.checked)}
            />
            Featured
          </label>
        </div>
        {error ? <p style={{ color: "#b00020", fontWeight: "600" }}>{error}</p> : null}
        {message ? <p style={{ color: "var(--sb-green)", fontWeight: "600" }}>{message}</p> : null}
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          <Button variant="primary" type="submit" disabled={isLoading}>
            {isLoading ? "Saving..." : isEditing ? "Update Item" : "Create Item"}
          </Button>
          {isEditing ? (
            <Button variant="secondary" type="button" onClick={() => setForm(emptyForm)}>
              Cancel
            </Button>
          ) : null}
        </div>
      </form>

      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
          <thead>
            <tr style={{ background: "var(--sb-gray)", borderBottom: "2px solid var(--sb-gray-dark)" }}>
              <th style={{ padding: "1rem", fontWeight: "600" }}>ID</th>
              <th style={{ padding: "1rem", fontWeight: "600" }}>Name</th>
              <th style={{ padding: "1rem", fontWeight: "600" }}>Category</th>
              <th style={{ padding: "1rem", fontWeight: "600" }}>Status</th>
              <th style={{ padding: "1rem", fontWeight: "600" }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} style={{ borderBottom: "1px solid var(--sb-gray-dark)" }}>
                <td style={{ padding: "1rem", color: "#666" }}>#{item.id.slice(0, 8)}</td>
                <td style={{ padding: "1rem", fontWeight: "600" }}>{item.name}</td>
                <td style={{ padding: "1rem" }}>{item.category}</td>
                <td style={{ padding: "1rem" }}>
                  <span
                    style={{
                      background: item.isAvailable ? "#e6f4ea" : "#fce8e6",
                      color: item.isAvailable ? "#137333" : "#c5221f",
                      padding: "0.25rem 0.5rem",
                      borderRadius: "4px",
                      fontSize: "0.85rem",
                      fontWeight: "bold",
                    }}
                  >
                    {item.isAvailable ? "Active" : "Out of Stock"}
                  </span>
                </td>
                <td style={{ padding: "1rem", display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                  <button
                    className="button button-secondary"
                    type="button"
                    onClick={() => editItem(item)}
                    disabled={isLoading}
                    style={{ padding: "0.25rem 0.5rem", fontSize: "0.8rem" }}
                  >
                    Edit
                  </button>
                  <button
                    className="button button-secondary"
                    type="button"
                    onClick={() => toggleItem(item, "isAvailable")}
                    disabled={isLoading}
                    style={{ padding: "0.25rem 0.5rem", fontSize: "0.8rem" }}
                  >
                    {item.isAvailable ? "Mark unavailable" : "Mark available"}
                  </button>
                  <button
                    className="button button-secondary"
                    type="button"
                    onClick={() => toggleItem(item, "isFeatured")}
                    disabled={isLoading}
                    style={{ padding: "0.25rem 0.5rem", fontSize: "0.8rem" }}
                  >
                    {item.isFeatured ? "Unfeature" : "Feature"}
                  </button>
                  <button
                    className="button"
                    type="button"
                    onClick={() => deleteItem(item.id)}
                    disabled={isLoading}
                    style={{ padding: "0.25rem 0.5rem", fontSize: "0.8rem" }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
