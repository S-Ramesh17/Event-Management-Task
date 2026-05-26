// db.js - Connect to MongoDB Atlas
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Connect using the URI from .env file
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    process.exit(1); // Stop the server if DB fails to connect
  }
};

module.exports = connectDB;
