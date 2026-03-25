import React from 'react';

function Header({ isAuthenticated, onProfileClick, onLoginClick, onSignUpClick }) {
  return (
    <header className="app-header">
      <div className="header-logo">
        <span className="logo-icon">🐞</span>
        <h1>BugTrack</h1>
      </div>
      {isAuthenticated ? (
        <button className="profile-btn" onClick={onProfileClick}>
           <span className="profile-text">My Profile</span>
           <div className="avatar"></div>
        </button>
      ) : (
        <div style={{ display: 'flex', gap: 'var(--spacing-2)' }}>
          <button className="btn" style={{ padding: '6px 12px', fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-primary)' }} onClick={onLoginClick}>Log In</button>
          <button className="btn btn-primary" style={{ padding: '6px 12px', fontSize: '0.875rem', borderRadius: 'var(--radius-full)' }} onClick={onSignUpClick}>Sign Up</button>
        </div>
      )}
    </header>
  );
}

export default Header;
