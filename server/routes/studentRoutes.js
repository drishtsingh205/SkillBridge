const express = require('express')
const router = express.Router()

const {
  createStudent,
  getStudentById,
  updateStudent
} = require('../controllers/studentController')

// POST: Create a student profile
router.post('/', createStudent)

// GET: Get student profile by ID
router.get('/:id', getStudentById)
router.put('/:id', updateStudent)

module.exports = router