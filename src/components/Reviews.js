import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Reviews.css";

export default function Reviews() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [reviews, setReviews] = useState([]);
  const [form, setForm] = useState({
    rating: 5,
    message: ""
  });

  const loadReviews = async () => {
    const res = await axios.get("http://localhost:5000/api/reviews");
    setReviews(res.data);
  };

  useEffect(() => {
    loadReviews();
  }, []);

  const submitReview = async () => {
    if (!user) {
      alert("Please login to add review");
      return;
    }

    if (!form.message.trim()) {
      alert("Please write a review");
      return;
    }

    await axios.post("http://localhost:5000/api/reviews/add", {
      userId: user.id,
      username: user.username,
      email: user.email,
      rating: form.rating,
      message: form.message
    });

    setForm({ rating: 5, message: "" });
    loadReviews();
  };

  return (
    <div className="reviews-wrapper">
      <h2 className="reviews-title">Customer Reviews</h2>

      {/* ===== ADD REVIEW ===== */}
      <div className="add-review-card">
        <h3>Write a Review</h3>

        <div className="rating-select">
          <label>Rating</label>
          <select
            value={form.rating}
            onChange={(e) =>
              setForm({ ...form, rating: Number(e.target.value) })
            }
          >
            <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
            <option value="4">⭐⭐⭐⭐ Good</option>
            <option value="3">⭐⭐⭐ Average</option>
            <option value="2">⭐⭐ Poor</option>
            <option value="1">⭐ Very Bad</option>
          </select>
        </div>

        <textarea
          placeholder="Share your experience with Sparkling Car Wash..."
          value={form.message}
          onChange={(e) =>
            setForm({ ...form, message: e.target.value })
          }
        />

        <button onClick={submitReview}>Submit Review</button>
      </div>

      {/* ===== REVIEW LIST ===== */}
      <div className="review-list">
        {reviews.length === 0 ? (
          <p className="no-reviews">No reviews yet</p>
        ) : (
          reviews.map((r) => (
            <div key={r._id} className="review-card">
              <div className="review-header">
                <h4>{r.username}</h4>
                <span className="stars">
                  {"⭐".repeat(r.rating)}
                </span>
              </div>

              <p className="review-message">{r.message}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
