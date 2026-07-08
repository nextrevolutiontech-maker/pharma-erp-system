import { useState } from "react";
import {
  LayoutDashboard, Pill, Layers, Package, ShoppingCart, Truck,
  ClipboardList, Users, Building2, AlertTriangle, RotateCcw,
  CreditCard, BarChart3, UserCog, ChevronDown, ChevronRight,
  Bell, Search, LogOut, Settings, User, Menu, X, ChevronLeft,
  TrendingUp
} from "lucide-react";

type Page = string;

interface NavItem {
  id: Page;
  label: string;
  icon: React.ReactNode;
  children?: { id: Page; label: string }[];
}

const navItems: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
  {
    id: "products", label: "Products", icon: <Pill className="w-4 h-4" />,
    children: [
      { id: "medicines", label: "Medicines" },
      { id: "batch-management", label: "Batch Management" },
      { id: "inventory", label: "Inventory" },
    ],
  },
  {
    id: "procurement", label: "Procurement", icon: <ShoppingCart className="w-4 h-4" />,
    children: [
      { id: "purchase-orders", label: "Purchase Orders" },
      { id: "goods-receiving", label: "Goods Receiving (GRN)" },
    ],
  },
  {
    id: "sales", label: "Sales", icon: <TrendingUp className="w-4 h-4" />,
    children: [
      { id: "sales-orders", label: "Sales Orders" },
      { id: "customers", label: "Customers" },
    ],
  },
  {
    id: "partners", label: "Partners", icon: <Building2 className="w-4 h-4" />,
    children: [{ id: "suppliers", label: "Suppliers" }],
  },
  {
    id: "quality", label: "Quality Control", icon: <AlertTriangle className="w-4 h-4" />,
    children: [
      { id: "expiry-alerts", label: "Expiry Alerts" },
      { id: "returns", label: "Returns Management" },
    ],
  },
  {
    id: "finance", label: "Finance", icon: <CreditCard className="w-4 h-4" />,
    children: [{ id: "accounts", label: "Accounts & Payments" }],
  },
  {
    id: "analytics", label: "Analytics", icon: <BarChart3 className="w-4 h-4" />,
    children: [{ id: "reports", label: "Reports Center" }],
  },
  {
    id: "admin", label: "Administration", icon: <UserCog className="w-4 h-4" />,
    children: [{ id: "users", label: "User Management" }],
  },
];

interface LayoutProps {
  activePage: Page;
  setActivePage: (page: Page) => void;
  onLogout: () => void;
  userRole: string;
  children: React.ReactNode;
}

