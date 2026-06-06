import { useEffect, useState } from "react";
import axios from "axios";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { PageHeader, ChartCard, DataTable, KPICard, LoadingSpinner, ErrorMsg, COLORS } from "../Shared";

const API = "http://localhost:5000/api";

export default function CustomersPage() {
  const [topCustomers, setTopCustomers] = useState([]);
  const [repeatCustomers, setRepeatCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([
      axios.get(`${API}/customers/top`),
      axios.get(`${API}/customers/repeat`),
    ])
      .then(([t, r]) => { setTopCustomers(t.data); setRepeatCustomers(r.data); })
      .catch(() => setError("Failed to load customer data."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMsg msg={error} />;

  const top10Chart = topCustomers.slice(0, 10);
  const totalLifetimeSpend = topCustomers.reduce((s, c) => s + Number(c.lifetime_spend), 0);

  return (
    <div>
      <PageHeader icon="👥" title="Customer Loyalty Analysis" subtitle="Top Spenders & Repeat Buyers — RFM Insights" module="MODULE 5" />

      {/* KPI Cards */}
      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginBottom: "28px" }}>
        <KPICard icon="👑" label="Top 20 Customers Revenue" value={`₹${Number(totalLifetimeSpend).toLocaleString()}`} color="#4f46e5" bg="#eef2ff" />
        <KPICard icon="🔁" label="Repeat Customers" value={repeatCustomers.length} color="#059669" bg="#ecfdf5" />
        <KPICard icon="🛒" label="Avg Orders (Repeat)" value={repeatCustomers.length ? (repeatCustomers.reduce((s, c) => s + Number(c.total_orders), 0) / repeatCustomers.length).toFixed(1) : 0} color="#d97706" bg="#fffbeb" />
      </div>

      {/* Top Customers Spending Chart */}
      <ChartCard title="👑 Top 10 Customers by Lifetime Spend">
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={top10Chart} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis type="number" tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}k`} />
            <YAxis dataKey="customer_name" type="category" tick={{ fontSize: 11 }} width={120} />
            <Tooltip formatter={(v) => [`₹${Number(v).toLocaleString()}`, "Lifetime Spend"]} />
            <Bar dataKey="lifetime_spend" name="Lifetime Spend" radius={[0, 6, 6, 0]}>
              {top10Chart.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Top Customers Full Table */}
      <ChartCard title="📋 Top 20 Customers — Full Details">
        <DataTable
          columns={[
            { key: "customer_name",        label: "Customer" },
            { key: "city",                 label: "City" },
            { key: "gender",               label: "Gender" },
            { key: "age",                  label: "Age" },
            { key: "total_orders",         label: "Orders" },
            { key: "lifetime_spend",       label: "Lifetime Spend", render: (v) => `₹${Number(v).toLocaleString()}` },
            { key: "avg_order_value",      label: "Avg Order", render: (v) => `₹${Number(v).toLocaleString()}` },
            { key: "days_since_last_order", label: "Days Since Order",
              render: (v) => (
                <span style={{ color: v > 60 ? "#dc2626" : v > 30 ? "#d97706" : "#059669", fontWeight: "600" }}>
                  {v > 60 ? "🔴" : v > 30 ? "🟡" : "🟢"} {v}d
                </span>
              )
            },
          ]}
          rows={topCustomers}
        />
      </ChartCard>

      {/* Repeat Customers Table */}
      <ChartCard title="🔁 Repeat Customers — Loyalty Segment">
        <DataTable
          columns={[
            { key: "customer_name",   label: "Customer" },
            { key: "city",            label: "City" },
            { key: "gender",          label: "Gender" },
            { key: "total_orders",    label: "Total Orders",
              render: (v) => (
                <span style={{ background: "#eef2ff", color: "#4f46e5", padding: "2px 10px", borderRadius: "20px", fontWeight: "600", fontSize: "12px" }}>
                  {v} orders
                </span>
              )
            },
            { key: "total_spent",     label: "Total Spent", render: (v) => `₹${Number(v).toLocaleString()}` },
            { key: "first_order_date", label: "First Order", render: (v) => new Date(v).toLocaleDateString() },
            { key: "last_order_date",  label: "Last Order",  render: (v) => new Date(v).toLocaleDateString() },
          ]}
          rows={repeatCustomers}
        />
      </ChartCard>
    </div>
  );
}