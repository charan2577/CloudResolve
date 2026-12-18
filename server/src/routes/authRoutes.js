const express = require('express');
const { rateLimit } = require('express-rate-limit');
const { register, login } = require('../controllers/authController');

const router = express.Router();

// Protect authentication endpoints from excessive requests
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: 'Too many authentication attempts. Please try again later.'
  }
});

// Authentication routes
router.post('/register', authLimiter, register);
router.post('/login', authLimiter, login);

module.exports = router;