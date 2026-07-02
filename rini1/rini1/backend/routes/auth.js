const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Register a new user
router.post('/register', async (req, res) => {
  try {
    const { email, name, password, role } = req.body;
    if (!email || !password || !name) {
      return res.status(400).json({ message: 'Email, name and password are required.' });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase().trim() });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists', code: 'USER_EXISTS' });
    }

    const user = new User({ email, name, password, role: role || 'student' });
    const saved = await user.save();
    res.status(201).json({ id: saved._id, email: saved.email, name: saved.name, role: saved.role });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Login — auto-creates account if email is new, so any email/password works
router.post('/login', async (req, res) => {
  try {
    const { email, password, role } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const normalizedEmail = email.toLowerCase().trim();
    let user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      // Auto-create account with the chosen role
      const name = normalizedEmail
        .split('@')[0]
        .replace(/[._]/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase());
      user = new User({ email: normalizedEmail, name, password, role: role || 'student' });
      await user.save();
      return res.status(201).json({ id: user._id, email: user.email, name: user.name, role: user.role });
    }

    // Existing user — verify password
    const passwordMatches = await user.comparePassword(password);
    if (!passwordMatches) {
      return res.status(401).json({ message: 'Incorrect password. Please try again.', code: 'INVALID_PASSWORD' });
    }

    res.json({ id: user._id, email: user.email, name: user.name, role: user.role });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get user profile by id
router.get('/profile/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
