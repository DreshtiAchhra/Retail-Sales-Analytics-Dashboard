import { useEffect, useState } from "react";
import axios from "axios";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { PageHeader, ChartCard, DataTable, KPICard, LoadingSpinner, ErrorMsg, COLORS } from "../Shared";

const API = "http://localhost:5000/api";

export default function MarketGapPage() {
  const [gaps, setGaps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get(`${API}/market/gaps`)
      .then((r) => setGaps(r.data))
      .catch(() => setError("Failed to load market gap data."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMsg msg={error} />;

  const highPriority = gaps.filter((g) => g.avg_popularity_score >= 85).length;
  const avgScore     = gaps.length ? (gaps.reduce((s, g) => s + Number(g.avg_popularity_score), 0) / gaps.length).toFixed(1) : 0;
  const top10Chart   = gaps.slice(0, 10);

  return (
    <div>
      <PageHeader icon="🔍" title="Market Gap Analysis" subtitle="Trending Products Not in Your Inventory — Untapped Opportunities" module="MODULE 6" />

      {/* Alert Banner */}
      {gaps.length > 0 && (
        <div style={{
          background: "linear-gradient(135deg, #fef3c7, #fde68a)",
          border: "1px solid #f59e0b", borderRadius: "12px",
          padding: "16px 20px", marginBottom: "24px",
          display: "flex", alignItems: "center", gap: "12px",
        }}>
          <span style={{ fontSize: "24px" }}>⚠️</span>
          <div>
            <div style={{ fontWeight: "700", color: "#92400e", fontSize: "14px" }}>
              Market Gap Alert — {gaps.length} trending products missing from your inventory!
            </div>
            <div style={{ color: "#b45309", fontSize: "12px", marginTop: "2px" }}>
              These are high-demand products your competitors may already be selling.
            </div>
          </div>
        </div>
      )}

      {gaps.length === 0 && (
        <div style={{
          background: "#ecfdf5", border: "1px solid #6ee7b7", borderRadius: "12px",
          padding: "20px", marginBottom: "24px", color: "#065f46", fontSize: "14px",
        }}>
          ✅ Great news! No significant market gaps found. Your inventory covers all trending products with popularity score ≥ 70.
        </div>
      )}

      {/* KPI Cards */}
      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", marginBottom: "28px" }}>
        <KPICard icon="🔍" label="Total Gaps Found"      value={gaps.length}      color="#dc2626" bg="#fef2f2" />
        <KPICard icon="🔥" label="High Priority (≥85)"   value={highPriority}     color="#d97706" bg="#fffbeb" />
        <KPICard icon="📊" label="Avg Popularity Score"  value={avgScore}         color="#4f46e5" bg="#eef2ff" />
      </div>

      {/* Popularity Bar Chart */}
      {top10Chart.length > 0 && (
        <ChartCard title="🔥 Top Trending Products Missing from Inventory">
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={top10Chart} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} />
              <YAxis dataKey="trending_product" type="category" tick={{ fontSize: 10 }} width={160} />
              <Tooltip formatter={(v) => [`${v}`, "Popularity Score"]} />
              <Bar dataKey="avg_popularity_score" name="Popularity Score" radius={[0, 6, 6, 0]}>
                {top10Chart.map((_, i) => (
                  <Cell key={i} fill={Number(top10Chart[i].avg_popularity_score) >= 85 ? "#dc2626" : COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div style={{ fontSize: "11px", color: "#6b7280", marginTop: "8px" }}>
            🔴 Red bars = High priority (score ≥ 85) — Source these products immediately
          </div>
        </ChartCard>
      )}

      {/* Full Gap Table */}
      {gaps.length > 0 && (
        <ChartCard title="📋 Complete Market Gap Report (Q13)">
          <DataTable
            columns={[
              { key: "trending_product",       label: "Trending Product" },
              { key: "category",               label: "Category" },
              { key: "avg_popularity_score",   label: "Popularity Score",
                render: (v) => (
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <div style={{
                      width: `${Math.min(v, 100)}px`, height: "8px", borderRadius: "4px",
                      background: v >= 85 ? "#dc2626" : v >= 75 ? "#d97706" : "#4f46e5",
                    }} />
                    <span style={{ fontWeight: "600", color: v >= 85 ? "#dc2626" : "#374151" }}>{v}</span>
                  </div>
                )
              },
              { key: "most_recent_trend_month", label: "Latest Trend Month" },
              { key: "stock_status",            label: "Status",
                render: (v) => (
                  <span style={{ background: "#fef2f2", color: "#dc2626", padding: "2px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: "600" }}>
                    {v}
                  </span>
                )
              },
            ]}
            rows={gaps}
          />
        </ChartCard>
      )}
    </div>
  );
}