// src/config/db.js
const mongoose = require('mongoose');

async function connect(MONGO_URI) {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  }
}

module.exports = { connect };
