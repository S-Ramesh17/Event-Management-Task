// src/pages/LoginPage.js
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { loginUser } from '../services/api';

const LoginPage = ({ onNavigate }) => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await loginUser({ email, password });
      login(response.data); // Save user in context + localStorage

      // Redirect based on role
      if (response.data.role === 'admin') {
        onNavigate('admin-dashboard');
      } else {
        onNavigate('staff-dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <span className="auth-icon">⚡</span>
          <h1>EventForce</h1>
          <p>Event Management & Workforce Platform</p>
        </div>

        <form onSubmit={handleLogin} className="auth-form">
          <h2>Welcome back</h2>

          {error && <div className="error-msg">{error}</div>}

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="admin@test.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>

          <div className="auth-hint">
            <p>🔑 Test credentials:</p>
            <p>Admin: admin@test.com / 1234</p>
            <p>Staff: staff@test.com / 1234</p>
          </div>
        </form>

        <p className="auth-switch">
          New staff?{' '}
          <button className="link-btn" onClick={() => onNavigate('register')}>
            Register here
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
