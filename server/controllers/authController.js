// controllers/authController.js - Handle login and registration
const User = require('../models/User');

// Register a new user (staff)
const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' });
    }

  
    const user = await User.create({
      name,
      email,
      password,
      role: role || 'staff' // Default to staff if no role given
    });

    
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Login a user
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Check if password matches
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

   
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const seedDefaultUsers = async () => {
  try {
    // Check if admin already exists
    const adminExists = await User.findOne({ email: 'admin@test.com' });
    if (!adminExists) {
      await User.create({
        name: 'Admin User',
        email: 'admin@test.com',
        password: '1234',
        role: 'admin'
      });
      console.log('Default admin user created');
    }

    // Check if staff already exists
    const staffExists = await User.findOne({ email: 'staff@test.com' });
    if (!staffExists) {
      await User.create({
        name: 'Staff User',
        email: 'staff@test.com',
        password: '1234',
        role: 'staff'
      });
      console.log('Default staff user created');
    }
  } catch (error) {
    console.error('Error seeding users:', error.message);
  }
};

module.exports = { register, login, seedDefaultUsers };
