import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Payment.css";

export default function Payment() {
  const navigate = useNavigate();
  const booking = JSON.parse(localStorage.getItem("bookingData"));
  const user = JSON.parse(localStorage.getItem("user"));

  const [mode, setMode] = useState("cash");

  const payNow = async () => {
    try {
      const payload = {
        ...booking,
        amount: booking.price,
        paymentMode: mode,
        userId: user.id,
        username: user.username,
        email: user.email
      };

      const res = await axios.post(
        "http://localhost:5000/api/booking/pay",
        payload
      );

      localStorage.setItem("receipt", JSON.stringify(res.data.booking));
      navigate("/receipt");
    } catch (err) {
      alert("Payment failed");
    }
  };

  return (
    <div className="payment-wrapper">
      <div className="payment-card">

        <h2>Payment</h2>
        <p className="subtitle">
          Choose a payment method to complete booking
        </p>

        {/* PAYMENT OPTIONS */}
        <div
          className={`pay-option ${mode === "cash" ? "active" : ""}`}
          onClick={() => setMode("cash")}
        >
          💵 Cash on Service
        </div>

        <div
          className={`pay-option ${mode === "upi" ? "active" : ""}`}
          onClick={() => setMode("upi")}
        >
          📱 UPI Payment
        </div>

        <div
          className={`pay-option ${mode === "card" ? "active" : ""}`}
          onClick={() => setMode("card")}
        >
          💳 Credit / Debit Card
        </div>

        {/* TOTAL */}
        <div className="total-box">
          Total Amount: ₹{booking.price}
        </div>

        <button className="pay-btn" onClick={payNow}>
          Pay Now
        </button>

      </div>
    </div>
  );
}
