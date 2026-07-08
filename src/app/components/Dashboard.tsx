import { useState } from "react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell
} from "recharts";
import {
  TrendingUp, TrendingDown, Package, Users, Pill, ClipboardList,
  CreditCard, AlertTriangle, DollarSign, ShoppingCart, ArrowUpRight,
  ArrowDownRight, Activity, Clock, CheckCircle, XCircle, Eye
} from "lucide-react";

const revenueData = [
  { month: "Jan", revenue: 620000, purchase: 380000, profit: 240000 },
  { month: "Feb", revenue: 710000, purchase: 420000, profit: 290000 },
  { month: "Mar", revenue: 680000, purchase: 400000, profit: 280000 },
  { month: "Apr", revenue: 820000, purchase: 510000, profit: 310000 },
  { month: "May", revenue: 760000, purchase: 460000, profit: 300000 },
  { month: "Jun", revenue: 890000, purchase: 540000, profit: 350000 },
  { month: "Jul", revenue: 940000, purchase: 570000, profit: 370000 },
  { month: "Aug", revenue: 870000, purchase: 520000, profit: 350000 },
  { month: "Sep", revenue: 980000, purchase: 590000, profit: 390000 },
  { month: "Oct", revenue: 1020000, purchase: 610000, profit: 410000 },
  { month: "Nov", revenue: 1100000, purchase: 660000, profit: 440000 },
  { month: "Dec", revenue: 1240000, purchase: 740000, profit: 500000 },
];

const topMedicines = [
  { name: "Paracetamol 500mg", brand: "Tylenol", sold: 12400, revenue: 186000, stock: 8240, trend: "+12%" },
  { name: "Amoxicillin 250mg", brand: "Amoxil", sold: 8900, revenue: 267000, stock: 3410, trend: "+8%" },
  { name: "Metformin 850mg", brand: "Glucophage", sold: 7600, revenue: 228000, stock: 5820, trend: "+15%" },
  { name: "Omeprazole 20mg", brand: "Prilosec", sold: 6800, revenue: 204000, stock: 4230, trend: "+5%" },
  { name: "Atorvastatin 10mg", brand: "Lipitor", sold: 5400, revenue: 270000, stock: 2940, trend: "+18%" },
];

const recentOrders = [
  { id: "SO-2024-0892", customer: "City Hospital Pvt Ltd", amount: 84320, status: "delivered", date: "Today 14:22", items: 12 },
  { id: "SO-2024-0891", customer: "Green Pharmacy Chain", amount: 32180, status: "processing", date: "Today 11:45", items: 7 },
  { id: "SO-2024-0890", customer: "MedCare Distributors", amount: 147600, status: "pending", date: "Today 09:30", items: 24 },
  { id: "SO-2024-0889", customer: "Apollo Pharmacy", amount: 61200, status: "delivered", date: "Yesterday", items: 9 },
  { id: "SO-2024-0888", customer: "National Medical Store", amount: 28940, status: "cancelled", date: "Yesterday", items: 5 },
];

const activities = [
  { type: "purchase", msg: "GRN-0284 received from PharmaCorp Ltd", time: "5 min ago", icon: <Package className="w-4 h-4" /> },
  { type: "sale", msg: "SO-2024-0892 delivered to City Hospital", time: "22 min ago", icon: <CheckCircle className="w-4 h-4" /> },
  { type: "alert", msg: "Aspirin 75mg – stock below reorder level", time: "1 hr ago", icon: <AlertTriangle className="w-4 h-4" /> },
  { type: "payment", msg: "Payment received: ₹48,200 from Green Pharmacy", time: "2 hr ago", icon: <DollarSign className="w-4 h-4" /> },
  { type: "purchase", msg: "PO-2024-0341 approved by Manager", time: "3 hr ago", icon: <ClipboardList className="w-4 h-4" /> },
  { type: "alert", msg: "Batch B-2024-0189 expiring in 28 days", time: "4 hr ago", icon: <AlertTriangle className="w-4 h-4" /> },
];

const inventoryBreakdown = [
  { name: "Antibiotics", value: 28, color: "#1d5fdb" },
  { name: "Analgesics", value: 22, color: "#0891b2" },
  { name: "Cardiac", value: 18, color: "#059669" },
  { name: "Diabetes", value: 15, color: "#d97706" },
  { name: "Others", value: 17, color: "#7c3aed" },
];

