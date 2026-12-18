const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

function getSafeUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt
  };
}

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validate that all fields are strings
    if (typeof name !== 'string' || typeof email !== 'string' || typeof password !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'All fields must be strings'
      });
    }

    // Trim name and validate its length
    const trimmedName = name.trim();
    if (trimmedName.length < 2) {
      return res.status(400).json({
        success: false,
        error: 'Name must be at least 2 characters'
      });
    }
    if (trimmedName.length > 100) {
      return res.status(400).json({
        success: false,
        error: 'Name must be at most 100 characters'
      });
    }

    // Normalize email
    const normalizedEmail = email.toLowerCase().trim();

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a valid email format'
      });
    }

    // Validate password length in UTF-8 bytes
    const passwordByteLength = Buffer.from(password, 'utf8').length;
    if (passwordByteLength < 8) {
      return res.status(400).json({
        success: false,
        error: 'Password must be at least 8 characters long'
      });
    }
    if (passwordByteLength > 72) {
      return res.status(400).json({
        success: false,
        error: 'Password must be at most 72 UTF-8 bytes long'
      });
    }

    // Check for existing user (normalized email, no password needed)
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        error: 'Email already exists'
      });
    }

    // Hash password with bcrypt (12 salt rounds)
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create and save user
    const user = await User.create({
      name: trimmedName,
      email: normalizedEmail,
      password: hashedPassword
    });

    // Return 201 with safe user data (no password)
    return res.status(201).json({
      success: true,
      data: getSafeUser(user)
    });
  } catch (error) {
    // Handle duplicate key error (unique email)
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        error: 'Email already exists'
      });
    }
    // Handle other validation errors (string message, 400)
    if (error.name === 'ValidationError') {
      const message = Object.values(error.errors)
        .map(err => err.message)
        .join('; ');
      return res.status(400).json({
        success: false,
        error: message
      });
    }
    // Unexpected errors (no sensitive data logged)
    return res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate that fields are strings
    if (typeof email !== 'string' || typeof password !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'All fields must be strings'
      });
    }

    // Normalize email
    const normalizedEmail = email.toLowerCase().trim();

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a valid email format'
      });
    }

    // Validate password length in UTF-8 bytes
    const passwordByteLength = Buffer.from(password, 'utf8').length;
    if (passwordByteLength < 8) {
      return res.status(400).json({
        success: false,
        error: 'Password must be at least 8 characters long'
      });
    }
    if (passwordByteLength > 72) {
      return res.status(400).json({
        success: false,
        error: 'Password must be at most 72 UTF-8 bytes long'
      });
    }

    // Find user with password exposed for comparison
    const user = await User.findOne({ email: normalizedEmail }).select('+password');
    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'Invalid credentials'
      });
    }

    // Verify password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        error: 'Invalid credentials'
      });
    }

    // Generate JWT
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    // Return token and safe user details
    return res.status(200).json({
      success: true,
      token,
      data: getSafeUser(user)
    });
  } catch (error) {
    // Avoid logging sensitive data; just handle unexpected errors
    return res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
};