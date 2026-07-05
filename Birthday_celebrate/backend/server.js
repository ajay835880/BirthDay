const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const { testConnection } = require('./config/db');
const birthdayRoutes = require('./routes/birthdayRoutes');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Birthday Surprise API is running',
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.use('/api/birthday', birthdayRoutes);

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

// Start server
async function startServer() {
  await testConnection();

  app.listen(PORT, () => {
    console.log(`🎂 Birthday Surprise Server running on port ${PORT}`);
    console.log(`📧 Email: ${process.env.SMTP_USER ? 'Configured' : 'Not configured'}`);
    console.log(`🌐 Frontend URL: ${process.env.FRONTEND_URL || 'http://localhost:5173'}`);
  });
}

startServer();

module.exports = app;
