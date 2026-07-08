import { useState } from "react";
import { Search, Plus, Filter, Download, Edit2, Trash2, Eye, X, ChevronUp, ChevronDown, Barcode } from "lucide-react";

const categories = ["All", "Antibiotics", "Analgesics", "Cardiac", "Diabetes", "Respiratory", "Vitamins", "Antacids"];
const manufacturers = ["PharmaCorp Ltd", "MediGen Inc", "BioHealth Co", "Zenith Pharma", "CurePlus Labs"];

const initialMedicines = [
  { id: "MED-001", generic: "Paracetamol", brand: "Tylenol", manufacturer: "PharmaCorp Ltd", category: "Analgesics", price: 15.00, mrp: 18.00, barcode: "890127340001", status: "active", unit: "Strip/10", stock: 8240 },
  { id: "MED-002", generic: "Amoxicillin", brand: "Amoxil", manufacturer: "MediGen Inc", category: "Antibiotics", price: 30.00, mrp: 38.00, barcode: "890127340002", status: "active", unit: "Strip/10", stock: 3410 },
  { id: "MED-003", generic: "Metformin", brand: "Glucophage", manufacturer: "BioHealth Co", category: "Diabetes", price: 25.00, mrp: 32.00, barcode: "890127340003", status: "active", unit: "Strip/10", stock: 5820 },
  { id: "MED-004", generic: "Omeprazole", brand: "Prilosec", manufacturer: "Zenith Pharma", category: "Antacids", price: 22.00, mrp: 28.00, barcode: "890127340004", status: "active", unit: "Strip/10", stock: 4230 },
  { id: "MED-005", generic: "Atorvastatin", brand: "Lipitor", manufacturer: "CurePlus Labs", category: "Cardiac", price: 48.00, mrp: 60.00, barcode: "890127340005", status: "active", unit: "Strip/10", stock: 2940 },
  { id: "MED-006", generic: "Aspirin", brand: "Bayer", manufacturer: "PharmaCorp Ltd", category: "Analgesics", price: 8.50, mrp: 12.00, barcode: "890127340006", status: "active", unit: "Strip/14", stock: 540 },
  { id: "MED-007", generic: "Ibuprofen", brand: "Advil", manufacturer: "MediGen Inc", category: "Analgesics", price: 18.00, mrp: 24.00, barcode: "890127340007", status: "active", unit: "Strip/10", stock: 7200 },
  { id: "MED-008", generic: "Ciprofloxacin", brand: "Cipro", manufacturer: "BioHealth Co", category: "Antibiotics", price: 42.00, mrp: 52.00, barcode: "890127340008", status: "inactive", unit: "Strip/10", stock: 0 },
  { id: "MED-009", generic: "Lisinopril", brand: "Zestril", manufacturer: "Zenith Pharma", category: "Cardiac", price: 35.00, mrp: 44.00, barcode: "890127340009", status: "active", unit: "Strip/10", stock: 1890 },
  { id: "MED-010", generic: "Salbutamol", brand: "Ventolin", manufacturer: "CurePlus Labs", category: "Respiratory", price: 55.00, mrp: 70.00, barcode: "890127340010", status: "active", unit: "Inhaler", stock: 620 },
];

type SortKey = keyof typeof initialMedicines[0];

const emptyForm = { generic: "", brand: "", manufacturer: manufacturers[0], category: "Analgesics", price: "", mrp: "", barcode: "", unit: "Strip/10", status: "active" };

