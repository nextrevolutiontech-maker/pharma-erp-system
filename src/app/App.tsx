import { useState } from "react";
import { Login } from "./components/Login";
import { Layout } from "./components/Layout";
import { Dashboard } from "./components/Dashboard";
import { Medicines } from "./components/Medicines";
import { BatchManagement } from "./components/BatchManagement";
import { Inventory } from "./components/Inventory";
import { PurchaseOrders } from "./components/PurchaseOrders";
import { GoodsReceiving } from "./components/GoodsReceiving";
import { SalesOrders } from "./components/SalesOrders";
import { Customers } from "./components/Customers";
import { Suppliers } from "./components/Suppliers";
import { ExpiryAlerts } from "./components/ExpiryAlerts";
import { ReturnsManagement } from "./components/ReturnsManagement";
import { AccountsPayments } from "./components/AccountsPayments";
import { ReportsCenter } from "./components/ReportsCenter";
import { UserManagement } from "./components/UserManagement";

{/* MARKER-MAKE-KIT-INVOKED */}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState("System Administrator");
  const [activePage, setActivePage] = useState("dashboard");

  const handleLogin = (role: string) => {
    const roleLabels: Record<string, string> = {
      admin: "System Administrator",
      manager: "Branch Manager",
      pharmacist: "Pharmacist",
      sales: "Sales Executive",
      accounts: "Accounts Officer",
      warehouse: "Warehouse Manager",
    };
    setUserRole(roleLabels[role] || "System Administrator");
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setActivePage("dashboard");
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  const renderPage = () => {
    switch (activePage) {
      case "dashboard":        return <Dashboard />;
      case "medicines":        return <Medicines />;
      case "batch-management": return <BatchManagement />;
      case "inventory":        return <Inventory />;
      case "purchase-orders":  return <PurchaseOrders />;
      case "goods-receiving":  return <GoodsReceiving />;
      case "sales-orders":     return <SalesOrders />;
      case "customers":        return <Customers />;
      case "suppliers":        return <Suppliers />;
      case "expiry-alerts":    return <ExpiryAlerts />;
      case "returns":          return <ReturnsManagement />;
      case "accounts":         return <AccountsPayments />;
      case "reports":          return <ReportsCenter />;
      case "users":            return <UserManagement />;
      default:                 return <Dashboard />;
    }
  };

  return (
    <Layout
      activePage={activePage}
      setActivePage={setActivePage}
      onLogout={handleLogout}
      userRole={userRole}
    >
      {renderPage()}
    </Layout>
  );
}
