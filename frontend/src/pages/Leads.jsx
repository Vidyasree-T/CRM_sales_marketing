import { useState, useEffect } from "react";
import "./Leads.css";

export default function Leads({ leads, setLeads, setDeals }) {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("New");
  const [contactBy, setContactBy] = useState("");
  const [action, setAction] = useState("Call");

  // 🔄 Fetch leads from backend
  const fetchLeads = async () => {
    try {
      const res = await fetch("http://localhost:5000/leads");
      const data = await res.json();
      setLeads(data);
    } catch (err) {
      console.error("Error fetching leads:", err);
    }
  };

  // 📥 Load data on page load
  useEffect(() => {
    fetchLeads();
  }, []);

  // ➕ Add Lead (POST → MongoDB)
  const addLead = async () => {
    console.log("Clicked");
    alert("Clicked");

    if (!name) {
      alert("Please enter lead name");
      return;
    }

    const newLead = {
      name,
      status,
      contactBy: status !== "New" ? contactBy : "",
      action: status !== "New" ? action : "",
      time:
        status !== "New"
          ? new Date().toLocaleString()
          : "",
    };

    try {
      // ✅ SEND TO BACKEND
      const res = await fetch("http://localhost:5000/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newLead),
      });

      const data = await res.json();
      console.log("Response:", data);

      // 🚀 If Converted → Create Deal
      if (status === "Converted") {
        const newDeal = {
          title: name,
          value: 0,
          stage: "Won",
        };

        await fetch("http://localhost:5000/deals", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(newDeal),
        });

        setDeals((prev) => [...prev, newDeal]);
        alert("🎉 Lead Converted → Deal Created!");
      }

      // 🔄 Refresh data from DB
      fetchLeads();

      // 🔄 Reset form
      setName("");
      setStatus("New");
      setContactBy("");
      setAction("Call");

    } catch (error) {
      console.error("Error adding lead:", error);
    }
  };

  return (
    <div className="page">
      <h2>📊 Lead Management</h2>

      {/* FORM */}
      <div className="form">
        <input
          placeholder="Lead Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option>New</option>
          <option>Contacted</option>
          <option>Qualified</option>
          <option>Converted</option>
          <option>Lost</option>
        </select>

        <input
          placeholder={
            status === "New"
              ? "Select status first"
              : "Contacted By"
          }
          value={contactBy}
          onChange={(e) => setContactBy(e.target.value)}
          disabled={status === "New"}
        />

        <select
          value={action}
          onChange={(e) => setAction(e.target.value)}
          disabled={status === "New"}
        >
          <option>Call</option>
          <option>Email</option>
          <option>Meeting</option>
        </select>

        <button onClick={addLead}>Add Lead</button>
      </div>

      {/* Helper */}
      {status === "New" && (
        <p style={{ color: "gray", marginTop: "8px" }}>
          Select a status to enable contact details
        </p>
      )}

      {/* TABLE */}
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Status</th>
            <th>Contacted By</th>
            <th>Action</th>
            <th>Time</th>
          </tr>
        </thead>

        <tbody>
          {leads.length === 0 ? (
            <tr>
              <td colSpan="5">No leads yet</td>
            </tr>
          ) : (
            leads.map((l, index) => (
              <tr key={index}>
                <td>{l.name}</td>
                <td>{l.status}</td>
                <td>{l.contactBy || "-"}</td>
                <td>{l.action || "-"}</td>
                <td>{l.time || "-"}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}