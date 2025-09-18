const mongoose = require('mongoose');

const UserTaskSchema = new mongoose.Schema({
  taskId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'Task' // Reference to the Task collection
  },
  title: {
    type: String,
    required: true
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
  }
});

const UserAchievementSchema = new mongoose.Schema({
  achievementId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'Achievement' // Reference to the Achievement collection
  },
  title: {
    type: String,
    required: true
  },
  badge: String,
  description: String,
  pointsRequired: {
    type: Number,
    required: true
  }
});

const UserSchema = new mongoose.Schema({
  userName: {
    type: String,
    required: true,
    unique: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  points: {
    type: Number,
    default: 0
  },
  level: {
    type: Number,
    default: 1
  },
  tasks: [UserTaskSchema],  // Embedded sub-documents
  achievements: [UserAchievementSchema] // Embedded sub-documents
});

module.exports = mongoose.model('User', UserSchema);





// const mongoose = require("mongoose");

// const userSchema = new mongoose.Schema({
//   name: String,
//   email: String,
//   level: Number,
//   points: Number,
//   achievements: [{ type: mongoose.Schema.Types.ObjectId, ref: "Achievement" }]
//   // Notice: we do NOT explicitly define _id here
// });

// module.exports = mongoose.model("User", userSchema);
