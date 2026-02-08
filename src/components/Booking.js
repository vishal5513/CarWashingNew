import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Booking.css";

export default function Booking() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    vehicleNumber: "",
    fuelType: "petrol",
    date: "",
    time: "",
    parking: "building",
    address: "",
    serviceType: "basic",
    cleaningType: "diesel",
    waterAvailable: "yes"
  });

  const timings = ["8:00 AM", "10:00 AM", "12:00 PM", "3:00 PM", "5:00 PM"];

  const calculatePrice = () => {
    let price = form.serviceType === "basic" ? 299 : 499;

    if (form.cleaningType === "diesel") price += 50;
    if (form.cleaningType === "shampoo") price += 80;
    if (form.cleaningType === "foam") price += 120;
    if (form.waterAvailable === "no") price += 100;

    return price;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const confirmBooking = () => {
    localStorage.setItem(
      "bookingData",
      JSON.stringify({ ...form, price: calculatePrice() })
    );
    navigate("/summary");
  };

  return (
    <div className="booking-container">
      <h2>Car Wash Booking</h2>

      <input name="vehicleNumber" placeholder="Vehicle Number" onChange={handleChange} />

      <select name="fuelType" onChange={handleChange}>
        <option value="petrol">Petrol</option>
        <option value="diesel">Diesel</option>
        <option value="cng">CNG</option>
      </select>

      <input type="date" name="date" onChange={handleChange} />

    <h4>Select Time Slot</h4>

<div className="time-slot-grid">
  {timings.map((t) => (
    <div
      key={t}
      className={`time-slot-card ${
        form.time === t ? "selected" : ""
      }`}
      onClick={() => setForm({ ...form, time: t })}
    >
      <span className="time-text">{t}</span>
      <span className="slot-label">Available</span>
    </div>
  ))}
</div>


      <h4>Parking Location</h4>
      <select name="parking" onChange={handleChange}>
        <option value="building">Building Parking</option>
        <option value="road">Road Side</option>
        <option value="ground">Open Ground</option>
        <option value="underground">Underground Parking</option>
      </select>

      <textarea name="address" placeholder="Full Address" onChange={handleChange} />

      <h4>Service Type</h4>
      <label>
        <input type="radio" name="serviceType" value="basic"
          checked={form.serviceType === "basic"} onChange={handleChange} />
        Basic – Less water + shampoo wash
      </label>

      <label>
        <input type="radio" name="serviceType" value="express"
          onChange={handleChange} />
        Express – Inside & outside deep cleaning
      </label>

      <h4>Cleaning Type</h4>
      <select name="cleaningType" onChange={handleChange}>
        <option value="diesel">Diesel Wash</option>
        <option value="shampoo">Shampoo Wash</option>
        <option value="foam">Foam Wash</option>
      </select>

      <h4>Water Available?</h4>
      <select name="waterAvailable" onChange={handleChange}>
        <option value="yes">Yes</option>
        <option value="no">No</option>
      </select>

      <h3>Total Price: ₹{calculatePrice()}</h3>

      <button onClick={confirmBooking}>Confirm Booking</button>
    </div>
  );
}
