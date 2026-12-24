
const Job = require('../model/Job')

// Create a new job
const createJob = async (req, res) => {
  try {
    const {
      title,
      company,
      location,
      jobType,
      workMode,
      description,
      requirements,
      skills,
      applicationLink,
      deadline
    } = req.body

    const newJob = await Job.create({
      title,
      company,
      location,
      jobType,
      workMode,
      description,
      requirements,
      skills,
      applicationLink,
      deadline
    })

    res.status(201).json({
      message: 'Job created successfully!',
      job: newJob
    })
  } catch (error) {
    res.status(500).json({
      message: 'Failed to create job.',
      error: error.message
    })
  }
}

// Get all jobs
const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 })

    res.status(200).json({
      count: jobs.length,
      jobs
    })
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch jobs.',
      error: error.message
    })
  }
}

// Get a single job by ID
const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)

    if (!job) {
      return res.status(404).json({
        message: 'Job not found.'
      })
    }

    res.status(200).json({
      message: 'Job fetched successfully!',
      job
    })

  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch job.',
      error: error.message
    })
  }
}


module.exports = {
  createJob,
  getAllJobs,
  getJobById
}
