import { useState } from "react";
import { Plus, Search, Eye, CheckCircle, XCircle, Clock, FileText, X, Download } from "lucide-react";

const initialPOs = [
  { id: "PO-2024-0341", supplier: "PharmaCorp Ltd", date: "2024-06-10", expected: "2024-06-17", items: 8, subtotal: 142800, tax: 25704, total: 168504, status: "pending-approval", approvedBy: "" },
  { id: "PO-2024-0340", supplier: "MediGen Inc", date: "2024-06-09", expected: "2024-06-16", items: 5, subtotal: 89400, tax: 16092, total: 105492, status: "approved", approvedBy: "Dr. Ahmed" },
  { id: "PO-2024-0339", supplier: "BioHealth Co", date: "2024-06-08", expected: "2024-06-13", items: 12, subtotal: 224600, tax: 40428, total: 265028, status: "received", approvedBy: "Dr. Ahmed" },
  { id: "PO-2024-0338", supplier: "Zenith Pharma", date: "2024-06-05", expected: "2024-06-12", items: 6, subtotal: 67200, tax: 12096, total: 79296, status: "received", approvedBy: "Manager" },
  { id: "PO-2024-0337", supplier: "CurePlus Labs", date: "2024-06-03", expected: "2024-06-10", items: 9, subtotal: 185400, tax: 33372, total: 218772, status: "cancelled", approvedBy: "" },
  { id: "PO-2024-0336", supplier: "PharmaCorp Ltd", date: "2024-05-30", expected: "2024-06-06", items: 4, subtotal: 54800, tax: 9864, total: 64664, status: "received", approvedBy: "Dr. Ahmed" },
];

const suppliers = ["PharmaCorp Ltd", "MediGen Inc", "BioHealth Co", "Zenith Pharma", "CurePlus Labs"];

const statusConfig: Record<string, { bg: string; color: string; label: string; icon: React.ReactNode }> = {
  "pending-approval": { bg: "#fffbeb", color: "#d97706", label: "Pending Approval", icon: <Clock className="w-3 h-3" /> },
  "approved": { bg: "#eff6ff", color: "#2563eb", label: "Approved", icon: <CheckCircle className="w-3 h-3" /> },
  "received": { bg: "#f0fdf4", color: "#16a34a", label: "Received", icon: <CheckCircle className="w-3 h-3" /> },
  "cancelled": { bg: "#fef2f2", color: "#dc2626", label: "Cancelled", icon: <XCircle className="w-3 h-3" /> },
};

const StatusBadge = ({ status }: { status: string }) => {
  const s = statusConfig[status] || statusConfig["pending-approval"];
  return (
    <span className="flex items-center gap-1 px-2 py-1 rounded-md w-fit whitespace-nowrap" style={{ background: s.bg, color: s.color, fontSize: "11px", fontWeight: 600 }}>
      {s.icon}{s.label}
    </span>
  );
};

const defaultForm = { supplier: suppliers[0], expected: "", notes: "" };
const poItems = [
  { medicine: "Paracetamol 500mg", qty: 1000, price: 15.00, total: 15000 },
  { medicine: "Amoxicillin 250mg", qty: 500, price: 30.00, total: 15000 },
  { medicine: "Metformin 850mg", qty: 800, price: 25.00, total: 20000 },
];

