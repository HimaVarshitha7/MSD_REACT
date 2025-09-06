import React from "react";
import "./QRCodeAccess.css";

const QRCodeAccess = () => {
  return (
    <section className="qr-section">
      <div className="container">
        <h2 className="qr-title">QR Code Access</h2>
        <p className="qr-description">
          Scan QR codes placed in your building to instantly lodge complaints without hassle.
        </p>

        <div className="qr-box">
          <h3>📱 Instant Access</h3>
          <p>
            Just scan the QR code posted in your building and directly open the complaint form
            without logging in manually.
          </p>
        </div>
      </div>
    </section>
  );
};

export default QRCodeAccess;
