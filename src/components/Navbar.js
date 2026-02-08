import React from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <nav className="navbar">
      <div className="logo" onClick={() => navigate("/")}>
        🚗 Sparkling Car Wash
      </div>

      <div className="nav-links">
        <span onClick={() => navigate("/")}>Home</span>
        <span onClick={() => navigate("/pre-detail")}>Services</span>
        <span onClick={() => navigate("/reviews")}>Reviews</span>
        <span onClick={() => navigate("/contact")}>Contact</span>
      </div>

      <div className="nav-right">
        {user ? (
          <>
            <span>Hi, {user.name}</span>
            <span onClick={() => navigate("/my-bookings")}>
              My Bookings
            </span>
            <button
              className="logout-btn"
              onClick={() => {
                localStorage.removeItem("user");
                navigate("/login");
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <button onClick={() => navigate("/login")}>Login</button>
            <button
              className="register-btn"
              onClick={() => navigate("/register")}
            >
              Register
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
