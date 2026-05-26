// src/components/Navbar.js - Top navigation bar
import React from 'react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="brand-icon">⚡</span>
        <span className="brand-name">EventForce</span>
      </div>
      {user && (
        <div className="navbar-right">
          <span className="user-info">
            <span className="user-role-badge">{user.role}</span>
            {user.name}
          </span>
          <button className="btn btn-outline" onClick={logout}>
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
