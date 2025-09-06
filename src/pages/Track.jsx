import React from "react";
import "./Track.css";

const Track = () => {
  return (
    <section className="track-section">
      <div className="container">
        <h2 className="track-title">Track Complaint</h2>
        <p className="track-description">
          Monitor the status of your complaint in real-time.
        </p>

        <div className="track-timeline">
          <div className="track-step completed">Complaint Registered ✅</div>
          <div className="track-step completed">Worker Assigned 👷</div>
          <div className="track-step active">Work in Progress 🔧</div>
          <div className="track-step">Resolved 🎉</div>
        </div>
      </div>
    </section>
  );
};

export default Track;
