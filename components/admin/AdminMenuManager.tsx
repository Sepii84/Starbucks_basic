"use client";

import { ChangeEvent, FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import type { PublicMenuItem } from "@/lib/types";

type AdminMenuManagerProps = {
  initialItems: PublicMenuItem[];
};

const categories = ["Coffee", "Cold Drinks", "Tea", "Bakery", "Snacks", "Seasonal"];
const allowedImageTypes = ["image/jpeg", "image/png", "image/webp"];
const maxImageSizeBytes = 5 * 1024 * 1024;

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

function statusBadge(label: string, active: boolean) {
  return (
    <span
      style={{
        background: active ? "#e6f4ea" : "#fce8e6",
        color: active ? "#137333" : "#c5221f",
        padding: "0.25rem 0.5rem",
        borderRadius: "4px",
        fontSize: "0.85rem",
        fontWeight: "bold",
      }}
    >
      {label}
    </span>
  );
}

export default function AdminMenuManager({ initialItems }: AdminMenuManagerProps) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [items, setItems] = useState<PublicMenuItem[]>(initialItems);
  const [form, setForm] = useState({ ...emptyForm });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [showManualUrl, setShowManualUrl] = useState(false);
  const [showFeaturedOnly, setShowFeaturedOnly] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const isEditing = Boolean(form.id);

  const displayedItems = useMemo(
    () => (showFeaturedOnly ? items.filter((item) => item.isFeatured) : items),
    [items, showFeaturedOnly],
  );

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  useEffect(() => {
    function handleAddItem() {
      setForm({ ...emptyForm });
      setSelectedFile(null);
      setPreviewUrl("");
      setShowManualUrl(false);
      setMessage("Fill out the form below to create a new menu item.");
      setError("");
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function handleFeaturedFilter() {
      setShowFeaturedOnly(true);
      setMessage("Showing featured menu items. Use the toggle to return to all items.");
      document.getElementById("admin-menu-items")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    window.addEventListener("admin-add-menu-item", handleAddItem);
    window.addEventListener("admin-filter-featured", handleFeaturedFilter);

    return () => {
      window.removeEventListener("admin-add-menu-item", handleAddItem);
      window.removeEventListener("admin-filter-featured", handleFeaturedFilter);
    };
  }, []);

  function updateForm(name: keyof typeof emptyForm, value: string | boolean) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  function clearSelectedFile() {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    setPreviewUrl("");
    setSelectedFile(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function editItem(item: PublicMenuItem) {
    clearSelectedFile();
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
    setShowManualUrl(Boolean(item.imageUrl));
    setMessage("");
    setError("");
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function startNewItem() {
    clearSelectedFile();
    setForm({ ...emptyForm });
    setShowManualUrl(false);
    setMessage("Fill out the form below to create a new menu item.");
    setError("");
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function refreshMenu() {
    const response = await fetch("/api/menu?includeUnavailable=true", { cache: "no-store" });
    const data = await response.json();

    if (response.ok && Array.isArray(data.items)) {
      setItems(data.items);
    }
  }

  function handleImageFileChange(event: ChangeEvent<HTMLInputElement>) {
    setError("");
    const file = event.target.files?.[0] ?? null;

    if (!file) {
      clearSelectedFile();
      return;
    }

    if (!allowedImageTypes.includes(file.type)) {
      setError("Only JPG, PNG, and WEBP images are allowed.");
      clearSelectedFile();
      return;
    }

    if (file.size > maxImageSizeBytes) {
      setError("Image must be 5MB or smaller.");
      clearSelectedFile();
      return;
    }

    clearSelectedFile();
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  }

  async function uploadSelectedImage() {
    if (!selectedFile) {
      return form.imageUrl;
    }

    const uploadBody = new FormData();
    uploadBody.append("image", selectedFile);

    const response = await fetch("/api/admin/upload", {
      method: "POST",
      body: uploadBody,
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Unable to upload image.");
    }

    return data.imageUrl as string;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setMessage("");
    setError("");

    const endpoint = isEditing ? `/api/admin/menu/${form.id}` : "/api/admin/menu";
    const method = isEditing ? "PATCH" : "POST";

    try {
      const imageUrl = await uploadSelectedImage();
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
          imageUrl,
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
      clearSelectedFile();
      setForm({ ...emptyForm });
      setShowManualUrl(false);
      await refreshMenu();
      router.refresh();
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Unable to reach the server.");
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

      if (form.id === id) {
        setForm({ ...emptyForm });
        clearSelectedFile();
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

  function renderActions(item: PublicMenuItem) {
    return (
      <div className="responsive-actions">
        <button
          className="button button-secondary"
          type="button"
          onClick={() => editItem(item)}
          disabled={isLoading}
          style={{ padding: "0.35rem 0.6rem", fontSize: "0.8rem" }}
        >
          Edit
        </button>
        <button
          className="button button-secondary"
          type="button"
          onClick={() => toggleItem(item, "isAvailable")}
          disabled={isLoading}
          style={{ padding: "0.35rem 0.6rem", fontSize: "0.8rem" }}
        >
          {item.isAvailable ? "Mark unavailable" : "Mark available"}
        </button>
        <button
          className="button button-secondary"
          type="button"
          onClick={() => toggleItem(item, "isFeatured")}
          disabled={isLoading}
          style={{ padding: "0.35rem 0.6rem", fontSize: "0.8rem" }}
        >
          {item.isFeatured ? "Unfeature" : "Feature"}
        </button>
        <button
          className="button"
          type="button"
          onClick={() => deleteItem(item.id)}
          disabled={isLoading}
          style={{ padding: "0.35rem 0.6rem", fontSize: "0.8rem" }}
        >
          Delete
        </button>
      </div>
    );
  }

  const currentPreviewUrl = previewUrl || form.imageUrl;

  return (
    <div>
      <div className="responsive-actions" style={{ justifyContent: "space-between", marginBottom: "1.5rem" }}>
        <h2 style={{ fontSize: "1.5rem", fontWeight: "700" }}>Menu Management</h2>
        <Button
          variant="secondary"
          type="button"
          onClick={startNewItem}
          className="mobile-full"
          style={{ padding: "0.5rem 1rem" }}
        >
          Add Item
        </Button>
      </div>

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        style={{
          display: "grid",
          gap: "1rem",
          marginBottom: "1.5rem",
          padding: "1rem",
          background: "var(--sb-gray)",
          borderRadius: "8px",
        }}
      >
        <div className="admin-form-grid">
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

        <div className="admin-upload-box">
          <div>
            <h3 style={{ fontSize: "1rem", fontWeight: 800, marginBottom: "0.25rem" }}>
              Menu Image
            </h3>
            <p style={{ color: "#666", fontSize: "0.9rem" }}>
              Upload a JPG, PNG, or WEBP image up to 5MB.
            </p>
          </div>
          <div className="admin-upload-preview">
            {currentPreviewUrl ? (
              <img src={currentPreviewUrl} alt={form.name || "Selected menu item"} />
            ) : (
              "Image preview"
            )}
          </div>
          <div className="responsive-actions">
            <label className="button button-secondary mobile-full" htmlFor="admin-menu-file" style={{ cursor: "pointer" }}>
              Select Image
            </label>
            <input
              ref={fileInputRef}
              id="admin-menu-file"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleImageFileChange}
              style={{ position: "absolute", width: 1, height: 1, opacity: 0, pointerEvents: "none" }}
            />
            {selectedFile || previewUrl ? (
              <Button variant="secondary" type="button" onClick={clearSelectedFile} className="mobile-full">
                Remove Selected Image
              </Button>
            ) : null}
          </div>
          {selectedFile ? (
            <p style={{ color: "#666", fontSize: "0.9rem" }}>{selectedFile.name}</p>
          ) : null}
          <Button
            variant="secondary"
            type="button"
            onClick={() => setShowManualUrl((current) => !current)}
            className="mobile-full"
            style={{ justifySelf: "start", padding: "0.5rem 1rem" }}
          >
            {showManualUrl ? "Hide Manual Image URL" : "Advanced: Use Image URL Manually"}
          </Button>
          {showManualUrl ? (
            <Input
              label="Image URL"
              id="admin-menu-image"
              type="url"
              value={form.imageUrl}
              onChange={(event: ChangeEvent<HTMLInputElement>) => updateForm("imageUrl", event.target.value)}
              placeholder="https://example.com/menu-item.jpg"
            />
          ) : null}
        </div>

        <div className="responsive-actions">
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

        <div className="responsive-actions">
          <Button variant="primary" type="submit" disabled={isLoading} className="mobile-full">
            {isLoading ? "Saving..." : isEditing ? "Update Item" : "Create Item"}
          </Button>
          {isEditing ? (
            <Button
              variant="secondary"
              type="button"
              onClick={() => {
                setForm({ ...emptyForm });
                clearSelectedFile();
              }}
              className="mobile-full"
            >
              Cancel
            </Button>
          ) : null}
        </div>
      </form>

      <div id="admin-menu-items" className="responsive-actions" style={{ justifyContent: "space-between", marginBottom: "1rem" }}>
        <h3 style={{ fontSize: "1.1rem", fontWeight: 800 }}>
          {showFeaturedOnly ? "Featured Items" : "All Menu Items"} ({displayedItems.length})
        </h3>
        {showFeaturedOnly ? (
          <Button
            variant="secondary"
            type="button"
            onClick={() => setShowFeaturedOnly(false)}
            className="mobile-full"
            style={{ padding: "0.5rem 1rem" }}
          >
            Show All Items
          </Button>
        ) : null}
      </div>

      <div className="responsive-table-wrap admin-menu-table">
        <table className="responsive-table">
          <thead>
            <tr style={{ background: "var(--sb-gray)", borderBottom: "2px solid var(--sb-gray-dark)" }}>
              <th style={{ padding: "1rem", fontWeight: "600" }}>Item</th>
              <th style={{ padding: "1rem", fontWeight: "600" }}>Category</th>
              <th style={{ padding: "1rem", fontWeight: "600" }}>Status</th>
              <th style={{ padding: "1rem", fontWeight: "600" }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {displayedItems.map((item) => (
              <tr key={item.id} style={{ borderBottom: "1px solid var(--sb-gray-dark)" }}>
                <td style={{ padding: "1rem", fontWeight: "600" }}>
                  <div style={{ display: "flex", gap: "0.75rem", alignItems: "center", minWidth: 0 }}>
                    {item.imageUrl ? (
                      <img className="admin-menu-thumb" src={item.imageUrl} alt={item.name} />
                    ) : (
                      <div className="admin-menu-thumb" />
                    )}
                    <div style={{ minWidth: 0 }}>
                      <div>{item.name}</div>
                      <div style={{ color: "#666", fontSize: "0.82rem" }}>#{item.id.slice(0, 8)}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: "1rem" }}>{item.category}</td>
                <td style={{ padding: "1rem" }}>
                  <div className="responsive-actions">
                    {statusBadge(item.isAvailable ? "Active" : "Out of Stock", item.isAvailable)}
                    {item.isFeatured ? statusBadge("Featured", true) : null}
                  </div>
                </td>
                <td style={{ padding: "1rem" }}>{renderActions(item)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="admin-menu-card-list">
        {displayedItems.map((item) => (
          <article key={item.id} className="admin-menu-card">
            <div style={{ display: "flex", gap: "0.75rem", alignItems: "center", minWidth: 0 }}>
              {item.imageUrl ? (
                <img className="admin-menu-thumb" src={item.imageUrl} alt={item.name} />
              ) : (
                <div className="admin-menu-thumb" />
              )}
              <div style={{ minWidth: 0 }}>
                <h4 style={{ fontSize: "1rem", fontWeight: 800 }}>{item.name}</h4>
                <p style={{ color: "#666", fontSize: "0.9rem" }}>{item.category} - #{item.id.slice(0, 8)}</p>
              </div>
            </div>
            <div className="responsive-actions">
              {statusBadge(item.isAvailable ? "Active" : "Out of Stock", item.isAvailable)}
              {item.isFeatured ? statusBadge("Featured", true) : null}
            </div>
            {renderActions(item)}
          </article>
        ))}
      </div>
    </div>
  );
}
