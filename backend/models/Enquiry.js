const mongoose = require('mongoose');

// Define the Enquiry schema for Kidrove registrations
const EnquirySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minlength: [3, 'Name must be at least 3 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Compile and export the Enquiry model
module.exports = mongoose.model('Enquiry', EnquirySchema);
