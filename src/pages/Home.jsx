import React, { useEffect, useState } from "react";
import "./Home.css";

const Home = () => {
  const text = "Welcome to the Smart Complaint & Maintenance Tracker";
  const [typed, setTyped] = useState("");

  useEffect(() => {
    text.split("").forEach((char, i) => {
      setTimeout(() => {
        setTyped(prev => prev + char);
      }, 100 * i); // 100ms per character
    });
  }, [text]);

  return (
    <section className="hero-section">
      <h2 id="welcome-text" className="typing">{typed}</h2>
      <p>
        A platform built for modern apartments, helping you easily register, track,
        and resolve maintenance issues in your community.
      </p>
      <h2>About Our Platform</h2>
      <p>
        Our system enables residents to register complaints from anywhere, get
        notified on task progress, and give feedback — even through voice calls.
        Property managers and maintenance staff get streamlined dashboards and
        alerts, improving efficiency and satisfaction.
      </p>
    </section>
  );
};

export default Home;
