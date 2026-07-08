import { useState } from "react";
import { Plus, Search, Edit2, Trash2, Eye, Shield, Lock, X, Check, Users } from "lucide-react";

const departments = ["Administration", "Procurement", "Sales", "Finance", "Warehouse", "Quality Control"];
const roleOptions = ["System Administrator", "Branch Manager", "Pharmacist", "Sales Executive", "Accounts Officer", "Warehouse Manager", "Quality Inspector"];

const initialUsers = [
  { id: "USR-001", name: "Ahmed Al-Rashid", email: "ahmed@nrtpharma.com", role: "System Administrator", dept: "Administration", status: "active", lastLogin: "2024-06-11 09:42", permissions: ["all"] },
  { id: "USR-002", name: "Fatima Hassan", email: "fatima@nrtpharma.com", role: "Branch Manager", dept: "Administration", status: "active", lastLogin: "2024-06-11 08:30", permissions: ["sales", "inventory", "reports"] },
  { id: "USR-003", name: "Mohammed Ali", email: "m.ali@nrtpharma.com", role: "Pharmacist", dept: "Procurement", status: "active", lastLogin: "2024-06-10 16:20", permissions: ["inventory", "medicines"] },
  { id: "USR-004", name: "Nadia Khalil", email: "nadia@nrtpharma.com", role: "Sales Executive", dept: "Sales", status: "active", lastLogin: "2024-06-11 10:15", permissions: ["sales", "customers"] },
  { id: "USR-005", name: "Omar Qasim", email: "omar@nrtpharma.com", role: "Accounts Officer", dept: "Finance", status: "active", lastLogin: "2024-06-09 14:40", permissions: ["finance", "reports"] },
  { id: "USR-006", name: "Sara Malik", email: "sara@nrtpharma.com", role: "Warehouse Manager", dept: "Warehouse", status: "active", lastLogin: "2024-06-11 07:55", permissions: ["inventory", "grn"] },
  { id: "USR-007", name: "Khalid Ibrahim", email: "khalid@nrtpharma.com", role: "Quality Inspector", dept: "Quality Control", status: "inactive", lastLogin: "2024-06-05 11:30", permissions: ["quality", "expiry"] },
];

const permissionModules = [
  "Dashboard", "Medicines", "Batch Management", "Inventory",
  "Purchase Orders", "GRN", "Sales Orders", "Customers",
  "Suppliers", "Expiry Alerts", "Returns", "Finance", "Reports", "User Management"
];

