import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Register.css";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    username: "",
    password: "",
    confirmPassword: "",
    gender: "male",
    otp: ""
  });

  const [otpSent, setOtpSent] = useState(false);
  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const sendOtp = async () => {
    try {
      await axios.post("http://localhost:5000/api/auth/send-otp", {
        email: form.email
      });
      setOtpSent(true);
      setMsg("OTP sent to your email");
    } catch {
      setMsg("OTP send failed");
    }
  };

  const registerUser = async () => {
    if (form.password !== form.confirmPassword) {
      setMsg("Password not matching");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/auth/register", form);
      setMsg("Registered successfully. Please login.");
      
      // ⏩ After successful register, move to login
      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch {
      setMsg("Registration failed / OTP wrong");
    }
  };

  return (
    <div className="register-wrapper">
      <div className="register-card">

        {/* LEFT FORM */}
        <div className="register-form">
         <center><h2>Create Account</h2>
          <h1><p className="subtitle">Register yourself to be part of the Sparkling car wash</p></h1></center>

          <input name="name" placeholder="Full Name" onChange={handleChange} />
          <input name="email" placeholder="Email Address" onChange={handleChange} />
          <input name="phone" placeholder="Phone Number" onChange={handleChange} />
          <input name="address" placeholder="Address" onChange={handleChange} />
          <input name="username" placeholder="Username" onChange={handleChange} />
          <input type="password" name="password" placeholder="Password" onChange={handleChange} />
          <input type="password" name="confirmPassword" placeholder="Confirm Password" onChange={handleChange} />

          <select name="gender" onChange={handleChange}>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>

          {!otpSent && (
            <button onClick={sendOtp}>Send OTP</button>
          )}

          {otpSent && (
            <>
              <input
                name="otp"
                placeholder="Enter OTP"
                onChange={handleChange}
              />
              <button onClick={registerUser}>Register</button>
            </>
          )}

          {msg && <p className="msg">{msg}</p>}

          {/* 🔹 LOGIN OPTION */}
          <p className="login-text">
            Already registered?{" "}
            <span onClick={() => navigate("/login")}>
              Login here
            </span>
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div className="register-image">
          <img
            src="/image5.png"
            alt="Car Wash"
            style={{
              width: "98%",
              borderRadius: "12px",
              marginBottom: "20px"
            }}
          />
          <h3>Sparkling Car Wash</h3>
          <p>Fast • Professional • Doorstep Service</p>
        </div>

      </div>
    </div>
  );
}
