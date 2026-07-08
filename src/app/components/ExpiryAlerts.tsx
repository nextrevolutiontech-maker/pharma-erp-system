import { useState } from "react";
import { AlertTriangle, Clock, Package, CheckCircle, X, Bell } from "lucide-react";

const expiryData = [
  { id: "B-2024-0005", medicine: "Aspirin 75mg", batch: "ASP-2023-081", qty: 540, expDate: "2024-08-19", daysLeft: -120, warehouse: "Main Warehouse", action: "Dispose", category: "Analgesics" },
  { id: "B-2024-0012", medicine: "Insulin Regular", batch: "INS-2024-034", qty: 84, expDate: "2024-06-28", daysLeft: 17, warehouse: "Cold Storage", action: "Return to Supplier", category: "Diabetes" },
  { id: "B-2024-0002", medicine: "Amoxicillin 250mg", batch: "AMX-2024-012", qty: 1410, expDate: "2025-02-09", daysLeft: 43, warehouse: "Cold Storage", action: "Discount Sale", category: "Antibiotics" },
  { id: "B-2024-0008", medicine: "Ciprofloxacin 500mg", batch: "CIP-2024-021", qty: 890, expDate: "2025-03-28", daysLeft: 90, warehouse: "Branch Store", action: "Priority Sale", category: "Antibiotics" },
  { id: "B-2024-0015", medicine: "Metronidazole 400mg", batch: "MET-2024-007", qty: 240, expDate: "2025-04-15", daysLeft: 108, warehouse: "Main Warehouse", action: "Monitor", category: "Antibiotics" },
  { id: "B-2024-0018", medicine: "Doxycycline 100mg", batch: "DOX-2024-019", qty: 480, expDate: "2025-04-30", daysLeft: 123, warehouse: "Branch Store", action: "Monitor", category: "Antibiotics" },
  { id: "B-2024-0022", medicine: "Atenolol 50mg", batch: "ATN-2024-003", qty: 1200, expDate: "2025-06-10", daysLeft: 164, warehouse: "Main Warehouse", action: "Normal", category: "Cardiac" },
];

const getExpiryCategory = (days: number) => {
  if (days < 0) return { label: "Expired", bg: "#fef2f2", color: "#dc2626", ring: "#dc2626" };
  if (days <= 30) return { label: "< 30 Days", bg: "#fef2f2", color: "#dc2626", ring: "#dc2626" };
  if (days <= 60) return { label: "< 60 Days", bg: "#fff7ed", color: "#ea580c", ring: "#ea580c" };
  if (days <= 90) return { label: "< 90 Days", bg: "#fffbeb", color: "#d97706", ring: "#d97706" };
  return { label: "> 90 Days", bg: "#f0fdf4", color: "#16a34a", ring: "#16a34a" };
};

const tabs = ["All", "Expired", "< 30 Days", "< 60 Days", "< 90 Days", "> 90 Days"];

