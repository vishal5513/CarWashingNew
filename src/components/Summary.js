import React from "react";
import { useNavigate } from "react-router-dom";
import "./Summary.css";

export default function Summary() {
  const navigate = useNavigate();
  const b = JSON.parse(localStorage.getItem("bookingData"));

  if (!b) return <h2>No Booking Found</h2>;

  return (
    <div className="summary-wrapper">
      <div className="summary-card">

        <h2>Booking Summary</h2>
        <p className="subtitle">Please review your booking details</p>

        <div className="summary-row">
          <span>Vehicle Number</span>
          <span>{b.vehicleNumber}</span>
        </div>

        <div className="summary-row">
          <span>Fuel Type</span>
          <span>{b.fuelType}</span>
        </div>

        <div className="summary-row">
          <span>Date</span>
          <span>{b.date}</span>
        </div>

        <div className="summary-row">
          <span>Time</span>
          <span>{b.time}</span>
        </div>

        <div className="summary-row">
          <span>Parking</span>
          <span>{b.parking}</span>
        </div>

        <div className="summary-row">
          <span>Address</span>
          <span>{b.address}</span>
        </div>

        <div className="summary-row">
          <span>Service Type</span>
          <span>{b.serviceType}</span>
        </div>

        <div className="summary-row">
          <span>Cleaning Type</span>
          <span>{b.cleaningType}</span>
        </div>

        <div className="summary-row">
          <span>Water Available</span>
          <span>{b.waterAvailable}</span>
        </div>

        <div className="total-box">
          Total Amount: ₹{b.price}
        </div>

        <button
          className="pay-btn"
          onClick={() => navigate("/payment")}
        >
          Proceed to Payment
        </button>

      </div>
    </div>
  );
}
