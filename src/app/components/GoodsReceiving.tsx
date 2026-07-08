import { useState } from "react";
import { Plus, Search, Eye, CheckCircle, Clock, X, Package, AlertTriangle } from "lucide-react";

const initialGRNs = [
  { id: "GRN-2024-0284", po: "PO-2024-0338", supplier: "PharmaCorp Ltd", date: "2024-06-11", receivedBy: "Sara Malik", items: 4, totalQty: 2800, status: "completed", batchAssigned: true },
  { id: "GRN-2024-0283", po: "PO-2024-0337", supplier: "Zenith Pharma", date: "2024-06-10", receivedBy: "Sara Malik", items: 6, totalQty: 4200, status: "completed", batchAssigned: true },
  { id: "GRN-2024-0282", po: "PO-2024-0340", supplier: "MediGen Inc", date: "2024-06-09", receivedBy: "Mohammed Ali", items: 5, totalQty: 3100, status: "pending-verification", batchAssigned: false },
  { id: "GRN-2024-0281", po: "PO-2024-0339", supplier: "BioHealth Co", date: "2024-06-08", receivedBy: "Sara Malik", items: 12, totalQty: 8400, status: "completed", batchAssigned: true },
  { id: "GRN-2024-0280", po: "PO-2024-0335", supplier: "CurePlus Labs", date: "2024-06-05", receivedBy: "Mohammed Ali", items: 3, totalQty: 1500, status: "completed", batchAssigned: true },
];

const grnItems = [
  { medicine: "Paracetamol 500mg", ordered: 1000, received: 1000, rejected: 0, batch: "B-2024-0098", expiry: "2026-01-15", status: "ok" },
  { medicine: "Amoxicillin 250mg", ordered: 500, received: 480, rejected: 20, batch: "B-2024-0099", expiry: "2025-06-30", status: "partial" },
  { medicine: "Metformin 850mg", ordered: 800, received: 800, rejected: 0, batch: "B-2024-0100", expiry: "2026-03-20", status: "ok" },
  { medicine: "Omeprazole 20mg", ordered: 500, received: 500, rejected: 0, batch: "B-2024-0101", expiry: "2026-05-10", status: "ok" },
];

const statusConfig: Record<string, { label: string; bg: string; color: string }> = {
  "completed": { label: "Completed", bg: "#f0fdf4", color: "#16a34a" },
  "pending-verification": { label: "Pending Verification", bg: "#fffbeb", color: "#d97706" },
  "partial": { label: "Partial Receipt", bg: "#fff7ed", color: "#ea580c" },
};

