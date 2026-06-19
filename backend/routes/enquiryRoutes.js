const express = require('express');
const router = express.Router();
const { createEnquiry, testAPI } = require('../controllers/enquiryController');
const { validateEnquiry } = require('../middleware/validation');

// GET /api/enquiry/test -> returns API status
router.get('/test', testAPI);

// POST /api/enquiry -> validates request and registers the enquiry
router.post('/', validateEnquiry, createEnquiry);

module.exports = router;
