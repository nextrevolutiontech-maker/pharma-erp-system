import { useState } from "react";
import { Plus, Search, Eye, Edit2, Trash2, X, Phone, Mail, MapPin, CreditCard } from "lucide-react";

const initialCustomers = [
  { id: "CUS-001", name: "City Hospital Pvt Ltd", type: "Hospital", contact: "Dr. Rajan Kumar", phone: "+91 98765 43210", email: "procurement@cityhospital.com", city: "Mumbai", creditLimit: 500000, outstanding: 48200, totalOrders: 284, totalValue: 2840000, status: "active", joinDate: "2022-01-15" },
  { id: "CUS-002", name: "Green Pharmacy Chain", type: "Pharmacy", contact: "Mr. Suresh Patel", phone: "+91 87654 32109", email: "orders@greenpharm.com", city: "Delhi", creditLimit: 200000, outstanding: 32180, totalOrders: 156, totalValue: 1240000, status: "active", joinDate: "2022-03-20" },
  { id: "CUS-003", name: "MedCare Distributors", type: "Distributor", contact: "Ms. Priya Singh", phone: "+91 76543 21098", email: "medcare@dist.com", city: "Bangalore", creditLimit: 1000000, outstanding: 147600, totalOrders: 421, totalValue: 8420000, status: "active", joinDate: "2021-08-10" },
  { id: "CUS-004", name: "Apollo Pharmacy", type: "Pharmacy Chain", contact: "Mr. Anil Sharma", phone: "+91 65432 10987", email: "apollo@pharma.com", city: "Chennai", creditLimit: 750000, outstanding: 0, totalOrders: 198, totalValue: 3960000, status: "active", joinDate: "2021-11-05" },
  { id: "CUS-005", name: "National Medical Store", type: "Medical Store", contact: "Mr. Vijay Kumar", phone: "+91 54321 09876", email: "national@med.com", city: "Hyderabad", creditLimit: 100000, outstanding: 28940, totalOrders: 87, totalValue: 436000, status: "inactive", joinDate: "2023-02-14" },
  { id: "CUS-006", name: "Sunrise Healthcare", type: "Hospital", contact: "Dr. Meena Joshi", phone: "+91 43210 98765", email: "sunrise@health.com", city: "Pune", creditLimit: 300000, outstanding: 0, totalOrders: 142, totalValue: 1420000, status: "active", joinDate: "2022-07-22" },
];

const types = ["All", "Hospital", "Pharmacy", "Pharmacy Chain", "Distributor", "Medical Store"];

