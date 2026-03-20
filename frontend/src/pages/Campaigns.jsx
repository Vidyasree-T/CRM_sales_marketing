import { useState, useEffect } from "react";
import "./Campaigns.css";

export default function Campaigns({ campaigns, setCampaigns }) {
  const [name, setName] = useState("");
  const [type, setType] = useState("Email");

  // 🔄 Fetch campaigns
  const fetchCampaigns = async () => {
    try {
      const res = await fetch("http://localhost:5000/campaigns");
      const data = await res.json();
      setCampaigns(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCampaigns();
  }, []);

  // ➕ Add Campaign
  const addCampaign = async () => {
    if (!name) return alert("Enter campaign name");

    const newCampaign = {
      name,
      type,
      status: "Active",
      contacted: 0,
    };

    try {
      await fetch("http://localhost:5000/campaigns", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newCampaign),
      });

      fetchCampaigns();
      setName("");
    } catch (err) {
      console.error("Add error:", err);
    }
  };

  // 🔄 Update Campaign (DB)
  const updateCampaign = async (campaign, newStatus, newContacted) => {
    const updated = {
      name: campaign.name,
      status: newStatus || campaign.status,
      contacted:
        newContacted !== undefined
          ? newContacted
          : campaign.contacted,
    };

    try {
      await fetch("http://localhost:5000/campaigns/update", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updated),
      });

      fetchCampaigns();
    } catch (err) {
      console.error("Update error:", err);
    }
  };

  return (
    <div className="page">
      <h2>📢 Campaign Management</h2>

      {/* FORM */}
      <div className="form">
        <input
          placeholder="Campaign Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option>Email</option>
          <option>SMS</option>
          <option>Social Media</option>
        </select>

        <button onClick={addCampaign}>Create</button>
      </div>

      {/* TABLE */}
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Type</th>
            <th>Status</th>
            <th>Contacted</th>
          </tr>
        </thead>

        <tbody>
          {campaigns.length === 0 ? (
            <tr>
              <td colSpan="4">No campaigns yet</td>
            </tr>
          ) : (
            campaigns.map((c, index) => (
              <tr key={index}>
                <td>{c.name}</td>
                <td>{c.type}</td>

                {/* Status */}
                <td>
                  <select
                    value={c.status}
                    onChange={(e) =>
                      updateCampaign(c, e.target.value, c.contacted)
                    }
                  >
                    <option>Active</option>
                    <option>Paused</option>
                    <option>Completed</option>
                  </select>
                </td>

                {/* Contacted */}
                <td>
                  <div className="contacted-box">
                    <button
                      className="contact-btn"
                      onClick={() =>
                        updateCampaign(
                          c,
                          c.status,
                          (c.contacted || 0) - 1 < 0
                            ? 0
                            : (c.contacted || 0) - 1
                        )
                      }
                    >
                      -
                    </button>

                    <span className="contact-count">
                      {c.contacted || 0}
                    </span>

                    <button
                      className="contact-btn"
                      onClick={() =>
                        updateCampaign(
                          c,
                          c.status,
                          (c.contacted || 0) + 1
                        )
                      }
                    >
                      +
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}