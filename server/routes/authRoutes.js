const express = require('express')
const router = express.Router()

const {
  registerUser,
  loginUser
} = require('../controllers/authController')

const protect = require('../middleware/authMiddleware')

// Register a new user
router.post('/register', registerUser)

// Login an existing user
router.post('/login', loginUser)

// Verify logged-in user
router.get('/me', protect, (req, res) => {
  res.status(200).json({
    message: 'User authenticated successfully.',
    user: req.user
  })
})

module.exports = router

