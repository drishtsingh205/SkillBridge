
const mongoose = require('mongoose')

const studentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    fullName: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    location: {
      type: String,
      default: ''
    },

    college: {
      type: String,
      default: ''
    },

    degree: {
      type: String,
      default: ''
    },

    branch: {
      type: String,
      default: ''
    },

    graduationYear: {
      type: Number,
      default: null
    },

    skills: {
      type: [String],
      default: []
    },

    projectName: {
      type: String,
      default: ''
    },

    projectDescription: {
      type: String,
      default: ''
    },

    githubLink: {
      type: String,
      default: ''
    }
  },
  {
    timestamps: true
  }
)

module.exports = mongoose.model('Student', studentSchema)

