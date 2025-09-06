import React from "react";
import "./VoiceCallAlerts.css";

const VoiceCallAlerts = () => {
  return (
    <section className="voice-section">
      <div className="container">
        <h2 className="voice-title">Voice Call Alerts</h2>
        <p className="voice-description">
          Send automated voice updates for workers and residents who prefer calls over messages.
        </p>

        <div className="voice-box">
          <h3>📞 Stay Connected</h3>
          <p>
            Our system delivers real-time voice alerts directly to workers and residents, ensuring
            no complaint goes unnoticed.
          </p>
        </div>
      </div>
    </section>
  );
};

export default VoiceCallAlerts;