export function Layout({ activePage, setActivePage, onLogout, userRole, children }: LayoutProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState<string[]>(["products", "procurement", "sales", "partners", "quality", "finance", "analytics", "admin"]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifications] = useState(7);
  const [profileOpen, setProfileOpen] = useState(false);

  const toggleGroup = (id: string) => {
    setExpandedGroups((prev) =>
      prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]
    );
  };

  const isActive = (id: string) => activePage === id;
  const isGroupActive = (item: NavItem) =>
    item.id === activePage || item.children?.some((c) => c.id === activePage);

  const navigate = (page: Page) => {
    setActivePage(page);
    setMobileOpen(false);
  };

  const pageTitle = () => {
    for (const item of navItems) {
      if (item.id === activePage) return item.label;
      for (const child of item.children || []) {
        if (child.id === activePage) return child.label;
      }
    }
    return "Dashboard";
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full" style={{ background: "#0c1b3a" }}>
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)", minHeight: "64px" }}>
        <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "#1d5fdb" }}>
          <Pill className="w-4 h-4 text-white" />
        </div>
        {!collapsed && (
          <div>
            <div style={{ fontSize: "14px", fontWeight: 700, color: "#ffffff", letterSpacing: "-0.01em", lineHeight: 1.2 }}>NRT Pharma</div>
            <div style={{ fontSize: "10px", color: "rgba(255,255,255,0.4)", letterSpacing: "0.05em" }}>ENTERPRISE ERP</div>
          </div>
        )}
      </div>

      {/* Nav */}
      <div className="flex-1 overflow-y-auto py-3 px-3 space-y-0.5" style={{ scrollbarWidth: "none" }}>
        {navItems.map((item) => {
          if (!item.children) {
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-left"
                style={{
                  background: isActive(item.id) ? "#1d5fdb" : "transparent",
                  color: isActive(item.id) ? "#ffffff" : "rgba(203,213,225,0.8)",
                  fontSize: "13px",
                  fontWeight: isActive(item.id) ? 600 : 400,
                }}
                onMouseEnter={(e) => { if (!isActive(item.id)) e.currentTarget.style.background = "rgba(255,255,255,0.06)"; }}
                onMouseLeave={(e) => { if (!isActive(item.id)) e.currentTarget.style.background = "transparent"; }}
              >
                <span className="flex-shrink-0">{item.icon}</span>
                {!collapsed && <span>{item.label}</span>}
              </button>
            );
          }

          const expanded = expandedGroups.includes(item.id);
          const groupActive = isGroupActive(item);

          return (
            <div key={item.id}>
              <button
                onClick={() => toggleGroup(item.id)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all"
                style={{
                  background: groupActive && !expanded ? "rgba(29,95,219,0.15)" : "transparent",
                  color: groupActive ? "#e2e8f0" : "rgba(203,213,225,0.7)",
                  fontSize: "13px",
                  fontWeight: groupActive ? 500 : 400,
                }}
                onMouseEnter={(e) => { if (!groupActive) e.currentTarget.style.background = "rgba(255,255,255,0.04)"; }}
                onMouseLeave={(e) => { if (!groupActive) e.currentTarget.style.background = "transparent"; }}
              >
                <span className="flex-shrink-0">{item.icon}</span>
                {!collapsed && (
                  <>
                    <span className="flex-1 text-left">{item.label}</span>
                    {expanded ? <ChevronDown className="w-3.5 h-3.5 opacity-60" /> : <ChevronRight className="w-3.5 h-3.5 opacity-60" />}
                  </>
                )}
              </button>
              {!collapsed && expanded && (
                <div className="ml-4 pl-3 mt-0.5 space-y-0.5" style={{ borderLeft: "1px solid rgba(255,255,255,0.07)" }}>
                  {item.children.map((child) => (
                    <button
                      key={child.id}
                      onClick={() => navigate(child.id)}
                      className="w-full text-left px-3 py-2 rounded-md transition-all"
                      style={{
                        background: isActive(child.id) ? "#1d5fdb" : "transparent",
                        color: isActive(child.id) ? "#ffffff" : "rgba(203,213,225,0.65)",
                        fontSize: "13px",
                        fontWeight: isActive(child.id) ? 600 : 400,
                      }}
                      onMouseEnter={(e) => { if (!isActive(child.id)) e.currentTarget.style.background = "rgba(255,255,255,0.06)"; }}
                      onMouseLeave={(e) => { if (!isActive(child.id)) e.currentTarget.style.background = "transparent"; }}
                    >
                      {child.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* User profile */}
      <div className="px-3 py-3" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        {!collapsed && (
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg" style={{ background: "rgba(255,255,255,0.04)" }}>
            <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "#1d5fdb", fontSize: "12px", fontWeight: 700, color: "#ffffff" }}>
              AD
            </div>
            <div className="flex-1 min-w-0">
              <div style={{ fontSize: "13px", fontWeight: 600, color: "#e2e8f0" }}>Admin User</div>
              <div style={{ fontSize: "11px", color: "rgba(203,213,225,0.5)" }}>{userRole}</div>
            </div>
            <button onClick={onLogout} title="Logout" style={{ color: "rgba(203,213,225,0.4)" }} className="hover:text-white transition-colors">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        )}
        {collapsed && (
          <button onClick={onLogout} className="w-full flex items-center justify-center py-2" style={{ color: "rgba(203,213,225,0.4)" }}>
            <LogOut className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "#f0f4f9", fontFamily: "Inter, system-ui, sans-serif" }}>
      {/* Desktop Sidebar */}
      <div
        className="hidden md:flex flex-col flex-shrink-0 transition-all duration-300"
        style={{ width: collapsed ? "64px" : "240px", background: "#0c1b3a" }}
      >
        <SidebarContent />
      </div>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-64 shadow-2xl">
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top header */}
        <header className="flex items-center justify-between px-6 flex-shrink-0" style={{ height: "64px", background: "#ffffff", borderBottom: "1px solid rgba(15,28,53,0.08)" }}>
          <div className="flex items-center gap-4">
            <button
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="w-5 h-5" style={{ color: "#64748b" }} />
            </button>
            <button
              className="hidden md:flex p-2 rounded-lg hover:bg-gray-100 transition-colors"
              onClick={() => setCollapsed(!collapsed)}
            >
              <ChevronLeft className={`w-4 h-4 transition-transform ${collapsed ? "rotate-180" : ""}`} style={{ color: "#64748b" }} />
            </button>
            <div>
              <h1 style={{ fontSize: "16px", fontWeight: 700, color: "#0f1c35", letterSpacing: "-0.01em" }}>{pageTitle()}</h1>
              <div style={{ fontSize: "12px", color: "#94a3b8" }}>NRT Pharma ERP · {new Date().toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" })}</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Search */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg" style={{ background: "#f8fafc", border: "1px solid #e2e8f0" }}>
              <Search className="w-4 h-4" style={{ color: "#94a3b8" }} />
              <input
                placeholder="Quick search..."
                className="outline-none bg-transparent"
                style={{ fontSize: "13px", color: "#64748b", width: "180px" }}
              />
              <kbd style={{ fontSize: "11px", color: "#94a3b8", background: "#e2e8f0", padding: "1px 5px", borderRadius: "4px" }}>⌘K</kbd>
            </div>

            {/* Notifications */}
            <div className="relative">
              <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors relative">
                <Bell className="w-5 h-5" style={{ color: "#64748b" }} />
                {notifications > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 rounded-full flex items-center justify-center" style={{ background: "#dc2626", fontSize: "10px", fontWeight: 700, color: "#ffffff" }}>
                    {notifications}
                  </span>
                )}
              </button>
            </div>

            {/* Profile */}
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "#1d5fdb", fontSize: "12px", fontWeight: 700, color: "#ffffff" }}>
                  AD
                </div>
                <ChevronDown className="w-3.5 h-3.5" style={{ color: "#94a3b8" }} />
              </button>
              {profileOpen && (
                <div className="absolute right-0 top-full mt-1 rounded-xl shadow-xl z-50 overflow-hidden" style={{ background: "#ffffff", border: "1px solid #e2e8f0", width: "200px" }}>
                  <div className="px-4 py-3" style={{ borderBottom: "1px solid #f1f5f9" }}>
                    <div style={{ fontSize: "13px", fontWeight: 600, color: "#0f1c35" }}>Admin User</div>
                    <div style={{ fontSize: "12px", color: "#94a3b8" }}>admin@nrtpharma.com</div>
                  </div>
                  {[
                    { icon: <User className="w-4 h-4" />, label: "My Profile" },
                    { icon: <Settings className="w-4 h-4" />, label: "Settings" },
                  ].map((item) => (
                    <button key={item.label} onClick={() => setProfileOpen(false)} className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors" style={{ fontSize: "13px", color: "#374151" }}>
                      {item.icon}{item.label}
                    </button>
                  ))}
                  <div style={{ borderTop: "1px solid #f1f5f9" }}>
                    <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-red-50 transition-colors" style={{ fontSize: "13px", color: "#dc2626" }}>
                      <LogOut className="w-4 h-4" />Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6" style={{ scrollbarWidth: "thin", scrollbarColor: "#cbd5e1 transparent" }}>
          {children}
        </main>
      </div>
    </div>
  );
}
