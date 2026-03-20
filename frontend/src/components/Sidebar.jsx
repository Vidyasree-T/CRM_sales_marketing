import "./Sidebar.css";

export default function Sidebar({ setPage, currentPage, role }) {

  // 🔹 Common menu for all users
  const commonMenu = [
    { name: "Dashboard", key: "dashboard" },
    { name: "Leads", key: "leads" },
    { name: "Deals", key: "deals" },              // ✅ added
    { name: "Campaigns", key: "campaigns" },
    { name: "Customers", key: "customers" },
    { name: "Reminders", key: "notifications" },
  ];

  // 🔐 Admin-only menu
  const adminMenu = [
    { name: "Reports", key: "reports" },          // ✅ added
  ];

  return (
    <div className="sidebar">
      <h2 className="logo">CRM</h2>

      <ul className="menu">

        {/* 🔹 Common Menu */}
        {commonMenu.map((item) => (
          <li
            key={item.key}
            className={currentPage === item.key ? "active" : ""}
            onClick={() => setPage(item.key)}
          >
            {item.name}
          </li>
        ))}

        {/* 🔐 Admin Menu */}
        {role === "admin" &&
          adminMenu.map((item) => (
            <li
              key={item.key}
              className={currentPage === item.key ? "active" : ""}
              onClick={() => setPage(item.key)}
            >
              {item.name}
            </li>
          ))}

      </ul>
    </div>
  );
}