export function Customers() {
  const [customers, setCustomers] = useState(initialCustomers);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [viewCustomer, setViewCustomer] = useState<typeof initialCustomers[0] | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", type: "Hospital", contact: "", phone: "", email: "", city: "", creditLimit: "" });

  const filtered = customers.filter((c) => {
    const q = search.toLowerCase();
    return (
      (typeFilter === "All" || c.type === typeFilter) &&
      (c.name.toLowerCase().includes(q) || c.id.toLowerCase().includes(q) || c.city.toLowerCase().includes(q))
    );
  });

  const handleAdd = () => {
    setCustomers(prev => [...prev, { ...form, id: `CUS-${String(prev.length + 1).padStart(3, "0")}`, creditLimit: parseInt(form.creditLimit) || 0, outstanding: 0, totalOrders: 0, totalValue: 0, status: "active", joinDate: new Date().toISOString().split("T")[0] }]);
    setShowAdd(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p style={{ fontSize: "13px", color: "#94a3b8" }}>{filtered.length} customers</p>
        <button onClick={() => setShowAdd(true)} className="flex items-center gap-2 px-4 py-2 rounded-lg" style={{ background: "#1d5fdb", color: "#ffffff", fontSize: "13px", fontWeight: 600 }}>
          <Plus className="w-4 h-4" />Add Customer
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Customers", value: customers.length },
          { label: "Active", value: customers.filter(c => c.status === "active").length },
          { label: "Total Outstanding", value: `$${customers.reduce((s, c) => s + c.outstanding, 0).toLocaleString()}` },
        ].map((s) => (
          <div key={s.label} className="rounded-xl p-4" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
            <div style={{ fontSize: "24px", fontWeight: 700, color: "#0f1c35" }}>{s.value}</div>
            <div style={{ fontSize: "12px", color: "#94a3b8", marginTop: "4px" }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="rounded-xl p-4 flex gap-3" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "#94a3b8" }} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search customers..." className="w-full pl-9 pr-4 py-2 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }} />
        </div>
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="px-3 py-2 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }}>
          {types.map((t) => <option key={t} value={t}>{t === "All" ? "All Types" : t}</option>)}
        </select>
      </div>

      <div className="rounded-xl overflow-hidden" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ background: "#f8fafc", borderBottom: "1px solid #f1f5f9" }}>
                {["Customer", "Type", "Contact", "City", "Credit Limit", "Outstanding", "Total Orders", "Status", "Actions"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left whitespace-nowrap" style={{ fontSize: "11px", fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id} className="hover:bg-gray-50 transition-colors" style={{ borderBottom: "1px solid #f8fafc" }}>
                  <td className="px-4 py-3.5">
                    <div style={{ fontSize: "13px", fontWeight: 600, color: "#0f1c35" }}>{c.name}</div>
                    <div style={{ fontSize: "11px", color: "#94a3b8", fontFamily: "JetBrains Mono, monospace" }}>{c.id}</div>
                  </td>
                  <td className="px-4 py-3.5"><span className="px-2 py-1 rounded-md" style={{ background: "#eff6ff", color: "#2563eb", fontSize: "11px", fontWeight: 600 }}>{c.type}</span></td>
                  <td className="px-4 py-3.5" style={{ fontSize: "13px", color: "#374151" }}>{c.contact}</td>
                  <td className="px-4 py-3.5" style={{ fontSize: "13px", color: "#64748b" }}>{c.city}</td>
                  <td className="px-4 py-3.5" style={{ fontSize: "13px", fontFamily: "JetBrains Mono, monospace", color: "#374151" }}>${c.creditLimit.toLocaleString()}</td>
                  <td className="px-4 py-3.5" style={{ fontSize: "13px", fontWeight: 600, fontFamily: "JetBrains Mono, monospace", color: c.outstanding > 0 ? "#dc2626" : "#16a34a" }}>${c.outstanding.toLocaleString()}</td>
                  <td className="px-4 py-3.5" style={{ fontSize: "13px", color: "#374151" }}>{c.totalOrders}</td>
                  <td className="px-4 py-3.5">
                    <span className="px-2 py-1 rounded-md" style={{ background: c.status === "active" ? "#f0fdf4" : "#fef2f2", color: c.status === "active" ? "#16a34a" : "#dc2626", fontSize: "11px", fontWeight: 600 }}>{c.status === "active" ? "Active" : "Inactive"}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex gap-1">
                      <button onClick={() => setViewCustomer(c)} className="p-1.5 rounded-md hover:bg-blue-50" style={{ color: "#1d5fdb" }}><Eye className="w-3.5 h-3.5" /></button>
                      <button className="p-1.5 rounded-md hover:bg-amber-50" style={{ color: "#d97706" }}><Edit2 className="w-3.5 h-3.5" /></button>
                      <button onClick={() => setDeleteId(c.id)} className="p-1.5 rounded-md hover:bg-red-50" style={{ color: "#dc2626" }}><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Modal */}
      {viewCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="rounded-2xl w-full max-w-lg shadow-2xl" style={{ background: "#ffffff" }}>
            <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: "1px solid #f1f5f9" }}>
              <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#0f1c35" }}>Customer Profile</h2>
              <button onClick={() => setViewCustomer(null)} className="p-2 rounded-lg hover:bg-gray-100"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-4 mb-5 p-4 rounded-xl" style={{ background: "#eff6ff" }}>
                <div className="w-14 h-14 rounded-xl flex items-center justify-center" style={{ background: "#1d5fdb", fontSize: "18px", fontWeight: 700, color: "#ffffff" }}>
                  {viewCustomer.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <div style={{ fontSize: "17px", fontWeight: 700, color: "#0f1c35" }}>{viewCustomer.name}</div>
                  <div style={{ fontSize: "13px", color: "#1d5fdb", fontWeight: 500 }}>{viewCustomer.type}</div>
                  <div style={{ fontSize: "12px", color: "#64748b" }}>{viewCustomer.id} · Member since {viewCustomer.joinDate}</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-5">
                {[
                  { icon: <Phone className="w-4 h-4" />, label: viewCustomer.phone },
                  { icon: <Mail className="w-4 h-4" />, label: viewCustomer.email },
                  { icon: <MapPin className="w-4 h-4" />, label: viewCustomer.city },
                  { icon: <CreditCard className="w-4 h-4" />, label: `Credit: $${viewCustomer.creditLimit.toLocaleString()}` },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 p-3 rounded-lg" style={{ background: "#f8fafc" }}>
                    <span style={{ color: "#64748b" }}>{item.icon}</span>
                    <span style={{ fontSize: "13px", color: "#374151" }}>{item.label}</span>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Total Orders", value: viewCustomer.totalOrders },
                  { label: "Total Value", value: `$${(viewCustomer.totalValue / 1000).toFixed(0)}K` },
                  { label: "Outstanding", value: `$${viewCustomer.outstanding.toLocaleString()}` },
                ].map((s) => (
                  <div key={s.label} className="p-3 rounded-xl text-center" style={{ background: "#f8fafc" }}>
                    <div style={{ fontSize: "20px", fontWeight: 700, color: "#0f1c35" }}>{s.value}</div>
                    <div style={{ fontSize: "12px", color: "#94a3b8", marginTop: "2px" }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="rounded-2xl w-full max-w-lg shadow-2xl" style={{ background: "#ffffff" }}>
            <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: "1px solid #f1f5f9" }}>
              <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#0f1c35" }}>Add Customer</h2>
              <button onClick={() => setShowAdd(false)} className="p-2 rounded-lg hover:bg-gray-100"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 grid grid-cols-2 gap-4">
              {[
                { label: "Company Name", key: "name" }, { label: "Contact Person", key: "contact" },
                { label: "Phone", key: "phone" }, { label: "Email", key: "email" },
                { label: "City", key: "city" }, { label: "Credit Limit ($)", key: "creditLimit" },
              ].map((f) => (
                <div key={f.key} className={f.key === "name" ? "col-span-2" : ""}>
                  <label style={{ fontSize: "12px", fontWeight: 600, color: "#374151", display: "block", marginBottom: "6px" }}>{f.label}</label>
                  <input value={(form as any)[f.key]} onChange={(e) => setForm(p => ({ ...p, [f.key]: e.target.value }))} className="w-full px-3 py-2.5 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }} />
                </div>
              ))}
              <div className="col-span-2">
                <label style={{ fontSize: "12px", fontWeight: 600, color: "#374151", display: "block", marginBottom: "6px" }}>Customer Type</label>
                <select value={form.type} onChange={(e) => setForm(p => ({ ...p, type: e.target.value }))} className="w-full px-3 py-2.5 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }}>
                  {types.filter(t => t !== "All").map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>
            <div className="flex gap-3 px-6 py-4" style={{ borderTop: "1px solid #f1f5f9" }}>
              <button onClick={() => setShowAdd(false)} className="flex-1 py-2.5 rounded-lg border" style={{ fontSize: "13px", color: "#64748b", border: "1px solid #e2e8f0" }}>Cancel</button>
              <button onClick={handleAdd} className="flex-1 py-2.5 rounded-lg" style={{ background: "#1d5fdb", color: "#ffffff", fontSize: "13px", fontWeight: 600 }}>Add Customer</button>
            </div>
          </div>
        </div>
      )}

      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="rounded-2xl p-6 w-full max-w-sm shadow-2xl" style={{ background: "#ffffff" }}>
            <h3 style={{ fontSize: "17px", fontWeight: 700, color: "#0f1c35", marginBottom: "8px" }}>Remove Customer?</h3>
            <p style={{ fontSize: "14px", color: "#64748b", marginBottom: "20px" }}>All order and payment history will be retained. Customer will be archived.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteId(null)} className="flex-1 py-2.5 rounded-lg border" style={{ fontSize: "13px", color: "#64748b", border: "1px solid #e2e8f0" }}>Cancel</button>
              <button onClick={() => { setCustomers(p => p.filter(c => c.id !== deleteId)); setDeleteId(null); }} className="flex-1 py-2.5 rounded-lg" style={{ background: "#dc2626", color: "#ffffff", fontSize: "13px", fontWeight: 600 }}>Remove</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
