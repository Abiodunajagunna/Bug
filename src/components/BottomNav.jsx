import React from 'react';

function BottomNav({ currentTab, setCurrentTab }) {
  const tabs = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'report', label: 'Report', icon: '📸' },
    { id: 'alerts', label: 'Alerts', icon: '⚠️' },
    { id: 'services', label: 'Services', icon: '🛡️' },
    { id: 'tips', label: 'Tips', icon: '💡' }
  ];

  return (
    <nav className="bottom-nav">
      {tabs.map(tab => (
        <button 
          key={tab.id}
          className={`nav-item ${currentTab === tab.id ? 'active' : ''}`}
          onClick={() => setCurrentTab(tab.id)}
        >
          <span className="nav-icon">{tab.icon}</span>
          <span className="nav-label">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
}

export default BottomNav;
