import React from "react";
import "./Login.css";
const Login = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Login simulated (client-side).");
  };

  return (
    <section className="login-section">
      <div className="login-container">
        <h2>Login to Your Account</h2>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <label>Select Role</label>
            <select required>
              <option value="">-- Choose Role --</option>
              <option value="resident">Resident</option>
              <option value="worker">Maintenance Worker</option>
              <option value="security">Security/Staff</option>
              <option value="admin">Apartment Admin</option>
              <option value="superadmin">Super Admin</option>
            </select>
          </div>
          <div className="input-group">
            <label>Apartment/Community Name</label>
            <input required />
          </div>
          <div className="input-group">
            <label>Email or Phone</label>
            <input required />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input type="password" required />
          </div>
          <button className="btn-login">Login</button>
        </form>
      </div>
    </section>
  );
};

export default Login;
