import { useState } from "react";
import { Plus, Search, Eye, Edit2, X, Star, Phone, Mail, Globe } from "lucide-react";

const initialSuppliers = [
  { id: "SUP-001", name: "PharmaCorp Ltd", contact: "Mr. Ashok Mehta", phone: "+91 99887 76654", email: "sales@pharmacorp.com", website: "www.pharmacorp.com", city: "Mumbai", category: "Manufacturer", products: 128, totalPurchase: 4280000, outstanding: 142800, rating: 4.8, status: "active", leadTime: "7 days", joinDate: "2021-01-10" },
  { id: "SUP-002", name: "MediGen Inc", contact: "Ms. Radha Iyer", phone: "+91 88776 65543", email: "procurement@medigen.com", website: "www.medigen.in", city: "Chennai", category: "Manufacturer", products: 86, totalPurchase: 2840000, outstanding: 89400, rating: 4.5, status: "active", leadTime: "10 days", joinDate: "2021-04-15" },
  { id: "SUP-003", name: "BioHealth Co", contact: "Dr. Raj Sharma", phone: "+91 77665 54432", email: "orders@biohealth.com", website: "www.biohealth.co.in", city: "Hyderabad", category: "Manufacturer", products: 64, totalPurchase: 1920000, outstanding: 224600, rating: 4.2, status: "active", leadTime: "5 days", joinDate: "2021-08-20" },
  { id: "SUP-004", name: "Zenith Pharma", contact: "Mr. Kiran Reddy", phone: "+91 66554 43321", email: "supply@zenith.com", website: "www.zenithpharma.com", city: "Bangalore", category: "Distributor", products: 142, totalPurchase: 3560000, outstanding: 67200, rating: 4.6, status: "active", leadTime: "3 days", joinDate: "2020-11-05" },
  { id: "SUP-005", name: "CurePlus Labs", contact: "Ms. Sunita Verma", phone: "+91 55443 32210", email: "sales@cureplus.com", website: "www.cureplus.in", city: "Delhi", category: "Manufacturer", products: 52, totalPurchase: 1240000, outstanding: 0, rating: 4.0, status: "active", leadTime: "14 days", joinDate: "2022-03-18" },
  { id: "SUP-006", name: "MedSource International", contact: "Mr. James Wilson", phone: "+1 555 234 5678", email: "india@medsource.com", website: "www.medsource.com", city: "Import", category: "Importer", products: 34, totalPurchase: 840000, outstanding: 185400, rating: 3.8, status: "inactive", leadTime: "21 days", joinDate: "2022-09-01" },
];

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex items-center gap-1">
    {[1, 2, 3, 4, 5].map((s) => (
      <Star key={s} className="w-3.5 h-3.5" style={{ color: s <= Math.floor(rating) ? "#f59e0b" : "#e2e8f0", fill: s <= Math.floor(rating) ? "#f59e0b" : "none" }} />
    ))}
    <span style={{ fontSize: "12px", color: "#64748b", marginLeft: "4px" }}>{rating}</span>
  </div>
);

