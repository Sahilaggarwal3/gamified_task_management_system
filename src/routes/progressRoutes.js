const express = require('express');
const Progress = require('../models/Progress');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const progress = await Progress.find().populate('userId taskId');
    res.json(progress);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const progress = await Progress.findById(req.params.id).populate('userId taskId');
    if (!progress) return res.status(404).json({ message: 'Progress record not found' });
    res.json(progress);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
