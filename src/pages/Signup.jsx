import React from "react";

const Signup = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Sign-up simulated (client-side).");
  };

  return (
    <section className="signup-section">
      <div className="signup-container">
        <h2>Create Your Account</h2>
        <form onSubmit={handleSubmit} className="signup-form" noValidate>
          <div className="input-group">
            <label>Select Role</label>
            <select required>
              <option value="">-- Choose Role --</option>
              <option value="resident">Resident</option>
              <option value="worker">Maintenance Worker</option>
              <option value="security">Security/Staff</option>
              <option value="admin">Apartment Admin</option>
            </select>
          </div>
          <div className="input-group">
            <label>Apartment/Community Name</label>
            <input required />
          </div>
          <div className="input-group">
            <label>Full Name</label>
            <input required />
          </div>
          <div className="input-group">
            <label>Email</label>
            <input type="email" required />
          </div>
          <div className="input-group">
            <label>Phone Number</label>
            <input required />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input type="password" required />
          </div>
          <div className="input-group">
            <label>Confirm Password</label>
            <input type="password" required />
          </div>
          <button className="btn-signup">Sign Up</button>
        </form>
      </div>
    </section>
  );
};

export default Signup;
