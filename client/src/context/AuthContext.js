// src/context/AuthContext.js - Global user state using React Context
import React, { createContext, useState, useContext } from 'react';

// Create the context
const AuthContext = createContext();

// Provider component - wraps the whole app
export const AuthProvider = ({ children }) => {
  // Check if user is already saved in localStorage (persists on refresh)
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Login - save user to state and localStorage
  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  // Logout - clear user from state and localStorage
  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to easily access auth context anywhere
export const useAuth = () => useContext(AuthContext);
