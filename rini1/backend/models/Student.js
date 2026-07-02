const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    department: {
      type: String,
      enum: ['CSE', 'ECE', 'EEE', 'IT', 'AIDS'],
      required: true,
    },
    year: {
      type: Number,
      required: true,
      min: 1,
      max: 4,
    },
    cgpa: {
      type: Number,
      required: true,
      min: 0,
      max: 10,
    },
    knownLanguages: {
      type: [String],
      default: [],
    },
    programmingLanguages: {
      type: [String],
      default: [],
    },
    leetcodeScore: {
      type: Number,
      default: 0,
    },
    hackerrankScore: {
      type: Number,
      default: 0,
    },
    internships: {
      type: Number,
      default: 0,
    },
    projects: {
      type: Number,
      default: 0,
    },
    placementWilling: {
      type: Boolean,
      default: true,
    },
    placementStatus: {
      type: String,
      enum: ['placed', 'not_placed', 'in_progress'],
      default: 'not_placed',
    },
    companyPlaced: {
      type: String,
      default: null,
    },
    companyCategory: {
      type: String,
      enum: ['MNC', 'Startup', 'Product-based', 'Service-based', null],
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Student', studentSchema);
