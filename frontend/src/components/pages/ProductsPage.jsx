import { useEffect, useState } from "react";
import axios from "axios";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, Legend } from "recharts";
import { PageHeader, ChartCard, DataTable, LoadingSpinner, ErrorMsg, COLORS } from "../Shared";

const API = "http://localhost:5000/api";

export default function ProductsPage() {
  const [top, setTop] = useState([]);
  const [least, setLeast] = useState([]);
  const [revenue, setRevenue] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([
      axios.get(`${API}/products/top`),
      axios.get(`${API}/products/least`),
      axios.get(`${API}/products/revenue`),
    ])
      .then(([t, l, r]) => { setTop(t.data); setLeast(l.data); setRevenue(r.data); })
      .catch(() => setError("Failed to load product data."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMsg msg={error} />;

  return (
    <div>
      <PageHeader icon="📦" title="Product Demand Analysis" subtitle="Top Sellers, Least Sellers & Revenue-Generating Products" module="MODULE 2" />

      {/* Top 10 Selling Products Bar Chart */}
      <ChartCard title="🏆 Top 10 Selling Products by Units">
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={top} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis type="number" tick={{ fontSize: 11 }} />
            <YAxis dataKey="product_name" type="category" tick={{ fontSize: 10 }} width={150} />
            <Tooltip formatter={(v, n) => [n === "total_revenue" ? `₹${Number(v).toLocaleString()}` : v, n === "total_revenue" ? "Revenue" : "Units Sold"]} />
            <Legend />
            <Bar dataKey="total_units_sold" name="Units Sold" radius={[0, 6, 6, 0]}>
              {top.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Top Products Revenue Chart */}
      <ChartCard title="💰 Top 10 Products by Revenue">
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={revenue} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis type="number" tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}k`} />
            <YAxis dataKey="product_name" type="category" tick={{ fontSize: 10 }} width={150} />
            <Tooltip formatter={(v) => [`₹${Number(v).toLocaleString()}`, "Revenue"]} />
            <Bar dataKey="total_revenue" name="Total Revenue" radius={[0, 6, 6, 0]}>
              {revenue.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Least Selling Products Table */}
      <ChartCard title="⚠️ Least Selling Products — Dead Stock Alert">
        <DataTable
          columns={[
            { key: "product_name",     label: "Product" },
            { key: "brand_name",       label: "Brand" },
            { key: "category_name",    label: "Category" },
            { key: "current_stock",    label: "Stock",
              render: (v) => (
                <span style={{ color: v > 50 ? "#dc2626" : "#059669", fontWeight: "600" }}>{v}</span>
              )
            },
            { key: "total_units_sold", label: "Units Sold",
              render: (v) => (
                <span style={{ color: v === 0 ? "#dc2626" : "#374151", fontWeight: v === 0 ? "700" : "400" }}>
                  {v === 0 ? "❌ 0" : v}
                </span>
              )
            },
            { key: "total_revenue",    label: "Revenue",
              render: (v) => `₹${Number(v).toLocaleString()}`
            },
          ]}
          rows={least}
        />
      </ChartCard>
    </div>
  );
}