import { useState } from "react";
import { Search, Plus, Eye, Edit2, X, AlertTriangle, CheckCircle, Clock, Package } from "lucide-react";

const initialBatches = [
  { id: "B-2024-0001", medicine: "Paracetamol 500mg", mfgDate: "2024-01-15", expDate: "2026-01-14", qty: 5000, remaining: 3240, warehouse: "Main Warehouse", status: "active", supplier: "PharmaCorp Ltd" },
  { id: "B-2024-0002", medicine: "Amoxicillin 250mg", mfgDate: "2024-02-10", expDate: "2025-02-09", qty: 2000, remaining: 1410, warehouse: "Cold Storage", status: "expiring-soon", supplier: "MediGen Inc" },
  { id: "B-2024-0003", medicine: "Metformin 850mg", mfgDate: "2023-12-01", expDate: "2025-11-30", qty: 3000, remaining: 2820, warehouse: "Main Warehouse", status: "active", supplier: "BioHealth Co" },
  { id: "B-2024-0004", medicine: "Omeprazole 20mg", mfgDate: "2024-03-15", expDate: "2026-03-14", qty: 1500, remaining: 1230, warehouse: "Branch Store", status: "active", supplier: "Zenith Pharma" },
  { id: "B-2024-0005", medicine: "Aspirin 75mg", mfgDate: "2023-08-20", expDate: "2024-08-19", qty: 800, remaining: 540, warehouse: "Main Warehouse", status: "expired", supplier: "PharmaCorp Ltd" },
  { id: "B-2024-0006", medicine: "Atorvastatin 10mg", mfgDate: "2024-04-01", expDate: "2026-03-31", qty: 2500, remaining: 1940, warehouse: "Cold Storage", status: "active", supplier: "CurePlus Labs" },
  { id: "B-2024-0007", medicine: "Ibuprofen 400mg", mfgDate: "2024-01-20", expDate: "2026-01-19", qty: 4000, remaining: 3800, warehouse: "Main Warehouse", status: "active", supplier: "MediGen Inc" },
  { id: "B-2024-0008", medicine: "Ciprofloxacin 500mg", mfgDate: "2024-03-01", expDate: "2025-03-28", qty: 1200, remaining: 890, warehouse: "Branch Store", status: "expiring-soon", supplier: "BioHealth Co" },
];

const warehouses = ["All", "Main Warehouse", "Cold Storage", "Branch Store"];
const statusFilters = ["All", "active", "expiring-soon", "expired"];

const daysUntilExpiry = (expDate: string) => {
  const diff = new Date(expDate).getTime() - Date.now();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
};

const StatusBadge = ({ status }: { status: string }) => {
  const map: Record<string, { bg: string; color: string; label: string; icon: React.ReactNode }> = {
    "active": { bg: "#f0fdf4", color: "#16a34a", label: "Active", icon: <CheckCircle className="w-3 h-3" /> },
    "expiring-soon": { bg: "#fffbeb", color: "#d97706", label: "Expiring Soon", icon: <AlertTriangle className="w-3 h-3" /> },
    "expired": { bg: "#fef2f2", color: "#dc2626", label: "Expired", icon: <X className="w-3 h-3" /> },
  };
  const s = map[status] || map.active;
  return (
    <span className="flex items-center gap-1 px-2 py-1 rounded-md w-fit" style={{ background: s.bg, color: s.color, fontSize: "11px", fontWeight: 600 }}>
      {s.icon}{s.label}
    </span>
  );
};

