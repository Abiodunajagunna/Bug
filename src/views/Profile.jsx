import React, { useState } from 'react';

function Profile({ onLogout, initialMode, onLoginSuccess, isAuthenticated, userEmail }) {
  const [isLoginMode, setIsLoginMode] = useState(initialMode !== 'signup');
  const [emailInput, setEmailInput] = useState('');

  React.useEffect(() => {
    setIsLoginMode(initialMode !== 'signup');
  }, [initialMode]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onLoginSuccess) onLoginSuccess(emailInput);
  };

  const handleLogout = () => {
    if (onLogout) onLogout();
  };

  if (!isAuthenticated) {
    return (
      <div className="view-container slide-in">
        <h2>{isLoginMode ? 'Welcome Back' : 'Create Account'}</h2>
        <p className="text-muted">Sign in to track your reports and customize alerts.</p>

        <form onSubmit={handleSubmit} className="form-group" style={{ gap: 'var(--spacing-3)' }}>
          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              className="input-field" 
              placeholder="you@example.com" 
              required 
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" className="input-field" placeholder="••••••••" required />
          </div>

          <button type="submit" className="btn btn-primary btn-full" style={{ marginTop: 'var(--spacing-2)' }}>
            {isLoginMode ? 'Log In' : 'Sign Up'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: 'var(--spacing-3)' }}>
          <p className="text-muted" style={{ fontSize: '0.875rem' }}>
            {isLoginMode ? "Don't have an account? " : "Already have an account? "}
            <button 
              type="button"
              style={{ color: 'var(--color-primary)', fontWeight: '600', textDecoration: 'underline' }} 
              onClick={() => setIsLoginMode(!isLoginMode)}
            >
              {isLoginMode ? 'Sign up' : 'Log in'}
            </button>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="view-container slide-in">
      <h2>Your Profile</h2>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-4)', marginBottom: 'var(--spacing-4)' }}>
        <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: 'var(--color-secondary-light)', border: '2px solid var(--color-secondary)' }}></div>
        <div>
          <h3 style={{ marginBottom: '0' }}>{userEmail ? userEmail.split('@')[0] : 'User'}</h3>
          <p className="text-muted" style={{ fontSize: '0.875rem' }}>{userEmail || 'user@example.com'}</p>
        </div>
      </div>

      <h3 className="section-title">Account Settings</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)', background: 'var(--color-surface)', padding: 'var(--spacing-4)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>Push Notifications</span>
          <input type="checkbox" defaultChecked />
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>Email Alerts</span>
          <input type="checkbox" defaultChecked />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>Location Services</span>
          <input type="checkbox" defaultChecked />
        </div>
      </div>

      <h3 className="section-title">My Reports</h3>
      <div className="alert-list">
        <div className="alert-card warning">
          <div className="alert-icon">⚠️</div>
          <div className="alert-content">
            <h4>Downtown Library</h4>
            <span className="alert-time">October 12, 2026 • Verified</span>
          </div>
        </div>
        <p className="text-muted" style={{ fontSize: '0.875rem', textAlign: 'center', margin: 'var(--spacing-2) 0' }}>No other recent reports.</p>
      </div>

      <button className="btn btn-secondary btn-full" style={{ marginTop: 'var(--spacing-4)' }} onClick={handleLogout}>
        Log Out
      </button>
    </div>
  );
}

export default Profile;
