const mongoose = require('mongoose')

const companySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      unique: true
    },

    logo: {
      type: String,
      default: ''
    },

    description: {
      type: String,
      required: true
    },

    industry: {
      type: String,
      default: ''
    },

    website: {
      type: String,
      default: ''
    },

    headquarters: {
      type: String,
      default: ''
    },

    technologies: [{
      type: String,
      trim: true
    }],

    skills: [{
      type: String,
      trim: true
    }],

    eligibility: {
      type: String,
      default: ''
    },

    hiringProcess: [{
      type: String,
      trim: true
    }]
  },
  { timestamps: true }
)

module.exports = mongoose.model('Company', companySchema)