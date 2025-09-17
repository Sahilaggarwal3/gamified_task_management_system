const User = require('../models/User');
const Progress = require('../models/Progress');

async function getUser(req, res, next) {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ error: 'Not found' });
    res.json(user);
  } catch (err) { next(err); }
}

async function getUserProgress(req, res, next) {
  try {
    const logs = await Progress.find({ userId: req.params.id }).sort({ changedAt: -1 }).limit(200);
    res.json(logs);
  } catch (err) { next(err); }
}

module.exports = { getUser, getUserProgress };
