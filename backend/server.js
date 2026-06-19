const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const mongoose = require('mongoose');
const enquiryRoutes = require('./routes/enquiryRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Enable Cross-Origin Resource Sharing (CORS) so that frontend clients can connect
app.use(cors());

// Parse JSON request bodies
app.use(express.json());

// Log incoming HTTP requests using Morgan middleware
app.use(morgan('dev'));

/**
 * Attempts connection to MongoDB database.
 * If connection fails or is not configured, the API catches the error
 * and gracefully runs using the in-memory array database fallback.
 */
const connectDB = async () => {
  const mongoURI = process.env.MONGO_URI;
  if (!mongoURI) {
    console.warn('[Database] MONGO_URI is not defined in the .env file. Operating in in-memory mode.');
    return;
  }

  try {
    const maskedURI = mongoURI.replace(/\/\/([^:]+):([^@]+)@/, '//$1:*****@');
    console.log(`[Database] Connecting to MongoDB database at: ${maskedURI}`);
    // serverSelectionTimeoutMS dictates how long Mongoose waits before failing a connection
    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000
    });
    console.log('[Database] MongoDB connected successfully.');
  } catch (error) {
    console.error(`[Database] MongoDB connection error: ${error.message}`);
    console.warn('[Database] Falling back to in-memory storage. All endpoints remain active.');
  }
};

// Initiate database connection
connectDB();

// Mount the enquiry routes under /api/enquiry
app.use('/api/enquiry', enquiryRoutes);

// Fallback handler for all undefined API routes
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: 'API route not found'
  });
});

// Centralized error handling middleware
app.use((err, req, res, next) => {
  console.error('[Error Handler] Caught exception:', err.stack || err);

  const statusCode = err.status || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error',
    // Do not leak stack traces to client in production env
    error: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
});

// Start the Express listener
app.listen(PORT, () => {
  console.log(`[Server] Kidrove Summer Workshop API running on http://localhost:${PORT}`);
});
