// controllers/taskController.js - Handle task CRUD and AI suggestions
const Task = require('../models/Task');
const User = require('../models/User');

// Create a new task (admin only)
const createTask = async (req, res) => {
  try {
    const { title, description, eventId, assignedTo, deadline } = req.body;

    const task = await Task.create({
      title,
      description,
      eventId,
      assignedTo: assignedTo || [], // Array of user IDs
      deadline
    });

    const populatedTask = await Task.findById(task._id)
      .populate('assignedTo', 'name email')
      .populate('eventId', 'title date');

    res.status(201).json(populatedTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all tasks (with AI-like smart features)
const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find()
      .populate('assignedTo', 'name email')
      .populate('eventId', 'title date location')
      .sort({ deadline: 1 }); // Sort by deadline (urgent first)

    // A task is "urgent" if deadline is within 2 days from now
    const now = new Date();
    const twoDaysFromNow = new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000);

    const tasksWithUrgency = tasks.map(task => {
      const taskObj = task.toObject(); // Convert mongoose doc to plain object

      // Check if task has a deadline and it's within 2 days
      if (task.deadline && task.deadline <= twoDaysFromNow && task.status !== 'completed') {
        taskObj.isUrgent = true;
      } else {
        taskObj.isUrgent = false;
      }

      return taskObj;
    });

    res.json(tasksWithUrgency);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get tasks for a specific staff member
const getMyTasks = async (req, res) => {
  try {
    const { userId } = req.params;

    const tasks = await Task.find({ assignedTo: userId })
      .populate('eventId', 'title date location')
      .sort({ deadline: 1 });

    // Mark urgent tasks
    const now = new Date();
    const twoDaysFromNow = new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000);

    const tasksWithUrgency = tasks.map(task => {
      const taskObj = task.toObject();
      if (task.deadline && task.deadline <= twoDaysFromNow && task.status !== 'completed') {
        taskObj.isUrgent = true;
      } else {
        taskObj.isUrgent = false;
      }
      return taskObj;
    });

    res.json(tasksWithUrgency);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update task status (staff can do this)
const updateTaskStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const task = await Task.findByIdAndUpdate(
      id,
      { status },
      { new: true } // Return the updated task
    ).populate('assignedTo', 'name email').populate('eventId', 'title date');

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Returns staff who are not assigned to any task yet
const getSuggestedStaff = async (req, res) => {
  try {
    // Get all staff users
    const allStaff = await User.find({ role: 'staff' });

    // Get all tasks and count how many each staff member is assigned to
    const tasks = await Task.find({ status: { $ne: 'completed' } });

    // Count tasks per staff
    const taskCount = {};
    tasks.forEach(task => {
      task.assignedTo.forEach(userId => {
        const id = userId.toString();
        taskCount[id] = (taskCount[id] || 0) + 1;
      });
    });

    // Sort staff by task count (least busy first)
    const staffWithLoad = allStaff.map(staff => ({
      _id: staff._id,
      name: staff.name,
      email: staff.email,
      currentTasks: taskCount[staff._id.toString()] || 0 // 0 if not assigned to any task
    }));

    // Sort by current task load
    staffWithLoad.sort((a, b) => a.currentTasks - b.currentTasks);

    res.json(staffWithLoad);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createTask, getTasks, getMyTasks, updateTaskStatus, getSuggestedStaff };
