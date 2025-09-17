const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const bodyParser = require('body-parser');

const tasksRouter = require('./routes/tasks');
const usersRouter = require('./routes/users');
const leaderboardRouter = require('./routes/leaderboard');

const app = express();

app.use(cors());
app.use(morgan('dev'));
app.use(bodyParser.json());

app.get('/', (req,res) => res.json({ ok: true, app: 'Gamified Task Manager' }));

app.use('/api/tasks', tasksRouter);
app.use('/api/users', usersRouter);
app.use('/api/leaderboard', leaderboardRouter);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: err.message || 'Internal error' });
});

module.exports = app;
