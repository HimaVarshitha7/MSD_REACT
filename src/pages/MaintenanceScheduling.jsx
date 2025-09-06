import React from "react";
import "./MaintenanceScheduling.css";

const MaintenanceScheduling = () => {
  return (
    <section className="maintenance-section">
      <div className="container">
        <h2 className="maintenance-title">Maintenance Scheduling</h2>
        <p className="maintenance-description">
          Plan preventive maintenance to keep your community facilities in top condition.
        </p>

        <div className="maintenance-grid">
          <div className="maintenance-card">
            <h3>🛠️ Preventive Care</h3>
            <p>Schedule regular maintenance tasks to avoid unexpected breakdowns.</p>
          </div>
          <div className="maintenance-card">
            <h3>📅 Calendar View</h3>
            <p>Track upcoming maintenance activities in an easy-to-read calendar.</p>
          </div>
          <div className="maintenance-card">
            <h3>🔔 Reminders</h3>
            <p>Get automatic alerts for upcoming service schedules.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MaintenanceScheduling;
