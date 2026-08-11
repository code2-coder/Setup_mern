const path = require('path');
const dotenv = require('dotenv');

// Initialize Environment Configurations before loading internal modules
dotenv.config({ path: path.join(__dirname, '../.env') });

const app = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 5000;

// Main Bootstrap Routine
const startServer = async () => {
  // Establish database connection
  await connectDB();

  // Bind and listen
  const server = app.listen(PORT, () => {
    console.log(`[Server] Running in [${process.env.NODE_ENV || 'development'}] mode on port ${PORT}`);
    console.log(`[Server] Health check endpoint: http://localhost:${PORT}/api/health`);
  });

  // Graceful termination handler
  const shutdownGracefully = (signal) => {
    console.log(`\n[Server] Received ${signal}. Shutting down API service...`);
    
    server.close(() => {
      console.log('[Server] HTTP server stopped accepting connections.');
      
      const mongoose = require('mongoose');
      mongoose.connection.close().then(() => {
        console.log('[Database] MongoDB connection terminated.');
        process.exit(0);
      }).catch((err) => {
        console.error(`[Database] Error while terminating connection: ${err.message}`);
        process.exit(1);
      });
    });
  };

  // Listen to interrupt and terminate processes
  process.on('SIGTERM', () => shutdownGracefully('SIGTERM'));
  process.on('SIGINT', () => shutdownGracefully('SIGINT'));
};

startServer();
