import React from "react";
import "./PreDetail.css";

export default function PreDetail() {
  return (
    <div className="predetail-wrapper">

      {/* ===== HEADER ===== */}
      <h2>Our Car Wash Services</h2>
      <p className="subtitle">
        Professional doorstep car cleaning services
      </p>

      {/* ===== SERVICE TYPES ===== */}
      <h3 className="section-title">Service Types</h3>

      <div className="service-cards">

        {/* BASIC */}
        <div className="service-card">
          <h4>Basic Wash</h4>
          <p className="price">₹299</p>
          <ul>
            <li>Exterior water wash</li>
            <li>Less water usage</li>
            <li>Shampoo cleaning</li>
            <li>Tyre & wheel wash</li>
          </ul>
        </div>

        {/* EXPRESS */}
        <div className="service-card highlight">
          <h4>Express Wash</h4>
          <p className="price">₹499</p>
          <ul>
            <li>Exterior wash</li>
            <li>Interior cleaning</li>
            <li>Dashboard & seats clean</li>
            <li>Foam & shampoo wash</li>
          </ul>
        </div>

        {/* PREMIUM */}
        <div className="service-card">
          <h4>Premium Wash</h4>
          <p className="price">₹699</p>
          <ul>
            <li>Full interior deep cleaning</li>
            <li>Foam wash exterior</li>
            <li>Tyre polish</li>
            <li>Premium finishing</li>
          </ul>
        </div>

      </div>

      {/* ===== CLEANING TYPES ===== */}
      <h3 className="section-title">Types of Cleaning</h3>

      <div className="cleaning-types">
        <div className="clean-box">
          <h4>Water Wash</h4>
          <p>Simple water-based exterior cleaning</p>
          <span>+ ₹0</span>
        </div>

        <div className="clean-box">
          <h4>Shampoo Wash</h4>
          <p>Shampoo cleaning for dust & stains</p>
          <span>+ ₹80</span>
        </div>

        <div className="clean-box">
          <h4>Foam Wash</h4>
          <p>Thick foam wash for deep shine</p>
          <span>+ ₹120</span>
        </div>

        <div className="clean-box">
          <h4>Interior Cleaning</h4>
          <p>Seats, dashboard & interior cleaning</p>
          <span>Included in Express / Premium</span>
        </div>
      </div>

      {/* ===== HOW WE WORK ===== */}
      <h3 className="section-title">How We Work</h3>

      <div className="how-we-work">
        <p>
          You book a car wash service from our website by selecting your
          preferred service type, cleaning type, date and time.
        </p>
        <p>
          Once booking is confirmed, our professional car wash team will
          come to your location with all required equipment.
        </p>
        <p>
          We perform a safe and professional car cleaning at your
          doorstep without wasting your time.
        </p>
        <p>
          After cleaning, your car will be fresh, shiny and ready to go.
        </p>
      </div>

    </div>
  );
}
