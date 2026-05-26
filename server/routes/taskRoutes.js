// routes/taskRoutes.js
const express = require('express');
const router = express.Router();
const {
  createTask,
  getTasks,
  getMyTasks,
  updateTaskStatus,
  getSuggestedStaff
} = require('../controllers/taskController');

// POST /api/tasks - Create new task
router.post('/', createTask);

// GET /api/tasks - Get all tasks (admin view)
router.get('/', getTasks);

// GET /api/tasks/my/:userId - Get tasks for a specific staff member
router.get('/my/:userId', getMyTasks);

// PUT /api/tasks/:id - Update task status
router.put('/:id', updateTaskStatus);

// GET /api/tasks/suggest-staff - Get AI-suggested available staff
router.get('/suggest-staff', getSuggestedStaff);

module.exports = router;
