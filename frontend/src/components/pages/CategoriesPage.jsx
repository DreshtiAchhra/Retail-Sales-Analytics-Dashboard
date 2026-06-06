import { useEffect, useState } from "react";
import axios from "axios";
import { PieChart, Pie, Cell, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";
import { PageHeader, ChartCard, DataTable, KPICard, LoadingSpinner, ErrorMsg } from "../Shared";

const API = "http://localhost:5000/api";
const CAT_COLORS = ["#4f46e5", "#059669", "#d97706", "#dc2626"];

export default function CategoriesPage() {
  const [catRevenue, setCatRevenue] = useState([]);
  const [catUnits, setCatUnits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([
      axios.get(`${API}/categories/revenue`),
      axios.get(`${API}/categories/units`),
    ])
      .then(([r, u]) => {
        // Convert all string numbers to real numbers for Recharts
        setCatRevenue(r.data.map(d => ({
          ...d,
          total_revenue:   Number(d.total_revenue),
          brands_count:    Number(d.brands_count),
          products_count:  Number(d.products_count),
        })));
        setCatUnits(u.data.map(d => ({
          ...d,
          total_units_sold: Number(d.total_units_sold),
          avg_price_point:  Number(d.avg_price_point),
          total_revenue:    Number(d.total_revenue),
        })));
      })
      .catch(() => setError("Failed to load category data."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMsg msg={error} />;

  const totalRevenue = catRevenue.reduce((s, r) => s + r.total_revenue, 0);
  const totalUnits   = catUnits.reduce((s, u) => s + u.total_units_sold, 0);

  return (
    <div>
      <PageHeader icon="📂" title="Category Analysis" subtitle="Cosmetics vs Clothing — Revenue & Units Comparison" module="MODULE 4" />

      {/* KPI Cards */}
      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginBottom: "28px" }}>
        <KPICard icon="💰" label="Total Category Revenue" value={`₹${totalRevenue.toLocaleString()}`} color="#4f46e5" bg="#eef2ff" />
        <KPICard icon="📦" label="Total Units Sold"        value={totalUnits.toLocaleString()}           color="#059669" bg="#ecfdf5" />
        <KPICard icon="📂" label="Categories"              value={catRevenue.length}                      color="#d97706" bg="#fffbeb" />
      </div>

      {/* Pie Charts — fixed width to avoid ResponsiveContainer grid bug */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", marginBottom: "24px" }}>

        <ChartCard title="🍩 Revenue Share by Category " style={{ marginBottom: 0 }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <PieChart width={360} height={300}>
              <Pie
                data={catRevenue}
                dataKey="total_revenue"
                nameKey="category_name"
                cx="50%" cy="45%"
                outerRadius={105}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(1)}%`}
                labelLine
              >
                {catRevenue.map((_, i) => <Cell key={i} fill={CAT_COLORS[i % CAT_COLORS.length]} />)}
              </Pie>
              <Tooltip formatter={(v) => `₹${Number(v).toLocaleString()}`} />
              <Legend />
            </PieChart>
          </div>
        </ChartCard>

        <ChartCard title="🍩 Units Share by Category" style={{ marginBottom: 0 }}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <PieChart width={360} height={300}>
              <Pie
                data={catUnits}
                dataKey="total_units_sold"
                nameKey="category_name"
                cx="50%" cy="45%"
                outerRadius={105}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(1)}%`}
                labelLine
              >
                {catUnits.map((_, i) => <Cell key={i} fill={CAT_COLORS[i % CAT_COLORS.length]} />)}
              </Pie>
              <Tooltip formatter={(v) => `${Number(v).toLocaleString()} units`} />
              <Legend />
            </PieChart>
          </div>
        </ChartCard>

      </div>

      {/* Comparison Bar Chart */}
      <ChartCard title="📊 Category Revenue Comparison">
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={catRevenue}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis dataKey="category_name" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
            <Tooltip formatter={(v) => `₹${Number(v).toLocaleString()}`} />
            <Legend />
            <Bar dataKey="total_revenue" name="Revenue" fill="#4f46e5" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Details Table */}
      <ChartCard title="📋 Category Details">
        <DataTable
          columns={[
            { key: "category_name",  label: "Category" },
            { key: "brands_count",   label: "Brands" },
            { key: "products_count", label: "Products" },
            { key: "total_revenue",  label: "Revenue", render: (v) => `₹${Number(v).toLocaleString()}` },
          ]}
          rows={catRevenue}
        />
      </ChartCard>
    </div>
  );
}