const kpis = [
  { label: "Total Revenue", value: "$4,285,340", change: "+18.4%", up: true, icon: <DollarSign className="w-5 h-5" />, sub: "All time" },
  { label: "Today's Revenue", value: "$38,420", change: "+12.1%", up: true, icon: <TrendingUp className="w-5 h-5" />, sub: "vs yesterday" },
  { label: "Monthly Revenue", value: "$823,650", change: "+7.3%", up: true, icon: <Activity className="w-5 h-5" />, sub: "This month" },
  { label: "Net Profit", value: "$241,780", change: "+9.8%", up: true, icon: <TrendingUp className="w-5 h-5" />, sub: "This month" },
  { label: "Inventory Value", value: "$1,842,390", change: "-2.1%", up: false, icon: <Package className="w-5 h-5" />, sub: "Current stock" },
  { label: "Active Customers", value: "1,247", change: "+34", up: true, icon: <Users className="w-5 h-5" />, sub: "Total accounts" },
  { label: "Total Medicines", value: "3,892", change: "+127", up: true, icon: <Pill className="w-5 h-5" />, sub: "SKUs tracked" },
  { label: "Pending Orders", value: "84", change: "-12", up: true, icon: <ClipboardList className="w-5 h-5" />, sub: "Awaiting action" },
  { label: "Outstanding Payments", value: "$328,950", change: "+$41,200", up: false, icon: <CreditCard className="w-5 h-5" />, sub: "Receivable" },
];

const statusBadge = (status: string) => {
  const map: Record<string, { bg: string; color: string; label: string }> = {
    delivered: { bg: "#f0fdf4", color: "#16a34a", label: "Delivered" },
    processing: { bg: "#eff6ff", color: "#2563eb", label: "Processing" },
    pending: { bg: "#fffbeb", color: "#d97706", label: "Pending" },
    cancelled: { bg: "#fef2f2", color: "#dc2626", label: "Cancelled" },
  };
  const s = map[status] || { bg: "#f8fafc", color: "#64748b", label: status };
  return (
    <span className="px-2 py-1 rounded-md" style={{ background: s.bg, color: s.color, fontSize: "11px", fontWeight: 600 }}>
      {s.label}
    </span>
  );
};