export function BatchManagement() {
  const [batches, setBatches] = useState(initialBatches);
  const [search, setSearch] = useState("");
  const [warehouse, setWarehouse] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [viewItem, setViewItem] = useState<typeof initialBatches[0] | null>(null);

  const filtered = batches.filter((b) => {
    const q = search.toLowerCase();
    return (
      (warehouse === "All" || b.warehouse === warehouse) &&
      (statusFilter === "All" || b.status === statusFilter) &&
      (b.id.toLowerCase().includes(q) || b.medicine.toLowerCase().includes(q) || b.supplier.toLowerCase().includes(q))
    );
  });

  const stats = [
    { label: "Total Batches", value: batches.length, icon: <Package className="w-5 h-5" />, color: "#1d5fdb", bg: "#eff6ff" },
    { label: "Active Batches", value: batches.filter(b => b.status === "active").length, icon: <CheckCircle className="w-5 h-5" />, color: "#16a34a", bg: "#f0fdf4" },
    { label: "Expiring Soon", value: batches.filter(b => b.status === "expiring-soon").length, icon: <Clock className="w-5 h-5" />, color: "#d97706", bg: "#fffbeb" },
    { label: "Expired", value: batches.filter(b => b.status === "expired").length, icon: <AlertTriangle className="w-5 h-5" />, color: "#dc2626", bg: "#fef2f2" },
  ];

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p style={{ fontSize: "13px", color: "#94a3b8" }}>{filtered.length} batches tracked</p>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2 rounded-lg" style={{ background: "#1d5fdb", color: "#ffffff", fontSize: "13px", fontWeight: 600 }}>
          <Plus className="w-4 h-4" />New Batch
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl p-4 flex items-center gap-3" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: s.bg, color: s.color }}>{s.icon}</div>
            <div>
              <div style={{ fontSize: "22px", fontWeight: 700, color: "#0f1c35", letterSpacing: "-0.02em" }}>{s.value}</div>
              <div style={{ fontSize: "12px", color: "#94a3b8" }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl p-4 flex flex-col sm:flex-row gap-3" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "#94a3b8" }} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search batches..." className="w-full pl-9 pr-4 py-2 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }} />
        </div>
        <select value={warehouse} onChange={(e) => setWarehouse(e.target.value)} className="px-3 py-2 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px", color: "#374151" }}>
          {warehouses.map((w) => <option key={w} value={w}>{w}</option>)}
        </select>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px", color: "#374151" }}>
          {statusFilters.map((s) => <option key={s} value={s}>{s === "All" ? "All Status" : s}</option>)}
        </select>
      </div>

      <div className="rounded-xl overflow-hidden" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ background: "#f8fafc", borderBottom: "1px solid #f1f5f9" }}>
                {["Batch ID", "Medicine", "Mfg. Date", "Exp. Date", "Days Left", "Qty", "Remaining", "Warehouse", "Supplier", "Status", "Action"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left whitespace-nowrap" style={{ fontSize: "11px", fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => {
                const days = daysUntilExpiry(b.expDate);
                return (
                  <tr key={b.id} className="hover:bg-gray-50 transition-colors" style={{ borderBottom: "1px solid #f8fafc" }}>
                    <td className="px-4 py-3.5" style={{ fontSize: "12px", fontFamily: "JetBrains Mono, monospace", color: "#1d5fdb", fontWeight: 600 }}>{b.id}</td>
                    <td className="px-4 py-3.5" style={{ fontSize: "13px", fontWeight: 600, color: "#0f1c35", whiteSpace: "nowrap" }}>{b.medicine}</td>
                    <td className="px-4 py-3.5" style={{ fontSize: "12px", color: "#64748b", fontFamily: "JetBrains Mono, monospace" }}>{b.mfgDate}</td>
                    <td className="px-4 py-3.5" style={{ fontSize: "12px", color: "#64748b", fontFamily: "JetBrains Mono, monospace" }}>{b.expDate}</td>
                    <td className="px-4 py-3.5" style={{ fontSize: "13px", fontWeight: 700, color: days < 0 ? "#dc2626" : days < 90 ? "#d97706" : "#16a34a", fontFamily: "JetBrains Mono, monospace" }}>
                      {days < 0 ? "Expired" : `${days}d`}
                    </td>
                    <td className="px-4 py-3.5" style={{ fontSize: "13px", color: "#374151", fontFamily: "JetBrains Mono, monospace" }}>{b.qty.toLocaleString()}</td>
                    <td className="px-4 py-3.5">
                      <div>
                        <div style={{ fontSize: "13px", fontWeight: 600, color: "#0f1c35", fontFamily: "JetBrains Mono, monospace" }}>{b.remaining.toLocaleString()}</div>
                        <div className="w-20 h-1.5 rounded-full mt-1" style={{ background: "#f1f5f9" }}>
                          <div className="h-full rounded-full" style={{ width: `${(b.remaining / b.qty) * 100}%`, background: b.remaining / b.qty < 0.3 ? "#dc2626" : "#1d5fdb" }} />
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5" style={{ fontSize: "13px", color: "#64748b", whiteSpace: "nowrap" }}>{b.warehouse}</td>
                    <td className="px-4 py-3.5" style={{ fontSize: "13px", color: "#64748b", whiteSpace: "nowrap" }}>{b.supplier}</td>
                    <td className="px-4 py-3.5"><StatusBadge status={b.status} /></td>
                    <td className="px-4 py-3.5">
                      <button onClick={() => setViewItem(b)} className="p-1.5 rounded-md hover:bg-blue-50 transition-colors" style={{ color: "#1d5fdb" }}><Eye className="w-3.5 h-3.5" /></button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Modal */}
      {viewItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="rounded-2xl w-full max-w-md shadow-2xl" style={{ background: "#ffffff" }}>
            <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: "1px solid #f1f5f9" }}>
              <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#0f1c35" }}>Batch Details</h2>
              <button onClick={() => setViewItem(null)} className="p-2 rounded-lg hover:bg-gray-100"><X className="w-5 h-5" style={{ color: "#64748b" }} /></button>
            </div>
            <div className="p-6 space-y-3">
              <div className="p-4 rounded-xl mb-4" style={{ background: "#eff6ff" }}>
                <div style={{ fontSize: "14px", fontWeight: 700, color: "#0f1c35" }}>{viewItem.id}</div>
                <div style={{ fontSize: "15px", fontWeight: 600, color: "#1d5fdb", marginTop: "4px" }}>{viewItem.medicine}</div>
              </div>
              {[
                { label: "Manufacturer Date", value: viewItem.mfgDate },
                { label: "Expiry Date", value: viewItem.expDate },
                { label: "Days Until Expiry", value: `${daysUntilExpiry(viewItem.expDate)} days` },
                { label: "Total Quantity", value: viewItem.qty.toLocaleString() },
                { label: "Remaining", value: viewItem.remaining.toLocaleString() },
                { label: "Warehouse", value: viewItem.warehouse },
                { label: "Supplier", value: viewItem.supplier },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between py-2" style={{ borderBottom: "1px solid #f8fafc" }}>
                  <span style={{ fontSize: "13px", color: "#94a3b8" }}>{row.label}</span>
                  <span style={{ fontSize: "13px", fontWeight: 600, color: "#0f1c35" }}>{row.value}</span>
                </div>
              ))}
              <StatusBadge status={viewItem.status} />
            </div>
          </div>
        </div>
      )}

      {/* Add Modal placeholder */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="rounded-2xl w-full max-w-lg shadow-2xl" style={{ background: "#ffffff" }}>
            <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: "1px solid #f1f5f9" }}>
              <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#0f1c35" }}>Register New Batch</h2>
              <button onClick={() => setShowModal(false)} className="p-2 rounded-lg hover:bg-gray-100"><X className="w-5 h-5" style={{ color: "#64748b" }} /></button>
            </div>
            <div className="p-6 grid grid-cols-2 gap-4">
              {["Medicine", "Supplier", "Manufacturing Date", "Expiry Date", "Quantity", "Warehouse"].map((f) => (
                <div key={f} className={f === "Medicine" || f === "Supplier" ? "col-span-2" : ""}>
                  <label style={{ fontSize: "12px", fontWeight: 600, color: "#374151", display: "block", marginBottom: "6px" }}>{f}</label>
                  <input className="w-full px-3 py-2.5 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }} placeholder={f === "Quantity" ? "0" : f === "Manufacturing Date" || f === "Expiry Date" ? "YYYY-MM-DD" : ""} type={f.includes("Date") ? "date" : f === "Quantity" ? "number" : "text"} />
                </div>
              ))}
            </div>
            <div className="flex gap-3 px-6 py-4" style={{ borderTop: "1px solid #f1f5f9" }}>
              <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 rounded-lg border hover:bg-gray-50" style={{ fontSize: "13px", color: "#64748b", border: "1px solid #e2e8f0" }}>Cancel</button>
              <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 rounded-lg" style={{ background: "#1d5fdb", color: "#ffffff", fontSize: "13px", fontWeight: 600 }}>Register Batch</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