export function Suppliers() {
  const [suppliers, setSuppliers] = useState(initialSuppliers);
  const [search, setSearch] = useState("");
  const [viewSupplier, setViewSupplier] = useState<typeof initialSuppliers[0] | null>(null);
  const [showAdd, setShowAdd] = useState(false);

  const filtered = suppliers.filter((s) => {
    const q = search.toLowerCase();
    return s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q) || s.city.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p style={{ fontSize: "13px", color: "#94a3b8" }}>{filtered.length} suppliers</p>
        <button onClick={() => setShowAdd(true)} className="flex items-center gap-2 px-4 py-2 rounded-lg" style={{ background: "#1d5fdb", color: "#ffffff", fontSize: "13px", fontWeight: 600 }}>
          <Plus className="w-4 h-4" />Add Supplier
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Suppliers", value: suppliers.length },
          { label: "Total Purchases", value: `$${(suppliers.reduce((s, sup) => s + sup.totalPurchase, 0) / 1000000).toFixed(1)}M` },
          { label: "Outstanding Payable", value: `$${suppliers.reduce((s, sup) => s + sup.outstanding, 0).toLocaleString()}` },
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
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search suppliers..." className="w-full pl-9 pr-4 py-2 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((supplier) => (
          <div key={supplier.id} className="rounded-xl p-5 hover:shadow-md transition-shadow" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: "#eff6ff", fontSize: "15px", fontWeight: 700, color: "#1d5fdb" }}>
                  {supplier.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <div style={{ fontSize: "14px", fontWeight: 700, color: "#0f1c35" }}>{supplier.name}</div>
                  <div style={{ fontSize: "11px", color: "#94a3b8", fontFamily: "JetBrains Mono, monospace" }}>{supplier.id}</div>
                </div>
              </div>
              <span className="px-2 py-1 rounded-md" style={{ background: supplier.status === "active" ? "#f0fdf4" : "#fef2f2", color: supplier.status === "active" ? "#16a34a" : "#dc2626", fontSize: "11px", fontWeight: 600 }}>
                {supplier.status === "active" ? "Active" : "Inactive"}
              </span>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2" style={{ fontSize: "12px", color: "#64748b" }}>
                <Phone className="w-3.5 h-3.5" />{supplier.phone}
              </div>
              <div className="flex items-center gap-2" style={{ fontSize: "12px", color: "#64748b" }}>
                <Mail className="w-3.5 h-3.5" />{supplier.email}
              </div>
              <div className="flex items-center gap-2" style={{ fontSize: "12px", color: "#64748b" }}>
                <Globe className="w-3.5 h-3.5" />{supplier.city} · Lead time: {supplier.leadTime}
              </div>
            </div>

            <StarRating rating={supplier.rating} />

            <div className="grid grid-cols-3 gap-2 mt-4 pt-4" style={{ borderTop: "1px solid #f1f5f9" }}>
              {[
                { label: "Products", value: supplier.products },
                { label: "Purchases", value: `$${(supplier.totalPurchase / 1000).toFixed(0)}K` },
                { label: "Payable", value: `$${(supplier.outstanding / 1000).toFixed(0)}K` },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <div style={{ fontSize: "15px", fontWeight: 700, color: "#0f1c35" }}>{s.value}</div>
                  <div style={{ fontSize: "11px", color: "#94a3b8" }}>{s.label}</div>
                </div>
              ))}
            </div>

            <button onClick={() => setViewSupplier(supplier)} className="w-full mt-4 py-2 rounded-lg border hover:bg-blue-50 transition-colors" style={{ fontSize: "13px", color: "#1d5fdb", fontWeight: 500, border: "1px solid #bfdbfe" }}>
              View Profile
            </button>
          </div>
        ))}
      </div>

      {/* View Modal */}
      {viewSupplier && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="rounded-2xl w-full max-w-lg shadow-2xl" style={{ background: "#ffffff" }}>
            <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: "1px solid #f1f5f9" }}>
              <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#0f1c35" }}>Supplier Profile</h2>
              <button onClick={() => setViewSupplier(null)} className="p-2 rounded-lg hover:bg-gray-100"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-xl" style={{ background: "#eff6ff" }}>
                <div className="w-14 h-14 rounded-xl flex items-center justify-center" style={{ background: "#1d5fdb", fontSize: "18px", fontWeight: 700, color: "#ffffff" }}>
                  {viewSupplier.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <div style={{ fontSize: "17px", fontWeight: 700, color: "#0f1c35" }}>{viewSupplier.name}</div>
                  <div style={{ fontSize: "13px", color: "#1d5fdb" }}>{viewSupplier.category}</div>
                  <StarRating rating={viewSupplier.rating} />
                </div>
              </div>
              {[
                { label: "Contact Person", value: viewSupplier.contact },
                { label: "Phone", value: viewSupplier.phone },
                { label: "Email", value: viewSupplier.email },
                { label: "Website", value: viewSupplier.website },
                { label: "City", value: viewSupplier.city },
                { label: "Lead Time", value: viewSupplier.leadTime },
                { label: "Total Purchases", value: `$${viewSupplier.totalPurchase.toLocaleString()}` },
                { label: "Outstanding Payable", value: `$${viewSupplier.outstanding.toLocaleString()}` },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between py-2" style={{ borderBottom: "1px solid #f8fafc" }}>
                  <span style={{ fontSize: "13px", color: "#94a3b8" }}>{row.label}</span>
                  <span style={{ fontSize: "13px", fontWeight: 600, color: "#0f1c35" }}>{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="rounded-2xl w-full max-w-md shadow-2xl" style={{ background: "#ffffff" }}>
            <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: "1px solid #f1f5f9" }}>
              <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#0f1c35" }}>Add Supplier</h2>
              <button onClick={() => setShowAdd(false)} className="p-2 rounded-lg hover:bg-gray-100"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 grid grid-cols-2 gap-4">
              {["Company Name", "Contact Person", "Phone", "Email", "Website", "City"].map((f, i) => (
                <div key={f} className={i === 0 ? "col-span-2" : ""}>
                  <label style={{ fontSize: "12px", fontWeight: 600, color: "#374151", display: "block", marginBottom: "6px" }}>{f}</label>
                  <input className="w-full px-3 py-2.5 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }} />
                </div>
              ))}
            </div>
            <div className="flex gap-3 px-6 py-4" style={{ borderTop: "1px solid #f1f5f9" }}>
              <button onClick={() => setShowAdd(false)} className="flex-1 py-2.5 rounded-lg border" style={{ fontSize: "13px", color: "#64748b", border: "1px solid #e2e8f0" }}>Cancel</button>
              <button onClick={() => setShowAdd(false)} className="flex-1 py-2.5 rounded-lg" style={{ background: "#1d5fdb", color: "#ffffff", fontSize: "13px", fontWeight: 600 }}>Add Supplier</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