export function GoodsReceiving() {
  const [grns, setGrns] = useState(initialGRNs);
  const [search, setSearch] = useState("");
  const [viewGRN, setViewGRN] = useState<typeof initialGRNs[0] | null>(null);
  const [showCreate, setShowCreate] = useState(false);

  const filtered = grns.filter((g) => {
    const q = search.toLowerCase();
    return g.id.toLowerCase().includes(q) || g.supplier.toLowerCase().includes(q) || g.po.toLowerCase().includes(q);
  });

  const handleVerify = (id: string) => {
    setGrns((prev) => prev.map((g) => g.id === id ? { ...g, status: "completed", batchAssigned: true } : g));
    setViewGRN(null);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p style={{ fontSize: "13px", color: "#94a3b8" }}>{filtered.length} goods receiving notes</p>
        <button onClick={() => setShowCreate(true)} className="flex items-center gap-2 px-4 py-2 rounded-lg" style={{ background: "#1d5fdb", color: "#ffffff", fontSize: "13px", fontWeight: 600 }}>
          <Plus className="w-4 h-4" />New GRN
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total GRNs", value: grns.length, color: "#1d5fdb", bg: "#eff6ff" },
          { label: "Pending Verification", value: grns.filter(g => g.status === "pending-verification").length, color: "#d97706", bg: "#fffbeb" },
          { label: "Completed Today", value: grns.filter(g => g.date === "2024-06-11").length, color: "#16a34a", bg: "#f0fdf4" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl p-4" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
            <div style={{ fontSize: "24px", fontWeight: 700, color: "#0f1c35" }}>{s.value}</div>
            <div style={{ fontSize: "12px", color: "#94a3b8", marginTop: "4px" }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="rounded-xl p-4" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "#94a3b8" }} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search GRNs..." className="w-full pl-9 pr-4 py-2 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }} />
        </div>
      </div>

      <div className="rounded-xl overflow-hidden" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ background: "#f8fafc", borderBottom: "1px solid #f1f5f9" }}>
                {["GRN No.", "Purchase Order", "Supplier", "Date", "Received By", "Items", "Qty", "Batch Assigned", "Status", "Action"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left whitespace-nowrap" style={{ fontSize: "11px", fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((grn) => {
                const sc = statusConfig[grn.status] || statusConfig.completed;
                return (
                  <tr key={grn.id} className="hover:bg-gray-50 transition-colors" style={{ borderBottom: "1px solid #f8fafc" }}>
                    <td className="px-4 py-3.5" style={{ fontSize: "12px", fontFamily: "JetBrains Mono, monospace", color: "#1d5fdb", fontWeight: 600 }}>{grn.id}</td>
                    <td className="px-4 py-3.5" style={{ fontSize: "12px", fontFamily: "JetBrains Mono, monospace", color: "#64748b" }}>{grn.po}</td>
                    <td className="px-4 py-3.5" style={{ fontSize: "13px", fontWeight: 600, color: "#0f1c35" }}>{grn.supplier}</td>
                    <td className="px-4 py-3.5" style={{ fontSize: "13px", color: "#64748b" }}>{grn.date}</td>
                    <td className="px-4 py-3.5" style={{ fontSize: "13px", color: "#374151" }}>{grn.receivedBy}</td>
                    <td className="px-4 py-3.5" style={{ fontSize: "13px", color: "#374151" }}>{grn.items}</td>
                    <td className="px-4 py-3.5" style={{ fontSize: "13px", fontFamily: "JetBrains Mono, monospace", color: "#374151" }}>{grn.totalQty.toLocaleString()}</td>
                    <td className="px-4 py-3.5">
                      <span className="flex items-center gap-1" style={{ fontSize: "12px", color: grn.batchAssigned ? "#16a34a" : "#d97706" }}>
                        {grn.batchAssigned ? <CheckCircle className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                        {grn.batchAssigned ? "Assigned" : "Pending"}
                      </span>
                    </td>
                    <td className="px-4 py-3.5"><span className="px-2 py-1 rounded-md" style={{ background: sc.bg, color: sc.color, fontSize: "11px", fontWeight: 600, whiteSpace: "nowrap" }}>{sc.label}</span></td>
                    <td className="px-4 py-3.5">
                      <button onClick={() => setViewGRN(grn)} className="flex items-center gap-1 px-2.5 py-1.5 rounded-md hover:bg-blue-50" style={{ fontSize: "12px", color: "#1d5fdb", fontWeight: 500 }}>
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

      {/* View GRN Modal */}
      {viewGRN && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl" style={{ background: "#ffffff" }}>
            <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: "1px solid #f1f5f9" }}>
              <div>
                <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#0f1c35" }}>Goods Receiving Note</h2>
                <div style={{ fontSize: "13px", color: "#1d5fdb", fontFamily: "JetBrains Mono, monospace", fontWeight: 600 }}>{viewGRN.id}</div>
              </div>
              <button onClick={() => setViewGRN(null)} className="p-2 rounded-lg hover:bg-gray-100"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
                {[
                  { label: "PO Reference", value: viewGRN.po },
                  { label: "Supplier", value: viewGRN.supplier },
                  { label: "Received Date", value: viewGRN.date },
                  { label: "Received By", value: viewGRN.receivedBy },
                ].map((f) => (
                  <div key={f.label} className="p-3 rounded-lg" style={{ background: "#f8fafc" }}>
                    <div style={{ fontSize: "11px", color: "#94a3b8", fontWeight: 600, textTransform: "uppercase" }}>{f.label}</div>
                    <div style={{ fontSize: "13px", fontWeight: 600, color: "#0f1c35", marginTop: "4px" }}>{f.value}</div>
                  </div>
                ))}
              </div>
              <table className="w-full mb-5">
                <thead>
                  <tr style={{ background: "#f8fafc" }}>
                    {["Medicine", "Ordered", "Received", "Rejected", "Batch No.", "Expiry Date", "Status"].map(h => (
                      <th key={h} className="px-4 py-2.5 text-left whitespace-nowrap" style={{ fontSize: "11px", fontWeight: 600, color: "#94a3b8", textTransform: "uppercase" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {grnItems.map((item) => (
                    <tr key={item.medicine} style={{ borderBottom: "1px solid #f8fafc" }}>
                      <td className="px-4 py-3" style={{ fontSize: "13px", fontWeight: 600, color: "#0f1c35" }}>{item.medicine}</td>
                      <td className="px-4 py-3" style={{ fontSize: "13px", color: "#374151" }}>{item.ordered}</td>
                      <td className="px-4 py-3" style={{ fontSize: "13px", fontWeight: 700, color: "#16a34a" }}>{item.received}</td>
                      <td className="px-4 py-3" style={{ fontSize: "13px", color: item.rejected > 0 ? "#dc2626" : "#94a3b8" }}>{item.rejected}</td>
                      <td className="px-4 py-3" style={{ fontSize: "12px", fontFamily: "JetBrains Mono, monospace", color: "#1d5fdb" }}>{item.batch}</td>
                      <td className="px-4 py-3" style={{ fontSize: "12px", color: "#64748b" }}>{item.expiry}</td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-1 rounded-md" style={{ background: item.status === "ok" ? "#f0fdf4" : "#fff7ed", color: item.status === "ok" ? "#16a34a" : "#ea580c", fontSize: "11px", fontWeight: 600 }}>
                          {item.status === "ok" ? "Verified" : "Partial"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {viewGRN.status === "pending-verification" && (
                <div className="flex gap-3">
                  <button onClick={() => setViewGRN(null)} className="flex-1 py-2.5 rounded-lg border" style={{ fontSize: "13px", color: "#64748b", border: "1px solid #e2e8f0" }}>Close</button>
                  <button onClick={() => handleVerify(viewGRN.id)} className="flex-1 py-2.5 rounded-lg flex items-center justify-center gap-2" style={{ background: "#1d5fdb", color: "#ffffff", fontSize: "13px", fontWeight: 600 }}>
                    <CheckCircle className="w-4 h-4" />Complete Verification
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
              <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#0f1c35" }}>Create GRN</h2>
              <button onClick={() => setShowCreate(false)} className="p-2 rounded-lg hover:bg-gray-100"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-4">
              {["Purchase Order Reference", "Supplier", "Receiving Date", "Received By"].map((f) => (
                <div key={f}>
                  <label style={{ fontSize: "12px", fontWeight: 600, color: "#374151", display: "block", marginBottom: "6px" }}>{f}</label>
                  <input type={f.includes("Date") ? "date" : "text"} className="w-full px-3 py-2.5 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }} />
                </div>
              ))}
            </div>
            <div className="flex gap-3 px-6 py-4" style={{ borderTop: "1px solid #f1f5f9" }}>
              <button onClick={() => setShowCreate(false)} className="flex-1 py-2.5 rounded-lg border" style={{ fontSize: "13px", color: "#64748b", border: "1px solid #e2e8f0" }}>Cancel</button>
              <button onClick={() => setShowCreate(false)} className="flex-1 py-2.5 rounded-lg" style={{ background: "#1d5fdb", color: "#ffffff", fontSize: "13px", fontWeight: 600 }}>Create GRN</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
