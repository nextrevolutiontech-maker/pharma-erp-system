import { useState } from "react";
import { Plus, Search, Eye, CheckCircle, XCircle, Clock, X, RotateCcw } from "lucide-react";

const initialReturns = [
  { id: "RTN-2024-0041", type: "sales-return", ref: "SO-2024-0876", party: "Apollo Pharmacy", medicine: "Paracetamol 500mg", qty: 50, reason: "Damaged packaging", amount: 750, date: "2024-06-10", status: "approved", processed: true },
  { id: "RTN-2024-0040", type: "purchase-return", ref: "PO-2024-0328", party: "PharmaCorp Ltd", medicine: "Amoxicillin 250mg", qty: 100, reason: "Near expiry on arrival", amount: 3000, date: "2024-06-09", status: "pending", processed: false },
  { id: "RTN-2024-0039", type: "sales-return", ref: "SO-2024-0869", party: "City Hospital", medicine: "Metformin 850mg", qty: 200, reason: "Wrong medicine dispatched", amount: 5000, date: "2024-06-08", status: "approved", processed: true },
  { id: "RTN-2024-0038", type: "damaged", ref: "INV-2024-0041", party: "Internal", medicine: "Insulin Regular 10ml", qty: 12, reason: "Cold chain break", amount: 2400, date: "2024-06-07", status: "write-off", processed: true },
  { id: "RTN-2024-0037", type: "purchase-return", ref: "PO-2024-0315", party: "MediGen Inc", medicine: "Omeprazole 20mg", qty: 80, reason: "Quality failure", amount: 1760, date: "2024-06-06", status: "pending", processed: false },
  { id: "RTN-2024-0036", type: "sales-return", ref: "SO-2024-0861", party: "Green Pharmacy", medicine: "Aspirin 75mg", qty: 30, reason: "Customer cancelled order", amount: 255, date: "2024-06-05", status: "rejected", processed: false },
];

const typeConfig: Record<string, { label: string; bg: string; color: string }> = {
  "sales-return": { label: "Sales Return", bg: "#eff6ff", color: "#2563eb" },
  "purchase-return": { label: "Purchase Return", bg: "#fff7ed", color: "#ea580c" },
  "damaged": { label: "Damaged/Write-off", bg: "#fef2f2", color: "#dc2626" },
};

const statusConfig: Record<string, { label: string; bg: string; color: string }> = {
  "pending": { label: "Pending", bg: "#fffbeb", color: "#d97706" },
  "approved": { label: "Approved", bg: "#f0fdf4", color: "#16a34a" },
  "rejected": { label: "Rejected", bg: "#fef2f2", color: "#dc2626" },
  "write-off": { label: "Written Off", bg: "#f5f3ff", color: "#7c3aed" },
};

