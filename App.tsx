import React, { useState } from 'react';
import { AppView, User } from './types';
import LandingPage from './components/LandingPage';
import AuthPage from './components/AuthPage';
import Dashboard from './components/Dashboard';
import Workspace from './components/Workspace';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.LANDING);
  const [user, setUser] = useState<User | null>(null);

  const handleLoginSuccess = (loggedInUser: User) => {
    setUser(loggedInUser);
    setCurrentView(AppView.DASHBOARD);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView(AppView.LANDING);
  };

  // Routing Logic
  switch (currentView) {
    case AppView.LANDING:
      return (
        <LandingPage 
          onGetStarted={() => setCurrentView(AppView.AUTH)} 
          onLogin={() => setCurrentView(AppView.AUTH)}
        />
      );
    
    case AppView.AUTH:
      return (
        <AuthPage 
          onLoginSuccess={handleLoginSuccess}
        />
      );

    case AppView.DASHBOARD:
      if (!user) {
        setCurrentView(AppView.AUTH);
        return null;
      }
      return (
        <Dashboard 
          user={user}
          onCreateNew={() => setCurrentView(AppView.WORKSPACE)}
          onLogout={handleLogout}
        />
      );

    case AppView.WORKSPACE:
      return (
        <Workspace 
          onBackToDashboard={() => setCurrentView(AppView.DASHBOARD)}
        />
      );

    default:
      return <div>404 - View Not Found</div>;
  }
};

export default App;