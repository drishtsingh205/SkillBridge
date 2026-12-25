
const express = require('express')
const router = express.Router()

const protect = require('../middleware/authMiddleware')
const { getJobMatches } = require('../controllers/matchController')

// Get job matches for the logged-in student
router.get('/', protect, getJobMatches)

module.exports = router
