import React from "react";
import { useNavigate } from "react-router-dom";
import "./Services.css";

const services = [
  { title: "Complaint Management", desc: "Register, track, and resolve complaints with real-time updates and auto-assignment.", path: "/complaint-management" },
  { title: "🛠️ Maintenance Scheduling", desc: "Plan preventive maintenance to keep your community facilities in top condition.", path: "/maintenance-scheduling" },
  { title: "📞 Voice Call Alerts", desc: "Send automated voice updates for workers and residents who prefer calls over messages.", path: "/voice-call-alerts" },
  { title: "📊 Analytics Dashboard", desc: "Gain insights into complaints, staff performance, and service timelines with reports.", path: "/analytics-dashboard" },
  { title: "🔐 Role-Based Access", desc: "Secure and simple login tailored for residents, workers, and administrators.", path: "/role-access" },
  { title: "📱 QR Code Access", desc: "Scan QR codes placed in your building to instantly lodge complaints without hassle.", path: "/qr-code-access" }
];

const Services = () => {
  const navigate = useNavigate();

  return (
    <section className="services-section">
      <div className="container">
        <h2 className="section-title">Our Services</h2>
        <p className="section-subtitle">
          Simplifying community living with smart solutions
        </p>
        <div className="services-grid">
          {services.map((s, i) => (
            <div
              className="service-card"
              key={i}
              onClick={() => navigate(s.path)}
            >
              <div className="service-icon">⚡</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
