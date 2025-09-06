import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Complaint.css";
const Complaint = () => {
  const [form, setForm] = useState({ flat: "", service: "", other: "", description: "" });
  const [progress, setProgress] = useState(0);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // simple simulation
    let p = 0;
    const id = setInterval(() => {
      p += 10;
      setProgress(p);
      if (p >= 100) {
        clearInterval(id);
        alert("Complaint submitted successfully!");
        setForm({ flat: "", service: "", other: "", description: "" });
        setProgress(0);
        navigate("/thankyou");
      }
    }, 200);
  };

  return (
    <section className="complaint-section">
      <div className="complaint-container">
        <h2>File a Complaint</h2>
        <form id="complaint-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Flat Number</label>
            <input value={form.flat} onChange={e => setForm({...form, flat: e.target.value})} required />
          </div>
          <div className="input-group">
            <label>Complaint Type</label>
            <select value={form.service} onChange={e => setForm({...form, service: e.target.value})} required>
              <option value="">-- Select Complaint Type --</option>
              <option value="plumbing">Plumbing Work</option>
              <option value="electrical">Electrical Work</option>
              <option value="carpentry">Carpentry Work</option>
              <option value="cleaning">Cleaning</option>
              <option value="security">Security Issue</option>
              <option value="other">Other</option>
            </select>
          </div>
          {form.service === "other" && (
            <div className="input-group">
              <label>If Other, Specify</label>
              <input value={form.other} onChange={e => setForm({...form, other: e.target.value})} required />
            </div>
          )}
          <div className="input-group">
            <label>Description</label>
            <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} required />
          </div>
          <button type="submit" className="btn-submit">Submit Complaint</button>
        </form>

        <div className="static-progress">
          <h3>Worker Assignment</h3>
          <p>Worker will be assigned after submission and progress will be updated by admin.</p>
          <div className="progress-bar" style={{background:"#ddd", width:"100%", height:"20px", borderRadius:5}}>
            <div className="progress-fill" style={{width: `${progress}%`, height:"100%", background:"green", borderRadius:5}}></div>
          </div>
          <p>{progress}% Completed</p>
        </div>
      </div>
    </section>
  );
};

export default Complaint;
