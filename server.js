const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { connectDB, sequelize } = require('./config/db');

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MySQL and sync models
connectDB();
sequelize.sync({ alter: false }).then(() => {
  console.log('MySQL Database synced');
}).catch((err) => {
  console.error('Error syncing MySQL database:', err);
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
const usersRouter = require('./routes/users');
const candidatesRouter = require('./routes/candidates');
const interviewsRouter = require('./routes/interviews');

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Recruitment and Interview Scheduling System API',
    version: '1.0.0',
    status: 'Server is running',
    endpoints: {
      users: '/api/users',
      candidates: '/api/candidates',
      interviews: '/api/interviews'
    }
  });
});

// API Routes
app.use('/api/users', usersRouter);
app.use('/api/candidates', candidatesRouter);
app.use('/api/interviews', interviewsRouter);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    message: 'Internal Server Error',
    error: err.message
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    message: 'Endpoint not found',
    path: req.originalUrl
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`✓ Server running on http://localhost:${PORT}`);
  console.log(`✓ API Base URL: http://localhost:${PORT}/api`);
});
