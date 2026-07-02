const mongoose = require('mongoose');

const companyInterestSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Company',
      required: true,
    },
    status: {
      type: String,
      enum: ['interested', 'not_interested'],
      default: 'interested',
    },
  },
  { timestamps: true }
);

// Create compound index to prevent duplicate interests
companyInterestSchema.index({ student: 1, company: 1 }, { unique: true });

module.exports = mongoose.model('CompanyInterest', companyInterestSchema);
