const express = require('express');
const User = require('../models/User');
const router = express.Router();

// GET all users (with their tasks + points)
router.get('/', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET one user by ID with populated tasks
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).populate('tasks');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
