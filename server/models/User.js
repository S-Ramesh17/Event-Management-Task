// models/User.js - User database schema
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['admin', 'staff'], // Only these two roles allowed
    default: 'staff'
  }
}, {
  timestamps: true // Adds createdAt and updatedAt fields automatically
});

// Hash the password before saving to database
userSchema.pre('save', async function (next) {
  // Only hash if password was changed (not on every save)
  if (!this.isModified('password')) return next();

  // Hash password with salt rounds = 10
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Method to compare entered password with stored hashed password
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
