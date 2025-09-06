import React from "react";
import { useNavigate } from "react-router-dom";
import "./ComplaintManagement.css";

const ComplaintManagement = () => {
  const navigate = useNavigate();

 const features = [
  { title: "📌 Register", desc: "Easily file complaints through a simple form.", path: "/complaint" },
  { title: "⚡ Track", desc: "Monitor progress with live status updates and timelines.", path: "/track" },
  { title: "🤝 Resolve", desc: "Complaints are auto-assigned to the right staff for faster resolution.", path: "/resolve" },
];

  return (
    <section className="complaint-management">
      <div className="container">
        <h2 className="cm-title">Complaint Management</h2>
        <p className="cm-description">
          Register, track, and resolve complaints with real-time updates and auto-assignment.
        </p>

        <div className="cm-features">
          {features.map((f, i) => (
            <div
              className="cm-card"
              key={i}
              onClick={() => f.path && navigate(f.path)}
              style={{ cursor: f.path ? "pointer" : "default" }}
            >
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ComplaintManagement;
