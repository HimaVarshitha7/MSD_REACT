import React from "react";
import "./AnalyticsDashboard.css";

const AnalyticsDashboard = () => {
  return (
    <section className="analytics-section">
      <div className="container">
        <h2 className="analytics-title">Analytics Dashboard</h2>
        <p className="analytics-description">
          Gain insights into complaints, staff performance, and service timelines with reports.
        </p>

        <div className="analytics-grid">
          <div className="analytics-card">📊 Total Complaints: 124</div>
          <div className="analytics-card">✅ Resolved: 100</div>
          <div className="analytics-card">⏳ Pending: 24</div>
          <div className="analytics-card">⭐ Avg. Rating: 4.5</div>
        </div>
      </div>
    </section>
  );
};

export default AnalyticsDashboard;
