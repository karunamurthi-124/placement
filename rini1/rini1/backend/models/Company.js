const mongoose = require('mongoose');

const companySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    category: {
      type: String,
      enum: ['MNC', 'Startup', 'Product-based', 'Service-based'],
      required: true,
    },
    minCgpa: {
      type: Number,
      required: true,
      min: 0,
      max: 10,
    },
    requiredLanguages: {
      type: [String],
      default: ['English'],
    },
    requiredProgrammingLanguages: {
      type: [String],
      default: [],
    },
    minLeetcodeScore: {
      type: Number,
      default: 0,
    },
    minHackerrankScore: {
      type: Number,
      default: 0,
    },
    minInternships: {
      type: Number,
      default: 0,
    },
    minProjects: {
      type: Number,
      default: 0,
    },
    visitDate: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ['upcoming', 'ongoing', 'completed'],
      default: 'upcoming',
    },
    description: {
      type: String,
      default: '',
    },
    salary: {
      type: String,
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Company', companySchema);
