require('dotenv').config();
const express = require('express');
const { connect } = require('./config/db');
const userRoutes = require('./routes/userRoutes');
const taskRoutes = require('./routes/taskRoutes');
const achievementRoutes = require('./routes/achievementRoutes');
const progressRoutes = require('./routes/progressRoutes');

const app = express();
app.use(express.json());

// Health route (quick test)
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// API routes
app.use('/api/users', userRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/achievements', achievementRoutes);
app.use('/api/progress', progressRoutes);

const PORT = process.env.PORT || 5000;
connect(process.env.MONGO_URI || 'mongodb://localhost:27017/gamified_tasks')
  .then(() => app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`)))
  .catch(err => console.error('❌ MongoDB connection failed:', err));
