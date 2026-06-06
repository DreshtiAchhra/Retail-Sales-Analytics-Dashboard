import { useEffect, useState } from "react";
import axios from "axios";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell } from "recharts";
import { PageHeader, KPICard, ChartCard, LoadingSpinner, ErrorMsg, COLORS } from "../Shared";

const API = "http://localhost:5000/api";

export default function RevenuePage() {
  const [kpi, setKpi] = useState(null);
  const [monthly, setMonthly] = useState([]);
  const [aov, setAov] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([
      axios.get(`${API}/revenue/total`),
      axios.get(`${API}/revenue/monthly`),
      axios.get(`${API}/revenue/aov`),
    ])
      .then(([k, m, a]) => { setKpi(k.data); setMonthly(m.data); setAov(a.data); })
      .catch(() => setError("Failed to load revenue data. Is your backend running?"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMsg msg={error} />;

  return (
    <div>
      <PageHeader icon="💰" title="Revenue Analysis" subtitle="Total Revenue, Average Order Value & Monthly Trends" module="MODULE 1" />

      {/* KPI Cards */}
      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginBottom: "28px" }}>
        <KPICard icon="💵" label="Total Revenue" value={`₹${Number(kpi?.total_revenue || 0).toLocaleString()}`} color="#4f46e5" bg="#eef2ff" />
        <KPICard icon="🛒" label="Total Orders" value={Number(kpi?.total_orders || 0).toLocaleString()} color="#059669" bg="#ecfdf5" />
        <KPICard icon="⬇️" label="Min Order Value" value={`₹${Number(kpi?.min_order_value || 0).toLocaleString()}`} color="#d97706" bg="#fffbeb" />
        <KPICard icon="⬆️" label="Max Order Value" value={`₹${Number(kpi?.max_order_value || 0).toLocaleString()}`} color="#dc2626" bg="#fef2f2" />
      </div>

      {/* Monthly Revenue Line Chart */}
      <ChartCard title="📈 Monthly Revenue Trend">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthly}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis dataKey="month_name" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}k`} />
            <Tooltip formatter={(v) => [`₹${Number(v).toLocaleString()}`, "Revenue"]} />
            <Legend />
            <Line type="monotone" dataKey="monthly_revenue" stroke="#4f46e5" strokeWidth={3} dot={{ r: 5, fill: "#4f46e5" }} activeDot={{ r: 7 }} name="Monthly Revenue" />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* AOV Bar Chart */}
      <ChartCard title="💳 Average Order Value by Payment Method">
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={aov} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis type="number" tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${v}`} />
            <YAxis dataKey="payment_method" type="category" tick={{ fontSize: 11 }} width={110} />
            <Tooltip formatter={(v) => [`₹${Number(v).toLocaleString()}`, "Avg Order Value"]} />
            <Bar dataKey="avg_order_value" name="Avg Order Value" radius={[0, 8, 8, 0]}>
              {aov.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Revenue by payment method */}
      <ChartCard title="💰 Total Revenue by Payment Method">
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={aov}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis dataKey="payment_method" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}k`} />
            <Tooltip formatter={(v) => [`₹${Number(v).toLocaleString()}`, "Revenue"]} />
            <Bar dataKey="revenue_by_method" name="Revenue" radius={[8, 8, 0, 0]}>
              {aov.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}