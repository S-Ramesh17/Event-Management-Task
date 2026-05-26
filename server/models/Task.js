// models/Task.js - Task database schema
const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  eventId: {
    type: mongoose.Schema.Types.ObjectId, // Reference to an Event
    ref: 'Event',
    required: true
  },
  assignedTo: [{
    type: mongoose.Schema.Types.ObjectId, // Array of User references
    ref: 'User'
  }],
  status: {
    type: String,
    enum: ['pending', 'in-progress', 'completed'],
    default: 'pending'
  },
  deadline: {
    type: Date // Optional deadline date
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Task', taskSchema);
