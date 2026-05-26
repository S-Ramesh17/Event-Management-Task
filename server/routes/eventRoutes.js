// routes/eventRoutes.js
const express = require('express');
const router = express.Router();
const { createEvent, getEvents } = require('../controllers/eventController');

// POST /api/events - Create new event
router.post('/', createEvent);

// GET /api/events - Get all events
router.get('/', getEvents);

module.exports = router;
