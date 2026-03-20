import "./Dashboard.css";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip
} from "recharts";

export default function Dashboard({ leads, campaigns, customers, tasks, deals }) {

  // 📊 Chart data
  const data = [
    { name: "Leads", value: leads.length },
    { name: "Campaigns", value: campaigns.length },
    { name: "Customers", value: customers.length },
    { name: "Tasks", value: tasks.length },
  ];

  // 🔥 Conversion Rate
  const converted = leads.filter(l => l.status === "Converted").length;
  const conversionRate = leads.length
    ? ((converted / leads.length) * 100).toFixed(1)
    : 0;

  // 🔥 Safe Revenue Calculation
  const totalRevenue = deals?.reduce((sum, d) => sum + d.value, 0) || 0;

  return (
    <div className="page">
      <h2>Dashboard Overview</h2>

      {/* 🔥 MAIN CARDS */}
      <div className="cards">
        <div className="card">Leads: {leads.length}</div>
        <div className="card">Campaigns: {campaigns.length}</div>
        <div className="card">Customers: {customers.length}</div>
        <div className="card">Reminders: {tasks.length}</div>
      </div>

      {/* 🔥 ANALYTICS CARDS */}
      <div className="cards" style={{ marginTop: "20px" }}>
        <div className="card">Conversion: {conversionRate}%</div>
        <div className="card">Revenue: ₹{totalRevenue}</div>
      </div>

      {/* 📊 Chart */}
      <div style={{ marginTop: "30px" }}>
        <BarChart width={500} height={250} data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" fill="#2563eb" />
        </BarChart>
      </div>

      
    </div>
  );
}