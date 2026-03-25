import React, { useState } from 'react';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import Home from './views/Home';
import Report from './views/Report';
import Alerts from './views/Alerts';
import Tips from './views/Tips';
import Services from './views/Services';
import Profile from './views/Profile';

function App() {
  const [currentTab, setCurrentTab] = useState('home');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'signup'

  const handleAuthNavigation = (mode) => {
    setAuthMode(mode);
    setCurrentTab('profile');
  };

  const renderContent = () => {
    switch (currentTab) {
      case 'home':
        return <Home onReportClick={() => setCurrentTab('report')} />;
      case 'report':
        return <Report onSubmitSuccess={() => setCurrentTab('home')} />;
      case 'alerts':
        return <Alerts />;
      case 'services':
        return <Services />;
      case 'tips':
        return <Tips />;
      case 'profile':
        return <Profile 
                 onLogout={() => { setIsAuthenticated(false); setUserEmail(''); setCurrentTab('home'); }} 
                 initialMode={authMode} 
                 onLoginSuccess={(email) => { setIsAuthenticated(true); setUserEmail(email); setCurrentTab('home'); }}
                 isAuthenticated={isAuthenticated}
                 userEmail={userEmail}
               />;
      default:
        return <Home onReportClick={() => setCurrentTab('report')} />;
    }
  };

  return (
    <div className="app-container" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header 
        isAuthenticated={isAuthenticated} 
        onProfileClick={() => setCurrentTab('profile')} 
        onLoginClick={() => handleAuthNavigation('login')}
        onSignUpClick={() => handleAuthNavigation('signup')}
      />
      <main style={{ flex: 1, padding: 'var(--spacing-4)', overflowY: 'auto' }}>
        {renderContent()}
      </main>
      <BottomNav currentTab={currentTab} setCurrentTab={setCurrentTab} />
    </div>
  );
}

export default App;
