import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Complaint from "./pages/Complaint";
import Feedback from "./pages/Feedback";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ThankYou from "./pages/ThankYou";
import ComplaintManagement from "./pages/ComplaintManagement";
import Track from "./pages/Track";
import Resolve from "./pages/Resolve";
import MaintenanceScheduling from "./pages/MaintenanceScheduling";
import VoiceCallAlerts from "./pages/VoiceCallAlerts";
import AnalyticsDashboard from "./pages/AnalyticsDashboard";
import RoleBasedAccess from "./pages/RoleBasedAccess";
import QRCodeAccess from "./pages/QRCodeAccess";

function App() {
  return (
    <div className="App">
      <Header />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/complaint" element={<Complaint />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/thankyou" element={<ThankYou />} />
          <Route path="/complaint-management" element={<ComplaintManagement />} />
          <Route path="/track" element={<Track />} />
          <Route path="/resolve" element={<Resolve />} />
          <Route path="/maintenance-scheduling" element={<MaintenanceScheduling />} />
          <Route path="/voice-call-alerts" element={<VoiceCallAlerts />} />
          <Route path="/analytics-dashboard" element={<AnalyticsDashboard />} />
          <Route path="/role-access" element={<RoleBasedAccess />} />
          <Route path="/qr-code-access" element={<QRCodeAccess />} />
        </Routes>
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