export function Medicines() {
  const [medicines, setMedicines] = useState(initialMedicines);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortKey, setSortKey] = useState<SortKey>("id");
  const [sortAsc, setSortAsc] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState<typeof initialMedicines[0] | null>(null);
  const [viewItem, setViewItem] = useState<typeof initialMedicines[0] | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = medicines
    .filter((m) => {
      const q = search.toLowerCase();
      return (
        (category === "All" || m.category === category) &&
        (m.generic.toLowerCase().includes(q) || m.brand.toLowerCase().includes(q) || m.id.toLowerCase().includes(q) || m.manufacturer.toLowerCase().includes(q))
      );
    })
    .sort((a, b) => {
      const av = a[sortKey] as string | number;
      const bv = b[sortKey] as string | number;
      return sortAsc ? (av < bv ? -1 : 1) : av > bv ? -1 : 1;
    });

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortAsc(!sortAsc);
    else { setSortKey(key); setSortAsc(true); }
  };

  const openAdd = () => { setEditItem(null); setForm(emptyForm); setShowModal(true); };
  const openEdit = (m: typeof initialMedicines[0]) => { setEditItem(m); setForm({ ...m, price: String(m.price), mrp: String(m.mrp) }); setShowModal(true); };

  const handleSave = () => {
    const item = { ...form, price: parseFloat(form.price as string) || 0, mrp: parseFloat(form.mrp as string) || 0, stock: editItem?.stock || 0 };
    if (editItem) {
      setMedicines((prev) => prev.map((m) => m.id === editItem.id ? { ...m, ...item } : m));
    } else {
      setMedicines((prev) => [...prev, { ...item, id: `MED-${String(prev.length + 1).padStart(3, "0")}` }]);
    }
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    setMedicines((prev) => prev.filter((m) => m.id !== id));
    setDeleteId(null);
  };

  const SortIcon = ({ k }: { k: SortKey }) =>
    sortKey === k ? (sortAsc ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />) : null;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p style={{ fontSize: "13px", color: "#94a3b8" }}>{filtered.length} medicines in catalog</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors hover:bg-gray-50" style={{ fontSize: "13px", color: "#64748b", border: "1px solid #e2e8f0" }}>
            <Download className="w-4 h-4" />Export
          </button>
          <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 rounded-lg transition-colors" style={{ background: "#1d5fdb", color: "#ffffff", fontSize: "13px", fontWeight: 600 }}>
            <Plus className="w-4 h-4" />Add Medicine
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-xl p-4 flex flex-col sm:flex-row gap-3" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "#94a3b8" }} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, brand, ID..."
            className="w-full pl-9 pr-4 py-2 rounded-lg outline-none"
            style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }}
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className="px-3 py-2 rounded-lg transition-colors"
              style={{ background: category === cat ? "#1d5fdb" : "#f8fafc", color: category === cat ? "#ffffff" : "#64748b", fontSize: "12px", fontWeight: category === cat ? 600 : 400, border: "1px solid", borderColor: category === cat ? "#1d5fdb" : "#e2e8f0" }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl overflow-hidden" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ background: "#f8fafc", borderBottom: "1px solid #f1f5f9" }}>
                {[
                  { key: "id", label: "Medicine ID" },
                  { key: "generic", label: "Generic Name" },
                  { key: "brand", label: "Brand" },
                  { key: "manufacturer", label: "Manufacturer" },
                  { key: "category", label: "Category" },
                  { key: "price", label: "Price" },
                  { key: "mrp", label: "MRP" },
                  { key: "stock", label: "Stock" },
                  { key: "status", label: "Status" },
                  { key: "actions", label: "Actions" },
                ].map((col) => (
                  <th
                    key={col.key}
                    className="px-4 py-3 text-left"
                    style={{ fontSize: "11px", fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em", cursor: col.key !== "actions" ? "pointer" : "default", whiteSpace: "nowrap" }}
                    onClick={() => col.key !== "actions" && handleSort(col.key as SortKey)}
                  >
                    <div className="flex items-center gap-1">
                      {col.label}
                      {col.key !== "actions" && <SortIcon k={col.key as SortKey} />}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((med) => (
                <tr key={med.id} className="hover:bg-gray-50 transition-colors" style={{ borderBottom: "1px solid #f8fafc" }}>
                  <td className="px-4 py-3.5" style={{ fontSize: "12px", fontFamily: "JetBrains Mono, monospace", color: "#1d5fdb", fontWeight: 600 }}>{med.id}</td>
                  <td className="px-4 py-3.5" style={{ fontSize: "13px", fontWeight: 600, color: "#0f1c35" }}>{med.generic}</td>
                  <td className="px-4 py-3.5" style={{ fontSize: "13px", color: "#64748b" }}>{med.brand}</td>
                  <td className="px-4 py-3.5" style={{ fontSize: "13px", color: "#64748b" }}>{med.manufacturer}</td>
                  <td className="px-4 py-3.5">
                    <span className="px-2 py-1 rounded-md" style={{ background: "#eff6ff", color: "#2563eb", fontSize: "11px", fontWeight: 600 }}>{med.category}</span>
                  </td>
                  <td className="px-4 py-3.5" style={{ fontSize: "13px", color: "#374151", fontFamily: "JetBrains Mono, monospace" }}>${med.price.toFixed(2)}</td>
                  <td className="px-4 py-3.5" style={{ fontSize: "13px", color: "#374151", fontFamily: "JetBrains Mono, monospace" }}>${med.mrp.toFixed(2)}</td>
                  <td className="px-4 py-3.5" style={{ fontSize: "13px", color: med.stock < 1000 ? "#d97706" : "#374151", fontWeight: med.stock < 1000 ? 600 : 400, fontFamily: "JetBrains Mono, monospace" }}>{med.stock.toLocaleString()}</td>
                  <td className="px-4 py-3.5">
                    <span className="px-2 py-1 rounded-md" style={{ background: med.status === "active" ? "#f0fdf4" : "#fef2f2", color: med.status === "active" ? "#16a34a" : "#dc2626", fontSize: "11px", fontWeight: 600 }}>
                      {med.status === "active" ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <button onClick={() => setViewItem(med)} className="p-1.5 rounded-md hover:bg-blue-50 transition-colors" style={{ color: "#1d5fdb" }}><Eye className="w-3.5 h-3.5" /></button>
                      <button onClick={() => openEdit(med)} className="p-1.5 rounded-md hover:bg-amber-50 transition-colors" style={{ color: "#d97706" }}><Edit2 className="w-3.5 h-3.5" /></button>
                      <button onClick={() => setDeleteId(med.id)} className="p-1.5 rounded-md hover:bg-red-50 transition-colors" style={{ color: "#dc2626" }}><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 flex items-center justify-between" style={{ borderTop: "1px solid #f1f5f9" }}>
          <span style={{ fontSize: "13px", color: "#94a3b8" }}>Showing {filtered.length} of {medicines.length} records</span>
          <div className="flex gap-1">
            {[1, 2, 3].map((p) => (
              <button key={p} className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: p === 1 ? "#1d5fdb" : "#f8fafc", color: p === 1 ? "#ffffff" : "#64748b", fontSize: "13px", border: "1px solid #e2e8f0" }}>{p}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl" style={{ background: "#ffffff" }}>
            <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: "1px solid #f1f5f9" }}>
              <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#0f1c35" }}>{editItem ? "Edit Medicine" : "Add New Medicine"}</h2>
              <button onClick={() => setShowModal(false)} className="p-2 rounded-lg hover:bg-gray-100"><X className="w-5 h-5" style={{ color: "#64748b" }} /></button>
            </div>
            <div className="p-6 grid grid-cols-2 gap-4">
              {[
                { label: "Generic Name", key: "generic", type: "text" },
                { label: "Brand Name", key: "brand", type: "text" },
                { label: "Unit", key: "unit", type: "text" },
                { label: "Barcode", key: "barcode", type: "text" },
                { label: "Price ($)", key: "price", type: "number" },
                { label: "MRP ($)", key: "mrp", type: "number" },
              ].map((field) => (
                <div key={field.key}>
                  <label style={{ fontSize: "12px", fontWeight: 600, color: "#374151", display: "block", marginBottom: "6px" }}>{field.label}</label>
                  <input
                    type={field.type}
                    value={(form as any)[field.key]}
                    onChange={(e) => setForm((f) => ({ ...f, [field.key]: e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-lg outline-none"
                    style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }}
                  />
                </div>
              ))}
              <div>
                <label style={{ fontSize: "12px", fontWeight: 600, color: "#374151", display: "block", marginBottom: "6px" }}>Category</label>
                <select value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))} className="w-full px-3 py-2.5 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }}>
                  {categories.filter(c => c !== "All").map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: "12px", fontWeight: 600, color: "#374151", display: "block", marginBottom: "6px" }}>Manufacturer</label>
                <select value={form.manufacturer} onChange={(e) => setForm((f) => ({ ...f, manufacturer: e.target.value }))} className="w-full px-3 py-2.5 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }}>
                  {manufacturers.map((m) => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
              <div className="col-span-2">
                <label style={{ fontSize: "12px", fontWeight: 600, color: "#374151", display: "block", marginBottom: "6px" }}>Status</label>
                <div className="flex gap-3">
                  {["active", "inactive"].map((s) => (
                    <button key={s} type="button" onClick={() => setForm((f) => ({ ...f, status: s }))} className="flex items-center gap-2 px-4 py-2.5 rounded-lg border transition-all" style={{ background: form.status === s ? (s === "active" ? "#f0fdf4" : "#fef2f2") : "#f8fafc", borderColor: form.status === s ? (s === "active" ? "#16a34a" : "#dc2626") : "#e2e8f0", color: form.status === s ? (s === "active" ? "#16a34a" : "#dc2626") : "#64748b", fontSize: "13px", fontWeight: 500, textTransform: "capitalize" }}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex gap-3 px-6 py-4" style={{ borderTop: "1px solid #f1f5f9" }}>
              <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 rounded-lg border hover:bg-gray-50 transition-colors" style={{ fontSize: "13px", color: "#64748b", border: "1px solid #e2e8f0" }}>Cancel</button>
              <button onClick={handleSave} className="flex-1 py-2.5 rounded-lg transition-colors" style={{ background: "#1d5fdb", color: "#ffffff", fontSize: "13px", fontWeight: 600 }}>
                {editItem ? "Save Changes" : "Add Medicine"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Modal */}
      {viewItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="rounded-2xl w-full max-w-md shadow-2xl" style={{ background: "#ffffff" }}>
            <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: "1px solid #f1f5f9" }}>
              <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#0f1c35" }}>Medicine Details</h2>
              <button onClick={() => setViewItem(null)} className="p-2 rounded-lg hover:bg-gray-100"><X className="w-5 h-5" style={{ color: "#64748b" }} /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-3 p-4 rounded-xl" style={{ background: "#eff6ff" }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: "#1d5fdb" }}>
                  <Barcode className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div style={{ fontSize: "16px", fontWeight: 700, color: "#0f1c35" }}>{viewItem.generic}</div>
                  <div style={{ fontSize: "13px", color: "#64748b" }}>{viewItem.brand} · {viewItem.id}</div>
                </div>
              </div>
              {[
                { label: "Manufacturer", value: viewItem.manufacturer },
                { label: "Category", value: viewItem.category },
                { label: "Unit", value: viewItem.unit },
                { label: "Price", value: `$${viewItem.price.toFixed(2)}` },
                { label: "MRP", value: `$${viewItem.mrp.toFixed(2)}` },
                { label: "Current Stock", value: `${viewItem.stock.toLocaleString()} units` },
                { label: "Barcode", value: viewItem.barcode },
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

      {/* Delete Confirm */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="rounded-2xl p-6 w-full max-w-sm shadow-2xl" style={{ background: "#ffffff" }}>
            <h3 style={{ fontSize: "17px", fontWeight: 700, color: "#0f1c35", marginBottom: "8px" }}>Delete Medicine?</h3>
            <p style={{ fontSize: "14px", color: "#64748b", marginBottom: "20px" }}>This action cannot be undone. All batch and inventory data will also be removed.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteId(null)} className="flex-1 py-2.5 rounded-lg border" style={{ fontSize: "13px", color: "#64748b", border: "1px solid #e2e8f0" }}>Cancel</button>
              <button onClick={() => handleDelete(deleteId)} className="flex-1 py-2.5 rounded-lg" style={{ background: "#dc2626", color: "#ffffff", fontSize: "13px", fontWeight: 600 }}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
