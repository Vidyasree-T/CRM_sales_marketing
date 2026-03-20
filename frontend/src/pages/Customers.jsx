import { useState, useEffect } from "react";
import "./Customers.css";

export default function Customers({ customers, setCustomers }) {
  const [name, setName] = useState("");
  const [note, setNote] = useState("");

  // 🧠 Mood Detection (unchanged)
  const detectMood = (text) => {
    text = text.toLowerCase();

    if (
      text.includes("happy") ||
      text.includes("interested") ||
      text.includes("good")
    ) {
      return {
        mood: "😊 Positive",
        suggestion: "Close deal quickly 🚀",
      };
    } else if (
      text.includes("not interested") ||
      text.includes("unhappy") ||
      text.includes("bad")
    ) {
      return {
        mood: "😠 Negative",
        suggestion: "Offer discount or re-engage 💡",
      };
    } else if (text.includes("okay") || text.includes("later")) {
      return {
        mood: "😐 Neutral",
        suggestion: "Schedule follow-up 📅",
      };
    } else {
      return {
        mood: "😐 Neutral",
        suggestion: "Maintain communication",
      };
    }
  };

  // 🔄 Fetch customers from backend
  const fetchCustomers = async () => {
    try {
      const res = await fetch("http://localhost:5000/customers");
      const data = await res.json();
      setCustomers(data);
    } catch (err) {
      console.error("Error fetching customers:", err);
    }
  };

  // 📥 Load on start
  useEffect(() => {
    fetchCustomers();
  }, []);

  // ➕ Add Customer (POST)
  const addCustomer = async () => {
    if (!name) {
      alert("Enter customer name");
      return;
    }

    const { mood, suggestion } = detectMood(note);

    const newCustomer = {
      name,
      note,
      mood,
      suggestion,
    };

    try {
      await fetch("http://localhost:5000/customers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newCustomer),
      });

      // 🔄 Refresh from DB
      fetchCustomers();

      // Reset
      setName("");
      setNote("");

    } catch (err) {
      console.error("Error adding customer:", err);
    }
  };

  // ❌ Delete (UI only for now)
  const deleteCustomer = (index) => {
    const updated = [...customers];
    updated.splice(index, 1);
    setCustomers(updated);
  };

  return (
    <div className="page">
      <h2>📇 Customer Management</h2>

      {/* FORM */}
      <div className="form">
        <input
          placeholder="Customer Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Interaction Note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />

        <button onClick={addCustomer}>Add</button>
      </div>

      {/* TABLE */}
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Note</th>
            <th>Mood</th>
            <th>Suggestion</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {customers.length === 0 ? (
            <tr>
              <td colSpan="5">No customers yet</td>
            </tr>
          ) : (
            customers.map((c, index) => (
              <tr key={index}>
                <td>{c.name}</td>
                <td>{c.note}</td>

                {/* 🎨 Colored Mood */}
                <td
                  style={{
                    color: c.mood?.includes("Positive")
                      ? "lightgreen"
                      : c.mood?.includes("Negative")
                      ? "red"
                      : "orange",
                    fontWeight: "600",
                  }}
                >
                  {c.mood}
                </td>

                <td>{c.suggestion}</td>

                <td>
                  <button
                    className="delete-btn"
                    onClick={() => deleteCustomer(index)}
                  >
                    ✖
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}