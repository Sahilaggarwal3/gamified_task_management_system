// src/scripts/seed.js
require('dotenv').config();
const mongoose = require('mongoose');
const { connect } = require('../config/db');
const User = require('../models/User');
const Task = require('../models/Task');
const Achievement = require('../models/Achievement');
// const Progress = require('../models/Progress');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/gamified_tasks';


// Sample data
const sampleTasks = [
  {
    title: 'Complete Week 1 Readings',
    description: 'Read all assigned chapters for week 1.',
    points: 50
  },
  {
    title: 'Submit Week 2 Project Proposal',
    description: 'Outline your project idea and get approval.',
    points: 100
  },
  {
    title: 'Set up MongoDB Atlas',
    description: 'Create a free cluster and get your connection string.',
    points: 75
  }
];

const sampleAchievements = [
  {
    title: 'First Steps',
    description: 'Complete your very first task.',
    pointsRequired: 0, // unlocked by action, not points
    badge: '🥇'
  },
  {
    title: 'Centurion',
    description: 'Earn your first 100 points.',
    pointsRequired: 100,
    badge: '💯'
  },
  {
    title: 'Task Master',
    description: 'Complete 3 tasks.',
    pointsRequired: 0,
    badge: '🏆'
  }
];

async function seed() {

  //Clear existing collections
  // await Promise.all([
  //   User.deleteMany({}),
  //   Task.deleteMany({}),
  //   Achievement.deleteMany({}),
  //   // Progress.deleteMany({})
  // ]);

   try {
    console.log('Connecting to database...');
    await connect(MONGO_URI);

    console.log('Clearing existing data...');
    // WARNING: This deletes all existing data.
    await User.deleteMany({});
    await Achievement.deleteMany({});
    await Task.deleteMany({});

    console.log('Seeding master Tasks...');
    const createdTasks = await Task.insertMany(sampleTasks);

    console.log('Seeding master Achievements...');
    const createdAchievements = await Achievement.insertMany(sampleAchievements);

    console.log('Seeding sample User...');
    // Create a user with embedded tasks and an achievement
    const sampleUser = await User.create({
      userName: 'TestUser',
      email: 'test@snailmail.com',
      points: 150, // 50 + 100
      level: 2,
      tasks: [
        {
          taskId: createdTasks[0]._id, // Week 1 Readings
          title: createdTasks[0].title,
          description: createdTasks[0].description,
          status: 'completed',
          points: createdTasks[0].points,
          // pointsEarned: createdTasks[0].taskPoints,
          // updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) // 2 days ago
        },
        {
          taskId: createdTasks[1]._id, // Week 2 Proposal
          title: createdTasks[1].title,
          description: createdTasks[1].description,
          status: 'completed',
          points: createdTasks[1].points,
          // pointsEarned: createdTasks[1].taskPoints,
          // updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) // 1 day ago
        },
        {
          taskId: createdTasks[2]._id, // Setup MongoDB
          title: createdTasks[2].title,
          description: createdTasks[2].description,
          status: 'not-started',
          points: createdTasks[2].points,
          // pointsEarned: 0
        }
      ],
      achievements: [
        {
          achievementId: createdAchievements[0]._id, // First Steps
          title: createdAchievements[0].title,
          badge: createdAchievements[0].badge,
          pointsRequired: 150,
          description: createdAchievements[0].description
          // unlockedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
        },
        {
          achievementId: createdAchievements[1]._id, // Centurion
          title: createdAchievements[1].title,
          badge: createdAchievements[1].badge,
          pointsRequired: 25,
          description: createdAchievements[1].description
          // unlockedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
        }
      ]
    });

    console.log('Sample data seeded successfully!');
    console.log(`User created: ${sampleUser.userName}`);
    console.log(`Tasks available: ${createdTasks.length}`);
    console.log(`Achievements defined: ${createdAchievements.length}`);
    process.exit(0);

  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

// Run the seed function if this script is executed directly
if (require.main === module) {
  seed();
}









  

//   // 2️⃣ Insert Users (no custom _id — let Mongo generate ObjectIds)
//   const users = await User.insertMany([
//     { name: 'Sudhir Paudel', email: 'sudhir@example.com', points: 120 },
//     { name: 'Alice Smith', email: 'alice@example.com', points: 340 },
//     { name: 'Bob Lee', email: 'bob@example.com', points: 60 }
//   ]);

//   // Map for convenience (to use ObjectId references later)
//   const [sudhir, alice, bob] = users;

//   // 3️⃣ Insert Achievements (also auto ObjectId)
//   const achievements = await Achievement.insertMany([
//     { title: 'First Task Completed', description: 'Awarded after completing your first task', pointsRequired: 10, badge: '🥇', autoAward: true },
//     { title: 'Points 100', description: 'Reach 100 points', pointsRequired: 100, badge: '🏆', autoAward: true },
//     { title: 'Points 300', description: 'Reach 300 points', pointsRequired: 300, badge: '🌟', autoAward: true }
//   ]);

//   // 4️⃣ Insert Tasks — use ObjectId references for assignedTo and dependencies
//   const tasks = await Task.insertMany([
//     { title: 'Setup Repo', status: 'completed', points: 10 },
//     { title: 'Finish Week 2 Deliverable', description: 'Submit schema and ER diagram', dependencies: [], points: 50, assignedTo: sudhir._id },
//     { title: 'Create Mongoose Models', points: 40, assignedTo: alice._id },
//     { title: 'Write README', points: 10, assignedTo: bob._id }
//   ]);

//   // Add dependency to t1 after tasks are created
//   const [t0, t1] = tasks;
//   await Task.updateOne({ _id: t1._id }, { $set: { dependencies: [t0._id] } });

//   // 5️⃣ Insert Progress Records — use ObjectId references
//   await Progress.insertMany([
//     { userId: alice._id, taskId: t0._id, status: 'completed', pointsEarned: 10, changedAt: new Date() }
//   ]);

//   console.log('✅ Seed complete');
//   process.exit(0);
// }

// seed().catch(err => { 
//   console.error('❌ Seed failed:', err);
//   process.exit(1);
// });

