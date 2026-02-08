import React, { useState } from "react";
import axios from "axios";
import "./Contact.css";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitForm = async () => {
    try {
      await axios.post("http://localhost:5000/api/contact", form);
      setMsg("Your message has been sent successfully ✅");
      setForm({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
      });
    } catch {
      setMsg("Something went wrong ❌");
    }
  };

  return (
    <div className="contact-wrapper">
      <div className="contact-card">

        {/* LEFT */}
        <div className="contact-info">
          <h2>Contact Us</h2>
          <p>
            Have a complaint or want to talk to us?
            <br /> We are always here to help.
          </p>

          <div className="info-box">
            📞 +91 90823 83667
          </div>
          <div className="info-box">
            📧 cvishal23it@student.mes.ac.in
          </div>
          <div className="info-box">
            📍 Navi Mumbai, India
          </div>
        </div>

        {/* RIGHT */}
        <div className="contact-form">
          <h3>Send us a message</h3>

          <input
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
          />

          <input
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
          />

          <input
            name="subject"
            placeholder="Subject / Complaint Title"
            value={form.subject}
            onChange={handleChange}
          />

          <textarea
            name="message"
            placeholder="Write your message or complaint"
            rows="4"
            value={form.message}
            onChange={handleChange}
          />

          <button onClick={submitForm}>
            Submit
          </button>

          {msg && <p className="msg">{msg}</p>}
        </div>

      </div>
    </div>
  );
}
