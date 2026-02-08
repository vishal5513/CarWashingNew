import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const [form, setForm] = useState({
    username: "",
    password: ""
  });

  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const loginUser = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        form
      );

      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/home");
    } catch {
      setMsg("Invalid username or password");
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card-split">

        {/* ===== LEFT FORM ===== */}
        <div className="login-form">
          <center><h2>Login</h2>
          <p className="subtitle">
            Welcome back! Please enter your details
          </p></center>

          <label>Username</label>
          <input
            name="username"
            placeholder="Enter username"
            onChange={handleChange}
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter password"
            onChange={handleChange}
          />

          <div className="forgot">
            Forgot password?
          </div>

          <button onClick={loginUser}>Log in</button>

          {msg && <p className="error-msg">{msg}</p>}

          <p className="register-text">
            Don’t have an account?{" "}
            <span onClick={() => navigate("/register")}>
              Sign up
            </span>
          </p>
        </div>

        {/* ===== RIGHT IMAGE ===== */}
        <div className="login-image">
          <img src="/image4.png" alt="Car Wash" />
        </div>

      </div>
    </div>
  );
}
