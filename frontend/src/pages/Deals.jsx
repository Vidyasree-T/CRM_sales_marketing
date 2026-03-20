import { useState, useEffect } from "react";

export default function Deals({ deals, setDeals }) {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [stage, setStage] = useState("New");

  // 🔄 Fetch deals
  const fetchDeals = async () => {
    try {
      const res = await fetch("http://localhost:5000/deals");
      const data = await res.json();
      console.log("Fetched deals:", data);
      setDeals(data);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchDeals();
  }, []);

  // ➕ Add deal
  const addDeal = async () => {
    console.log("Add clicked"); // DEBUG
    alert("Clicked");

    if (!title) {
      alert("Enter deal title");
      return;
    }

    const newDeal = {
      title,
      value: value ? Number(value) : 0,
      stage,
    };

    try {
      const res = await fetch("http://localhost:5000/deals", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newDeal),
      });

      const data = await res.json();
      console.log("POST response:", data);

      fetchDeals();

      setTitle("");
      setValue("");
      setStage("New");
    } catch (err) {
      console.error("Add error:", err);
    }
  };

  // 🔄 Update deal
  const updateDeal = async (deal, newValue, newStage) => {
    const updatedDeal = {
      title: deal.title,
      value: newValue !== undefined ? Number(newValue) : deal.value,
      stage: newStage || deal.stage,
    };

    try {
      await fetch("http://localhost:5000/deals/update", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedDeal),
      });

      fetchDeals();
    } catch (err) {
      console.error("Update error:", err);
    }
  };

  return (
    <div className="page">
      <h2>💼 Deals</h2>

      {/* ➕ Add Deal */}
      <div className="form">
        <input
          placeholder="Deal Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          placeholder="Value"
          type="number"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />

        <select
          value={stage}
          onChange={(e) => setStage(e.target.value)}
        >
          <option>New</option>
          <option>Negotiation</option>
          <option>Won</option>
          <option>Lost</option>
        </select>

        <button onClick={addDeal}>Add Deal</button>
      </div>

      {/* TABLE */}
      <table className="table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Value (₹)</th>
            <th>Stage</th>
          </tr>
        </thead>

        <tbody>
          {deals.length === 0 ? (
            <tr>
              <td colSpan="3">No deals yet</td>
            </tr>
          ) : (
            deals.map((d, index) => (
              <tr key={index}>
                <td>{d.title}</td>

                {/* ✏️ Value */}
                <td>
                  <input
  type="text"
  defaultValue={d.value}
  onBlur={(e) => {
    const val = e.target.value.replace(/[^0-9]/g, "");
    updateDeal(d, val, d.stage);
  }}
/>
                </td>

                {/* 🔄 Stage */}
                <td>
                  <select
                    value={d.stage}
                    onChange={(e) =>
                      updateDeal(d, d.value, e.target.value)
                    }
                  >
                    <option>New</option>
                    <option>Negotiation</option>
                    <option>Won</option>
                    <option>Lost</option>
                  </select>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}