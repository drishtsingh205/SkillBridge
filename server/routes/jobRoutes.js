
const express = require('express')
const router = express.Router()

const {
  createJob,
  getAllJobs,
  getJobById
} = require('../controllers/jobController')

// Get all available jobs
router.get('/', getAllJobs)

// Get a single job by ID
router.get('/:id', getJobById)

// Create a new job
router.post('/', createJob)

module.exports = router

