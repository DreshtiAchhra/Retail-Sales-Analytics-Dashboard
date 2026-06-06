import { useEffect, useState } from "react";
import axios from "axios";
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ReferenceLine } from "recharts";
import { PageHeader, ChartCard, DataTable, KPICard, LoadingSpinner, ErrorMsg } from "../Shared";

const API = "http://localhost:5000/api";

export default function GrowthPage() {
  const [ranking, setRanking] = useState([]);
  const [mom, setMom] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([
      axios.get(`${API}/growth/ranking`),
      axios.get(`${API}/growth/mom`),
    ])
      .then(([r, m]) => { setRanking(r.data); setMom(m.data); })
      .catch(() => setError("Failed to load growth data."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMsg msg={error} />;

  const growthMonths  = mom.filter((m) => m.growth_pct !== null && m.growth_pct > 0).length;
  const declineMonths = mom.filter((m) => m.growth_pct !== null && m.growth_pct < 0).length;
  const bestMonth     = mom.reduce((best, m) => (!best || Number(m.monthly_revenue) > Number(best.monthly_revenue) ? m : best), null);

  // MoM chart data — only rows with prev month
  const momChart = mom.map((m) => ({
    ...m,
    growth_pct: m.growth_pct !== null ? Number(m.growth_pct) : null,
    monthly_revenue: Number(m.monthly_revenue),
  }));

  return (
    <div>
      <PageHeader icon="📈" title="Advanced Growth Analysis" subtitle="Product Revenue Ranking (RANK) & Month-over-Month Growth (LAG)" module="MODULE 7" />

      {/* KPI Cards */}
      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginBottom: "28px" }}>
        <KPICard icon="📈" label="Growth Months"  value={growthMonths}  color="#059669" bg="#ecfdf5" />
        <KPICard icon="📉" label="Decline Months" value={declineMonths} color="#dc2626" bg="#fef2f2" />
        <KPICard icon="🏆" label="Best Month"     value={bestMonth ? bestMonth.month_name : "—"} color="#d97706" bg="#fffbeb" />
        <KPICard icon="🥇" label="Ranked Products" value={ranking.length} color="#4f46e5" bg="#eef2ff" />
      </div>

      {/* MoM Growth Composed Chart */}
      <ChartCard title="📉📈 Month-over-Month Revenue & Growth % ">
        <ResponsiveContainer width="100%" height={340}>
          <ComposedChart data={momChart}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis dataKey="month_name" tick={{ fontSize: 11 }} />
            <YAxis yAxisId="left" tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}k`} />
            <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} tickFormatter={(v) => `${v}%`} />
            <Tooltip
              formatter={(v, name) => [
                name === "monthly_revenue" ? `₹${Number(v).toLocaleString()}` : `${v}%`,
                name === "monthly_revenue" ? "Revenue" : "Growth %",
              ]}
            />
            <Legend />
            <ReferenceLine yAxisId="right" y={0} stroke="#dc2626" strokeDasharray="4 4" />
            <Bar yAxisId="left" dataKey="monthly_revenue" name="monthly_revenue" fill="#c7d2fe" radius={[4, 4, 0, 0]} />
            <Line yAxisId="right" type="monotone" dataKey="growth_pct" name="growth_pct" stroke="#4f46e5" strokeWidth={3} dot={{ r: 5 }} activeDot={{ r: 7 }} connectNulls={false} />
          </ComposedChart>
        </ResponsiveContainer>
        <div style={{ fontSize: "11px", color: "#6b7280", marginTop: "8px" }}>
          📌 First month shows no growth % — normal, as LAG() has no prior month to compare.
        </div>
      </ChartCard>

      {/* MoM Table */}
      <ChartCard title="📋 Month-over-Month Revenue Growth Table">
        <DataTable
          columns={[
            { key: "yr",               label: "Year" },
            { key: "month_name",       label: "Month" },
            { key: "monthly_revenue",  label: "Revenue",      render: (v) => `₹${Number(v).toLocaleString()}` },
            { key: "order_count",      label: "Orders" },
            { key: "prev_month_revenue", label: "Prev Month", render: (v) => v ? `₹${Number(v).toLocaleString()}` : "—" },
            { key: "revenue_change",   label: "Change",
              render: (v) => v === null ? "—" : (
                <span style={{ color: v >= 0 ? "#059669" : "#dc2626", fontWeight: "600" }}>
                  {v >= 0 ? "▲" : "▼"} ₹{Math.abs(Number(v)).toLocaleString()}
                </span>
              )
            },
            { key: "growth_pct",       label: "Growth %",
              render: (v) => v === null ? "—" : (
                <span style={{
                  background: v >= 0 ? "#ecfdf5" : "#fef2f2",
                  color: v >= 0 ? "#059669" : "#dc2626",
                  padding: "2px 10px", borderRadius: "20px",
                  fontWeight: "700", fontSize: "12px",
                }}>
                  {v >= 0 ? "+" : ""}{v}%
                </span>
              )
            },
          ]}
          rows={mom}
        />
      </ChartCard>

      {/* Product Ranking Table */}
      <ChartCard title="🏆 Product Revenue Ranking — RANK() & DENSE_RANK()">
        <DataTable
          columns={[
            { key: "overall_rank",   label: "Overall Rank",
              render: (v) => (
                <span style={{
                  background: v <= 3 ? "#fef3c7" : "#f3f4f6",
                  color: v <= 3 ? "#d97706" : "#374151",
                  fontWeight: "700", padding: "2px 10px", borderRadius: "20px", fontSize: "12px",
                }}>
                  {v <= 1 ? "🥇" : v === 2 ? "🥈" : v === 3 ? "🥉" : `#${v}`}
                </span>
              )
            },
            { key: "product_name",   label: "Product" },
            { key: "brand_name",     label: "Brand" },
            { key: "category_name",  label: "Category" },
            { key: "total_revenue",  label: "Revenue",       render: (v) => `₹${Number(v).toLocaleString()}` },
            { key: "units_sold",     label: "Units Sold" },
            { key: "category_rank",  label: "Category Rank",
              render: (v) => (
                <span style={{ background: "#eef2ff", color: "#4f46e5", padding: "2px 8px", borderRadius: "20px", fontSize: "12px", fontWeight: "600" }}>
                  #{v}
                </span>
              )
            },
          ]}
          rows={ranking}
        />
      </ChartCard>
    </div>
  );
}