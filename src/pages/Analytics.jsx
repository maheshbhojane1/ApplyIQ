import { useState, useEffect } from "react";
import {
  LineChart, Line, BarChart, Bar,
  PieChart, Pie, Cell, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer,
  Legend
} from "recharts";
import { motion } from "framer-motion";
import DashboardLayout from "../components/layout/DashboardLayout";
import ChartCard from "../components/analytics/ChartCard";
import AIInsights from "../components/analytics/AIInsights";
import { getAnalyticsData } from "../services/analytics";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import {
  TrendingUp, Target, Clock,
  Trophy, ArrowUpRight, Loader2
} from "lucide-react";

// Colors
const COLORS = {
  accent:  "#6c63ff",
  accent2: "#ff6b6b",
  accent3: "#43e97b",
  yellow:  "#ffc107",
  blue:    "#60a5fa",
  pink:    "#f472b6",
  orange:  "#fb923c",
  teal:    "#2dd4bf",
};

const PIE_COLORS = [
  COLORS.accent, COLORS.blue, COLORS.accent3,
  COLORS.pink, COLORS.orange, COLORS.teal, COLORS.yellow
];

const STAGE_COLORS = {
  Applied:   COLORS.blue,
  Screening: COLORS.yellow,
  Interview: COLORS.accent,
  Offer:     COLORS.accent3,
  Rejected:  COLORS.accent2,
};