export function ExpiryAlerts() {
  const [activeTab, setActiveTab] = useState("All");
  const [dismissed, setDismissed] = useState<string[]>([]);

  const filtered = expiryData.filter((item) => {
    if (dismissed.includes(item.id)) return false;
    const cat = getExpiryCategory(item.daysLeft);
    if (activeTab === "All") return true;
    return cat.label === activeTab;
  });

  const counts = tabs.map((tab) => ({
    tab,
    count: expiryData.filter((item) => {
      if (tab === "All") return true;
      return getExpiryCategory(item.daysLeft).label === tab;
    }).length,
  }));

  const urgentCount = expiryData.filter((item) => item.daysLeft <= 30).length;

  return (
    <div className="space-y-5">
      {urgentCount > 0 && (
        <div className="flex items-center gap-3 p-4 rounded-xl" style={{ background: "#fef2f2", border: "1px solid #fecaca" }}>
          <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "#dc2626" }}>
            <AlertTriangle className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <div style={{ fontSize: "14px", fontWeight: 700, color: "#991b1b" }}>Urgent Expiry Alert</div>
            <div style={{ fontSize: "13px", color: "#dc2626" }}>{urgentCount} batches expire within 30 days or are already expired. Immediate action required.</div>
          </div>
          <Bell className="w-5 h-5" style={{ color: "#dc2626" }} />
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
        {counts.map(({ tab, count }) => {
          const active = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg whitespace-nowrap transition-all"
              style={{ background: active ? "#1d5fdb" : "#ffffff", color: active ? "#ffffff" : "#64748b", fontSize: "13px", fontWeight: active ? 600 : 400, border: "1px solid", borderColor: active ? "#1d5fdb" : "#e2e8f0" }}
            >
              {tab}
              <span className="px-1.5 py-0.5 rounded-md" style={{ background: active ? "rgba(255,255,255,0.2)" : "#f1f5f9", color: active ? "#ffffff" : "#64748b", fontSize: "11px", fontWeight: 600 }}>{count}</span>
            </button>
          );
        })}
      </div>

      {/* Cards */}
      <div className="space-y-3">
        {filtered.map((item) => {
          const cat = getExpiryCategory(item.daysLeft);
          return (
            <div key={item.id} className="rounded-xl p-4 flex items-center gap-4" style={{ background: "#ffffff", border: `1px solid`, borderColor: item.daysLeft <= 30 ? "#fecaca" : "#f1f5f9" }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: cat.bg }}>
                <Package className="w-6 h-6" style={{ color: cat.color }} />
              </div>
              <div className="flex-1 grid grid-cols-2 md:grid-cols-5 gap-3 items-center">
                <div className="col-span-2 md:col-span-1">
                  <div style={{ fontSize: "14px", fontWeight: 700, color: "#0f1c35" }}>{item.medicine}</div>
                  <div style={{ fontSize: "11px", color: "#94a3b8", fontFamily: "JetBrains Mono, monospace" }}>{item.batch}</div>
                </div>
                <div>
                  <div style={{ fontSize: "11px", color: "#94a3b8", marginBottom: "2px" }}>EXPIRY DATE</div>
                  <div style={{ fontSize: "13px", fontWeight: 600, color: "#374151" }}>{item.expDate}</div>
                </div>
                <div>
                  <div style={{ fontSize: "11px", color: "#94a3b8", marginBottom: "2px" }}>DAYS LEFT</div>
                  <div style={{ fontSize: "15px", fontWeight: 700, color: cat.color }}>{item.daysLeft < 0 ? "Expired" : `${item.daysLeft} days`}</div>
                </div>
                <div>
                  <div style={{ fontSize: "11px", color: "#94a3b8", marginBottom: "2px" }}>QTY / LOCATION</div>
                  <div style={{ fontSize: "13px", color: "#374151" }}>{item.qty.toLocaleString()} · {item.warehouse}</div>
                </div>
                <div>
                  <div style={{ fontSize: "11px", color: "#94a3b8", marginBottom: "4px" }}>RECOMMENDED ACTION</div>
                  <span className="px-2 py-1 rounded-md" style={{ background: cat.bg, color: cat.color, fontSize: "11px", fontWeight: 600 }}>{item.action}</span>
                </div>
              </div>
              <div className="flex flex-col gap-2 items-end">
                <button className="px-3 py-1.5 rounded-lg hover:bg-blue-700 transition-colors" style={{ background: "#1d5fdb", color: "#ffffff", fontSize: "12px", fontWeight: 600, whiteSpace: "nowrap" }}>
                  Take Action
                </button>
                <button onClick={() => setDismissed((p) => [...p, item.id])} className="p-1.5 rounded-md hover:bg-gray-100 transition-colors" title="Dismiss">
                  <X className="w-4 h-4" style={{ color: "#94a3b8" }} />
                </button>
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 rounded-xl" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
            <CheckCircle className="w-12 h-12 mb-3" style={{ color: "#16a34a" }} />
            <div style={{ fontSize: "16px", fontWeight: 600, color: "#0f1c35" }}>No expiry alerts in this category</div>
            <div style={{ fontSize: "14px", color: "#94a3b8", marginTop: "4px" }}>All batches in this range are managed.</div>
          </div>
        )}
      </div>
    </div>
  );
}
