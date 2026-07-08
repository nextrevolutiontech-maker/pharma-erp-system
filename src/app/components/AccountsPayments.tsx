import { useState } from "react";
import { TrendingUp, TrendingDown, CreditCard, DollarSign, ArrowUpRight, ArrowDownRight, Plus, Search, Eye, X, CheckCircle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

const cashFlowData = [
  { month: "Jan", inflow: 620000, outflow: 380000 },
  { month: "Feb", inflow: 710000, outflow: 420000 },
  { month: "Mar", inflow: 680000, outflow: 400000 },
  { month: "Apr", inflow: 820000, outflow: 510000 },
  { month: "May", inflow: 760000, outflow: 460000 },
  { month: "Jun", inflow: 890000, outflow: 540000 },
];

const transactions = [
  { id: "TXN-2024-0284", date: "2024-06-11", type: "receipt", party: "City Hospital Pvt Ltd", ref: "SO-2024-0892", amount: 85196, mode: "Bank Transfer", status: "completed" },
  { id: "TXN-2024-0283", date: "2024-06-11", type: "payment", party: "PharmaCorp Ltd", ref: "PO-2024-0338", amount: 64664, mode: "NEFT", status: "completed" },
  { id: "TXN-2024-0282", date: "2024-06-10", type: "receipt", party: "Apollo Pharmacy", ref: "SO-2024-0889", amount: 61432, mode: "UPI", status: "completed" },
  { id: "TXN-2024-0281", date: "2024-06-10", type: "payment", party: "MediGen Inc", ref: "PO-2024-0340", amount: 105492, mode: "RTGS", status: "pending" },
  { id: "TXN-2024-0280", date: "2024-06-09", type: "receipt", party: "Sunrise Healthcare", ref: "SO-2024-0887", amount: 110306, mode: "Cheque", status: "completed" },
  { id: "TXN-2024-0279", date: "2024-06-09", type: "payment", party: "BioHealth Co", ref: "PO-2024-0339", amount: 265028, mode: "RTGS", status: "completed" },
];

const receivables = [
  { party: "MedCare Distributors", amount: 147600, dueDate: "2024-06-18", overdue: false },
  { party: "Green Pharmacy Chain", amount: 32180, dueDate: "2024-06-15", overdue: false },
  { party: "National Medical Store", amount: 28940, dueDate: "2024-06-05", overdue: true },
  { party: "City Hospital", amount: 48200, dueDate: "2024-06-20", overdue: false },
];

const payables = [
  { party: "PharmaCorp Ltd", amount: 142800, dueDate: "2024-06-17", overdue: false },
  { party: "BioHealth Co", amount: 224600, dueDate: "2024-06-13", overdue: true },
  { party: "MediGen Inc", amount: 89400, dueDate: "2024-06-19", overdue: false },
];

export function AccountsPayments() {
  const [activeTab, setActiveTab] = useState<"overview" | "receivables" | "payables" | "transactions">("overview");
  const [search, setSearch] = useState("");
  const [showPayment, setShowPayment] = useState(false);

  const tabs = [
    { key: "overview", label: "Overview" },
    { key: "receivables", label: "Receivables" },
    { key: "payables", label: "Payables" },
    { key: "transactions", label: "Transactions" },
  ] as const;

  const totalReceivable = receivables.reduce((s, r) => s + r.amount, 0);
  const totalPayable = payables.reduce((s, p) => s + p.amount, 0);
  const overdueReceivable = receivables.filter(r => r.overdue).reduce((s, r) => s + r.amount, 0);

  return (
    <div className="space-y-5">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Receivable", value: `$${(totalReceivable / 1000).toFixed(0)}K`, sub: "From customers", icon: <ArrowUpRight className="w-5 h-5" />, color: "#16a34a", bg: "#f0fdf4" },
          { label: "Total Payable", value: `$${(totalPayable / 1000).toFixed(0)}K`, sub: "To suppliers", icon: <ArrowDownRight className="w-5 h-5" />, color: "#dc2626", bg: "#fef2f2" },
          { label: "Overdue Amount", value: `$${overdueReceivable.toLocaleString()}`, sub: "Needs follow-up", icon: <TrendingDown className="w-5 h-5" />, color: "#d97706", bg: "#fffbeb" },
          { label: "Monthly Revenue", value: "$823,650", sub: "This month", icon: <TrendingUp className="w-5 h-5" />, color: "#1d5fdb", bg: "#eff6ff" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl p-4" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: s.bg, color: s.color }}>{s.icon}</div>
            </div>
            <div style={{ fontSize: "22px", fontWeight: 700, color: "#0f1c35", letterSpacing: "-0.02em" }}>{s.value}</div>
            <div style={{ fontSize: "12px", color: "#94a3b8", marginTop: "4px" }}>{s.label}</div>
            <div style={{ fontSize: "11px", color: s.color, marginTop: "2px" }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 rounded-xl w-fit" style={{ background: "#f8fafc", border: "1px solid #e2e8f0" }}>
        {tabs.map((tab) => (
          <button key={tab.key} onClick={() => setActiveTab(tab.key)} className="px-4 py-2 rounded-lg transition-all" style={{ background: activeTab === tab.key ? "#ffffff" : "transparent", color: activeTab === tab.key ? "#0f1c35" : "#64748b", fontSize: "13px", fontWeight: activeTab === tab.key ? 600 : 400, boxShadow: activeTab === tab.key ? "0 1px 3px rgba(0,0,0,0.1)" : "none" }}>
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "overview" && (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          <div className="rounded-xl p-5" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
            <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#0f1c35", marginBottom: "4px" }}>Cash Flow — Last 6 Months</h3>
            <p style={{ fontSize: "12px", color: "#94a3b8", marginBottom: "20px" }}>Inflow vs Outflow</p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={cashFlowData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                <Tooltip formatter={(v: number) => [`$${v.toLocaleString()}`, ""]} contentStyle={{ fontSize: 12, borderRadius: "8px" }} />
                <Bar dataKey="inflow" fill="#1d5fdb" radius={[4, 4, 0, 0]} name="Inflow" />
                <Bar dataKey="outflow" fill="#f1f5f9" radius={[4, 4, 0, 0]} name="Outflow" stroke="#e2e8f0" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="rounded-xl p-5" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
            <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#0f1c35", marginBottom: "16px" }}>Aging Summary</h3>
            {[
              { label: "0-30 days", receivable: 210000, payable: 142800, pct: 85 },
              { label: "31-60 days", receivable: 48200, payable: 89400, pct: 40 },
              { label: "61-90 days", receivable: 28940, payable: 0, pct: 15 },
              { label: "90+ days (Overdue)", receivable: 0, payable: 224600, pct: 5 },
            ].map((row) => (
              <div key={row.label} className="mb-4">
                <div className="flex items-center justify-between mb-1">
                  <span style={{ fontSize: "13px", color: "#374151", fontWeight: 500 }}>{row.label}</span>
                  <div className="flex gap-4">
                    <span style={{ fontSize: "12px", color: "#16a34a" }}>+${row.receivable.toLocaleString()}</span>
                    <span style={{ fontSize: "12px", color: "#dc2626" }}>-${row.payable.toLocaleString()}</span>
                  </div>
                </div>
                <div className="h-1.5 rounded-full" style={{ background: "#f1f5f9" }}>
                  <div className="h-full rounded-full" style={{ width: `${row.pct}%`, background: "#1d5fdb" }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "receivables" && (
        <div className="rounded-xl overflow-hidden" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
          <div className="flex items-center justify-between p-4" style={{ borderBottom: "1px solid #f1f5f9" }}>
            <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#0f1c35" }}>Accounts Receivable</h3>
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ background: "#1d5fdb", color: "#ffffff", fontSize: "13px", fontWeight: 600 }}>
              <Plus className="w-4 h-4" />Send Reminder
            </button>
          </div>
          <table className="w-full">
            <thead>
              <tr style={{ background: "#f8fafc" }}>
                {["Customer", "Amount Due", "Due Date", "Status", "Action"].map(h => (
                  <th key={h} className="px-5 py-3 text-left" style={{ fontSize: "11px", fontWeight: 600, color: "#94a3b8", textTransform: "uppercase" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {receivables.map((r, i) => (
                <tr key={i} className="hover:bg-gray-50" style={{ borderBottom: "1px solid #f8fafc" }}>
                  <td className="px-5 py-3.5" style={{ fontSize: "13px", fontWeight: 600, color: "#0f1c35" }}>{r.party}</td>
                  <td className="px-5 py-3.5" style={{ fontSize: "13px", fontWeight: 700, color: "#16a34a", fontFamily: "JetBrains Mono, monospace" }}>${r.amount.toLocaleString()}</td>
                  <td className="px-5 py-3.5" style={{ fontSize: "13px", color: r.overdue ? "#dc2626" : "#64748b" }}>{r.dueDate}</td>
                  <td className="px-5 py-3.5"><span className="px-2 py-1 rounded-md" style={{ background: r.overdue ? "#fef2f2" : "#f0fdf4", color: r.overdue ? "#dc2626" : "#16a34a", fontSize: "11px", fontWeight: 600 }}>{r.overdue ? "Overdue" : "Current"}</span></td>
                  <td className="px-5 py-3.5">
                    <button className="px-3 py-1.5 rounded-lg" style={{ background: "#eff6ff", color: "#1d5fdb", fontSize: "12px", fontWeight: 600 }}>Collect</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "payables" && (
        <div className="rounded-xl overflow-hidden" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
          <div className="flex items-center justify-between p-4" style={{ borderBottom: "1px solid #f1f5f9" }}>
            <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#0f1c35" }}>Accounts Payable</h3>
            <button onClick={() => setShowPayment(true)} className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ background: "#1d5fdb", color: "#ffffff", fontSize: "13px", fontWeight: 600 }}>
              <Plus className="w-4 h-4" />Record Payment
            </button>
          </div>
          <table className="w-full">
            <thead>
              <tr style={{ background: "#f8fafc" }}>
                {["Supplier", "Amount Due", "Due Date", "Status", "Action"].map(h => (
                  <th key={h} className="px-5 py-3 text-left" style={{ fontSize: "11px", fontWeight: 600, color: "#94a3b8", textTransform: "uppercase" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {payables.map((p, i) => (
                <tr key={i} className="hover:bg-gray-50" style={{ borderBottom: "1px solid #f8fafc" }}>
                  <td className="px-5 py-3.5" style={{ fontSize: "13px", fontWeight: 600, color: "#0f1c35" }}>{p.party}</td>
                  <td className="px-5 py-3.5" style={{ fontSize: "13px", fontWeight: 700, color: "#dc2626", fontFamily: "JetBrains Mono, monospace" }}>${p.amount.toLocaleString()}</td>
                  <td className="px-5 py-3.5" style={{ fontSize: "13px", color: p.overdue ? "#dc2626" : "#64748b" }}>{p.dueDate}</td>
                  <td className="px-5 py-3.5"><span className="px-2 py-1 rounded-md" style={{ background: p.overdue ? "#fef2f2" : "#f0fdf4", color: p.overdue ? "#dc2626" : "#16a34a", fontSize: "11px", fontWeight: 600 }}>{p.overdue ? "Overdue" : "Current"}</span></td>
                  <td className="px-5 py-3.5">
                    <button className="px-3 py-1.5 rounded-lg" style={{ background: "#f0fdf4", color: "#16a34a", fontSize: "12px", fontWeight: 600 }}>Pay Now</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "transactions" && (
        <div className="rounded-xl overflow-hidden" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
          <div className="p-4" style={{ borderBottom: "1px solid #f1f5f9" }}>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "#94a3b8" }} />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search transactions..." className="w-full pl-9 pr-4 py-2 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }} />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ background: "#f8fafc" }}>
                  {["Txn ID", "Date", "Type", "Party", "Reference", "Amount", "Mode", "Status"].map(h => (
                    <th key={h} className="px-4 py-3 text-left whitespace-nowrap" style={{ fontSize: "11px", fontWeight: 600, color: "#94a3b8", textTransform: "uppercase" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {transactions.filter(t => t.party.toLowerCase().includes(search.toLowerCase()) || t.id.toLowerCase().includes(search.toLowerCase())).map((t) => (
                  <tr key={t.id} className="hover:bg-gray-50" style={{ borderBottom: "1px solid #f8fafc" }}>
                    <td className="px-4 py-3.5" style={{ fontSize: "12px", fontFamily: "JetBrains Mono, monospace", color: "#1d5fdb", fontWeight: 600 }}>{t.id}</td>
                    <td className="px-4 py-3.5" style={{ fontSize: "13px", color: "#64748b" }}>{t.date}</td>
                    <td className="px-4 py-3.5">
                      <span className="flex items-center gap-1 w-fit" style={{ fontSize: "12px", fontWeight: 600, color: t.type === "receipt" ? "#16a34a" : "#dc2626" }}>
                        {t.type === "receipt" ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                        {t.type === "receipt" ? "Receipt" : "Payment"}
                      </span>
                    </td>
                    <td className="px-4 py-3.5" style={{ fontSize: "13px", color: "#0f1c35", whiteSpace: "nowrap" }}>{t.party}</td>
                    <td className="px-4 py-3.5" style={{ fontSize: "12px", fontFamily: "JetBrains Mono, monospace", color: "#64748b" }}>{t.ref}</td>
                    <td className="px-4 py-3.5" style={{ fontSize: "13px", fontWeight: 700, fontFamily: "JetBrains Mono, monospace", color: t.type === "receipt" ? "#16a34a" : "#dc2626" }}>
                      {t.type === "receipt" ? "+" : "-"}${t.amount.toLocaleString()}
                    </td>
                    <td className="px-4 py-3.5" style={{ fontSize: "13px", color: "#64748b" }}>{t.mode}</td>
                    <td className="px-4 py-3.5"><span className="px-2 py-1 rounded-md" style={{ background: t.status === "completed" ? "#f0fdf4" : "#fffbeb", color: t.status === "completed" ? "#16a34a" : "#d97706", fontSize: "11px", fontWeight: 600 }}>{t.status === "completed" ? "Completed" : "Pending"}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {showPayment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="rounded-2xl w-full max-w-md shadow-2xl" style={{ background: "#ffffff" }}>
            <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: "1px solid #f1f5f9" }}>
              <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#0f1c35" }}>Record Payment</h2>
              <button onClick={() => setShowPayment(false)} className="p-2 rounded-lg hover:bg-gray-100"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-4">
              {["Supplier", "Reference PO", "Amount", "Payment Mode", "Payment Date"].map((f) => (
                <div key={f}>
                  <label style={{ fontSize: "12px", fontWeight: 600, color: "#374151", display: "block", marginBottom: "6px" }}>{f}</label>
                  {f === "Payment Mode" ? (
                    <select className="w-full px-3 py-2.5 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }}>
                      {["Bank Transfer", "NEFT", "RTGS", "UPI", "Cheque", "Cash"].map(m => <option key={m}>{m}</option>)}
                    </select>
                  ) : (
                    <input type={f.includes("Date") ? "date" : f === "Amount" ? "number" : "text"} className="w-full px-3 py-2.5 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }} />
                  )}
                </div>
              ))}
            </div>
            <div className="flex gap-3 px-6 py-4" style={{ borderTop: "1px solid #f1f5f9" }}>
              <button onClick={() => setShowPayment(false)} className="flex-1 py-2.5 rounded-lg border" style={{ fontSize: "13px", color: "#64748b", border: "1px solid #e2e8f0" }}>Cancel</button>
              <button onClick={() => setShowPayment(false)} className="flex-1 py-2.5 rounded-lg flex items-center justify-center gap-2" style={{ background: "#1d5fdb", color: "#ffffff", fontSize: "13px", fontWeight: 600 }}>
                <CheckCircle className="w-4 h-4" />Record Payment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
