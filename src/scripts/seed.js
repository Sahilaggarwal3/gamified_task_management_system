// src/scripts/seed.js
require('dotenv').config();
const { connect } = require('../config/db');
const User = require('../models/User');
const Task = require('../models/Task');
const Achievement = require('../models/Achievement');
const Progress = require('../models/Progress');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/gamified_tasks';

async function seed() {
  await connect(MONGO_URI);

  // 1️⃣ Clear existing collections
  await Promise.all([
    User.deleteMany({}),
    Task.deleteMany({}),
    Achievement.deleteMany({}),
    Progress.deleteMany({})
  ]);

  // 2️⃣ Insert Users (no custom _id — let Mongo generate ObjectIds)
  const users = await User.insertMany([
    { name: 'Sudhir Paudel', email: 'sudhir@example.com', points: 120 },
    { name: 'Alice Smith', email: 'alice@example.com', points: 340 },
    { name: 'Bob Lee', email: 'bob@example.com', points: 60 }
  ]);

  // Map for convenience (to use ObjectId references later)
  const [sudhir, alice, bob] = users;

  // 3️⃣ Insert Achievements (also auto ObjectId)
  const achievements = await Achievement.insertMany([
    { title: 'First Task Completed', description: 'Awarded after completing your first task', pointsRequired: 10, badge: '🥇', autoAward: true },
    { title: 'Points 100', description: 'Reach 100 points', pointsRequired: 100, badge: '🏆', autoAward: true },
    { title: 'Points 300', description: 'Reach 300 points', pointsRequired: 300, badge: '🌟', autoAward: true }
  ]);

  // 4️⃣ Insert Tasks — use ObjectId references for assignedTo and dependencies
  const tasks = await Task.insertMany([
    { title: 'Setup Repo', status: 'completed', points: 10 },
    { title: 'Finish Week 2 Deliverable', description: 'Submit schema and ER diagram', dependencies: [], points: 50, assignedTo: sudhir._id },
    { title: 'Create Mongoose Models', points: 40, assignedTo: alice._id },
    { title: 'Write README', points: 10, assignedTo: bob._id }
  ]);

  // Add dependency to t1 after tasks are created
  const [t0, t1] = tasks;
  await Task.updateOne({ _id: t1._id }, { $set: { dependencies: [t0._id] } });

  // 5️⃣ Insert Progress Records — use ObjectId references
  await Progress.insertMany([
    { userId: alice._id, taskId: t0._id, status: 'completed', pointsEarned: 10, changedAt: new Date() }
  ]);

  console.log('✅ Seed complete');
  process.exit(0);
}

seed().catch(err => { 
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
