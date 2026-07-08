import { useState } from "react";
import { Plus, Search, Eye, CheckCircle, Clock, Truck, XCircle, X, Download, FileText } from "lucide-react";

const initialOrders = [
  { id: "SO-2024-0892", customer: "City Hospital Pvt Ltd", date: "2024-06-11", items: 12, subtotal: 76000, discount: 3800, tax: 12996, total: 85196, paid: 85196, status: "delivered", payStatus: "paid", deliveryDate: "2024-06-11" },
  { id: "SO-2024-0891", customer: "Green Pharmacy Chain", date: "2024-06-11", items: 7, subtotal: 29000, discount: 870, tax: 5063, total: 33193, paid: 0, status: "processing", payStatus: "unpaid", deliveryDate: "" },
  { id: "SO-2024-0890", customer: "MedCare Distributors", date: "2024-06-11", items: 24, subtotal: 132000, discount: 13200, tax: 21384, total: 140184, paid: 70000, status: "pending", payStatus: "partial", deliveryDate: "" },
  { id: "SO-2024-0889", customer: "Apollo Pharmacy", date: "2024-06-10", items: 9, subtotal: 54800, discount: 2740, tax: 9372, total: 61432, paid: 61432, status: "delivered", payStatus: "paid", deliveryDate: "2024-06-11" },
  { id: "SO-2024-0888", customer: "National Medical Store", date: "2024-06-10", items: 5, subtotal: 26000, discount: 0, tax: 4680, total: 30680, paid: 0, status: "cancelled", payStatus: "unpaid", deliveryDate: "" },
  { id: "SO-2024-0887", customer: "Sunrise Healthcare", date: "2024-06-09", items: 15, subtotal: 98400, discount: 4920, tax: 16826, total: 110306, paid: 110306, status: "delivered", payStatus: "paid", deliveryDate: "2024-06-10" },
];

const statusConfig: Record<string, { bg: string; color: string; label: string }> = {
  pending: { bg: "#fffbeb", color: "#d97706", label: "Pending" },
  processing: { bg: "#eff6ff", color: "#2563eb", label: "Processing" },
  delivered: { bg: "#f0fdf4", color: "#16a34a", label: "Delivered" },
  cancelled: { bg: "#fef2f2", color: "#dc2626", label: "Cancelled" },
};

const payConfig: Record<string, { bg: string; color: string; label: string }> = {
  paid: { bg: "#f0fdf4", color: "#16a34a", label: "Paid" },
  unpaid: { bg: "#fef2f2", color: "#dc2626", label: "Unpaid" },
  partial: { bg: "#fffbeb", color: "#d97706", label: "Partial" },
};

const Badge = ({ config, value }: { config: Record<string, any>; value: string }) => {
  const s = config[value] || { bg: "#f8fafc", color: "#64748b", label: value };
  return <span className="px-2 py-1 rounded-md" style={{ background: s.bg, color: s.color, fontSize: "11px", fontWeight: 600, whiteSpace: "nowrap" }}>{s.label}</span>;
};

const orderLineItems = [
  { medicine: "Paracetamol 500mg", qty: 200, price: 15.00, discount: 0, total: 3000 },
  { medicine: "Amoxicillin 250mg", qty: 100, price: 30.00, discount: 5, total: 2850 },
  { medicine: "Metformin 850mg", qty: 150, price: 25.00, discount: 0, total: 3750 },
];

