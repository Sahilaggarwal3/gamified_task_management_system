const mongoose = require('mongoose');

const AchievementSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    unique: true
  },
  description: {
    type: String,
    required: true
  },
  pointsRequired: {
    type: Number,
    default: 0
  },
  badge: String
});

module.exports = mongoose.model('Achievement', AchievementSchema);





// const mongoose = require('mongoose');

// const AchievementSchema = new mongoose.Schema({
//   _id: String, // allow custom id like 'a1'
//   title: { type: String, required: true },
//   description: String,
//   pointsRequired: Number,
//   badge: String,
//   autoAward: { type: Boolean, default: true }
// });

// module.exports = mongoose.model('Achievement', AchievementSchema);