// Custom tooltip
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="bg-card border border-border rounded-xl
        px-3 py-2 shadow-xl">
        <p className="text-xs text-muted mb-1">{label}</p>
        {payload.map((p, i) => (
          <p key={i} className="text-sm font-semibold"
            style={{ color: p.color }}>
            {p.name}: {p.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

// KPI Card
function KpiCard({ icon: Icon, label, value, sub, color, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-card border border-border rounded-2xl p-5
        hover:border-accent/30 transition-all hover:-translate-y-1"
    >
      <div className="flex items-start justify-between mb-3">
        <div className={`w-10 h-10 rounded-xl flex items-center
          justify-center ${color}`}>
          <Icon size={18} />
        </div>
        <ArrowUpRight size={14} className="text-muted" />
      </div>
      <p className="font-syne font-black text-3xl mb-0.5">{value}</p>
      <p className="text-muted text-xs">{label}</p>
      {sub && (
        <p className="text-accent3 text-xs font-semibold mt-1">
          {sub}
        </p>
      )}
    </motion.div>
  );
}

// Empty state
function EmptyChart() {
  return (
    <div className="h-48 flex flex-col items-center
      justify-center text-center">
      <p className="text-3xl mb-2">📊</p>
      <p className="text-sm text-muted">
        Add more applications to see charts
      </p>
    </div>
  );
}

export default function Analytics() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [range, setRange] = useState("30");

  useEffect(() => {
    const load = async () => {
      try {
        const result = await getAnalyticsData(user.uid);
        setData(result);
      } catch {
        toast.error("Failed to load analytics");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user]);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <Loader2 size={32} className="animate-spin text-accent" />
        </div>
      </DashboardLayout>
    );
  }

  const chartData = data?.last30?.slice(
    range === "7" ? -7 : range === "14" ? -14 : 0
  );

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-6">

        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h2 className="font-syne font-black text-2xl mb-1">
              Analytics
            </h2>
            <p className="text-muted text-sm">
              Your job search performance at a glance
            </p>
          </div>

          {/* Date range */}
          <div className="flex bg-card border border-border
            rounded-xl p-1 gap-1">
            {["7", "14", "30"].map((r) => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className={`px-3 py-1.5 rounded-lg text-xs
                  font-semibold transition-all
                  ${range === r
                    ? "bg-accent text-white shadow"
                    : "text-muted hover:text-white"
                  }`}
              >
                {r}d
              </button>
            ))}
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <KpiCard
            icon={TrendingUp}
            label="Total Applications"
            value={data?.total || 0}
            sub={data?.total > 0 ? "Keep going!" : "Start applying"}
            color="bg-blue-500/10 text-blue-400"
            delay={0.1}
          />
          <KpiCard
            icon={Target}
            label="Response Rate"
            value={`${data?.responseRate || 0}%`}
            sub={data?.responseRate >= 20 ? "Above average ↑" : "Needs improvement"}
            color="bg-accent3/10 text-accent3"
            delay={0.2}
          />
          <KpiCard
            icon={Clock}
            label="Avg Response Time"
            value={data?.avgResponseTime
              ? `${data.avgResponseTime}d`
              : "N/A"
            }
            sub="Days to hear back"
            color="bg-accent/10 text-accent"
            delay={0.3}
          />
          <KpiCard
            icon={Trophy}
            label="Offers Received"
            value={data?.offers || 0}
            sub={data?.offerRate
              ? `${data.offerRate}% offer rate`
              : "Keep applying!"
            }
            color="bg-yellow-500/10 text-yellow-400"
            delay={0.4}
          />
        </div>

        {/* Row 1 — Line chart + Donut */}
        <div className="grid lg:grid-cols-3 gap-6">

          {/* Applications over time */}
          <ChartCard
            title="Applications Over Time"
            subtitle={`Last ${range} days`}
            className="lg:col-span-2"
          >
            {data?.total === 0 ? <EmptyChart /> : (
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={chartData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#2a2a3a"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="date"
                    tick={{ fill: "#8888aa", fontSize: 10 }}
                    tickLine={false}
                    axisLine={false}
                    interval={range === "7" ? 0 : 4}
                  />
                  <YAxis
                    tick={{ fill: "#8888aa", fontSize: 10 }}
                    tickLine={false}
                    axisLine={false}
                    allowDecimals={false}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Line
                    type="monotone"
                    dataKey="applications"
                    stroke={COLORS.accent}
                    strokeWidth={2.5}
                    dot={false}
                    activeDot={{
                      r: 5,
                      fill: COLORS.accent,
                      strokeWidth: 0
                    }}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </ChartCard>

          {/* By Platform Donut */}
          <ChartCard
            title="By Platform"
            subtitle="Where you apply most"
          >
            {!data?.byPlatform?.length ? <EmptyChart /> : (
              <>
                <ResponsiveContainer width="100%" height={160}>
                  <PieChart>
                    <Pie
                      data={data.byPlatform}
                      cx="50%"
                      cy="50%"
                      innerRadius={45}
                      outerRadius={70}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {data.byPlatform.map((_, i) => (
                        <Cell
                          key={i}
                          fill={PIE_COLORS[i % PIE_COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>

                {/* Legend */}
                <div className="flex flex-col gap-1.5 mt-2">
                  {data.byPlatform.slice(0, 4).map((p, i) => (
                    <div key={i}
                      className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-2 h-2 rounded-full"
                          style={{
                            background: PIE_COLORS[i % PIE_COLORS.length]
                          }}
                        />
                        <span className="text-xs text-muted">
                          {p.name}
                        </span>
                      </div>
                      <span className="text-xs font-semibold">
                        {p.value}
                      </span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </ChartCard>
        </div>

        {/* Row 2 — Stage funnel + Day of week */}
        <div className="grid lg:grid-cols-2 gap-6">

          {/* Stage funnel */}
          <ChartCard
            title="Application Funnel"
            subtitle="Progress through stages"
          >
            {data?.total === 0 ? <EmptyChart /> : (
              <ResponsiveContainer width="100%" height={200}>
                <BarChart
                  data={data?.byStage}
                  layout="vertical"
                  margin={{ left: 10 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#2a2a3a"
                    horizontal={false}
                  />
                  <XAxis
                    type="number"
                    tick={{ fill: "#8888aa", fontSize: 10 }}
                    tickLine={false}
                    axisLine={false}
                    allowDecimals={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="stage"
                    tick={{ fill: "#8888aa", fontSize: 10 }}
                    tickLine={false}
                    axisLine={false}
                    width={65}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar
                    dataKey="count"
                    radius={[0, 6, 6, 0]}
                    maxBarSize={24}
                  >
                    {data?.byStage?.map((entry, i) => (
                      <Cell
                        key={i}
                        fill={STAGE_COLORS[entry.stage] || COLORS.accent}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </ChartCard>

          {/* Best days to apply */}
          <ChartCard
            title="Best Days to Apply"
            subtitle="Applications by day of week"
          >
            {data?.total === 0 ? <EmptyChart /> : (
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={data?.byDay}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#2a2a3a"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="day"
                    tick={{ fill: "#8888aa", fontSize: 10 }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    tick={{ fill: "#8888aa", fontSize: 10 }}
                    tickLine={false}
                    axisLine={false}
                    allowDecimals={false}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar
                    dataKey="count"
                    fill={COLORS.accent}
                    radius={[6, 6, 0, 0]}
                    maxBarSize={32}
                  />
                </BarChart>
              </ResponsiveContainer>
            )}
          </ChartCard>
        </div>

        {/* Row 3 — Resume performance */}
        {data?.byResume?.length > 0 && (
          <ChartCard
            title="Resume Performance"
            subtitle="Which resume version gets more responses"
          >
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={data.byResume}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#2a2a3a"
                  vertical={false}
                />
                <XAxis
                  dataKey="version"
                  tick={{ fill: "#8888aa", fontSize: 10 }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  tick={{ fill: "#8888aa", fontSize: 10 }}
                  tickLine={false}
                  axisLine={false}
                  allowDecimals={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  wrapperStyle={{ fontSize: "11px", color: "#8888aa" }}
                />
                <Bar
                  dataKey="total"
                  name="Total Sent"
                  fill={COLORS.accent}
                  radius={[4, 4, 0, 0]}
                  maxBarSize={40}
                />
                <Bar
                  dataKey="responses"
                  name="Responses"
                  fill={COLORS.accent3}
                  radius={[4, 4, 0, 0]}
                  maxBarSize={40}
                />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        )}

        {/* AI Insights */}
        <AIInsights data={data} />

      </div>
    </DashboardLayout>
  );
}