import { useState } from "react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from "recharts";
import { Download, Filter, TrendingUp, BarChart3, Package, Users } from "lucide-react";

const salesReportData = [
  { month: "Jan", sales: 620000, target: 600000 },
  { month: "Feb", sales: 710000, target: 650000 },
  { month: "Mar", sales: 680000, target: 700000 },
  { month: "Apr", sales: 820000, target: 720000 },
  { month: "May", sales: 760000, target: 750000 },
  { month: "Jun", sales: 890000, target: 800000 },
];

const purchaseReportData = [
  { month: "Jan", purchase: 380000 },
  { month: "Feb", purchase: 420000 },
  { month: "Mar", purchase: 400000 },
  { month: "Apr", purchase: 510000 },
  { month: "May", purchase: 460000 },
  { month: "Jun", purchase: 540000 },
];

const categoryData = [
  { name: "Antibiotics", value: 28, color: "#1d5fdb" },
  { name: "Analgesics", value: 22, color: "#0891b2" },
  { name: "Cardiac", value: 18, color: "#059669" },
  { name: "Diabetes", value: 15, color: "#d97706" },
  { name: "Respiratory", value: 10, color: "#7c3aed" },
  { name: "Others", value: 7, color: "#64748b" },
];

const topCustomers = [
  { name: "MedCare Distributors", revenue: 8420000, orders: 421, growth: "+24%" },
  { name: "Apollo Pharmacy", revenue: 3960000, orders: 198, growth: "+12%" },
  { name: "City Hospital", revenue: 2840000, orders: 284, growth: "+8%" },
  { name: "Sunrise Healthcare", revenue: 1420000, orders: 142, growth: "+31%" },
  { name: "Green Pharmacy", revenue: 1240000, orders: 156, growth: "+5%" },
];

const topSuppliers = [
  { name: "PharmaCorp Ltd", spend: 4280000, orders: 48, onTime: "96%" },
  { name: "Zenith Pharma", spend: 3560000, orders: 42, onTime: "98%" },
  { name: "MediGen Inc", spend: 2840000, orders: 36, onTime: "94%" },
  { name: "BioHealth Co", spend: 1920000, orders: 28, onTime: "91%" },
];

const reports = [
  { id: "sales", label: "Sales Report", icon: <TrendingUp className="w-5 h-5" />, color: "#1d5fdb", bg: "#eff6ff" },
  { id: "purchase", label: "Purchase Report", icon: <Package className="w-5 h-5" />, color: "#059669", bg: "#f0fdf4" },
  { id: "inventory", label: "Inventory Report", icon: <BarChart3 className="w-5 h-5" />, color: "#d97706", bg: "#fffbeb" },
  { id: "customer", label: "Customer Report", icon: <Users className="w-5 h-5" />, color: "#7c3aed", bg: "#f5f3ff" },
];

