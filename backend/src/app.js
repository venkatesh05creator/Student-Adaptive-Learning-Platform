const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const app = express();

// Middleware
app.use(express.json());
app.use(cors({ origin: process.env.ALLOWED_ORIGINS || '*' }));
app.use(morgan('dev'));

// Basic route
app.get('/', (req, res) => {
  res.send('Smart Learning Assistant API is running.');
});

const authRoutes = require('./routes/auth.routes');
const quizRoutes = require('./routes/quiz.routes');
const explainRoutes = require('./routes/explain.routes');
const progressRoutes = require('./routes/progress.routes');
const studyplanRoutes = require('./routes/studyplan.routes');
const chatRoutes = require('./routes/chat.routes');
const roadmapRoutes = require('./routes/roadmap.routes');
const { errorHandler } = require('./middleware/errorHandler');

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/quiz', quizRoutes);
app.use('/api/explain', explainRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/studyplan', studyplanRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/roadmap', roadmapRoutes);

// Error Handler Middleware
app.use(errorHandler);

module.exports = app;
