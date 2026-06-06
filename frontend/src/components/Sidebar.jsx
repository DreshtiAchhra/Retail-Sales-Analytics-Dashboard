const modules = [
  { id: "revenue",    label: "Revenue Analysis",    icon: "💰"},
  { id: "products",   label: "Product Demand",       icon: "📦" },
  { id: "brands",     label: "Brand Performance",    icon: "🏷️"},
  { id: "categories", label: "Category Analysis",    icon: "📂"},
  { id: "customers",  label: "Customer Loyalty",     icon: "👥" },
  { id: "marketgap",  label: "Market Gap",           icon: "🔍"},
  { id: "growth",     label: "Growth Analysis",      icon: "📈" },
];

export default function Sidebar({ active, onSelect }) {
  return (
    <div style={{
      width: "250px", minHeight: "100vh", background: "#0f0a2e",
      position: "fixed", left: 0, top: 0, display: "flex",
      flexDirection: "column", zIndex: 100,
      borderRight: "1px solid #1e1756",
    }}>
      {/* Logo */}
      <div style={{ padding: "28px 24px 20px", borderBottom: "1px solid #1e1756" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: "36px", height: "36px", borderRadius: "10px",
            background: "linear-gradient(135deg, #6366f1, #a855f7)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "18px",
          }}>🛍️</div>
          <div>
            <div style={{ color: "#fff", fontWeight: "700", fontSize: "15px" }}>RetailIQ</div>
            <div style={{ color: "#6366f1", fontSize: "10px", letterSpacing: "0.05em" }}>ANALYTICS DASHBOARD</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ padding: "16px 12px", flex: 1, overflowY: "auto" }}>
        <div style={{ fontSize: "10px", color: "#4338ca", fontWeight: "600", letterSpacing: "0.08em", padding: "0 12px 10px" }}>
          MODULES
        </div>
        {modules.map((m) => {
          const isActive = active === m.id;
          return (
            <div key={m.id} onClick={() => onSelect(m.id)} style={{
              display: "flex", alignItems: "center", gap: "12px",
              padding: "10px 12px", borderRadius: "10px", cursor: "pointer",
              marginBottom: "2px", transition: "all 0.15s",
              background: isActive ? "#4f46e5" : "transparent",
              border: isActive ? "1px solid #6366f1" : "1px solid transparent",
            }}>
              <span style={{ fontSize: "16px" }}>{m.icon}</span>
              <div>
                <div style={{ color: isActive ? "#fff" : "#a5b4fc", fontSize: "13px", fontWeight: isActive ? "600" : "400" }}>
                  {m.label}
                </div>
                <div style={{ color: isActive ? "#c7d2fe" : "#4338ca", fontSize: "10px" }}>{m.sub}</div>
              </div>
              {isActive && <div style={{ marginLeft: "auto", color: "#818cf8", fontSize: "12px" }}>›</div>}
            </div>
          );
        })}
      </nav>

      {/* Footer */}
      <div style={{ padding: "16px 24px", borderTop: "1px solid #1e1756" }}>
        <div style={{ fontSize: "10px", color: "#4338ca" }}>MySQL · Express · React · Recharts</div>
        <div style={{ fontSize: "10px", color: "#312e81", marginTop: "2px" }}>Cosmetics & Clothing Retail</div>
      </div>
    </div>
  );
}