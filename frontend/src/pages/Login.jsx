import { useState } from "react";
import "./login.css";

export default function Login({ setPage, setRole }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const users = [
    { email: "admin@gmail.com", password: "123", role: "admin" },
    { email: "sales@gmail.com", password: "123", role: "sales" },
    { email: "marketing@gmail.com", password: "123", role: "marketing" },
  ];

  const handleLogin = () => {
    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      setRole(user.role);
      setPage("dashboard");
    } else {
      alert("Invalid credentials ❌");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card-single">
        <h1>CRM</h1>
        <h2>Welcome Back</h2>
        <p className="subtitle">Login to manage your business</p>

        <input
          type="email"
          placeholder="📧 Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="🔒 Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}