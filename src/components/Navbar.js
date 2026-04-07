import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar = ({ darkMode, setDarkMode }) => {
  const navigate = useNavigate();

  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "10px",
      background: "#007bff",
      color: "white"
    }}>
      <h2>🚀 Crypto Dashboard</h2>

      <div>
        <button onClick={() => navigate("/")}>Home</button>
        <button onClick={() => navigate("/watchlist")}>⭐ Watchlist</button>

        {/* 🌙 Dark Mode Button */}
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀ Light" : "🌙 Dark"}
        </button>
      </div>
    </div>
  );
};

export default Navbar;