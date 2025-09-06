import React from "react";
import "./Resolve.css";

const Resolve = () => {
  return (
    <section className="resolve-section">
      <div className="container">
        <h2 className="resolve-title">Complaint Resolution</h2>
        <p className="resolve-description">
          Once work is complete, the complaint is marked as resolved and closed.
        </p>

        <div className="resolve-box">
          <h3>🎉 Complaint Resolved</h3>
          <p>Your issue has been fixed successfully. Thank you for your patience!</p>
        </div>
      </div>
    </section>
  );
};

export default Resolve;