export function SalesOrders() {
  const [orders, setOrders] = useState(initialOrders);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [viewOrder, setViewOrder] = useState<typeof initialOrders[0] | null>(null);
  const [showCreate, setShowCreate] = useState(false);

  const filtered = orders.filter((o) => {
    const q = search.toLowerCase();
    return (
      (statusFilter === "All" || o.status === statusFilter) &&
      (o.id.toLowerCase().includes(q) || o.customer.toLowerCase().includes(q))
    );
  });

  const totalRevenue = orders.filter(o => o.status !== "cancelled").reduce((s, o) => s + o.total, 0);
  const collected = orders.reduce((s, o) => s + o.paid, 0);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p style={{ fontSize: "13px", color: "#94a3b8" }}>{filtered.length} orders</p>
        <button onClick={() => setShowCreate(true)} className="flex items-center gap-2 px-4 py-2 rounded-lg" style={{ background: "#1d5fdb", color: "#ffffff", fontSize: "13px", fontWeight: 600 }}>
          <Plus className="w-4 h-4" />New Order
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Revenue", value: `$${(totalRevenue / 1000).toFixed(0)}K`, color: "#1d5fdb", bg: "#eff6ff" },
          { label: "Collected", value: `$${(collected / 1000).toFixed(0)}K`, color: "#16a34a", bg: "#f0fdf4" },
          { label: "Pending Orders", value: orders.filter(o => o.status === "pending" || o.status === "processing").length, color: "#d97706", bg: "#fffbeb" },
          { label: "Delivered Today", value: orders.filter(o => o.status === "delivered").length, color: "#059669", bg: "#f0fdf4" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl p-4" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
            <div style={{ fontSize: "24px", fontWeight: 700, color: "#0f1c35", letterSpacing: "-0.02em" }}>{s.value}</div>
            <div style={{ fontSize: "12px", color: "#94a3b8", marginTop: "4px" }}>{s.label}</div>
            <div className="h-1 rounded-full mt-3" style={{ background: s.bg }}>
              <div className="h-full rounded-full w-3/4" style={{ background: s.color }} />
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl p-4 flex gap-3" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "#94a3b8" }} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search orders..." className="w-full pl-9 pr-4 py-2 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }} />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }}>
          <option value="All">All Status</option>
          {Object.entries(statusConfig).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
        </select>
        <button className="flex items-center gap-2 px-3 py-2 rounded-lg border" style={{ fontSize: "13px", color: "#64748b", border: "1px solid #e2e8f0" }}>
          <Download className="w-4 h-4" />Export
        </button>
      </div>

      <div className="rounded-xl overflow-hidden" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ background: "#f8fafc", borderBottom: "1px solid #f1f5f9" }}>
                {["Order ID", "Customer", "Date", "Items", "Subtotal", "Discount", "Total", "Paid", "Status", "Payment", "Action"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left whitespace-nowrap" style={{ fontSize: "11px", fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors" style={{ borderBottom: "1px solid #f8fafc" }}>
                  <td className="px-4 py-3.5" style={{ fontSize: "12px", fontFamily: "JetBrains Mono, monospace", color: "#1d5fdb", fontWeight: 600 }}>{order.id}</td>
                  <td className="px-4 py-3.5" style={{ fontSize: "13px", fontWeight: 600, color: "#0f1c35", whiteSpace: "nowrap" }}>{order.customer}</td>
                  <td className="px-4 py-3.5" style={{ fontSize: "13px", color: "#64748b" }}>{order.date}</td>
                  <td className="px-4 py-3.5" style={{ fontSize: "13px", color: "#374151" }}>{order.items}</td>
                  <td className="px-4 py-3.5" style={{ fontSize: "13px", color: "#374151", fontFamily: "JetBrains Mono, monospace" }}>${order.subtotal.toLocaleString()}</td>
                  <td className="px-4 py-3.5" style={{ fontSize: "13px", color: "#dc2626", fontFamily: "JetBrains Mono, monospace" }}>-${order.discount.toLocaleString()}</td>
                  <td className="px-4 py-3.5" style={{ fontSize: "13px", fontWeight: 700, color: "#0f1c35", fontFamily: "JetBrains Mono, monospace" }}>${order.total.toLocaleString()}</td>
                  <td className="px-4 py-3.5" style={{ fontSize: "13px", color: "#059669", fontFamily: "JetBrains Mono, monospace" }}>${order.paid.toLocaleString()}</td>
                  <td className="px-4 py-3.5"><Badge config={statusConfig} value={order.status} /></td>
                  <td className="px-4 py-3.5"><Badge config={payConfig} value={order.payStatus} /></td>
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

      {/* View Order Modal */}
      {viewOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl" style={{ background: "#ffffff" }}>
            <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: "1px solid #f1f5f9" }}>
              <div>
                <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#0f1c35" }}>Sales Order</h2>
                <div style={{ fontSize: "13px", color: "#1d5fdb", fontFamily: "JetBrains Mono, monospace", fontWeight: 600 }}>{viewOrder.id}</div>
              </div>
              <div className="flex items-center gap-2">
                <Badge config={statusConfig} value={viewOrder.status} />
                <Badge config={payConfig} value={viewOrder.payStatus} />
                <button onClick={() => setViewOrder(null)} className="p-2 rounded-lg hover:bg-gray-100 ml-2"><X className="w-5 h-5" style={{ color: "#64748b" }} /></button>
              </div>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-2 gap-3 mb-5">
                {[
                  { label: "Customer", value: viewOrder.customer },
                  { label: "Order Date", value: viewOrder.date },
                  { label: "Delivery Date", value: viewOrder.deliveryDate || "Pending" },
                  { label: "Items", value: `${viewOrder.items} items` },
                ].map((f) => (
                  <div key={f.label} className="p-3 rounded-lg" style={{ background: "#f8fafc" }}>
                    <div style={{ fontSize: "11px", color: "#94a3b8", fontWeight: 600, textTransform: "uppercase" }}>{f.label}</div>
                    <div style={{ fontSize: "14px", fontWeight: 600, color: "#0f1c35", marginTop: "4px" }}>{f.value}</div>
                  </div>
                ))}
              </div>
              <table className="w-full mb-5">
                <thead><tr style={{ background: "#f8fafc" }}>{["Medicine", "Qty", "Price", "Discount", "Total"].map(h => <th key={h} className="px-4 py-2.5 text-left" style={{ fontSize: "11px", fontWeight: 600, color: "#94a3b8", textTransform: "uppercase" }}>{h}</th>)}</tr></thead>
                <tbody>
                  {orderLineItems.map(item => (
                    <tr key={item.medicine} style={{ borderBottom: "1px solid #f8fafc" }}>
                      <td className="px-4 py-3" style={{ fontSize: "13px", fontWeight: 600, color: "#0f1c35" }}>{item.medicine}</td>
                      <td className="px-4 py-3" style={{ fontSize: "13px", color: "#374151" }}>{item.qty}</td>
                      <td className="px-4 py-3" style={{ fontSize: "13px", color: "#374151" }}>${item.price}</td>
                      <td className="px-4 py-3" style={{ fontSize: "13px", color: "#dc2626" }}>{item.discount}%</td>
                      <td className="px-4 py-3" style={{ fontSize: "13px", fontWeight: 700, color: "#0f1c35" }}>${item.total.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="flex flex-col items-end gap-1.5">
                {[["Subtotal", `$${viewOrder.subtotal.toLocaleString()}`], ["Discount", `-$${viewOrder.discount.toLocaleString()}`], ["Tax", `$${viewOrder.tax.toLocaleString()}`]].map(([l, v]) => (
                  <div key={l} className="flex gap-8"><span style={{ fontSize: "13px", color: "#94a3b8" }}>{l}</span><span style={{ fontSize: "13px", color: "#374151", minWidth: "100px", textAlign: "right" }}>{v}</span></div>
                ))}
                <div className="flex gap-8 pt-2" style={{ borderTop: "1px solid #e2e8f0" }}>
                  <span style={{ fontSize: "14px", fontWeight: 700, color: "#0f1c35" }}>Total</span>
                  <span style={{ fontSize: "16px", fontWeight: 700, color: "#1d5fdb", minWidth: "100px", textAlign: "right" }}>${viewOrder.total.toLocaleString()}</span>
                </div>
              </div>
              <div className="flex gap-3 mt-5">
                <button onClick={() => setViewOrder(null)} className="flex-1 py-2.5 rounded-lg border flex items-center justify-center gap-2" style={{ fontSize: "13px", color: "#64748b", border: "1px solid #e2e8f0" }}>
                  <FileText className="w-4 h-4" />Print Invoice
                </button>
                {viewOrder.payStatus !== "paid" && (
                  <button onClick={() => { setOrders(prev => prev.map(o => o.id === viewOrder.id ? { ...o, paid: o.total, payStatus: "paid" } : o)); setViewOrder(null); }} className="flex-1 py-2.5 rounded-lg flex items-center justify-center gap-2" style={{ background: "#059669", color: "#ffffff", fontSize: "13px", fontWeight: 600 }}>
                    <CheckCircle className="w-4 h-4" />Mark as Paid
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="rounded-2xl w-full max-w-md shadow-2xl" style={{ background: "#ffffff" }}>
            <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: "1px solid #f1f5f9" }}>
              <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#0f1c35" }}>New Sales Order</h2>
              <button onClick={() => setShowCreate(false)} className="p-2 rounded-lg hover:bg-gray-100"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-4">
              {["Customer", "Delivery Date"].map((f) => (
                <div key={f}>
                  <label style={{ fontSize: "12px", fontWeight: 600, color: "#374151", display: "block", marginBottom: "6px" }}>{f}</label>
                  <input type={f.includes("Date") ? "date" : "text"} className="w-full px-3 py-2.5 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }} />
                </div>
              ))}
            </div>
            <div className="flex gap-3 px-6 py-4" style={{ borderTop: "1px solid #f1f5f9" }}>
              <button onClick={() => setShowCreate(false)} className="flex-1 py-2.5 rounded-lg border" style={{ fontSize: "13px", color: "#64748b", border: "1px solid #e2e8f0" }}>Cancel</button>
              <button onClick={() => setShowCreate(false)} className="flex-1 py-2.5 rounded-lg" style={{ background: "#1d5fdb", color: "#ffffff", fontSize: "13px", fontWeight: 600 }}>Create Order</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
