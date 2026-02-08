import React from "react";
import "./Receipt.css";

export default function Receipt() {
  const r = JSON.parse(localStorage.getItem("receipt"));

  if (!r) return <h2>No Receipt Found</h2>;

  return (
    <div className="receipt-wrapper">
      <div className="receipt-card">

        {/* HEADER */}
        <div className="receipt-header">
          <h2>Payment Successful ✅</h2>
          <p>Your booking has been confirmed</p>
        </div>

        {/* DETAILS */}
        <div className="receipt-row">
          <span>Vehicle Number</span>
          <span>{r.vehicleNumber}</span>
        </div>

        <div className="receipt-row">
          <span>Address</span>
          <span>{r.address}</span>
        </div>

        <div className="receipt-row">
          <span>Parking Location</span>
          <span>{r.parking}</span>
        </div>

        <div className="receipt-row">
          <span>Service Type</span>
          <span>{r.serviceType}</span>
        </div>

        <div className="receipt-row">
          <span>Cleaning Type</span>
          <span>{r.cleaningType}</span>
        </div>

        <div className="receipt-row">
          <span>Payment Mode</span>
          <span>{r.paymentMode}</span>
        </div>

        {/* TOTAL */}
        <div className="receipt-total">
          Total Paid: ₹{r.amount}
        </div>

      </div>
    </div>
  );
}
