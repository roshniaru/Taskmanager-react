import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userPassword");
    alert("Logged out successfully!");
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="nav-title">Task Manager</div>
      <ul className="nav-links">
        <li><Link to="/home">Home</Link></li>
        <li><Link to="/completed">Completed</Link></li>
        <li><Link to="/deleted">Deleted</Link></li>
        <li><Link to="/history">History</Link></li>

        <li><button onClick={handleLogout}>Logout</button></li>
      </ul>
    </nav>
  );
}

export default Navbar;
