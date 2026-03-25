import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in react-leaflet
import iconRetina from 'leaflet/dist/images/marker-icon-2x.png';
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: iconRetina,
  iconUrl: iconUrl,
  shadowUrl: shadowUrl,
});

function Alerts() {
  const alerts = [
    { id: 1, title: 'Downtown Apartment Bldg', distance: '0.2 miles away', time: '2 hours ago', severity: 'high', position: [51.505, -0.09] },
    { id: 2, title: 'Westside Dormitory', distance: '1.5 miles away', time: 'Yesterday', severity: 'medium', position: [51.515, -0.1] },
    { id: 3, title: 'City Library', distance: '3.0 miles away', time: '3 days ago', severity: 'low', position: [51.495, -0.08] }
  ];

  const [viewMap, setViewMap] = useState(false);

  // Default coordinate (London for mockup)
  const defaultCenter = [51.505, -0.09];

  return (
    <div className="view-container slide-in">
      <h2>Community Alerts</h2>
      <p className="text-muted">Recent reports in your area to help you stay vigilant.</p>
      
      <div style={{ display: 'flex', gap: 'var(--spacing-2)', marginBottom: 'var(--spacing-2)' }}>
        <button 
          className={`btn ${!viewMap ? 'btn-primary' : 'btn-secondary'}`} 
          style={{ flex: 1 }}
          onClick={() => setViewMap(false)}
        >
          List View
        </button>
        <button 
          className={`btn ${viewMap ? 'btn-primary' : 'btn-secondary'}`} 
          style={{ flex: 1 }}
          onClick={() => setViewMap(true)}
        >
          Map View
        </button>
      </div>

      {!viewMap ? (
        <div className="alert-list">
          {alerts.map(alert => (
            <div key={alert.id} className={`alert-card ${alert.severity === 'high' ? 'warning' : ''}`}>
              <div className="alert-icon">
                {alert.severity === 'high' ? '⚠️' : 'ℹ️'}
              </div>
              <div className="alert-content" style={{ flex: 1 }}>
                <h4>{alert.title}</h4>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
                  <span className="text-muted" style={{ fontSize: '0.75rem' }}>{alert.distance}</span>
                  <span className="alert-time">{alert.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ height: '400px', width: '100%', borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--color-border)' }}>
          <MapContainer center={defaultCenter} zoom={13} style={{ height: '100%', width: '100%' }}>
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {alerts.map(alert => (
              <Marker key={alert.id} position={alert.position}>
                <Popup>
                  <strong>{alert.title}</strong><br />
                  Reported: {alert.time}<br />
                  Severity: {alert.severity}
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      )}
    </div>
  );
}

export default Alerts;
