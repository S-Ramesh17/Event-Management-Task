// src/App.js - Main app with simple navigation (no react-router needed)
import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AdminDashboard from './pages/AdminDashboard';
import StaffDashboard from './pages/StaffDashboard';
import './App.css';

// Inner app that handles navigation
const AppContent = () => {
  const { user } = useAuth();
  const [page, setPage] = useState('login'); // Current page

  // If user is logged in, show dashboard based on role
  const getCurrentPage = () => {
    if (user) {
      if (user.role === 'admin') return 'admin-dashboard';
      return 'staff-dashboard';
    }
    return page;
  };

  const currentPage = getCurrentPage();

  const renderPage = () => {
    switch (currentPage) {
      case 'login':
        return <LoginPage onNavigate={setPage} />;
      case 'register':
        return <RegisterPage onNavigate={setPage} />;
      case 'admin-dashboard':
        return user?.role === 'admin' ? <AdminDashboard /> : <LoginPage onNavigate={setPage} />;
      case 'staff-dashboard':
        return user ? <StaffDashboard /> : <LoginPage onNavigate={setPage} />;
      default:
        return <LoginPage onNavigate={setPage} />;
    }
  };

  return (
    <div className="app">
      {/* Show navbar only when logged in */}
      {user && <Navbar />}
      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  );
};

// Wrap with AuthProvider so all components can access user state
function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
