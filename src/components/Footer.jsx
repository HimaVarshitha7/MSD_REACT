import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section about">
          <h2>CommUnityCare</h2>
          <p>Helping communities resolve complaints faster and smarter.</p>
        </div>
        <div className="footer-section links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/complaint">Complaint</a></li>
            <li><a href="/feedback">Feedback</a></li>
          </ul>
        </div>
        <div className="footer-section contact">
          <h3>Contact Us</h3>
          <p>Email: support@communitycare.com</p>
          <p>Phone: +91-9876543210</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2025 CommUnityCare. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
