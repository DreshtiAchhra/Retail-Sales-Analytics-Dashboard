export function PageHeader({ icon, title, subtitle, module }) {
  return (
    <div style={{ marginBottom: "28px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
        <span style={{
          fontSize: "10px", fontWeight: "700", color: "#6366f1",
          background: "#eef2ff", padding: "3px 10px", borderRadius: "20px",
          letterSpacing: "0.06em",
        }}>{module}</span>
      </div>
      <h1 style={{ fontSize: "24px", fontWeight: "700", color: "#0f0a2e", margin: "4px 0 6px" }}>
        {icon} {title}
      </h1>
      <p style={{ color: "#6b7280", fontSize: "14px", margin: 0 }}>{subtitle}</p>
    </div>
  );
}

export function KPICard({ label, value, color = "#4f46e5", bg = "#eef2ff", icon }) {
  return (
    <div style={{
      flex: "1", minWidth: "150px", background: bg,
      borderRadius: "14px", padding: "20px 22px",
      border: `1px solid ${color}22`,
    }}>
      <div style={{ fontSize: "20px", marginBottom: "8px" }}>{icon}</div>
      <p style={{ fontSize: "11px", color: "#6b7280", marginBottom: "6px", fontWeight: "500" }}>{label}</p>
      <p style={{ fontSize: "24px", fontWeight: "700", color, margin: 0 }}>{value}</p>
    </div>
  );
}

export function ChartCard({ title, children, style = {} }) {
  return (
    <div style={{
      background: "#fff", borderRadius: "14px", padding: "24px",
      marginBottom: "24px", boxShadow: "0 1px 12px rgba(15,10,46,0.06)",
      border: "1px solid #ede9fe", ...style,
    }}>
      <h3 style={{ fontSize: "14px", fontWeight: "600", color: "#0f0a2e", marginBottom: "20px" }}>
        {title}
      </h3>
      {children}
    </div>
  );
}

export function DataTable({ columns, rows, emptyMsg = "No data available" }) {
  if (!rows || !rows.length) return <p style={{ color: "#9ca3af", fontSize: "13px" }}>{emptyMsg}</p>;
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
        <thead>
          <tr style={{ background: "#f5f3ff" }}>
            {columns.map((col) => (
              <th key={col.key} style={{
                padding: "10px 14px", textAlign: "left", fontWeight: "600",
                color: "#4f46e5", fontSize: "11px", letterSpacing: "0.04em",
                borderBottom: "2px solid #ede9fe", whiteSpace: "nowrap",
              }}>{col.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} style={{ borderBottom: "1px solid #f3f4f6", background: i % 2 === 0 ? "#fff" : "#fafafa" }}>
              {columns.map((col) => (
                <td key={col.key} style={{ padding: "10px 14px", color: "#374151", whiteSpace: "nowrap" }}>
                  {col.render ? col.render(row[col.key], row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function LoadingSpinner() {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "300px", color: "#6366f1", fontSize: "14px" }}>
      ⏳ Loading data...
    </div>
  );
}

export function ErrorMsg({ msg }) {
  return (
    <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: "10px", padding: "16px", color: "#dc2626", fontSize: "13px" }}>
      ❌ {msg}
    </div>
  );
}

export const COLORS = ["#4f46e5","#059669","#d97706","#dc2626","#7c3aed","#0891b2","#be185d","#65a30d"];

export function useFetch(urls) {
  return urls;
}