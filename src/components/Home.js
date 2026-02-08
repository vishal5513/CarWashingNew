import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [reviews, setReviews] = useState([]);
  const [current, setCurrent] = useState(0);

  // Fetch reviews
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/reviews")
      .then((res) => {
        setReviews(res.data.slice(0, 3)); // max 3
      })
      .catch((err) => console.log(err));
  }, []);

  // Auto slide
  useEffect(() => {
    if (reviews.length === 0) return;

    const interval = setInterval(() => {
      setCurrent((prev) =>
        prev === reviews.length - 1 ? 0 : prev + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [reviews]);

  const handleWashKar = () => {
    if (!user) navigate("/login");
    else navigate("/check-pincode");
  };

  const renderStars = (count) => {
    return "⭐".repeat(count);
  };

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="hero-left">
          <h1>
            APNI CAR DHULWAYEIN,<br />JAB AUR JAHAN CHAHEIN!
          </h1>
          <p>Professional doorstep car wash service</p>

          <div className="hero-buttons">
            <button className="primary" onClick={handleWashKar}>
              WASH KAR
            </button>
            <button
  className="secondary"
  onClick={() => navigate("/pre-detail")}
>
  SEE PRE DETAIL
</button>

          </div>
        </div>

        <div className="hero-right">
          <img src="/image6.png" alt="Car Wash" />
        </div>
      </section>
       

      {/* ===== ACTION BOX ===== */}
      <div className="welcome-box">
        {user ? (
          <>
            <h2>Welcome, {user.name} 👋</h2>
            <div className="welcome-buttons">
              <button onClick={handleWashKar}>Car Wash</button>
              <button onClick={() => navigate("/my-bookings")}>
                My Bookings
              </button>
              <button
                className="logout-btn"
                onClick={() => {
                  localStorage.removeItem("user");
                  navigate("/login");
                }}
              >
                Logout
              </button>
            </div>
          </>
        ) : (
          <>
            <h2>Welcome to Sparkling Car Wash 🚗</h2>
            <p>Please login to book your car wash</p>
            <div className="welcome-buttons">
              <button onClick={handleWashKar}>Car Wash</button>
              <button onClick={() => navigate("/login")}>
                My Bookings
              </button>
              <button
                className="register-btn"
                onClick={() => navigate("/login")}
              >
                Login
              </button>
            </div>
          </>
        )}
      </div>
{/* ===== INFO CARDS ===== */}
<div className="info-cards">
  <div className="info-card blue">
    <h3>BOOK ONLINE</h3>
    <p>Easy & quick booking</p>
  </div>

  <div className="info-card green">
    <h3>WE COME TO YOU</h3>
    <p>Doorstep service</p>
  </div>

  <div className="info-card orange">
    <h3>SPARKLING CLEAN</h3>
    <p>Shiny & fresh car</p>
  </div>
</div>
      {/* ===== REVIEW SLIDER ===== */}
      <div className="home-reviews">
        <h3>What our customers say</h3>

        {reviews.length === 0 ? (
          <p>No reviews yet</p>
        ) : (
          <div className="review-slider">
            <div className="review-card fade">
              <p className="review-stars">
                {renderStars(reviews[current].rating)}
              </p>
              <p className="review-text">
                "{reviews[current].message}"
              </p>
              <p className="review-user">
                – {reviews[current].username}
              </p>
            </div>
          </div>
        )}

        {/* View all */}
        <button
          className="view-review-btn"
          onClick={() => navigate("/reviews")}
        >
          View All Reviews
        </button>
      </div>
    </>
  );
}
