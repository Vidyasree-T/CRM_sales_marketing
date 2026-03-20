import './Navbar.css'

export default function Navbar({ onLogout, role }) {
  return (
    <div className="navbar">
      {/* 👇 Show Role instead */}
      <div className="title">
        {role ? role.toUpperCase() : "USER"}
      </div>

      <button onClick={onLogout}>Logout</button>
    </div>
  );
}