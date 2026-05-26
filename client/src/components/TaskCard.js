// src/components/TaskCard.js - Display a single task
import React from 'react';

// Helper to format date nicely
const formatDate = (dateStr) => {
  if (!dateStr) return 'No deadline';
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric'
  });
};

const TaskCard = ({ task, onStatusChange, isStaff }) => {
  const statusColors = {
    'pending': 'status-pending',
    'in-progress': 'status-inprogress',
    'completed': 'status-completed'
  };

  return (
    <div className={`task-card ${task.isUrgent ? 'urgent' : ''}`}>
      {/* Urgent banner */}
      {task.isUrgent && (
        <div className="urgent-banner">🔴 URGENT — Deadline approaching!</div>
      )}

      <div className="task-header">
        <h3 className="task-title">{task.title}</h3>
        <span className={`status-badge ${statusColors[task.status]}`}>
          {task.status}
        </span>
      </div>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <div className="task-meta">
        {/* Event info */}
        {task.eventId && (
          <div className="meta-item">
            <span className="meta-label">📅 Event:</span>
            <span>{task.eventId.title}</span>
          </div>
        )}

        {/* Deadline */}
        <div className="meta-item">
          <span className="meta-label">⏰ Deadline:</span>
          <span className={task.isUrgent ? 'text-urgent' : ''}>
            {formatDate(task.deadline)}
          </span>
        </div>

        {/* Assigned staff */}
        {task.assignedTo && task.assignedTo.length > 0 && (
          <div className="meta-item">
            <span className="meta-label">👤 Assigned:</span>
            <span>{task.assignedTo.map(s => s.name).join(', ')}</span>
          </div>
        )}
      </div>

      {/* Status update dropdown - only for staff */}
      {isStaff && onStatusChange && (
        <div className="task-actions">
          <label className="select-label">Update Status:</label>
          <select
            value={task.status}
            onChange={(e) => onStatusChange(task._id, e.target.value)}
            className="status-select"
          >
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      )}
    </div>
  );
};

export default TaskCard;
