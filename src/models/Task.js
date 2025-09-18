const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    unique: true
  },
  description: String,
  status: {
    type: String,
    enum: ['not-started', 'in-progress', 'completed'],
    default: 'not-started'
  },
  points: {
    type: Number,
    required: true
  },
});

module.exports = mongoose.model('Task', TaskSchema);





// const mongoose = require('mongoose');

// const TaskSchema = new mongoose.Schema({
//   title: { type: String, required: true },
//   description: String,
//   status: { type: String, enum: ['pending','in-progress','completed'], default: 'pending' },
//   assignedTo: { type: String, default: null }, // userId (string)
//   dependencies: [{ type: String }], // other task ids
//   points: { type: Number, default: 0 },
//   dueDate: Date,
//   tags: [{ type: String }]
// }, { timestamps: true });

// TaskSchema.index({ assignedTo: 1, status: 1 });

// module.exports = mongoose.model('Task', TaskSchema);
