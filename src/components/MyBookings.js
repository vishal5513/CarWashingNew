import React, { useEffect, useState } from "react";
import axios from "axios";
import "./MyBookings.css";

export default function MyBookings() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    if (user) {
      axios
        .get(`http://localhost:5000/api/booking/my/${user.id}`)
        .then((res) => setBookings(res.data))
        .catch(() => alert("Failed to load bookings"));
    }
  }, [user]);

  if (!user) {
    return (
      <div className="mybookings-empty">
        <h2>Please login to view your bookings</h2>
      </div>
    );
  }

  return (
    <div className="mybookings-wrapper">
      <h2 className="page-title">My Bookings</h2>

      {bookings.length === 0 ? (
        <div className="no-bookings">
          <p>No bookings yet 🚗</p>
        </div>
      ) : (
        <div className="booking-grid">
          {bookings.map((b) => (
            <div key={b._id} className="booking-card">
              <div className="booking-header">
                <h3>{b.vehicleNumber}</h3>
                <span className="amount">₹{b.amount}</span>
              </div>

              <div className="booking-details">
                <p><b>Date:</b> {b.date}</p>
                <p><b>Time:</b> {b.time}</p>
                <p><b>Address:</b> {b.address}</p>
                <p><b>Parking:</b> {b.parking}</p>
                <p><b>Service:</b> {b.serviceType}</p>
                <p><b>Cleaning:</b> {b.cleaningType}</p>
                <p><b>Water:</b> {b.waterAvailable}</p>
                <p><b>Payment:</b> {b.paymentMode}</p>
              </div>

              <div className="booking-status">
                ✅ Confirmed
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