export function UserManagement() {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("All");
  const [showAdd, setShowAdd] = useState(false);
  const [viewUser, setViewUser] = useState<typeof initialUsers[0] | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", role: roleOptions[0], dept: departments[0] });

  const filtered = users.filter((u) => {
    const q = search.toLowerCase();
    return (
      (deptFilter === "All" || u.dept === deptFilter) &&
      (u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.id.toLowerCase().includes(q))
    );
  });

  const handleAdd = () => {
    setUsers((prev) => [...prev, { ...form, id: `USR-${String(prev.length + 1).padStart(3, "0")}`, status: "active", lastLogin: "Never", permissions: [] }]);
    setShowAdd(false);
    setForm({ name: "", email: "", role: roleOptions[0], dept: departments[0] });
  };

  const toggleStatus = (id: string) => {
    setUsers((prev) => prev.map((u) => u.id === id ? { ...u, status: u.status === "active" ? "inactive" : "active" } : u));
  };

  const roleColors: Record<string, { bg: string; color: string }> = {
    "System Administrator": { bg: "#fef2f2", color: "#dc2626" },
    "Branch Manager": { bg: "#f5f3ff", color: "#7c3aed" },
    "Pharmacist": { bg: "#eff6ff", color: "#2563eb" },
    "Sales Executive": { bg: "#f0fdf4", color: "#16a34a" },
    "Accounts Officer": { bg: "#fff7ed", color: "#ea580c" },
    "Warehouse Manager": { bg: "#f0fdf4", color: "#059669" },
    "Quality Inspector": { bg: "#fffbeb", color: "#d97706" },
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p style={{ fontSize: "13px", color: "#94a3b8" }}>{filtered.length} users</p>
        <button onClick={() => setShowAdd(true)} className="flex items-center gap-2 px-4 py-2 rounded-lg" style={{ background: "#1d5fdb", color: "#ffffff", fontSize: "13px", fontWeight: 600 }}>
          <Plus className="w-4 h-4" />Add User
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Users", value: users.length, color: "#1d5fdb", bg: "#eff6ff" },
          { label: "Active Users", value: users.filter(u => u.status === "active").length, color: "#16a34a", bg: "#f0fdf4" },
          { label: "Departments", value: departments.length, color: "#d97706", bg: "#fffbeb" },
          { label: "Admin Users", value: users.filter(u => u.role === "System Administrator").length, color: "#dc2626", bg: "#fef2f2" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl p-4 flex items-center gap-3" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: s.bg, color: s.color }}>
              <Users className="w-5 h-5" />
            </div>
            <div>
              <div style={{ fontSize: "22px", fontWeight: 700, color: "#0f1c35" }}>{s.value}</div>
              <div style={{ fontSize: "12px", color: "#94a3b8" }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="rounded-xl p-4 flex gap-3" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "#94a3b8" }} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search users..." className="w-full pl-9 pr-4 py-2 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }} />
        </div>
        <select value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)} className="px-3 py-2 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }}>
          <option value="All">All Departments</option>
          {departments.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="rounded-xl overflow-hidden" style={{ background: "#ffffff", border: "1px solid rgba(15,28,53,0.07)" }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ background: "#f8fafc", borderBottom: "1px solid #f1f5f9" }}>
                {["User", "Role", "Department", "Last Login", "Status", "Actions"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left whitespace-nowrap" style={{ fontSize: "11px", fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((user) => {
                const rc = roleColors[user.role] || { bg: "#f8fafc", color: "#64748b" };
                return (
                  <tr key={user.id} className="hover:bg-gray-50 transition-colors" style={{ borderBottom: "1px solid #f8fafc" }}>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "#eff6ff", fontSize: "13px", fontWeight: 700, color: "#1d5fdb" }}>
                          {user.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                        </div>
                        <div>
                          <div style={{ fontSize: "13px", fontWeight: 600, color: "#0f1c35" }}>{user.name}</div>
                          <div style={{ fontSize: "12px", color: "#94a3b8" }}>{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="flex items-center gap-1 px-2 py-1 rounded-md w-fit whitespace-nowrap" style={{ background: rc.bg, color: rc.color, fontSize: "11px", fontWeight: 600 }}>
                        {user.role === "System Administrator" && <Shield className="w-3 h-3" />}
                        {user.role}
                      </span>
                    </td>
                    <td className="px-4 py-3.5" style={{ fontSize: "13px", color: "#64748b" }}>{user.dept}</td>
                    <td className="px-4 py-3.5" style={{ fontSize: "12px", color: "#94a3b8", fontFamily: "JetBrains Mono, monospace" }}>{user.lastLogin}</td>
                    <td className="px-4 py-3.5">
                      <button onClick={() => toggleStatus(user.id)} className="flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all" style={{ background: user.status === "active" ? "#f0fdf4" : "#fef2f2", color: user.status === "active" ? "#16a34a" : "#dc2626", fontSize: "12px", fontWeight: 600, border: "1px solid", borderColor: user.status === "active" ? "#bbf7d0" : "#fecaca" }}>
                        <div className="w-2 h-2 rounded-full" style={{ background: user.status === "active" ? "#16a34a" : "#dc2626" }} />
                        {user.status === "active" ? "Active" : "Inactive"}
                      </button>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex gap-1">
                        <button onClick={() => setViewUser(user)} className="p-1.5 rounded-md hover:bg-blue-50" style={{ color: "#1d5fdb" }}><Eye className="w-3.5 h-3.5" /></button>
                        <button className="p-1.5 rounded-md hover:bg-amber-50" style={{ color: "#d97706" }}><Lock className="w-3.5 h-3.5" /></button>
                        <button onClick={() => setDeleteId(user.id)} className="p-1.5 rounded-md hover:bg-red-50" style={{ color: "#dc2626" }}><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* View User Modal */}
      {viewUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="rounded-2xl w-full max-w-lg shadow-2xl" style={{ background: "#ffffff" }}>
            <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: "1px solid #f1f5f9" }}>
              <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#0f1c35" }}>User Profile & Permissions</h2>
              <button onClick={() => setViewUser(null)} className="p-2 rounded-lg hover:bg-gray-100"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-4 p-4 rounded-xl mb-5" style={{ background: "#eff6ff" }}>
                <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ background: "#1d5fdb", fontSize: "18px", fontWeight: 700, color: "#ffffff" }}>
                  {viewUser.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                </div>
                <div>
                  <div style={{ fontSize: "17px", fontWeight: 700, color: "#0f1c35" }}>{viewUser.name}</div>
                  <div style={{ fontSize: "13px", color: "#1d5fdb", fontWeight: 500 }}>{viewUser.role}</div>
                  <div style={{ fontSize: "12px", color: "#64748b" }}>{viewUser.email}</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-5">
                {[
                  { label: "User ID", value: viewUser.id },
                  { label: "Department", value: viewUser.dept },
                  { label: "Status", value: viewUser.status },
                  { label: "Last Login", value: viewUser.lastLogin },
                ].map((row) => (
                  <div key={row.label} className="p-3 rounded-lg" style={{ background: "#f8fafc" }}>
                    <div style={{ fontSize: "11px", color: "#94a3b8", fontWeight: 600, textTransform: "uppercase" }}>{row.label}</div>
                    <div style={{ fontSize: "13px", fontWeight: 600, color: "#0f1c35", marginTop: "4px" }}>{row.value}</div>
                  </div>
                ))}
              </div>
              <div>
                <div style={{ fontSize: "13px", fontWeight: 600, color: "#374151", marginBottom: "12px" }}>Module Access</div>
                <div className="grid grid-cols-2 gap-2">
                  {permissionModules.map((mod) => {
                    const hasAccess = viewUser.permissions.includes("all") || viewUser.permissions.some(p => mod.toLowerCase().includes(p));
                    return (
                      <div key={mod} className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ background: hasAccess ? "#f0fdf4" : "#f8fafc" }}>
                        <div className="w-4 h-4 rounded flex items-center justify-center flex-shrink-0" style={{ background: hasAccess ? "#16a34a" : "#e2e8f0" }}>
                          {hasAccess && <Check className="w-2.5 h-2.5 text-white" />}
                        </div>
                        <span style={{ fontSize: "12px", color: hasAccess ? "#15803d" : "#94a3b8" }}>{mod}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add User Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="rounded-2xl w-full max-w-md shadow-2xl" style={{ background: "#ffffff" }}>
            <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: "1px solid #f1f5f9" }}>
              <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#0f1c35" }}>Add New User</h2>
              <button onClick={() => setShowAdd(false)} className="p-2 rounded-lg hover:bg-gray-100"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-4">
              {[
                { label: "Full Name", key: "name", type: "text" },
                { label: "Email Address", key: "email", type: "email" },
              ].map((f) => (
                <div key={f.key}>
                  <label style={{ fontSize: "12px", fontWeight: 600, color: "#374151", display: "block", marginBottom: "6px" }}>{f.label}</label>
                  <input type={f.type} value={(form as any)[f.key]} onChange={(e) => setForm(p => ({ ...p, [f.key]: e.target.value }))} className="w-full px-3 py-2.5 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }} />
                </div>
              ))}
              <div>
                <label style={{ fontSize: "12px", fontWeight: 600, color: "#374151", display: "block", marginBottom: "6px" }}>Role</label>
                <select value={form.role} onChange={(e) => setForm(p => ({ ...p, role: e.target.value }))} className="w-full px-3 py-2.5 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }}>
                  {roleOptions.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: "12px", fontWeight: 600, color: "#374151", display: "block", marginBottom: "6px" }}>Department</label>
                <select value={form.dept} onChange={(e) => setForm(p => ({ ...p, dept: e.target.value }))} className="w-full px-3 py-2.5 rounded-lg outline-none" style={{ background: "#f8fafc", border: "1px solid #e2e8f0", fontSize: "13px" }}>
                  {departments.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div className="p-3 rounded-lg" style={{ background: "#fffbeb", border: "1px solid #fde68a" }}>
                <div style={{ fontSize: "12px", color: "#92400e" }}>A temporary password will be emailed to the user upon account creation.</div>
              </div>
            </div>
            <div className="flex gap-3 px-6 py-4" style={{ borderTop: "1px solid #f1f5f9" }}>
              <button onClick={() => setShowAdd(false)} className="flex-1 py-2.5 rounded-lg border" style={{ fontSize: "13px", color: "#64748b", border: "1px solid #e2e8f0" }}>Cancel</button>
              <button onClick={handleAdd} className="flex-1 py-2.5 rounded-lg" style={{ background: "#1d5fdb", color: "#ffffff", fontSize: "13px", fontWeight: 600 }}>Create User</button>
            </div>
          </div>
        </div>
      )}

      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)" }}>
          <div className="rounded-2xl p-6 w-full max-w-sm shadow-2xl" style={{ background: "#ffffff" }}>
            <h3 style={{ fontSize: "17px", fontWeight: 700, color: "#0f1c35", marginBottom: "8px" }}>Deactivate User?</h3>
            <p style={{ fontSize: "14px", color: "#64748b", marginBottom: "20px" }}>The user's account will be deactivated. All their data and activity logs will be retained.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteId(null)} className="flex-1 py-2.5 rounded-lg border" style={{ fontSize: "13px", color: "#64748b", border: "1px solid #e2e8f0" }}>Cancel</button>
              <button onClick={() => { setUsers(p => p.filter(u => u.id !== deleteId)); setDeleteId(null); }} className="flex-1 py-2.5 rounded-lg" style={{ background: "#dc2626", color: "#ffffff", fontSize: "13px", fontWeight: 600 }}>Deactivate</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
