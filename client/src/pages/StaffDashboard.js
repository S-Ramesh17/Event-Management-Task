// src/pages/StaffDashboard.js - Staff member's main page
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getMyTasks, updateTaskStatus } from '../services/api';
import TaskCard from '../components/TaskCard';

const StaffDashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [filter, setFilter] = useState('all'); // Filter by status

  // Load tasks for this staff member
  useEffect(() => {
    loadMyTasks();
  }, []);

  const loadMyTasks = async () => {
    try {
      setLoading(true);
      const response = await getMyTasks(user._id);
      setTasks(response.data);
    } catch (err) {
      showMessage('Failed to load tasks', 'error');
    } finally {
      setLoading(false);
    }
  };

  const showMessage = (text, type = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 3000);
  };

  // Update task status when staff changes dropdown
  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await updateTaskStatus(taskId, newStatus);
      showMessage('Status updated!');
      loadMyTasks(); // Refresh the list
    } catch (err) {
      showMessage('Failed to update status', 'error');
    }
  };

  // Filter tasks based on selected filter
  const filteredTasks = tasks.filter(task => {
    if (filter === 'all') return true;
    if (filter === 'urgent') return task.isUrgent;
    return task.status === filter;
  });

  // Calculate stats
  const pendingCount = tasks.filter(t => t.status === 'pending').length;
  const inProgressCount = tasks.filter(t => t.status === 'in-progress').length;
  const completedCount = tasks.filter(t => t.status === 'completed').length;
  const urgentCount = tasks.filter(t => t.isUrgent).length;

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div>
          <h1>My Tasks</h1>
          <p>Welcome, {user.name} 👋</p>
        </div>
        <div className="header-stats">
          <div className="stat-pill">{tasks.length} Total</div>
          {urgentCount > 0 && (
            <div className="stat-pill urgent-pill">🔴 {urgentCount} Urgent</div>
          )}
        </div>
      </div>

      {/* Status message */}
      {message.text && (
        <div className={`alert ${message.type === 'error' ? 'alert-error' : 'alert-success'}`}>
          {message.text}
        </div>
      )}

      {/* Stats row */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{pendingCount}</div>
          <div className="stat-label">Pending</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{inProgressCount}</div>
          <div className="stat-label">In Progress</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{completedCount}</div>
          <div className="stat-label">Completed</div>
        </div>
        <div className="stat-card urgent-stat">
          <div className="stat-number">{urgentCount}</div>
          <div className="stat-label">Urgent</div>
        </div>
      </div>

      {/* Filter buttons */}
      <div className="filter-row">
        {['all', 'pending', 'in-progress', 'completed', 'urgent'].map(f => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
            {f === 'urgent' && urgentCount > 0 && (
              <span className="filter-badge">{urgentCount}</span>
            )}
          </button>
        ))}
      </div>

      {/* Tasks */}
      {loading ? (
        <div className="loading">Loading your tasks...</div>
      ) : filteredTasks.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">📋</span>
          <p>No tasks found</p>
          {filter !== 'all' && (
            <button className="btn btn-outline" onClick={() => setFilter('all')}>
              Show all tasks
            </button>
          )}
        </div>
      ) : (
        <div className="tasks-grid">
          {filteredTasks.map(task => (
            <TaskCard
              key={task._id}
              task={task}
              onStatusChange={handleStatusChange}
              isStaff={true} // Shows the status update dropdown
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default StaffDashboard;
