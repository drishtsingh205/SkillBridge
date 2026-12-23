
const mongoose = require('mongoose')

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    company: {
      type: String,
      required: true,
      trim: true
    },

    location: {
      type: String,
      required: true,
      trim: true
    },

    jobType: {
      type: String,
      enum: ['Internship', 'Full-time', 'Part-time'],
      required: true
    },

    workMode: {
      type: String,
      enum: ['Remote', 'On-site', 'Hybrid'],
      required: true
    },

    description: {
      type: String,
      required: true
    },

    requirements: {
      type: [String],
      default: []
    },

    skills: {
      type: [String],
      default: []
    },

    applicationLink: {
      type: String,
      trim: true
    },

    deadline: {
      type: Date
    }
  },
  {
    timestamps: true
  }
)

module.exports = mongoose.model('Job', jobSchema)
