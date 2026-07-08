import { useState } from "react";
import { Search, Package, AlertTriangle, TrendingDown, BarChart3, Download, RefreshCw, Plus, X, Edit2 } from "lucide-react";

const initialInventory = [
  { id: "INV-001", medicine: "Paracetamol 500mg", category: "Analgesics", current: 8240, available: 7800, reserved: 440, reorder: 2000, valuation: 123600, warehouse: "Main Warehouse", lastUpdated: "2024-06-11" },
  { id: "INV-002", medicine: "Amoxicillin 250mg", category: "Antibiotics", current: 3410, available: 3100, reserved: 310, reorder: 1500, valuation: 102300, warehouse: "Cold Storage", lastUpdated: "2024-06-11" },
  { id: "INV-003", medicine: "Metformin 850mg", category: "Diabetes", current: 5820, available: 5500, reserved: 320, reorder: 2000, valuation: 145500, warehouse: "Main Warehouse", lastUpdated: "2024-06-10" },
  { id: "INV-004", medicine: "Omeprazole 20mg", category: "Antacids", current: 4230, available: 4000, reserved: 230, reorder: 1500, valuation: 88000, warehouse: "Branch Store", lastUpdated: "2024-06-11" },
  { id: "INV-005", medicine: "Atorvastatin 10mg", category: "Cardiac", current: 2940, available: 2700, reserved: 240, reorder: 1200, valuation: 129600, warehouse: "Cold Storage", lastUpdated: "2024-06-09" },
  { id: "INV-006", medicine: "Aspirin 75mg", category: "Analgesics", current: 540, available: 480, reserved: 60, reorder: 2000, valuation: 4080, warehouse: "Main Warehouse", lastUpdated: "2024-06-08" },
  { id: "INV-007", medicine: "Ibuprofen 400mg", category: "Analgesics", current: 7200, available: 7000, reserved: 200, reorder: 2000, valuation: 126000, warehouse: "Main Warehouse", lastUpdated: "2024-06-11" },
  { id: "INV-008", medicine: "Ciprofloxacin 500mg", category: "Antibiotics", current: 0, available: 0, reserved: 0, reorder: 1000, valuation: 0, warehouse: "Branch Store", lastUpdated: "2024-06-01" },
  { id: "INV-009", medicine: "Lisinopril 10mg", category: "Cardiac", current: 1890, available: 1800, reserved: 90, reorder: 800, valuation: 63000, warehouse: "Cold Storage", lastUpdated: "2024-06-10" },
  { id: "INV-010", medicine: "Salbutamol Inhaler", category: "Respiratory", current: 620, available: 600, reserved: 20, reorder: 400, valuation: 33000, warehouse: "Main Warehouse", lastUpdated: "2024-06-09" },
];

const getStockStatus = (current: number, reorder: number) => {
  if (current === 0) return { label: "Out of Stock", bg: "#fef2f2", color: "#dc2626" };
  if (current < reorder * 0.5) return { label: "Critical Low", bg: "#fef2f2", color: "#dc2626" };
  if (current < reorder) return { label: "Low Stock", bg: "#fffbeb", color: "#d97706" };
  return { label: "In Stock", bg: "#f0fdf4", color: "#16a34a" };
};

