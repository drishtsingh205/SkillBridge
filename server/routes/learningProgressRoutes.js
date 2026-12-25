
const express = require('express')
const router = express.Router()

const protect = require('../middleware/authMiddleware')

const {
  getLearningProgress,
  updateLearningProgress
} = require('../controllers/learningProgressController')

// Get progress for a particular job
router.get('/:jobId', protect, getLearningProgress)

// Save progress for a particular job
router.put('/:jobId', protect, updateLearningProgress)

module.exports = router
