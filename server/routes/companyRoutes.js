const express = require('express')
const router = express.Router()

const protect = require('../middleware/authMiddleware')

const {
  createCompany,
  getAllCompanies,
  getCompanyById
} = require('../controllers/companyController')

// Anyone logged in can view companies
router.get('/', getAllCompanies)
router.get('/:id', getCompanyById)

// Only authenticated users can create companies for now
router.post('/', protect, createCompany)

module.exports = router