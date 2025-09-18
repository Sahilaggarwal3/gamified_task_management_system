// const mongoose = require('mongoose');

// const ProgressSchema = new mongoose.Schema({
//   userId: { type: String, required: true },
//   taskId: { type: String, required: true },
//   status: { type: String, enum: ['not-started','in-progress','completed'], required: true },
//   pointsEarned: { type: Number, default: 0 },
//   note: String,
//   changedAt: { type: Date, default: Date.now }
// }, { timestamps: false });

// ProgressSchema.index({ userId: 1, taskId: 1 }, { unique: false });
// ProgressSchema.index({ taskId: 1, changedAt: -1 });

// module.exports = mongoose.model('Progress', ProgressSchema);
