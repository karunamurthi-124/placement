require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./db');

const studentRoutes = require('./routes/students');
const companyRoutes = require('./routes/companies');
const applicationRoutes = require('./routes/applications');
const interestRoutes = require('./routes/interests');
const authRoutes = require('./routes/auth');
const analyticsRoutes = require('./routes/analytics');

const app = express();

app.use(express.json());

// Accept any localhost origin regardless of port
app.use(cors({
  origin: function (origin, callback) {
    if (!origin || /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
}));

connectDB();

app.use('/api/students', studentRoutes);
app.use('/api/companies', companyRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/interests', interestRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/analytics', analyticsRoutes);

app.get('/api/health', function (req, res) {
  res.json({ message: 'Server is running' });
});

app.get('/', function (req, res) {
  res.json({
    message: 'Placement System API',
    version: '1.0.0',
    endpoints: {
      students: '/api/students',
      companies: '/api/companies',
      auth: '/api/auth',
      analytics: '/api/analytics',
    },
  });
});

// 404 handler — must come before error handler
app.use(function (req, res) {
  res.status(404).json({ message: 'Route not found' });
});

// Error handler — 4 args required by Express (do NOT remove next even if unused)
app.use(function (err, req, res, next) { // eslint-disable-line no-unused-vars
  console.error(err.stack);
  res.status(500).json({ message: 'An error occurred', error: err.message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, function () {
  console.log('Server running on port ' + PORT);
  console.log('API available at http://localhost:' + PORT);
});
