
const express = require('express')
const router = express.Router()

const { createStudent } = require('../controllers/studentController')

// POST: Create a student profile
router.post('/', createStudent)

module.exports = router
