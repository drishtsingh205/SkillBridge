
const express = require('express')
const router = express.Router()

const protect = require('../middleware/authMiddleware')

const {
  createStudent,
  getStudentById,
  updateStudent,
  deleteStudent,
  getMyProfile,
  updateMyProfile
} = require('../controllers/studentController')

// All routes below require authentication
router.use(protect)
// Get logged-in user's profile
router.get('/me', getMyProfile)

// Update logged-in user's profile
router.put('/me', updateMyProfile)

// Create student profile
router.post('/', createStudent)

// Get student profile
router.get('/:id', getStudentById)

// Update student profile
router.put('/:id', updateStudent)

// Delete student profile
router.delete('/:id', deleteStudent)

module.exports = router
