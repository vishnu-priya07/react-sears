import React, { useContext } from "react";
import { AlertsContext } from "./AlertsContext";
import "./Alerts.css";

function Alerts() {
  const { alerts } = useContext(AlertsContext);

  const formatTime = (time) => {
    const diff = Math.floor((new Date() - time) / 1000);
    if (diff < 60) return `${diff} sec ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)} min ago`;
    return `${Math.floor(diff / 3600)} hr ago`;
  };

  return (
    <div className="page-container">
      <h1>🚨 Live Emergency Alerts</h1>
      <p className="sub-text">Stay updated with real-time emergencies</p>

      <div className="alerts-list">
        {alerts.map((alert) => (
          <div key={alert.id} className={`alert-card ${alert.type.toLowerCase()}`}>
            <h3>
              {alert.type} Alert{" "}
              <span className={`severity ${alert.severity.toLowerCase()}`}>
                {alert.severity}
              </span>
            </h3>
            <p>📍 {alert.location}</p>
            <p>⏱ {formatTime(alert.time)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Alerts;
