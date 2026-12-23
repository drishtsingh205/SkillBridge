
const express = require('express')
const router = express.Router()

const protect = require('../middleware/authMiddleware')

const {
  createStudent,
  getStudentById,
  updateStudent,
  deleteStudent
} = require('../controllers/studentController')

// All routes below require authentication
router.use(protect)

// Create student profile
router.post('/', createStudent)

// Get student profile
router.get('/:id', getStudentById)

// Update student profile
router.put('/:id', updateStudent)

// Delete student profile
router.delete('/:id', deleteStudent)

module.exports = router
