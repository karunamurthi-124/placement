const express = require('express');
const router = express.Router();
const CompanyInterest = require('../models/CompanyInterest');

// Get all interests
router.get('/', async (req, res) => {
  try {
    const interests = await CompanyInterest.find()
      .populate('student')
      .populate('company');
    res.json(interests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get interests by student
router.get('/student/:studentId', async (req, res) => {
  try {
    const interests = await CompanyInterest.find({ student: req.params.studentId })
      .populate('company');
    res.json(interests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get interests by company
router.get('/company/:companyId', async (req, res) => {
  try {
    const interests = await CompanyInterest.find({ company: req.params.companyId })
      .populate('student');
    res.json(interests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create or update interest
router.post('/', async (req, res) => {
  try {
    const { student, company, status } = req.body;
    
    let interest = await CompanyInterest.findOne({ student, company });
    
    if (interest) {
      interest.status = status;
      interest = await interest.save();
    } else {
      interest = new CompanyInterest({ student, company, status });
      interest = await interest.save();
    }
    
    await interest.populate('student').populate('company');
    res.status(201).json(interest);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update interest
router.put('/:id', async (req, res) => {
  try {
    const interest = await CompanyInterest.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('student').populate('company');
    if (!interest) {
      return res.status(404).json({ message: 'Interest not found' });
    }
    res.json(interest);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete interest
router.delete('/:id', async (req, res) => {
  try {
    const interest = await CompanyInterest.findByIdAndDelete(req.params.id);
    if (!interest) {
      return res.status(404).json({ message: 'Interest not found' });
    }
    res.json({ message: 'Interest deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
