import React from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/community-logo.png"; // drop the provided PNG here
import "./Header.css";
const Header = () => {
  return (
    <header className="header">
      <div className="logo-container">
        <img src={logo} alt="CommUnityCare Logo" className="logo-img" />
        <h1 className="logo">CommUnityCare</h1>
      </div>
      <nav className="navbar">
        <ul>
          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/login">Login</NavLink></li>
          <li><NavLink to="/services">Services</NavLink></li>
          <li><NavLink to="/complaint">Complaint</NavLink></li>
          <li><NavLink to="/feedback">Feedback</NavLink></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