export function PurchaseOrders() {
  const [orders, setOrders] = useState(initialPOs);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showCreate, setShowCreate] = useState(false);
  const [viewOrder, setViewOrder] = useState<typeof initialPOs[0] | null>(null);
  const [form, setForm] = useState(defaultForm);

  const filtered = orders.filter((o) => {
    const q = search.toLowerCase();
    return (
      (statusFilter === "All" || o.status === statusFilter) &&
      (o.id.toLowerCase().includes(q) || o.supplier.toLowerCase().includes(q))
    );
  });

  const handleApprove = (id: string) => {
    setOrders((prev) => prev.map((o) => o.id === id ? { ...o, status: "approved", approvedBy: "Admin User" } : o));
    setViewOrder(null);
  };

  const handleCancel = (id: string) => {
    setOrders((prev) => prev.map((o) => o.id === id ? { ...o, status: "cancelled" } : o));
    setViewOrder(null);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p style={{ fontSize: "13px", color: "#94a3b8" }}>{filtered.length} purchase orders</p>
        <button onClick={() => setShowCreate(true)} className="flex items-center gap-2 px-4 py-2 rounded-lg" style={{ background: "#1d5fdb", color: "#ffffff", fontSize: "13px", fontWeight: 600 }}>
          <Plus className="w-4 h-4" />Create PO
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Object.entries(statusConfig).map(([key, s]) => (
          <div key={key} className="rounded-xl p-4" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: s.bg, color: s.color }}>{s.icon}</div>
              <span style={{ fontSize: "12px", color: "#94a3b8" }}>{s.label}</span>
            </div>
            <div style={{ fontSize: "24px", fontWeight: 700, color: "#0f1c35" }}>{orders.filter((o) => o.status === key).length}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="rounded-xl p-4 flex gap-3" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "#94a3b8" }} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search PO..." className="w-full pl-9 pr-4 py-2 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }} />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px", color: "#374151" }}>
          <option value="All">All Status</option>
          {Object.entries(statusConfig).map(([k, s]) => <option key={k} value={k}>{s.label}</option>)}
        </select>
        <button className="flex items-center gap-2 px-3 py-2 rounded-lg border" style={{ fontSize: "13px", color: "#64748b", border: "1px solid #e2e8f0" }}>
          <Download className="w-4 h-4" />Export
        </button>
      </div>

      {/* Table */}
      <div className="rounded-xl overflow-hidden" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ background: "#f8fafc", borderBottom: "1px solid #f1f5f9" }}>
                {["PO Number", "Supplier", "Date", "Expected Delivery", "Items", "Subtotal", "Tax (18%)", "Total", "Status", "Action"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left whitespace-nowrap" style={{ fontSize: "11px", fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors" style={{ borderBottom: "1px solid #f8fafc" }}>
                  <td className="px-4 py-3.5" style={{ fontSize: "12px", fontFamily: "JetBrains Mono, monospace", color: "#1d5fdb", fontWeight: 600 }}>{order.id}</td>
                  <td className="px-4 py-3.5" style={{ fontSize: "13px", fontWeight: 600, color: "#0f1c35" }}>{order.supplier}</td>
                  <td className="px-4 py-3.5" style={{ fontSize: "13px", color: "#64748b" }}>{order.date}</td>
                  <td className="px-4 py-3.5" style={{ fontSize: "13px", color: "#64748b" }}>{order.expected}</td>
                  <td className="px-4 py-3.5" style={{ fontSize: "13px", color: "#374151" }}>{order.items} items</td>
                  <td className="px-4 py-3.5" style={{ fontSize: "13px", color: "#374151", fontFamily: "JetBrains Mono, monospace" }}>${order.subtotal.toLocaleString()}</td>
                  <td className="px-4 py-3.5" style={{ fontSize: "13px", color: "#64748b", fontFamily: "JetBrains Mono, monospace" }}>${order.tax.toLocaleString()}</td>
                  <td className="px-4 py-3.5" style={{ fontSize: "13px", fontWeight: 700, color: "#0f1c35", fontFamily: "JetBrains Mono, monospace" }}>${order.total.toLocaleString()}</td>
                  <td className="px-4 py-3.5"><StatusBadge status={order.status} /></td>
                  <td className="px-4 py-3.5">
                    <button onClick={() => setViewOrder(order)} className="flex items-center gap-1 px-2.5 py-1.5 rounded-md hover:bg-blue-50" style={{ fontSize: "12px", color: "#1d5fdb", fontWeight: 500 }}>
                      <Eye className="w-3.5 h-3.5" />View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* View/Approve Modal */}
      {viewOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl" style={{ background: "#ffffff" }}>
            <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: "1px solid #f1f5f9" }}>
              <div>
                <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#0f1c35" }}>Purchase Order</h2>
                <div style={{ fontSize: "13px", color: "#1d5fdb", fontFamily: "JetBrains Mono, monospace", fontWeight: 600 }}>{viewOrder.id}</div>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge status={viewOrder.status} />
                <button onClick={() => setViewOrder(null)} className="p-2 rounded-lg hover:bg-gray-100 ml-2"><X className="w-5 h-5" style={{ color: "#64748b" }} /></button>
              </div>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-2 gap-4 mb-6">
                {[
                  { label: "Supplier", value: viewOrder.supplier },
                  { label: "Order Date", value: viewOrder.date },
                  { label: "Expected Delivery", value: viewOrder.expected },
                  { label: "Approved By", value: viewOrder.approvedBy || "—" },
                ].map((f) => (
                  <div key={f.label} className="p-3 rounded-lg" style={{ background: "#f8fafc" }}>
                    <div style={{ fontSize: "11px", color: "#94a3b8", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>{f.label}</div>
                    <div style={{ fontSize: "14px", fontWeight: 600, color: "#0f1c35", marginTop: "4px" }}>{f.value}</div>
                  </div>
                ))}
              </div>
              <table className="w-full mb-6">
                <thead>
                  <tr style={{ background: "#f8fafc" }}>
                    {["Medicine", "Qty", "Unit Price", "Total"].map((h) => (
                      <th key={h} className="px-4 py-3 text-left" style={{ fontSize: "11px", fontWeight: 600, color: "#94a3b8", textTransform: "uppercase" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {poItems.map((item) => (
                    <tr key={item.medicine} style={{ borderBottom: "1px solid #f8fafc" }}>
                      <td className="px-4 py-3" style={{ fontSize: "13px", fontWeight: 600, color: "#0f1c35" }}>{item.medicine}</td>
                      <td className="px-4 py-3" style={{ fontSize: "13px", color: "#374151" }}>{item.qty.toLocaleString()}</td>
                      <td className="px-4 py-3" style={{ fontSize: "13px", color: "#374151" }}>${item.price.toFixed(2)}</td>
                      <td className="px-4 py-3" style={{ fontSize: "13px", fontWeight: 700, color: "#0f1c35" }}>${item.total.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="flex flex-col items-end gap-2 mb-6">
                <div className="flex gap-8 text-right">
                  <span style={{ fontSize: "13px", color: "#94a3b8" }}>Subtotal</span>
                  <span style={{ fontSize: "13px", fontWeight: 600, color: "#0f1c35", minWidth: "100px" }}>${viewOrder.subtotal.toLocaleString()}</span>
                </div>
                <div className="flex gap-8 text-right">
                  <span style={{ fontSize: "13px", color: "#94a3b8" }}>Tax (18%)</span>
                  <span style={{ fontSize: "13px", color: "#64748b", minWidth: "100px" }}>${viewOrder.tax.toLocaleString()}</span>
                </div>
                <div className="flex gap-8 text-right pt-2" style={{ borderTop: "1px solid #e2e8f0" }}>
                  <span style={{ fontSize: "14px", fontWeight: 700, color: "#0f1c35" }}>Total</span>
                  <span style={{ fontSize: "16px", fontWeight: 700, color: "#1d5fdb", minWidth: "100px" }}>${viewOrder.total.toLocaleString()}</span>
                </div>
              </div>
              {viewOrder.status === "pending-approval" && (
                <div className="flex gap-3">
                  <button onClick={() => handleCancel(viewOrder.id)} className="flex-1 py-2.5 rounded-lg flex items-center justify-center gap-2" style={{ background: "#fef2f2", color: "#dc2626", fontSize: "13px", fontWeight: 600 }}>
                    <XCircle className="w-4 h-4" />Reject
                  </button>
                  <button onClick={() => handleApprove(viewOrder.id)} className="flex-1 py-2.5 rounded-lg flex items-center justify-center gap-2" style={{ background: "#1d5fdb", color: "#ffffff", fontSize: "13px", fontWeight: 600 }}>
                    <CheckCircle className="w-4 h-4" />Approve PO
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Create Modal */}
      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="rounded-2xl w-full max-w-lg shadow-2xl" style={{ background: "#ffffff" }}>
            <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: "1px solid #f1f5f9" }}>
              <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#0f1c35" }}>Create Purchase Order</h2>
              <button onClick={() => setShowCreate(false)} className="p-2 rounded-lg hover:bg-gray-100"><X className="w-5 h-5" style={{ color: "#64748b" }} /></button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label style={{ fontSize: "12px", fontWeight: 600, color: "#374151", display: "block", marginBottom: "6px" }}>Supplier</label>
                <select value={form.supplier} onChange={(e) => setForm((f) => ({ ...f, supplier: e.target.value }))} className="w-full px-3 py-2.5 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }}>
                  {suppliers.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: "12px", fontWeight: 600, color: "#374151", display: "block", marginBottom: "6px" }}>Expected Delivery Date</label>
                <input type="date" value={form.expected} onChange={(e) => setForm((f) => ({ ...f, expected: e.target.value }))} className="w-full px-3 py-2.5 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }} />
              </div>
              <div>
                <label style={{ fontSize: "12px", fontWeight: 600, color: "#374151", display: "block", marginBottom: "6px" }}>Notes</label>
                <textarea value={form.notes} onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))} rows={3} className="w-full px-3 py-2.5 rounded-lg outline-none resize-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }} placeholder="Optional notes..." />
              </div>
            </div>
            <div className="flex gap-3 px-6 py-4" style={{ borderTop: "1px solid #f1f5f9" }}>
              <button onClick={() => setShowCreate(false)} className="flex-1 py-2.5 rounded-lg border hover:bg-gray-50" style={{ fontSize: "13px", color: "#64748b", border: "1px solid #e2e8f0" }}>Cancel</button>
              <button onClick={() => { setOrders((prev) => [{ id: `PO-2024-0${prev.length + 342}`, supplier: form.supplier, date: new Date().toISOString().split("T")[0], expected: form.expected, items: 0, subtotal: 0, tax: 0, total: 0, status: "pending-approval", approvedBy: "" }, ...prev]); setShowCreate(false); }} className="flex-1 py-2.5 rounded-lg" style={{ background: "#1d5fdb", color: "#ffffff", fontSize: "13px", fontWeight: 600 }}>
                Create Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