export function ReturnsManagement() {
  const [returns, setReturns] = useState(initialReturns);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [viewItem, setViewItem] = useState<typeof initialReturns[0] | null>(null);
  const [showCreate, setShowCreate] = useState(false);

  const filtered = returns.filter((r) => {
    const q = search.toLowerCase();
    return (
      (typeFilter === "All" || r.type === typeFilter) &&
      (r.id.toLowerCase().includes(q) || r.party.toLowerCase().includes(q) || r.medicine.toLowerCase().includes(q))
    );
  });

  const handleApprove = (id: string) => {
    setReturns((prev) => prev.map((r) => r.id === id ? { ...r, status: "approved", processed: true } : r));
    setViewItem(null);
  };
  const handleReject = (id: string) => {
    setReturns((prev) => prev.map((r) => r.id === id ? { ...r, status: "rejected" } : r));
    setViewItem(null);
  };

  const totalReturnsValue = returns.reduce((s, r) => s + r.amount, 0);
  const pending = returns.filter((r) => r.status === "pending").length;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p style={{ fontSize: "13px", color: "#94a3b8" }}>{filtered.length} returns</p>
        <button onClick={() => setShowCreate(true)} className="flex items-center gap-2 px-4 py-2 rounded-lg" style={{ background: "#1d5fdb", color: "#ffffff", fontSize: "13px", fontWeight: 600 }}>
          <Plus className="w-4 h-4" />New Return
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Returns", value: returns.length, color: "#1d5fdb", bg: "#eff6ff" },
          { label: "Pending Approval", value: pending, color: "#d97706", bg: "#fffbeb" },
          { label: "Total Value", value: `$${totalReturnsValue.toLocaleString()}`, color: "#dc2626", bg: "#fef2f2" },
          { label: "Processed", value: returns.filter(r => r.processed).length, color: "#16a34a", bg: "#f0fdf4" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl p-4" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
            <div style={{ fontSize: "24px", fontWeight: 700, color: "#0f1c35" }}>{s.value}</div>
            <div style={{ fontSize: "12px", color: "#94a3b8", marginTop: "4px" }}>{s.label}</div>
            <div className="h-1 rounded-full mt-3" style={{ background: s.bg }}>
              <div className="h-full rounded-full w-2/3" style={{ background: s.color }} />
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl p-4 flex gap-3" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "#94a3b8" }} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search returns..." className="w-full pl-9 pr-4 py-2 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }} />
        </div>
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="px-3 py-2 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }}>
          <option value="All">All Types</option>
          {Object.entries(typeConfig).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
        </select>
      </div>

      <div className="rounded-xl overflow-hidden" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ background: "#f8fafc", borderBottom: "1px solid #f1f5f9" }}>
                {["Return ID", "Type", "Reference", "Party", "Medicine", "Qty", "Amount", "Reason", "Date", "Status", "Action"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left whitespace-nowrap" style={{ fontSize: "11px", fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => {
                const tc = typeConfig[r.type];
                const sc = statusConfig[r.status];
                return (
                  <tr key={r.id} className="hover:bg-gray-50 transition-colors" style={{ borderBottom: "1px solid #f8fafc" }}>
                    <td className="px-4 py-3.5" style={{ fontSize: "12px", fontFamily: "JetBrains Mono, monospace", color: "#1d5fdb", fontWeight: 600 }}>{r.id}</td>
                    <td className="px-4 py-3.5"><span className="px-2 py-1 rounded-md" style={{ background: tc.bg, color: tc.color, fontSize: "11px", fontWeight: 600, whiteSpace: "nowrap" }}>{tc.label}</span></td>
                    <td className="px-4 py-3.5" style={{ fontSize: "12px", fontFamily: "JetBrains Mono, monospace", color: "#64748b" }}>{r.ref}</td>
                    <td className="px-4 py-3.5" style={{ fontSize: "13px", color: "#0f1c35", whiteSpace: "nowrap" }}>{r.party}</td>
                    <td className="px-4 py-3.5" style={{ fontSize: "13px", color: "#374151", whiteSpace: "nowrap" }}>{r.medicine}</td>
                    <td className="px-4 py-3.5" style={{ fontSize: "13px", fontFamily: "JetBrains Mono, monospace", color: "#374151" }}>{r.qty}</td>
                    <td className="px-4 py-3.5" style={{ fontSize: "13px", fontWeight: 700, fontFamily: "JetBrains Mono, monospace", color: "#dc2626" }}>${r.amount.toLocaleString()}</td>
                    <td className="px-4 py-3.5" style={{ fontSize: "13px", color: "#64748b", maxWidth: "150px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.reason}</td>
                    <td className="px-4 py-3.5" style={{ fontSize: "13px", color: "#64748b" }}>{r.date}</td>
                    <td className="px-4 py-3.5"><span className="px-2 py-1 rounded-md" style={{ background: sc.bg, color: sc.color, fontSize: "11px", fontWeight: 600 }}>{sc.label}</span></td>
                    <td className="px-4 py-3.5">
                      <button onClick={() => setViewItem(r)} className="flex items-center gap-1 px-2.5 py-1.5 rounded-md hover:bg-blue-50" style={{ fontSize: "12px", color: "#1d5fdb", fontWeight: 500 }}>
                        <Eye className="w-3.5 h-3.5" />View
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {viewItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="rounded-2xl w-full max-w-md shadow-2xl" style={{ background: "#ffffff" }}>
            <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: "1px solid #f1f5f9" }}>
              <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#0f1c35" }}>Return Details</h2>
              <button onClick={() => setViewItem(null)} className="p-2 rounded-lg hover:bg-gray-100"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-3">
              <div className="p-4 rounded-xl flex items-center gap-3" style={{ background: "#eff6ff" }}>
                <RotateCcw className="w-6 h-6" style={{ color: "#1d5fdb" }} />
                <div>
                  <div style={{ fontSize: "14px", fontWeight: 700, color: "#1d5fdb", fontFamily: "JetBrains Mono, monospace" }}>{viewItem.id}</div>
                  <div style={{ fontSize: "13px", color: "#0f1c35", marginTop: "2px" }}>{typeConfig[viewItem.type].label}</div>
                </div>
              </div>
              {[
                { label: "Reference", value: viewItem.ref },
                { label: "Party", value: viewItem.party },
                { label: "Medicine", value: viewItem.medicine },
                { label: "Quantity", value: `${viewItem.qty} units` },
                { label: "Amount", value: `$${viewItem.amount.toLocaleString()}` },
                { label: "Reason", value: viewItem.reason },
                { label: "Date", value: viewItem.date },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between py-2" style={{ borderBottom: "1px solid #f8fafc" }}>
                  <span style={{ fontSize: "13px", color: "#94a3b8" }}>{row.label}</span>
                  <span style={{ fontSize: "13px", fontWeight: 600, color: "#0f1c35" }}>{row.value}</span>
                </div>
              ))}
              {viewItem.status === "pending" && (
                <div className="flex gap-3 pt-3">
                  <button onClick={() => handleReject(viewItem.id)} className="flex-1 py-2.5 rounded-lg flex items-center justify-center gap-2" style={{ background: "#fef2f2", color: "#dc2626", fontSize: "13px", fontWeight: 600 }}>
                    <XCircle className="w-4 h-4" />Reject
                  </button>
                  <button onClick={() => handleApprove(viewItem.id)} className="flex-1 py-2.5 rounded-lg flex items-center justify-center gap-2" style={{ background: "#1d5fdb", color: "#ffffff", fontSize: "13px", fontWeight: 600 }}>
                    <CheckCircle className="w-4 h-4" />Approve
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="rounded-2xl w-full max-w-md shadow-2xl" style={{ background: "#ffffff" }}>
            <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: "1px solid #f1f5f9" }}>
              <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#0f1c35" }}>New Return Request</h2>
              <button onClick={() => setShowCreate(false)} className="p-2 rounded-lg hover:bg-gray-100"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-4">
              {["Return Type", "Party Name", "Medicine", "Quantity", "Reason"].map((f) => (
                <div key={f}>
                  <label style={{ fontSize: "12px", fontWeight: 600, color: "#374151", display: "block", marginBottom: "6px" }}>{f}</label>
                  {f === "Return Type" ? (
                    <select className="w-full px-3 py-2.5 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }}>
                      {Object.entries(typeConfig).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                    </select>
                  ) : f === "Reason" ? (
                    <textarea rows={3} className="w-full px-3 py-2.5 rounded-lg outline-none resize-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }} />
                  ) : (
                    <input type={f === "Quantity" ? "number" : "text"} className="w-full px-3 py-2.5 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }} />
                  )}
                </div>
              ))}
            </div>
            <div className="flex gap-3 px-6 py-4" style={{ borderTop: "1px solid #f1f5f9" }}>
              <button onClick={() => setShowCreate(false)} className="flex-1 py-2.5 rounded-lg border" style={{ fontSize: "13px", color: "#64748b", border: "1px solid #e2e8f0" }}>Cancel</button>
              <button onClick={() => setShowCreate(false)} className="flex-1 py-2.5 rounded-lg" style={{ background: "#1d5fdb", color: "#ffffff", fontSize: "13px", fontWeight: 600 }}>Submit Return</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
