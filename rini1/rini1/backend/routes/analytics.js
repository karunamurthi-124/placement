const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const Company = require('../models/Company');
const Application = require('../models/Application');

// Get placement statistics
router.get('/stats', async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments();
    const placedStudents = await Student.countDocuments({ placementStatus: 'placed' });
    const notPlacedStudents = await Student.countDocuments({ placementStatus: 'not_placed' });
    const inProgressStudents = await Student.countDocuments({ placementStatus: 'in_progress' });
    
    const placementRate = totalStudents > 0 ? ((placedStudents / totalStudents) * 100).toFixed(2) : 0;
    
    res.json({
      totalStudents,
      placedStudents,
      notPlacedStudents,
      inProgressStudents,
      placementRate: `${placementRate}%`,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get department-wise statistics
router.get('/stats/department', async (req, res) => {
  try {
    const departments = ['CSE', 'ECE', 'EEE', 'IT', 'AIDS'];
    const stats = {};
    
    for (const dept of departments) {
      const total = await Student.countDocuments({ department: dept });
      const placed = await Student.countDocuments({
        department: dept,
        placementStatus: 'placed',
      });
      stats[dept] = {
        total,
        placed,
        placementRate: total > 0 ? ((placed / total) * 100).toFixed(2) : 0,
      };
    }
    
    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get company-wise application statistics
router.get('/stats/companies', async (req, res) => {
  try {
    const applications = await Application.aggregate([
      {
        $group: {
          _id: '$company',
          totalApplications: { $sum: 1 },
          selected: {
            $sum: { $cond: [{ $eq: ['$status', 'selected'] }, 1, 0] },
          },
          rejected: {
            $sum: { $cond: [{ $eq: ['$status', 'rejected'] }, 1, 0] },
          },
        },
      },
      {
        $lookup: {
          from: 'companies',
          localField: '_id',
          foreignField: '_id',
          as: 'company',
        },
      },
    ]);
    
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get year-wise statistics
router.get('/stats/year', async (req, res) => {
  try {
    const years = [1, 2, 3, 4];
    const stats = {};
    
    for (const year of years) {
      const total = await Student.countDocuments({ year });
      const placed = await Student.countDocuments({
        year,
        placementStatus: 'placed',
      });
      stats[`Year ${year}`] = {
        total,
        placed,
        placementRate: total > 0 ? ((placed / total) * 100).toFixed(2) : 0,
      };
    }
    
    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get top companies by selections
router.get('/stats/top-companies', async (req, res) => {
  try {
    const topCompanies = await Application.aggregate([
      { $match: { status: 'selected' } },
      {
        $group: {
          _id: '$company',
          selections: { $sum: 1 },
        },
      },
      { $sort: { selections: -1 } },
      { $limit: 10 },
      {
        $lookup: {
          from: 'companies',
          localField: '_id',
          foreignField: '_id',
          as: 'company',
        },
      },
    ]);
    
    res.json(topCompanies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
