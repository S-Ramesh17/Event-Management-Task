// src/components/ProtectedRoute.js - Redirect if not logged in
import React from 'react';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, adminOnly }) => {
  const { user } = useAuth();

  // If not logged in, show login message
  if (!user) {
    return (
      <div className="center-message">
        <p>Please <a href="/login">login</a> to access this page.</p>
      </div>
    );
  }

  // If admin-only page and user is not admin
  if (adminOnly && user.role !== 'admin') {
    return (
      <div className="center-message">
        <p>❌ Access denied. Admins only.</p>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;
