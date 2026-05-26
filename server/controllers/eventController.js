// controllers/eventController.js - Handle event CRUD
const Event = require('../models/Event');

// Create a new event (admin only)
const createEvent = async (req, res) => {
  try {
    const { title, date, location, createdBy } = req.body;

    const event = await Event.create({
      title,
      date,
      location,
      createdBy
    });

    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all events
const getEvents = async (req, res) => {
  try {
    
    const events = await Event.find()
      .populate('createdBy', 'name email')
      .sort({ date: 1 }); // Sort by date ascending

    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createEvent, getEvents };
