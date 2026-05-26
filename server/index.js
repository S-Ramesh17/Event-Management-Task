// index.js - Main server file
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./db');
const { seedDefaultUsers } = require('./controllers/authController');

// Load environment variables from .env file
dotenv.config();

// Connect to MongoDB, then seed default users
connectDB().then(() => {
  seedDefaultUsers();
});

const app = express();

// Middleware
app.use(cors()); // Allow frontend to call the backend
app.use(express.json()); // Parse JSON request bodies

// Import routes
const authRoutes = require('./routes/authRoutes');
const eventRoutes = require('./routes/eventRoutes');
const taskRoutes = require('./routes/taskRoutes');
const userRoutes = require('./routes/userRoutes');

// Use routes
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/users', userRoutes);

// Simple root route to test server is running
app.get('/', (req, res) => {
  res.json({ message: 'Event Management API is running!' });
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
