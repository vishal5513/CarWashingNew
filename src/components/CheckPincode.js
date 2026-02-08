import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./CheckPincode.css";

export default function CheckPincode() {
  const [pincode, setPincode] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const checkPincode = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/pincode/check",
        { pincode }
      );

      localStorage.setItem("area", res.data.area);
      navigate("/booking");
    } catch {
      setMsg("Service not available in your area");
    }
  };

  return (
    <div className="pincode-wrapper">
      <div className="pincode-card">
        <h2>Check Service Availability</h2>
        <p className="subtitle">
          Enter your area pincode to continue
        </p>

        <input
          placeholder="Enter Pincode"
          value={pincode}
          onChange={(e) => setPincode(e.target.value)}
        />

        <button onClick={checkPincode}>
          Check & Continue
        </button>

        {msg && <p className="error-msg">{msg}</p>}
      </div>
    </div>
  );
}
