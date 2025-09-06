import React, { useState, useEffect, useContext } from "react";
import { AlertsContext } from "./AlertsContext";
import "./ReportEmergency.css";

function ReportEmergency() {
  const { setAlerts } = useContext(AlertsContext);

  const [formData, setFormData] = useState({
    type: "",
    priority: "medium",
    location: "",
    details: "",
    date: "",
    time: "",
  });

  // Auto-fill date and time
  useEffect(() => {
    const now = new Date();
    const date = now.toISOString().split("T")[0];
    const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setFormData((prev) => ({ ...prev, date, time }));
  }, []);

  // Auto-detect location
  const detectLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const coords = `${pos.coords.latitude}, ${pos.coords.longitude}`;
          setFormData({ ...formData, location: coords });
        },
        () => alert("Unable to fetch location. Please enter manually.")
      );
    }
  };

  // Handle input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    // Create new alert
    const newAlert = {
      id: Date.now(),
      type: formData.type.charAt(0).toUpperCase() + formData.type.slice(1),
      location: formData.location,
      severity:
        formData.priority === "high"
          ? "High"
          : formData.priority === "low"
          ? "Low"
          : "Medium",
      time: new Date(),
    };

    // Add to Alerts
    setAlerts((prev) => [newAlert, ...prev]);

    console.log("Emergency Report Submitted:", formData); alert("🚨 Emergency reported successfully! Help is on the way.");
    setFormData({ type: "", priority: "medium", location: "", details: "", date: "", time: "" });
  };

  return (
    <div className="report-container">
      <h1>📝 Report an Emergency</h1>
      <p className="form-intro">
        Please fill out the details below. Your report will help responders act quickly.
      </p>

      <form className="report-form" onSubmit={handleSubmit}>
        <label>Type of Emergency:</label>
        <select name="type" value={formData.type} onChange={handleChange} required>
          <option value="">Select...</option>
          <option value="fire">🔥 Fire</option>
          <option value="accident">🚗 Accident</option>
          <option value="medical">🏥 Medical</option>
          <option value="flood">🌊 Flood</option>
          <option value="earthquake">🌍 Earthquake</option>
          <option value="security">🛡️ Security Threat</option>
          <option value="other">⚠️ Other</option>
        </select>

        <label>Priority Level:</label>
        <select name="priority" value={formData.priority} onChange={handleChange}>
          <option value="low">🟢 Low</option>
          <option value="medium">🟡 Medium</option>
          <option value="high">🔴 High</option>
        </select>

        <div className="datetime-row">
          <div>
            <label>Date:</label>
            <input type="date" name="date" value={formData.date} readOnly />
          </div>
          <div>
            <label>Time:</label>
            <input type="text" name="time" value={formData.time} readOnly />
          </div>
        </div>

        <label>Location:</label>
        <div className="location-row">
          <input
            type="text"
            name="location"
            value={formData.location}
            placeholder="Enter location or detect automatically"
            onChange={handleChange}
            required
          />
          <button type="button" className="detect-btn" onClick={detectLocation}>
            📍 Detect
          </button>
        </div>

        <label>Details:</label>
        <textarea
          name="details"
          value={formData.details}
          placeholder="Provide additional details..."
          onChange={handleChange}
          required
        />

        <button type="submit" className="submit-btn">
          🚨 Submit Report
        </button>
      </form>
    </div>
  );
}

export default ReportEmergency;