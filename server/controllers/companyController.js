const Company = require('../model/Company')

// Create a company
const createCompany = async (req, res) => {
  try {
    const company = await Company.create(req.body)

    res.status(201).json({
      message: 'Company created successfully!',
      company
    })

  } catch (error) {
    res.status(500).json({
      message: 'Failed to create company.',
      error: error.message
    })
  }
}

// Get all companies
const getAllCompanies = async (req, res) => {
  try {
    const companies = await Company.find().sort({ name: 1 })

    res.status(200).json({
      count: companies.length,
      companies
    })

  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch companies.',
      error: error.message
    })
  }
}

// Get a company by ID
const getCompanyById = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id)

    if (!company) {
      return res.status(404).json({
        message: 'Company not found.'
      })
    }

    res.status(200).json({ company })

  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch company.',
      error: error.message
    })
  }
}

module.exports = {
  createCompany,
  getAllCompanies,
  getCompanyById
}