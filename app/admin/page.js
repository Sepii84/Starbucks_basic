export default function AdminPage() {
  return (
    <div style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto", minHeight: "80vh" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem", paddingBottom: "1rem", borderBottom: "1px solid var(--sb-gray-dark)" }}>
        <div>
          <h1 style={{ fontSize: "2rem", fontWeight: "800" }}>Admin Dashboard</h1>
          <p style={{ color: "#666" }}>Manage store data, menus, and users. (UI Placeholder)</p>
        </div>
        <div style={{ background: "var(--sb-green)", color: "white", padding: "0.5rem 1rem", borderRadius: "50px", fontWeight: "bold", fontSize: "0.9rem" }}>
          Admin Mode Active
        </div>
      </header>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem", marginBottom: "2rem" }}>
        {/* Stat Cards */}
        {[
          { title: "Total Users", value: "1,248", icon: "👥" },
          { title: "Active Orders", value: "34", icon: "🛍️" },
          { title: "Menu Items", value: "86", icon: "☕" },
        ].map(stat => (
          <div key={stat.title} style={{ background: "white", padding: "1.5rem", borderRadius: "8px", border: "1px solid var(--sb-gray-dark)", display: "flex", alignItems: "center", gap: "1rem", boxShadow: "0 2px 4px rgba(0,0,0,0.02)" }}>
            <div style={{ fontSize: "2.5rem", background: "var(--sb-gray)", width: "60px", height: "60px", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "8px" }}>
              {stat.icon}
            </div>
            <div>
              <p style={{ color: "#666", fontSize: "0.9rem", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.05em" }}>{stat.title}</p>
              <p style={{ fontSize: "1.8rem", fontWeight: "800", color: "var(--sb-black)" }}>{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "2rem" }}>
        {/* Main Admin Panel */}
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
            <h2 style={{ fontSize: "1.5rem", fontWeight: "700" }}>Menu Management</h2>
            <button className="button button-primary" style={{ padding: "0.5rem 1rem" }}>+ Add Item</button>
          </div>
          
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
                {[
                  { id: "1", name: "Example Latte", cat: "Coffee", status: "Active" },
                  { id: "2", name: "Example Cold Brew", cat: "Cold Drinks", status: "Active" },
                  { id: "3", name: "Example Muffin", cat: "Bakery", status: "Out of Stock" },
                ].map(item => (
                  <tr key={item.id} style={{ borderBottom: "1px solid var(--sb-gray-dark)" }}>
                    <td style={{ padding: "1rem", color: "#666" }}>#{item.id}</td>
                    <td style={{ padding: "1rem", fontWeight: "600" }}>{item.name}</td>
                    <td style={{ padding: "1rem" }}>{item.cat}</td>
                    <td style={{ padding: "1rem" }}>
                      <span style={{ background: item.status === "Active" ? "#e6f4ea" : "#fce8e6", color: item.status === "Active" ? "#137333" : "#c5221f", padding: "0.25rem 0.5rem", borderRadius: "4px", fontSize: "0.85rem", fontWeight: "bold" }}>
                        {item.status}
                      </span>
                    </td>
                    <td style={{ padding: "1rem" }}>
                      <button className="button button-secondary" style={{ padding: "0.25rem 0.5rem", fontSize: "0.8rem" }}>Edit</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: "1rem", color: "#888", fontSize: "0.9rem", textAlign: "center", fontStyle: "italic" }}>
            * Note: Backend functionality will be added in a future phase.
          </p>
        </div>

        {/* Side Panel */}
        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
          <div className="card">
            <h3 style={{ fontSize: "1.2rem", fontWeight: "700", marginBottom: "1rem" }}>Quick Actions</h3>
            <ul style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {["Manage Store Locations", "View Sales Reports", "Customer Feedback", "Promotions & Discounts"].map(action => (
                <li key={action}>
                  <button className="button button-secondary" style={{ width: "100%", textAlign: "left", padding: "0.75rem 1rem", border: "1px solid var(--sb-gray-dark)" }}>
                    {action} →
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
