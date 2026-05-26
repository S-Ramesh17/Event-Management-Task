// src/pages/AdminDashboard.js - Admin's main page
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  createEvent, getEvents,
  createTask, getAllTasks,
  getStaff, getSuggestedStaff,
  updateTaskStatus
} from '../services/api';
import TaskCard from '../components/TaskCard';

const formatDate = (dateStr) => {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric'
  });
};

const AdminDashboard = () => {
  const { user } = useAuth();


  const [activeTab, setActiveTab] = useState('overview');

  const [events, setEvents] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [staff, setStaff] = useState([]);
  const [suggestedStaff, setSuggestedStaff] = useState([]);

  // Loading and error states
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  // New event form state
  const [newEvent, setNewEvent] = useState({ title: '', date: '', location: '' });

  // New task form state
  const [newTask, setNewTask] = useState({
    title: '', description: '', eventId: '', assignedTo: [], deadline: ''
  });


  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = async () => {
    try {
      const [eventsRes, tasksRes, staffRes, suggestedRes] = await Promise.all([
        getEvents(),
        getAllTasks(),
        getStaff(),
        getSuggestedStaff()
      ]);
      setEvents(eventsRes.data);
      setTasks(tasksRes.data);
      setStaff(staffRes.data);
      setSuggestedStaff(suggestedRes.data);
    } catch (err) {
      showMessage('Failed to load data', 'error');
    }
  };

  const showMessage = (text, type = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 3000);
  };

  // Handle creating a new event
  const handleCreateEvent = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createEvent({ ...newEvent, createdBy: user._id });
      setNewEvent({ title: '', date: '', location: '' });
      showMessage('Event created successfully!');
      loadAllData();
    } catch (err) {
      showMessage(err.response?.data?.message || 'Failed to create event', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Handle creating a new task
  const handleCreateTask = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createTask(newTask);
      setNewTask({ title: '', description: '', eventId: '', assignedTo: [], deadline: '' });
      showMessage('Task created successfully!');
      loadAllData();
    } catch (err) {
      showMessage(err.response?.data?.message || 'Failed to create task', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Handle multi-select for assigning staff
  const handleStaffSelect = (e) => {
    const selected = Array.from(e.target.selectedOptions, option => option.value);
    setNewTask({ ...newTask, assignedTo: selected });
  };
  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await updateTaskStatus(taskId, newStatus);
      loadAllData();
    } catch (err) {
      showMessage('Failed to update status', 'error');
    }
  };

  // Calculate overview stats
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const urgentTasks = tasks.filter(t => t.isUrgent).length;
  const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Welcome back, {user.name}</p>
        </div>
        <div className="header-stats">
          <div className="stat-pill">{events.length} Events</div>
          <div className="stat-pill">{staff.length} Staff</div>
          <div className="stat-pill urgent-pill">{urgentTasks} Urgent</div>
        </div>
      </div>

      {/* Status message */}
      {message.text && (
        <div className={`alert ${message.type === 'error' ? 'alert-error' : 'alert-success'}`}>
          {message.text}
        </div>
      )}

      {/* Tabs */}
      <div className="tabs">
        {['overview', 'events', 'tasks', 'staff'].map(tab => (
          <button
            key={tab}
            className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* ===== OVERVIEW TAB ===== */}
      {activeTab === 'overview' && (
        <div className="tab-content">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">{events.length}</div>
              <div className="stat-label">Total Events</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{totalTasks}</div>
              <div className="stat-label">Total Tasks</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{completedTasks}</div>
              <div className="stat-label">Completed</div>
            </div>
            <div className="stat-card urgent-stat">
              <div className="stat-number">{urgentTasks}</div>
              <div className="stat-label">Urgent Tasks</div>
            </div>
          </div>

          {/* Progress bar */}
          <div className="progress-section">
            <div className="progress-header">
              <span>Overall Task Progress</span>
              <span>{progressPercent}%</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progressPercent}%` }}></div>
            </div>
          </div>

          {/* AI Suggested Staff */}
          <div className="section">
            <h2>🤖 AI: Suggested Available Staff</h2>
            <p className="section-hint">Staff sorted by current workload (least busy first)</p>
            <div className="staff-grid">
              {suggestedStaff.slice(0, 4).map(s => (
                <div key={s._id} className="staff-suggest-card">
                  <div className="staff-avatar">{s.name.charAt(0).toUpperCase()}</div>
                  <div className="staff-info">
                    <strong>{s.name}</strong>
                    <span>{s.currentTasks === 0 ? '✅ Available' : `${s.currentTasks} active tasks`}</span>
                  </div>
                </div>
              ))}
              {suggestedStaff.length === 0 && <p>No staff found</p>}
            </div>
          </div>

          {/* Upcoming events */}
          <div className="section">
            <h2>📅 Upcoming Events</h2>
            <div className="events-list">
              {events.slice(0, 3).map(event => (
                <div key={event._id} className="event-row">
                  <strong>{event.title}</strong>
                  <span>{event.location}</span>
                  <span className="event-date">{formatDate(event.date)}</span>
                </div>
              ))}
              {events.length === 0 && <p>No events yet. Create one in the Events tab!</p>}
            </div>
          </div>
        </div>
      )}

      {/* ===== EVENTS TAB ===== */}
      {activeTab === 'events' && (
        <div className="tab-content">
          {/* Create Event Form */}
          <div className="form-card">
            <h2>Create New Event</h2>
            <form onSubmit={handleCreateEvent} className="inline-form">
              <div className="form-group">
                <label>Event Title</label>
                <input
                  type="text"
                  placeholder="e.g., Annual Conference 2025"
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                  required
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Date</label>
                  <input
                    type="date"
                    value={newEvent.date}
                    onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Location</label>
                  <input
                    type="text"
                    placeholder="e.g., City Hall, Mumbai"
                    value={newEvent.location}
                    onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                    required
                  />
                </div>
              </div>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Creating...' : '+ Create Event'}
              </button>
            </form>
          </div>

          {/* Events List */}
          <div className="section">
            <h2>All Events ({events.length})</h2>
            {events.length === 0 ? (
              <p className="empty-msg">No events created yet.</p>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Date</th>
                    <th>Location</th>
                    <th>Created By</th>
                  </tr>
                </thead>
                <tbody>
                  {events.map(event => (
                    <tr key={event._id}>
                      <td><strong>{event.title}</strong></td>
                      <td>{formatDate(event.date)}</td>
                      <td>{event.location}</td>
                      <td>{event.createdBy?.name || 'Admin'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

      {/* ===== TASKS TAB ===== */}
      {activeTab === 'tasks' && (
        <div className="tab-content">
          {/* Create Task Form */}
          <div className="form-card">
            <h2>Create New Task</h2>
            <form onSubmit={handleCreateTask} className="inline-form">
              <div className="form-group">
                <label>Task Title</label>
                <input
                  type="text"
                  placeholder="e.g., Setup registration desk"
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  placeholder="Describe what needs to be done..."
                  value={newTask.description}
                  onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                  rows={3}
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Event</label>
                  <select
                    value={newTask.eventId}
                    onChange={(e) => setNewTask({ ...newTask, eventId: e.target.value })}
                    required
                  >
                    <option value="">Select event...</option>
                    {events.map(event => (
                      <option key={event._id} value={event._id}>
                        {event.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Deadline (optional)</label>
                  <input
                    type="date"
                    value={newTask.deadline}
                    onChange={(e) => setNewTask({ ...newTask, deadline: e.target.value })}
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Assign Staff (hold Ctrl/Cmd to select multiple)</label>
                <select multiple onChange={handleStaffSelect} className="multi-select">
                  {staff.map(s => (
                    <option key={s._id} value={s._id}>
                      {s.name} ({s.email})
                    </option>
                  ))}
                </select>
                <small>
                  🤖 AI Suggested (least busy): {suggestedStaff[0]?.name || 'N/A'}
                </small>
              </div>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Creating...' : '+ Create Task'}
              </button>
            </form>
          </div>

          {/* Tasks List */}
          <div className="section">
            <h2>All Tasks ({tasks.length})</h2>
            {tasks.length === 0 ? (
              <p className="empty-msg">No tasks created yet.</p>
            ) : (
              <div className="tasks-grid">
                {tasks.map(task => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    onStatusChange={handleStatusChange}
                    isStaff={false}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ===== STAFF TAB ===== */}
      {activeTab === 'staff' && (
        <div className="tab-content">
          <div className="section">
            <h2>All Staff Members ({staff.length})</h2>
            {staff.length === 0 ? (
              <p className="empty-msg">No staff registered yet.</p>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Active Tasks</th>
                    <th>Availability</th>
                  </tr>
                </thead>
                <tbody>
                  {suggestedStaff.map(s => (
                    <tr key={s._id}>
                      <td>
                        <div className="staff-name-cell">
                          <div className="small-avatar">{s.name.charAt(0).toUpperCase()}</div>
                          {s.name}
                        </div>
                      </td>
                      <td>{s.email}</td>
                      <td><span className="role-tag">Staff</span></td>
                      <td>{s.currentTasks}</td>
                      <td>
                        <span className={s.currentTasks === 0 ? 'available' : 'busy'}>
                          {s.currentTasks === 0 ? '✅ Available' : '⚡ Busy'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
