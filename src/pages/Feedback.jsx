import React, { useState } from "react";
import "./Feedback.css";
const Feedback = () => {
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState("");
  const [charCount, setCharCount] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!rating) {
      alert("Please select a rating.");
      return;
    }
    alert("Feedback submitted. Thank you!");
    setMessage("");
    setRating("");
    setCharCount(0);
  };

  return (
    <section className="feedback-section">
      <div className="feedback-container">
        <h2>Share Your Feedback</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Your Name</label>
            <input required />
          </div>
          <div className="input-group">
            <label>Flat Number</label>
            <input required />
          </div>
          <div className="input-group">
            <label>Block</label>
            <input required />
          </div>
          <div className="input-group">
            <label>Rate Our Service</label>
            <select value={rating} onChange={e=>setRating(e.target.value)} required>
              <option value="">-- Select Rating --</option>
              <option value="excellent">Excellent</option>
              <option value="good">Good</option>
              <option value="average">Average</option>
              <option value="poor">Poor</option>
            </select>
          </div>
          <div className="input-group">
            <label>Your Feedback</label>
            <textarea value={message} onChange={e=>{ setMessage(e.target.value); setCharCount(e.target.value.length); }} maxLength={250} required />
            <div className="char-count">{charCount} / 250</div>
          </div>
          <button className="btn-submit">Submit Feedback</button>
        </form>
      </div>
    </section>
  );
};

export default Feedback;
