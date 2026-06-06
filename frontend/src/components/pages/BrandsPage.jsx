import { useEffect, useState } from "react";
import axios from "axios";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, Legend } from "recharts";
import { PageHeader, ChartCard, DataTable, LoadingSpinner, ErrorMsg, COLORS } from "../Shared";

const API = "http://localhost:5000/api";

export default function BrandsPage() {
  const [brandRevenue, setBrandRevenue] = useState([]);
  const [brandUnits, setBrandUnits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([
      axios.get(`${API}/brands/revenue`),
      axios.get(`${API}/brands/units`),
    ])
      .then(([r, u]) => { setBrandRevenue(r.data); setBrandUnits(u.data); })
      .catch(() => setError("Failed to load brand data."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMsg msg={error} />;

  const top10Revenue = brandRevenue.slice(0, 10);
  const top10Units = brandUnits.slice(0, 10);

  return (
    <div>
      <PageHeader icon="🏷️" title="Brand Performance Analysis" subtitle="Top Brands by Revenue & Units Sold" module="MODULE 3" />

      {/* Brand Revenue Bar Chart */}
      <ChartCard title="🏆 Top 10 Brands by Revenue ">
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={top10Revenue} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis type="number" tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}k`} />
            <YAxis dataKey="brand_name" type="category" tick={{ fontSize: 11 }} width={120} />
            <Tooltip
              formatter={(v, name) => [
                name === "total_revenue" ? `₹${Number(v).toLocaleString()}` : v,
                name === "total_revenue" ? "Revenue" : "Units Sold",
              ]}
            />
            <Legend />
            <Bar dataKey="total_revenue" name="Total Revenue" radius={[0, 6, 6, 0]}>
              {top10Revenue.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Brand Units Bar Chart */}
      <ChartCard title="📦 Top 10 Brands by Units Sold">
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={top10Units}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis dataKey="brand_name" tick={{ fontSize: 10 }} angle={-20} textAnchor="end" height={50} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <Legend />
            <Bar dataKey="total_units_sold" name="Units Sold" radius={[6, 6, 0, 0]}>
              {top10Units.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Full Brand Details Table */}
      <ChartCard title="📋 All Brand Performance Details">
        <DataTable
          columns={[
            { key: "brand_name",        label: "Brand" },
            { key: "category_name",     label: "Category" },
            { key: "products_count",    label: "Products" },
            { key: "total_units_sold",  label: "Units Sold" },
            { key: "total_revenue",     label: "Revenue",
              render: (v) => `₹${Number(v).toLocaleString()}` },
            { key: "avg_product_price", label: "Avg Price",
              render: (v) => `₹${Number(v).toLocaleString()}` },
          ]}
          rows={brandRevenue}
        />
      </ChartCard>
    </div>
  );
}