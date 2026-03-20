
export default function Reports({ role, leads, deals, customers }) {
  if (role !== "admin") {
    return <h2>Access Denied</h2>;
  }

  return (
    <div className="page">
      <h2>📄 Reports (Admin Only)</h2>

      <p>Total Leads: {leads.length}</p>
      <p>Total Deals: {deals.length}</p>
      <p>Total Customers: {customers.length}</p>

      <p>
        Total Revenue: ₹
        {deals.reduce((sum, d) => sum + d.value, 0)}
      </p>
    </div>
  );
}