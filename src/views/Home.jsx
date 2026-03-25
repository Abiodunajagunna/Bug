import React from 'react';

function Home({ onReportClick }) {
  return (
    <div className="view-container slide-in">
      <div className="status-card safety">
        <div className="status-icon">🛡️</div>
        <div className="status-text">
          <h3>Local Status: Safe</h3>
          <p>No recent outbreaks in your immediate area.</p>
        </div>
      </div>

      <h3 className="section-title">Quick Actions</h3>
      <div className="action-grid">
        <button className="btn btn-primary btn-large" onClick={onReportClick}>
          <span className="btn-icon">📸</span> Report Sighting
        </button>
      </div>

      <h3 className="section-title">Recent Community Alerts</h3>
      <div className="alert-list">
        <div className="alert-card warning">
          <div className="alert-icon">⚠️</div>
          <div className="alert-content">
            <h4>Downtown Apartment Bldg</h4>
            <span className="alert-time">2 hours ago</span>
          </div>
        </div>
        <div className="alert-card">
          <div className="alert-icon">ℹ️</div>
          <div className="alert-content">
            <h4>Westside Dormitory</h4>
            <span className="alert-time">Yesterday</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