export function Inventory() {
  const [inventory, setInventory] = useState(initialInventory);
  const [search, setSearch] = useState("");
  const [warehouseFilter, setWarehouseFilter] = useState("All");
  const [showAdjust, setShowAdjust] = useState<typeof initialInventory[0] | null>(null);
  const [adjustQty, setAdjustQty] = useState("");
  const [adjustReason, setAdjustReason] = useState("correction");

  const warehouses = ["All", "Main Warehouse", "Cold Storage", "Branch Store"];

  const filtered = inventory.filter((i) => {
    const q = search.toLowerCase();
    return (
      (warehouseFilter === "All" || i.warehouse === warehouseFilter) &&
      (i.medicine.toLowerCase().includes(q) || i.category.toLowerCase().includes(q) || i.id.toLowerCase().includes(q))
    );
  });

  const totalValue = inventory.reduce((s, i) => s + i.valuation, 0);
  const outOfStock = inventory.filter((i) => i.current === 0).length;
  const lowStock = inventory.filter((i) => i.current > 0 && i.current < i.reorder).length;

  const handleAdjust = () => {
    if (!showAdjust || !adjustQty) return;
    const delta = parseInt(adjustQty);
    setInventory((prev) => prev.map((item) =>
      item.id === showAdjust.id
        ? { ...item, current: Math.max(0, item.current + delta), available: Math.max(0, item.available + delta), lastUpdated: new Date().toISOString().split("T")[0] }
        : item
    ));
    setShowAdjust(null);
    setAdjustQty("");
  };

  return (
    <div className="space-y-5">
      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Inventory Value", value: `$${(totalValue / 1000).toFixed(0)}K`, icon: <BarChart3 className="w-5 h-5" />, color: "#1d5fdb", bg: "#eff6ff" },
          { label: "Total SKUs", value: inventory.length, icon: <Package className="w-5 h-5" />, color: "#059669", bg: "#f0fdf4" },
          { label: "Low Stock Items", value: lowStock, icon: <TrendingDown className="w-5 h-5" />, color: "#d97706", bg: "#fffbeb" },
          { label: "Out of Stock", value: outOfStock, icon: <AlertTriangle className="w-5 h-5" />, color: "#dc2626", bg: "#fef2f2" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl p-4 flex items-center gap-3" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: s.bg, color: s.color }}>{s.icon}</div>
            <div>
              <div style={{ fontSize: "22px", fontWeight: 700, color: "#0f1c35", letterSpacing: "-0.02em" }}>{s.value}</div>
              <div style={{ fontSize: "12px", color: "#94a3b8" }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="rounded-xl p-4 flex flex-col sm:flex-row gap-3 items-center justify-between" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
        <div className="flex gap-3 flex-1">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "#94a3b8" }} />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search inventory..." className="w-full pl-9 pr-4 py-2 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }} />
          </div>
          <select value={warehouseFilter} onChange={(e) => setWarehouseFilter(e.target.value)} className="px-3 py-2 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px", color: "#374151" }}>
            {warehouses.map((w) => <option key={w} value={w}>{w}</option>)}
          </select>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg border hover:bg-gray-50" style={{ fontSize: "13px", color: "#64748b", border: "1px solid #e2e8f0" }}>
            <Download className="w-4 h-4" />Export
          </button>
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg border hover:bg-gray-50" style={{ fontSize: "13px", color: "#64748b", border: "1px solid #e2e8f0" }}>
            <RefreshCw className="w-4 h-4" />Sync
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl overflow-hidden" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ background: "#f8fafc", borderBottom: "1px solid #f1f5f9" }}>
                {["ID", "Medicine", "Category", "Current Stock", "Available", "Reserved", "Reorder Point", "Valuation", "Warehouse", "Status", "Action"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left whitespace-nowrap" style={{ fontSize: "11px", fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => {
                const status = getStockStatus(item.current, item.reorder);
                return (
                  <tr key={item.id} className="hover:bg-gray-50 transition-colors" style={{ borderBottom: "1px solid #f8fafc" }}>
                    <td className="px-4 py-3.5" style={{ fontSize: "12px", fontFamily: "JetBrains Mono, monospace", color: "#1d5fdb", fontWeight: 600 }}>{item.id}</td>
                    <td className="px-4 py-3.5" style={{ fontSize: "13px", fontWeight: 600, color: "#0f1c35", whiteSpace: "nowrap" }}>{item.medicine}</td>
                    <td className="px-4 py-3.5"><span className="px-2 py-1 rounded-md" style={{ background: "#eff6ff", color: "#2563eb", fontSize: "11px", fontWeight: 600 }}>{item.category}</span></td>
                    <td className="px-4 py-3.5">
                      <div>
                        <div style={{ fontSize: "14px", fontWeight: 700, color: item.current < item.reorder ? "#dc2626" : "#0f1c35", fontFamily: "JetBrains Mono, monospace" }}>{item.current.toLocaleString()}</div>
                        <div className="w-24 h-1.5 rounded-full mt-1.5" style={{ background: "#f1f5f9" }}>
                          <div className="h-full rounded-full transition-all" style={{ width: `${Math.min(100, (item.current / (item.reorder * 3)) * 100)}%`, background: item.current === 0 ? "#dc2626" : item.current < item.reorder ? "#d97706" : "#1d5fdb" }} />
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5" style={{ fontSize: "13px", color: "#374151", fontFamily: "JetBrains Mono, monospace" }}>{item.available.toLocaleString()}</td>
                    <td className="px-4 py-3.5" style={{ fontSize: "13px", color: "#64748b", fontFamily: "JetBrains Mono, monospace" }}>{item.reserved.toLocaleString()}</td>
                    <td className="px-4 py-3.5" style={{ fontSize: "13px", color: "#94a3b8", fontFamily: "JetBrains Mono, monospace" }}>{item.reorder.toLocaleString()}</td>
                    <td className="px-4 py-3.5" style={{ fontSize: "13px", fontWeight: 700, color: "#059669", fontFamily: "JetBrains Mono, monospace" }}>${item.valuation.toLocaleString()}</td>
                    <td className="px-4 py-3.5" style={{ fontSize: "13px", color: "#64748b", whiteSpace: "nowrap" }}>{item.warehouse}</td>
                    <td className="px-4 py-3.5">
                      <span className="px-2 py-1 rounded-md" style={{ background: status.bg, color: status.color, fontSize: "11px", fontWeight: 600, whiteSpace: "nowrap" }}>{status.label}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <button onClick={() => setShowAdjust(item)} className="flex items-center gap-1 px-2.5 py-1.5 rounded-md transition-colors hover:bg-amber-50" style={{ fontSize: "12px", color: "#d97706", fontWeight: 500, border: "1px solid #fde68a" }}>
                        <Edit2 className="w-3 h-3" />Adjust
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stock Adjustment Modal */}
      {showAdjust && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="rounded-2xl w-full max-w-md shadow-2xl" style={{ background: "#ffffff" }}>
            <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: "1px solid #f1f5f9" }}>
              <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#0f1c35" }}>Stock Adjustment</h2>
              <button onClick={() => setShowAdjust(null)} className="p-2 rounded-lg hover:bg-gray-100"><X className="w-5 h-5" style={{ color: "#64748b" }} /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="p-4 rounded-xl" style={{ background: "#eff6ff" }}>
                <div style={{ fontSize: "14px", fontWeight: 700, color: "#0f1c35" }}>{showAdjust.medicine}</div>
                <div style={{ fontSize: "13px", color: "#64748b", marginTop: "4px" }}>Current stock: <strong style={{ color: "#1d5fdb" }}>{showAdjust.current.toLocaleString()}</strong> units</div>
              </div>
              <div>
                <label style={{ fontSize: "12px", fontWeight: 600, color: "#374151", display: "block", marginBottom: "6px" }}>Adjustment Quantity (+ to add, - to reduce)</label>
                <input type="number" value={adjustQty} onChange={(e) => setAdjustQty(e.target.value)} className="w-full px-3 py-2.5 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "14px" }} placeholder="e.g. +500 or -200" />
              </div>
              <div>
                <label style={{ fontSize: "12px", fontWeight: 600, color: "#374151", display: "block", marginBottom: "6px" }}>Reason</label>
                <select value={adjustReason} onChange={(e) => setAdjustReason(e.target.value)} className="w-full px-3 py-2.5 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }}>
                  {["correction", "damage", "expiry-write-off", "stock-count", "transfer"].map((r) => <option key={r} value={r}>{r.replace(/-/g, " ")}</option>)}
                </select>
              </div>
              {adjustQty && (
                <div className="p-3 rounded-lg" style={{ background: "#f8fafc", border: "1px solid #e2e8f0" }}>
                  <div style={{ fontSize: "13px", color: "#64748b" }}>New stock after adjustment:</div>
                  <div style={{ fontSize: "16px", fontWeight: 700, color: "#1d5fdb", marginTop: "4px" }}>{Math.max(0, showAdjust.current + parseInt(adjustQty || "0")).toLocaleString()} units</div>
                </div>
              )}
            </div>
            <div className="flex gap-3 px-6 py-4" style={{ borderTop: "1px solid #f1f5f9" }}>
              <button onClick={() => setShowAdjust(null)} className="flex-1 py-2.5 rounded-lg border hover:bg-gray-50" style={{ fontSize: "13px", color: "#64748b", border: "1px solid #e2e8f0" }}>Cancel</button>
              <button onClick={handleAdjust} className="flex-1 py-2.5 rounded-lg" style={{ background: "#1d5fdb", color: "#ffffff", fontSize: "13px", fontWeight: 600 }}>Apply Adjustment</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
