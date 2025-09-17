const mongoose = require('mongoose');
const Task = require('../models/Task');
const Progress = require('../models/Progress');
const User = require('../models/User');
const Achievement = require('../models/Achievement');

/**
 * Simple level calc example: increase level when points cross thresholds.
 * Adjust to your formula.
 */
function calcLevel(points) {
  if (points >= 1000) return 10;
  return Math.floor(Math.sqrt(points / 100)) + 1;
}

async function listTasks(req, res, next) {
  try {
    const q = {};
    if (req.query.assignedTo) q.assignedTo = req.query.assignedTo;
    if (req.query.status) q.status = req.query.status;
    if (req.query.tags) q.tags = { $in: req.query.tags.split(',') };
    const tasks = await Task.find(q).sort({ createdAt: -1 }).limit(200);
    res.json(tasks);
  } catch (err) { next(err); }
}

async function createTask(req, res, next) {
  try {
    const t = await Task.create(req.body);
    res.status(201).json(t);
  } catch (err) { next(err); }
}

async function updateTask(req, res, next) {
  try {
    const updated = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) { next(err); }
}

/**
 * POST /api/tasks/:id/complete
 * Body: { userId }
 */
async function completeTask(req, res, next) {
  const session = await mongoose.startSession();
  try {
    const userId = req.body.userId;
    const taskId = req.params.id;
    await session.withTransaction(async () => {
      // fetch task
      const task = await Task.findById(taskId).session(session);
      if (!task) throw new Error('Task not found');

      // check assignedTo - allow if assignedTo === userId or assignedTo is null
      if (task.assignedTo && task.assignedTo !== userId) {
        throw new Error('You are not assigned to this task');
      }

      // check dependencies
      if (task.dependencies && task.dependencies.length > 0) {
        const unresolved = await Task.countDocuments({
          _id: { $in: task.dependencies },
          status: { $ne: 'completed' }
        }).session(session);
        if (unresolved > 0) throw new Error('Dependencies incomplete');
      }

      // mark task completed
      task.status = 'completed';
      await task.save({ session });

      // create / upsert progress record for completion
      await Progress.create([{
        userId,
        taskId,
        status: 'completed',
        pointsEarned: task.points,
        changedAt: new Date()
      }], { session });

      // update user points atomically
      const user = await User.findOneAndUpdate(
        { _id: userId },
        { $inc: { points: task.points }, $set: { lastCompletedAt: new Date() } },
        { new: true, session }
      );
      if (!user) throw new Error('User not found');

      // recalc level and persist if changed
      const newLevel = calcLevel(user.points);
      if (newLevel !== user.level) {
        user.level = newLevel;
        await user.save({ session });
      }

      // Auto-award achievements based on points thresholds
      const achs = await Achievement.find({ autoAward: true, pointsRequired: { $lte: user.points } }).session(session);
      const toAdd = [];
      for (const a of achs) {
        if (!user.achievements.includes(a._id)) toAdd.push(a._id);
      }
      if (toAdd.length > 0) {
        user.achievements.push(...toAdd);
        await user.save({ session });
      }
    });

    res.json({ ok: true, message: 'Task completed and points awarded' });
  } catch (err) {
    next(err);
  } finally {
    session.endSession();
  }
}

module.exports = {
  listTasks,
  createTask,
  updateTask,
  completeTask
};