export function Dashboard() {
  const [chartPeriod, setChartPeriod] = useState<"6m" | "12m">("12m");
  const data = chartPeriod === "12m" ? revenueData : revenueData.slice(6);

  return (
    <div className="space-y-6">
      {/* KPI Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="rounded-xl p-4" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
            <div className="flex items-start justify-between mb-3">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "#eff6ff", color: "#1d5fdb" }}>
                {kpi.icon}
              </div>
              <span className="flex items-center gap-1" style={{ fontSize: "12px", fontWeight: 600, color: kpi.up ? "#16a34a" : "#dc2626" }}>
                {kpi.up ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                {kpi.change}
              </span>
            </div>
            <div style={{ fontSize: "20px", fontWeight: 700, color: "#0f1c35", letterSpacing: "-0.02em", lineHeight: 1.2 }}>{kpi.value}</div>
            <div style={{ fontSize: "12px", color: "#64748b", marginTop: "4px" }}>{kpi.label}</div>
            <div style={{ fontSize: "11px", color: "#94a3b8", marginTop: "2px" }}>{kpi.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="xl:col-span-2 rounded-xl p-5" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#0f1c35" }}>Revenue & Profit Trends</h3>
              <p style={{ fontSize: "12px", color: "#94a3b8", marginTop: "2px" }}>Monthly revenue, purchase cost and net profit</p>
            </div>
            <div className="flex rounded-lg overflow-hidden" style={{ border: "1px solid #e2e8f0" }}>
              {(["6m", "12m"] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => setChartPeriod(p)}
                  className="px-3 py-1.5 transition-colors"
                  style={{ background: chartPeriod === p ? "#1d5fdb" : "#ffffff", color: chartPeriod === p ? "#ffffff" : "#64748b", fontSize: "12px", fontWeight: 500 }}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1d5fdb" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#1d5fdb" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="profGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#059669" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip formatter={(v: number) => [`$${v.toLocaleString()}`, ""]} contentStyle={{ fontSize: 12, border: "1px solid #e2e8f0", borderRadius: "8px" }} />
              <Area type="monotone" dataKey="revenue" stroke="#1d5fdb" strokeWidth={2} fill="url(#revGrad)" name="Revenue" />
              <Area type="monotone" dataKey="profit" stroke="#059669" strokeWidth={2} fill="url(#profGrad)" name="Profit" />
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex gap-6 mt-3">
            {[{ color: "#1d5fdb", label: "Revenue" }, { color: "#059669", label: "Profit" }, { color: "#94a3b8", label: "Purchase" }].map((l) => (
              <div key={l.label} className="flex items-center gap-1.5">
                <div className="w-3 h-1.5 rounded-full" style={{ background: l.color }} />
                <span style={{ fontSize: "12px", color: "#94a3b8" }}>{l.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Inventory Breakdown */}
        <div className="rounded-xl p-5" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
          <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#0f1c35", marginBottom: "4px" }}>Inventory by Category</h3>
          <p style={{ fontSize: "12px", color: "#94a3b8", marginBottom: "20px" }}>Stock distribution</p>
          <div className="flex justify-center mb-5">
            <ResponsiveContainer width={180} height={180}>
              <PieChart>
                <Pie data={inventoryBreakdown} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                  {inventoryBreakdown.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2.5">
            {inventoryBreakdown.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: item.color }} />
                  <span style={{ fontSize: "13px", color: "#374151" }}>{item.name}</span>
                </div>
                <span style={{ fontSize: "13px", fontWeight: 600, color: "#0f1c35" }}>{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Top Medicines */}
        <div className="xl:col-span-2 rounded-xl" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
          <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: "1px solid #f1f5f9" }}>
            <div>
              <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#0f1c35" }}>Top Selling Medicines</h3>
              <p style={{ fontSize: "12px", color: "#94a3b8", marginTop: "2px" }}>By revenue this month</p>
            </div>
            <button className="px-3 py-1.5 rounded-lg transition-colors hover:bg-gray-50" style={{ fontSize: "12px", color: "#1d5fdb", fontWeight: 500, border: "1px solid #e2e8f0" }}>
              View All
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: "1px solid #f8fafc" }}>
                  {["Medicine", "Brand", "Units Sold", "Revenue", "Stock", "Trend"].map((h) => (
                    <th key={h} className="px-5 py-3 text-left" style={{ fontSize: "11px", fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {topMedicines.map((med, i) => (
                  <tr key={i} className="hover:bg-gray-50 transition-colors" style={{ borderBottom: "1px solid #f8fafc" }}>
                    <td className="px-5 py-3.5" style={{ fontSize: "13px", fontWeight: 600, color: "#0f1c35" }}>{med.name}</td>
                    <td className="px-5 py-3.5" style={{ fontSize: "13px", color: "#64748b" }}>{med.brand}</td>
                    <td className="px-5 py-3.5" style={{ fontSize: "13px", color: "#374151", fontFamily: "JetBrains Mono, monospace" }}>{med.sold.toLocaleString()}</td>
                    <td className="px-5 py-3.5" style={{ fontSize: "13px", fontWeight: 600, color: "#059669", fontFamily: "JetBrains Mono, monospace" }}>${med.revenue.toLocaleString()}</td>
                    <td className="px-5 py-3.5" style={{ fontSize: "13px", color: med.stock < 3000 ? "#d97706" : "#374151", fontFamily: "JetBrains Mono, monospace" }}>{med.stock.toLocaleString()}</td>
                    <td className="px-5 py-3.5" style={{ fontSize: "12px", fontWeight: 600, color: "#16a34a" }}>{med.trend}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity Feed */}
        <div className="rounded-xl" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
          <div className="px-5 py-4" style={{ borderBottom: "1px solid #f1f5f9" }}>
            <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#0f1c35" }}>Recent Activity</h3>
            <p style={{ fontSize: "12px", color: "#94a3b8", marginTop: "2px" }}>Live system events</p>
          </div>
          <div className="p-4 space-y-3">
            {activities.map((act, i) => (
              <div key={i} className="flex gap-3">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{
                    background: act.type === "alert" ? "#fef2f2" : act.type === "payment" ? "#f0fdf4" : "#eff6ff",
                    color: act.type === "alert" ? "#dc2626" : act.type === "payment" ? "#16a34a" : "#1d5fdb",
                  }}
                >
                  {act.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p style={{ fontSize: "12px", color: "#374151", lineHeight: 1.5 }}>{act.msg}</p>
                  <p style={{ fontSize: "11px", color: "#94a3b8", marginTop: "2px" }}>{act.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="rounded-xl" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
        <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: "1px solid #f1f5f9" }}>
          <div>
            <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#0f1c35" }}>Recent Orders</h3>
            <p style={{ fontSize: "12px", color: "#94a3b8", marginTop: "2px" }}>Latest sales transactions</p>
          </div>
          <button className="px-3 py-1.5 rounded-lg hover:bg-gray-50" style={{ fontSize: "12px", color: "#1d5fdb", fontWeight: 500, border: "1px solid #e2e8f0" }}>
            View All Orders
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: "1px solid #f8fafc" }}>
                {["Order ID", "Customer", "Items", "Amount", "Date", "Status", "Action"].map((h) => (
                  <th key={h} className="px-5 py-3 text-left" style={{ fontSize: "11px", fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors" style={{ borderBottom: "1px solid #f8fafc" }}>
                  <td className="px-5 py-3.5" style={{ fontSize: "13px", fontWeight: 600, color: "#1d5fdb", fontFamily: "JetBrains Mono, monospace" }}>{order.id}</td>
                  <td className="px-5 py-3.5" style={{ fontSize: "13px", color: "#0f1c35" }}>{order.customer}</td>
                  <td className="px-5 py-3.5" style={{ fontSize: "13px", color: "#64748b" }}>{order.items} items</td>
                  <td className="px-5 py-3.5" style={{ fontSize: "13px", fontWeight: 700, color: "#0f1c35" }}>${order.amount.toLocaleString()}</td>
                  <td className="px-5 py-3.5" style={{ fontSize: "13px", color: "#64748b" }}>{order.date}</td>
                  <td className="px-5 py-3.5">{statusBadge(order.status)}</td>
                  <td className="px-5 py-3.5">
                    <button className="flex items-center gap-1 hover:text-blue-700 transition-colors" style={{ fontSize: "12px", color: "#1d5fdb", fontWeight: 500 }}>
                      <Eye className="w-3.5 h-3.5" />View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
