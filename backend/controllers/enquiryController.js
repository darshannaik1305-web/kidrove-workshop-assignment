const mongoose = require('mongoose');
const Enquiry = require('../models/Enquiry');

// Simple in-memory fallback database to store enquiries if MongoDB is unavailable
const inMemoryDatabase = [];

/**
 * Handles the creation of a new registration enquiry.
 * POST /api/enquiry
 */
const createEnquiry = async (req, res, next) => {
  try {
    const { name, email, phone } = req.body;

    // Check if MongoDB/Mongoose connection is fully active (readyState === 1)
    const isMongoConnected = mongoose.connection.readyState === 1;

    let savedEnquiry;

    if (isMongoConnected) {
      // Save directly to MongoDB via Mongoose
      savedEnquiry = await Enquiry.create({ name, email, phone });
      console.log(`[Database] Enquiry from "${email}" saved to MongoDB.`);
    } else {
      // Fallback: Create and push to the in-memory array
      savedEnquiry = {
        _id: 'in_mem_' + Math.random().toString(36).substring(2, 11),
        name,
        email,
        phone,
        createdAt: new Date()
      };
      inMemoryDatabase.push(savedEnquiry);
      console.warn(`[Fallback] MongoDB is unavailable. Enquiry from "${email}" saved to in-memory store.`);
    }

    // Return successful response (201 Created)
    return res.status(201).json({
      success: true,
      message: 'Enquiry submitted successfully',
      data: savedEnquiry,
      storage: isMongoConnected ? 'database' : 'in-memory'
    });
  } catch (error) {
    // Forward error to centralized error handling middleware
    next(error);
  }
};

/**
 * Test endpoint to verify API functionality.
 * GET /api/enquiry/test
 */
const testAPI = (req, res) => {
  return res.status(200).json({
    success: true,
    message: 'API Working'
  });
};

module.exports = {
  createEnquiry,
  testAPI,
  inMemoryDatabase
};
