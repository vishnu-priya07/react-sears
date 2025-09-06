import React, { useEffect, useState } from "react";
import "./Dashboard.css";

function Dashboard({ userStats }) {
  const [stats, setStats] = useState({
    activeAlerts: 0,
    resolvedCases: 0,
    ongoingEmergencies: 0,
    registeredUsers: 0,
    totalReports: 0,
  });

  // Sync stats with props if provided
  useEffect(() => {
    if (userStats) {
      setStats((prev) => ({
        ...prev,
        activeAlerts: userStats.activeAlerts || prev.activeAlerts,
        resolvedCases: userStats.resolvedCases || prev.resolvedCases,
        ongoingEmergencies: userStats.ongoingEmergencies || prev.ongoingEmergencies,
        registeredUsers: userStats.registeredUsers || prev.registeredUsers,
        totalReports: userStats.totalReports || prev.totalReports,
      }));
    }
  }, [userStats]);

  // 🔴 Simulation of real-time activity
  useEffect(() => {
    const interval = setInterval(() => {
      setStats((prev) => {
        // Random changes (like live users & reports)
        const randomAlert = Math.random() > 0.7 ? 1 : 0; // sometimes add alerts
        const randomResolve = Math.random() > 0.8 ? 1 : 0; // sometimes resolve cases
        const newUsers = Math.random() > 0.6 ? 1 : 0; // new user enrollments
        const newReports = Math.random() > 0.4 ? 1 : 0; // new reports often

        return {
          activeAlerts: prev.activeAlerts + randomAlert - randomResolve,
          resolvedCases: prev.resolvedCases + randomResolve,
          ongoingEmergencies: prev.ongoingEmergencies + randomAlert,
          registeredUsers: prev.registeredUsers + newUsers,
          totalReports: prev.totalReports + newReports,
        };
      });
    }, 4000); // updates every 4 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="dashboard-container">
      <h1>📊 Emergency Dashboard</h1>
      <p>Real-time overview of emergency activities and system statistics.</p>

      {/* Top Stats Grid */}
      <div className="dashboard-grid">
        <div className="stat-card alert">
          <h2>{stats.activeAlerts}</h2>
          <p>Active Alerts</p>
        </div>
        <div className="stat-card resolved">
          <h2>{stats.resolvedCases}</h2>
          <p>Resolved Cases</p>
        </div>
        <div className="stat-card ongoing">
          <h2>{stats.ongoingEmergencies}</h2>
          <p>Ongoing Emergencies</p>
        </div>
        <div className="stat-card users">
          <h2>{stats.registeredUsers}</h2>
          <p>Registered Users</p>
        </div>
        <div className="stat-card reports">
          <h2>{stats.totalReports}</h2>
          <p>Total Reports</p>
        </div>
      </div>

      {/* Recent Activity Section */}
      <div className="recent-activity">
        <h2>📰 Recent Activity</h2>
        <ul>
          <li>🚨 New emergency reported at City Center</li>
          <li>✅ Fire emergency resolved successfully</li>
          <li>👤 {stats.registeredUsers} users enrolled so far</li>
          <li>⚠️ {stats.activeAlerts} active alerts in progress</li>
        </ul>
      </div>

      {/* System Usage Section */}
      <div className="system-usage">
        <h2>📈 System Usage</h2>
        <p>
          Total reports submitted: <b>{stats.totalReports}</b>
        </p>
        <p>
          Active users engaging today:{" "}
          <b>{stats.registeredUsers > 0 ? Math.ceil(stats.registeredUsers / 3) : 0}</b>
        </p>
      </div>
    </div>
  );
}

export default Dashboard;