export function ReportsCenter() {
  const [activeReport, setActiveReport] = useState("sales");
  const [period, setPeriod] = useState("6m");

  return (
    <div className="space-y-5">
      {/* Report selector */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {reports.map((r) => (
          <button
            key={r.id}
            onClick={() => setActiveReport(r.id)}
            className="rounded-xl p-4 text-left transition-all hover:shadow-md"
            style={{ background: "#ffffff", border: `2px solid`, borderColor: activeReport === r.id ? r.color : "rgba(15,28,53,0.07)" }}
          >
            <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3" style={{ background: r.bg, color: r.color }}>{r.icon}</div>
            <div style={{ fontSize: "13px", fontWeight: 600, color: "#0f1c35" }}>{r.label}</div>
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="flex items-center justify-between p-4 rounded-xl" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
        <div style={{ fontSize: "15px", fontWeight: 700, color: "#0f1c35" }}>
          {reports.find(r => r.id === activeReport)?.label}
        </div>
        <div className="flex gap-3">
          <div className="flex rounded-lg overflow-hidden" style={{ border: "1px solid #e2e8f0" }}>
            {["3m", "6m", "12m"].map((p) => (
              <button key={p} onClick={() => setPeriod(p)} className="px-3 py-1.5 transition-colors" style={{ background: period === p ? "#1d5fdb" : "#ffffff", color: period === p ? "#ffffff" : "#64748b", fontSize: "12px", fontWeight: 500 }}>
                {p}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg border" style={{ fontSize: "13px", color: "#64748b", border: "1px solid #e2e8f0" }}>
            <Download className="w-4 h-4" />Export PDF
          </button>
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg border" style={{ fontSize: "13px", color: "#64748b", border: "1px solid #e2e8f0" }}>
            <Download className="w-4 h-4" />Export Excel
          </button>
        </div>
      </div>

      {activeReport === "sales" && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
            <div className="rounded-xl p-5" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
              <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#0f1c35", marginBottom: "4px" }}>Sales vs Target</h3>
              <p style={{ fontSize: "12px", color: "#94a3b8", marginBottom: "20px" }}>Monthly performance against targets</p>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={salesReportData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                  <Tooltip formatter={(v: number) => [`$${v.toLocaleString()}`, ""]} contentStyle={{ fontSize: 12, borderRadius: "8px" }} />
                  <Bar dataKey="sales" fill="#1d5fdb" radius={[4, 4, 0, 0]} name="Sales" />
                  <Bar dataKey="target" fill="#e2e8f0" radius={[4, 4, 0, 0]} name="Target" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="rounded-xl p-5" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
              <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#0f1c35", marginBottom: "4px" }}>Sales by Category</h3>
              <p style={{ fontSize: "12px", color: "#94a3b8", marginBottom: "20px" }}>Revenue distribution by medicine category</p>
              <div className="flex items-center gap-8">
                <ResponsiveContainer width={180} height={180}>
                  <PieChart>
                    <Pie data={categoryData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                      {categoryData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex-1 space-y-2">
                  {categoryData.map((item) => (
                    <div key={item.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                        <span style={{ fontSize: "12px", color: "#374151" }}>{item.name}</span>
                      </div>
                      <span style={{ fontSize: "12px", fontWeight: 600, color: "#0f1c35" }}>{item.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Top customers */}
          <div className="rounded-xl overflow-hidden" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
            <div className="px-5 py-4" style={{ borderBottom: "1px solid #f1f5f9" }}>
              <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#0f1c35" }}>Top Customers by Revenue</h3>
            </div>
            <table className="w-full">
              <thead><tr style={{ background: "#f8fafc" }}>{["Customer", "Revenue", "Orders", "Growth"].map(h => <th key={h} className="px-5 py-3 text-left" style={{ fontSize: "11px", fontWeight: 600, color: "#94a3b8", textTransform: "uppercase" }}>{h}</th>)}</tr></thead>
              <tbody>
                {topCustomers.map((c, i) => (
                  <tr key={i} className="hover:bg-gray-50" style={{ borderBottom: "1px solid #f8fafc" }}>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: "#eff6ff", fontSize: "11px", fontWeight: 700, color: "#1d5fdb" }}>{i + 1}</div>
                        <span style={{ fontSize: "13px", fontWeight: 600, color: "#0f1c35" }}>{c.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5" style={{ fontSize: "13px", fontWeight: 700, color: "#1d5fdb" }}>${(c.revenue / 1000000).toFixed(1)}M</td>
                    <td className="px-5 py-3.5" style={{ fontSize: "13px", color: "#374151" }}>{c.orders}</td>
                    <td className="px-5 py-3.5" style={{ fontSize: "13px", fontWeight: 600, color: "#16a34a" }}>{c.growth}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeReport === "purchase" && (
        <div className="space-y-5">
          <div className="rounded-xl p-5" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
            <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#0f1c35", marginBottom: "20px" }}>Monthly Purchase Cost</h3>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={purchaseReportData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="purchaseGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#059669" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                <Tooltip formatter={(v: number) => [`$${v.toLocaleString()}`, "Purchase"]} contentStyle={{ fontSize: 12, borderRadius: "8px" }} />
                <Area type="monotone" dataKey="purchase" stroke="#059669" strokeWidth={2} fill="url(#purchaseGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="rounded-xl overflow-hidden" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
            <div className="px-5 py-4" style={{ borderBottom: "1px solid #f1f5f9" }}>
              <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#0f1c35" }}>Supplier Performance</h3>
            </div>
            <table className="w-full">
              <thead><tr style={{ background: "#f8fafc" }}>{["Supplier", "Total Spend", "Orders", "On-Time Delivery"].map(h => <th key={h} className="px-5 py-3 text-left" style={{ fontSize: "11px", fontWeight: 600, color: "#94a3b8", textTransform: "uppercase" }}>{h}</th>)}</tr></thead>
              <tbody>
                {topSuppliers.map((s, i) => (
                  <tr key={i} className="hover:bg-gray-50" style={{ borderBottom: "1px solid #f8fafc" }}>
                    <td className="px-5 py-3.5" style={{ fontSize: "13px", fontWeight: 600, color: "#0f1c35" }}>{s.name}</td>
                    <td className="px-5 py-3.5" style={{ fontSize: "13px", fontWeight: 700, color: "#dc2626" }}>${(s.spend / 1000000).toFixed(1)}M</td>
                    <td className="px-5 py-3.5" style={{ fontSize: "13px", color: "#374151" }}>{s.orders}</td>
                    <td className="px-5 py-3.5"><span style={{ fontSize: "13px", fontWeight: 600, color: parseFloat(s.onTime) >= 95 ? "#16a34a" : "#d97706" }}>{s.onTime}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {(activeReport === "inventory" || activeReport === "customer") && (
        <div className="flex flex-col items-center justify-center py-20 rounded-xl" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
          <BarChart3 className="w-12 h-12 mb-4" style={{ color: "#94a3b8" }} />
          <div style={{ fontSize: "16px", fontWeight: 600, color: "#0f1c35" }}>Report Available</div>
          <p style={{ fontSize: "14px", color: "#94a3b8", marginTop: "8px", textAlign: "center", maxWidth: "320px" }}>
            Select date range and filters to generate the {reports.find(r => r.id === activeReport)?.label}.
          </p>
          <button className="mt-6 flex items-center gap-2 px-5 py-2.5 rounded-lg" style={{ background: "#1d5fdb", color: "#ffffff", fontSize: "13px", fontWeight: 600 }}>
            <Filter className="w-4 h-4" />Configure & Generate
          </button>
        </div>
      )}
    </div>
  );
}
