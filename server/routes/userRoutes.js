// routes/userRoutes.js
const express = require('express');
const router = express.Router();
const { getUsers, getStaff } = require('../controllers/userController');

// GET /api/users - Get all users
router.get('/', getUsers);

// GET /api/users/staff - Get only staff users
router.get('/staff', getStaff);

module.exports = router;
