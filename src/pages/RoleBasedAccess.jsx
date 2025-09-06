import React from "react";
import "./RoleBasedAccess.css";

const RoleBasedAccess = () => {
  return (
    <section className="role-section">
      <div className="container">
        <h2 className="role-title">Role-Based Access</h2>
        <p className="role-description">
          Secure and simple login tailored for residents, workers, and administrators.
        </p>

        <div className="role-cards">
          <div className="role-card">👨‍👩‍👧 Resident Portal</div>
          <div className="role-card">👷 Worker Dashboard</div>
          <div className="role-card">🛡️ Security Staff Access</div>
          <div className="role-card">👩‍💼 Admin Panel</div>
        </div>
      </div>
    </section>
  );
};

export default RoleBasedAccess;
