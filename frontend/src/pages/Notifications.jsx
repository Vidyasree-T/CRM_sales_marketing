import { useState, useEffect } from "react";

export default function Notifications({ tasks, setTasks, leads }) {
  const [task, setTask] = useState("");
  const [date, setDate] = useState("");
  const [lead, setLead] = useState("");

  // 🔄 Fetch
  const fetchTasks = async () => {
    const res = await fetch("http://localhost:5000/tasks");
    const data = await res.json();
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ➕ Add
  const addTask = async () => {
    if (!task || !date) return alert("Enter all fields");

    await fetch("http://localhost:5000/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        task,
        date,
        lead,
        status: "Pending",
      }),
    });

    fetchTasks();
    setTask("");
    setDate("");
    setLead("");
  };

  // ✅ Mark Completed (NO DELETE)
  const markCompleted = async (t) => {
    await fetch("http://localhost:5000/tasks/update", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(t),
    });

    fetchTasks();
  };

  return (
    <div className="page">
      <h2>🔔 Follow-ups</h2>

      <input
        placeholder="Task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <select
        value={lead}
        onChange={(e) => setLead(e.target.value)}
      >
        <option value="">Select Lead</option>
        {leads.map((l, index) => (
          <option key={index}>{l.name}</option>
        ))}
      </select>

      <button onClick={addTask}>Add</button>

      {/* LIST */}
      <ul>
        {tasks.length === 0 ? (
          <li>No follow-ups yet</li>
        ) : (
          tasks.map((t, index) => (
            <li
              key={index}
              style={{
                marginBottom: "10px",
                textDecoration:
                  t.status === "Completed" ? "line-through" : "none",
                color:
                  t.status === "Completed" ? "gray" : "white",
              }}
            >
              {t.task} - {t.date} ({t.lead})

              {t.status !== "Completed" && (
                <button
                  style={{
                    marginLeft: "10px",
                    background: "#444",   // ✅ neutral color
                    color: "white",
                    border: "none",
                    padding: "5px 10px",
                    cursor: "pointer",
                    borderRadius: "5px",
                  }}
                  onClick={() => {
                    const confirmDone = window.confirm("All set?");
                    if (confirmDone) {
                      markCompleted(t);
                    }
                  }}
                >
                  All set?
                </button>
              )}
            </li>
          ))
        )}
      </ul>
    </div>
  );
}