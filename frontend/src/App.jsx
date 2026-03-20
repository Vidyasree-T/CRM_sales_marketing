import { useState } from "react";

// ✅ Correct Imports
import Sidebar from "./components/sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Leads from "./pages/Leads";
import Campaigns from "./pages/Campaigns";
import Customers from "./pages/Customers";
import Notifications from "./pages/Notifications";
import Deals from "./pages/Deals";          
import Reports from "./pages/Reports";      
import Login from "./pages/Login";

export default function App() {
  const [page, setPage] = useState("login");
  const [role, setRole] = useState("");

  // 🔥 GLOBAL STATE
  const [leads, setLeads] = useState([]);
  const [campaigns, setCampaigns] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [deals, setDeals] = useState([]);

  // 🔐 Logout
  const handleLogout = () => {
    setPage("login");
    setRole("");
  };

  // 🔄 Page Routing
  const renderPage = () => {
    switch (page) {

      case "dashboard":
        return (
          <Dashboard
            leads={leads}
            campaigns={campaigns}
            customers={customers}
            tasks={tasks}
            deals={deals}
          />
        );

      case "leads":
        return <Leads leads={leads} setLeads={setLeads} setDeals={setDeals} />;

      case "campaigns":
        return (
          <Campaigns
            campaigns={campaigns}
            setCampaigns={setCampaigns}
            leads={leads}
          />
        );

      case "customers":
        return (
          <Customers
            customers={customers}
            setCustomers={setCustomers}
          />
        );

      case "notifications":
        return (
          <Notifications
            tasks={tasks}
            setTasks={setTasks}
            leads={leads}   // ✅ FIXED
          />
        );

      case "deals":
        return <Deals deals={deals} setDeals={setDeals} />;

      case "reports":
        return (
          <Reports
            role={role}
            leads={leads}
            deals={deals}
            customers={customers}
          />
        );

      default:
        return <Dashboard />;
    }
  };

  // 🔐 LOGIN SCREEN
  if (page === "login") {
    return <Login setPage={setPage} setRole={setRole} />;
  }

  // 🧩 MAIN APP
  return (
    <div className="app">
      <Sidebar
        setPage={setPage}
        currentPage={page}
        role={role}   // ✅ important
      />

      <div className="main">
        <Navbar onLogout={handleLogout} role={role} />

        {renderPage()}
      </div>
    </div>
  );
}