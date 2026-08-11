const mongoose = require('mongoose');

/**
 * @desc    Get API and Database health status
 * @route   GET /api/health
 * @access  Public
 */
const getHealth = (req, res) => {
  const dbStates = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting'
  };

  const dbStateCode = mongoose.connection.readyState;
  const databaseStatus = dbStates[dbStateCode] || 'unknown';

  res.status(200).json({
    success: true,
    message: 'API is running',
    timestamp: new Date().toISOString(),
    uptime: `${Math.floor(process.uptime())}s`,
    database: databaseStatus,
    environment: process.env.NODE_ENV || 'development'
  });
};

module.exports = {
  getHealth
};
