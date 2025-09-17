const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  level: Number,
  points: Number,
  achievements: [{ type: mongoose.Schema.Types.ObjectId, ref: "Achievement" }]
  // Notice: we do NOT explicitly define _id here
});

module.exports = mongoose.model("User", userSchema);
